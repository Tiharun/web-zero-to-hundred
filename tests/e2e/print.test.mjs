// 인쇄 e2e: 셸·조작 부품을 숨기고, 정답·증상을 펼치고, 테마와 상관없이 라이트 색으로 한 칸에 찍는다(DESIGN.md Breakpoints `print`).
// 실제 교재(textbook/content)를 빌드해 로컬 서버(127.0.0.1)로 연다. 실행: cd textbook && npm run test:e2e
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { build } from '../../textbook/build.mjs';
import { loadCurriculum } from '../../textbook/lib/curriculum.mjs';
import { STORAGE_KEY } from '../../textbook/src/app/progress.js';
import { collectConsoleErrors, launch } from '../helpers/browser.mjs';
import { startStaticServer } from '../helpers/static-server.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const TIMEOUT = { timeout: 120_000 };
let allDone;
const progress = (theme) => ({ version: 1, completed: allDone, checks: {}, lastDay: null, theme });

const HIDDEN = [
  '.topbar', '#sidebar', '.site-footer', '.skip-link', '.read-bar', '.quest-log', '.quest-mini',
  '.answer-gate', 'figure.code button.copy', 'button[data-expand-all]', '.completion', '.day-nav',
];

let tmp;
let server;
let browser;

before(async () => {
  tmp = await mkdtemp(path.join(tmpdir(), 'wzh-print-'));
  const { curriculum } = await loadCurriculum(path.join(ROOT, 'textbook', 'content'));
  allDone = Object.fromEntries(curriculum.projects.flatMap((p) => p.days.map((d) => [d.id, '2026-01-01T00:00:00.000Z'])));
  const r = await build({ contentDir: path.join(ROOT, 'textbook', 'content'), allowMissing: true });
  assert.equal(r.ok, true, JSON.stringify(r.errors?.slice(0, 3)));
  await writeFile(path.join(tmp, 'index.html'), r.html);
  server = await startStaticServer(tmp);
  browser = await launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
  if (tmp) await rm(tmp, { recursive: true, force: true });
});

async function open(hash, { width = 1280, height = 900, theme = 'light', colorScheme = 'light', ready = 'main h1' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', locale: 'ko-KR', colorScheme });
  await context.addInitScript(({ key, value }) => localStorage.setItem(key, value), { key: STORAGE_KEY, value: JSON.stringify(progress(theme)) });
  const page = await context.newPage();
  const errors = collectConsoleErrors(page);
  await page.goto(`${server.url}index.html${hash}`);
  await page.locator(ready).first().waitFor();
  return { context, page, errors };
}

/** 미디어를 바꾸고, 그 바뀜으로 시작한 CSS 전환(동작 줄이기 규칙의 0.01ms 포함)을 끝낸 값을 읽게 한다 */
async function media(page, type) {
  await page.emulateMedia({ media: type });
  await page.evaluate(() => {
    getComputedStyle(document.body).color;
    for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish();
  });
}

/** 각 details 의 summary 다음 첫 자식이 보이는지 */
const contentShown = (page, sel) =>
  page.$$eval(sel, (list) =>
    list.map((d) => {
      const el = d.querySelector(':scope > summary + *');
      return { open: d.open, visible: el.checkVisibility(), height: el.getBoundingClientRect().height };
    }),
  );

test('print hides the shell and day controls', TIMEOUT, async () => {
  for (const width of [1280, 375]) {
    const { context, page, errors } = await open('#/day/p1-d01', { width, ready: '.lesson-body h2' });
    try {
      await page.locator('details.answer > summary').first().click();
      await page.locator('.answer-gate').waitFor();
      await media(page, 'print');
      const shown = await page.evaluate((sels) => {
        const out = [];
        for (const sel of sels) for (const el of document.querySelectorAll(sel)) if (getComputedStyle(el).display !== 'none') out.push(sel);
        return out;
      }, HIDDEN);
      const present = await page.evaluate((sels) => sels.filter((s) => document.querySelector(s)), HIDDEN);
      assert.deepEqual(shown, [], `${width}px`);
      for (const sel of ['.answer-gate', '.completion', '.day-nav', 'figure.code button.copy', 'button[data-expand-all]']) {
        assert.ok(present.includes(sel), `${width}px: ${sel} should exist to be checked`);
      }
      assert.ok(present.includes(width >= 1280 ? '.quest-log' : '.quest-mini'), `${width}px: quest log`);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
});

test('print opens answers and symptoms without changing their state', TIMEOUT, async () => {
  const { context, page, errors } = await open('#/day/p1-d01', { ready: '.lesson-body h2' });
  try {
    const sel = 'details.answer, details.ts-entry';
    const screen = await contentShown(page, sel);
    assert.ok(screen.length >= 2, 'day 1 has answers and symptoms');
    assert.ok(screen.every((d) => !d.open && !d.visible), JSON.stringify(screen));

    await media(page, 'print');
    const printed = await contentShown(page, sel);
    assert.ok(printed.every((d) => !d.open && d.visible && d.height > 0), JSON.stringify(printed));
    assert.equal(await page.locator('.answer-gate').count(), 0);

    await media(page, 'screen');
    const back = await contentShown(page, sel);
    assert.ok(back.every((d) => !d.open && !d.visible), JSON.stringify(back));
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test('print uses light colors under the dark theme', TIMEOUT, async () => {
  const colors = (page) =>
    page.evaluate(() => [getComputedStyle(document.body).color, getComputedStyle(document.querySelector('.lesson-body h2')).color, getComputedStyle(document.body).backgroundColor]);
  const read = async (opts) => {
    const { context, page, errors } = await open('#/day/p1-d01', { ...opts, ready: '.lesson-body h2' });
    try {
      const screen = await colors(page);
      await media(page, 'print');
      const print = await colors(page);
      assert.deepEqual(errors, []);
      return { screen, print };
    } finally {
      await context.close();
    }
  };
  const light = await read({ theme: 'light' });
  const dark = await read({ theme: 'dark', colorScheme: 'dark' });
  const system = await read({ theme: 'system', colorScheme: 'dark' });
  assert.deepEqual(dark.print, light.print);
  assert.deepEqual(system.print, light.print);
  assert.notDeepEqual(dark.screen, light.screen);
  assert.notDeepEqual(system.screen, light.screen);
});

test('wide print keeps the text in one column', TIMEOUT, async () => {
  for (const [hash, article, body, aside] of [
    ['#/day/p1-d04', '.lesson', '.lesson-body', '.quest-log'],
    ['#/page/glossary', '.page-article', '.page-body', '.toc'],
  ]) {
    const { context, page, errors } = await open(hash, { width: 1920, height: 1000, ready: body });
    try {
      assert.equal(await page.$eval(article, (el) => getComputedStyle(el).display), 'grid', `${hash}: two columns on screen`);
      await media(page, 'print');
      const m = await page.evaluate(
        ([a, b, s]) => {
          const art = document.querySelector(a);
          const bodyEl = document.querySelector(b);
          const cs = getComputedStyle(art);
          const max = parseFloat(getComputedStyle(bodyEl).maxWidth);
          return {
            display: cs.display,
            aside: getComputedStyle(document.querySelector(s)).display,
            body: bodyEl.getBoundingClientRect().width,
            expected: Math.min(art.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), Number.isNaN(max) ? Infinity : max),
          };
        },
        [article, body, aside],
      );
      assert.notEqual(m.display, 'grid', hash);
      assert.equal(m.aside, 'none', hash);
      assert.ok(Math.abs(m.body - m.expected) <= 1, `${hash}: ${JSON.stringify(m)}`);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
});

test('troubleshooting prints every symptom open', TIMEOUT, async () => {
  const { context, page, errors } = await open('#/page/troubleshooting', { ready: 'details.ts-entry' });
  try {
    await media(page, 'print');
    const printed = await contentShown(page, 'details.ts-entry');
    assert.ok(printed.length > 10, `${printed.length} symptoms`);
    assert.ok(printed.every((d) => !d.open && d.visible && d.height > 0), JSON.stringify(printed.filter((d) => !d.visible).length));
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});
