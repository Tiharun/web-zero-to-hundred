// 동작 줄이기 전수 e2e: 움직임을 줄여 달라는 설정이면 JS 애니메이션·부드러운 스크롤·화면 전환을 부르지 않고,
// 대화상자와 그 백드롭이 바로 열리고 닫힌다(DESIGN.md Motion "동작 줄이기").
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
import { HOME_VIEW, turnView } from '../../textbook/src/app/view3d.js';
import { collectConsoleErrors, launch } from '../helpers/browser.mjs';
import { startStaticServer } from '../helpers/static-server.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const TIMEOUT = { timeout: 180_000 };
const DONE = '2026-01-01T00:00:00.000Z';
const prog = (ids) => ({ version: 1, completed: Object.fromEntries(ids.map((id) => [id, DONE])), checks: {}, lastDay: ids.at(-1) ?? null, theme: 'light' });
const P1_FIRST_THREE = prog(['p1-d01', 'p1-d02', 'p1-d03']);
let P1;
let P1_ALL;
let P1_BUT_LAST;

/** Element.animate·smooth 스크롤·화면 전환 호출을 기록하고 원래 함수를 부른다 */
function motionRecorder() {
  const m = (window.__motion = { animate: [], smooth: [], vt: 0 });
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (keyframes, options) {
    const duration = typeof options === 'number' ? options : (options?.duration ?? 0);
    m.animate.push({ target: `${this.tagName}.${this.getAttribute('class') ?? ''}`, duration });
    return animate.call(this, keyframes, options);
  };
  const wrap = (owner, name) => {
    const fn = owner[name];
    if (typeof fn !== 'function') return;
    owner[name] = function (...args) {
      if (args[0] && typeof args[0] === 'object' && args[0].behavior === 'smooth') m.smooth.push({ fn: name });
      return fn.apply(this, args);
    };
  };
  for (const name of ['scrollIntoView', 'scrollTo', 'scrollBy']) wrap(Element.prototype, name);
  wrap(window, 'scrollTo');
  wrap(window, 'scrollBy');
  const vt = document.startViewTransition;
  if (typeof vt === 'function') {
    document.startViewTransition = function (...args) {
      m.vt++;
      return vt.apply(this, args);
    };
  }
}

/** 그 dialog ::backdrop 의 계산된 animation-duration(ms) */
async function backdropMs(page, selector) {
  const value = await page.$eval(selector, (el) => getComputedStyle(el, '::backdrop').animationDuration);
  const n = parseFloat(value);
  assert.ok(Number.isFinite(n), `${selector} ::backdrop animation-duration = ${value}`);
  return value.endsWith('ms') ? n : n * 1000;
}

let tmp;
let server;
let browser;

before(async () => {
  tmp = await mkdtemp(path.join(tmpdir(), 'wzh-reduced-'));
  const { curriculum } = await loadCurriculum(path.join(ROOT, 'textbook', 'content'));
  P1 = curriculum.projects.find((p) => p.id === 'p1');
  P1_ALL = prog(P1.days.map((d) => d.id));
  P1_BUT_LAST = prog(P1.days.slice(0, -1).map((d) => d.id));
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

async function open(hash, progress, { width = 1280, reducedMotion = 'reduce', ready = 'main h1' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion, locale: 'ko-KR', colorScheme: 'light' });
  await context.addInitScript(({ key, value }) => localStorage.setItem(key, value), { key: STORAGE_KEY, value: JSON.stringify(progress) });
  await context.addInitScript(motionRecorder);
  const page = await context.newPage();
  const errors = collectConsoleErrors(page);
  await page.goto(`${server.url}index.html${hash}`);
  await page.locator(ready).first().waitFor();
  return { context, page, errors };
}

async function go(page, hash, ready) {
  await page.evaluate((h) => {
    location.hash = h;
  }, hash);
  await page.locator(ready).first().waitFor();
}

/** 움직임 기록이 비었고 콘솔 오류가 없다 */
async function assertStill(page, errors, where) {
  const m = await page.evaluate(() => window.__motion);
  assert.deepEqual(m.animate, [], `${where}: Element.animate`);
  assert.deepEqual(m.smooth, [], `${where}: smooth scroll`);
  assert.equal(m.vt, 0, `${where}: view transitions`);
  assert.deepEqual(errors, [], where);
}

async function openAndClose(page, opener, dialog) {
  await opener();
  await page.locator(`${dialog}[open]`).waitFor();
  assert.ok((await backdropMs(page, dialog)) <= 0.01, `${dialog} backdrop`);
  await page.keyboard.press('Escape');
  await page.locator(`${dialog}:not([open])`).waitFor({ state: 'attached' });
  await page.waitForFunction((sel) => !document.querySelector(sel).open, dialog);
}

test('recorder sees motion when motion is allowed', TIMEOUT, async () => {
  const { context, page } = await open('#/', P1_FIRST_THREE, { reducedMotion: 'no-preference', ready: '[data-testid="quest-card"]' });
  try {
    await page.waitForFunction(() => window.__motion.animate.length > 0);
  } finally {
    await context.close();
  }
});

test('reduced motion: home, worlds and drawer run nothing', TIMEOUT, async () => {
  {
    const { context, page, errors } = await open('#/', P1_ALL, { ready: '[data-testid="quest-card"]' });
    try {
      await page.getByTestId('quest-card').hover();
      await page.locator('[data-testid="other-worlds"] .world-card').first().hover();
      await page.locator('[data-testid="other-worlds"] button.card-hit').first().click();
      await page.locator('.toast').first().waitFor();
      await assertStill(page, errors, 'home 1280');
    } finally {
      await context.close();
    }
  }
  {
    const { context, page, errors } = await open('#/', P1_ALL, { width: 375, ready: '[data-testid="quest-card"]' });
    try {
      await page.locator('[data-carousel="1"]').click();
      await page.locator('#menu-toggle').click();
      await page.locator('#drawer[open]').waitFor();
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.getElementById('drawer').open);
      await assertStill(page, errors, 'home 375');
    } finally {
      await context.close();
    }
  }
});

test('reduced motion: dialogs and their backdrops open and close at once', TIMEOUT, async () => {
  {
    const { context, page, errors } = await open('#/', P1_FIRST_THREE, { ready: '[data-testid="quest-card"]' });
    try {
      await openAndClose(page, () => page.keyboard.press('Control+k'), '#search-dialog');
      await go(page, '#/settings', '[data-testid="reset-button"]');
      await openAndClose(page, () => page.getByTestId('reset-button').click(), '#confirm-dialog');
      await go(page, '#/day/p1-d01', 'main a.term');
      await openAndClose(page, () => page.locator('main a.term').first().click(), '#term-drawer');
      await assertStill(page, errors, 'search, confirm, term');
    } finally {
      await context.close();
    }
  }
  {
    const { context, page, errors } = await open(`#/day/${P1.days.at(-1).id}`, P1_BUT_LAST, { ready: '[data-testid="complete-button"]' });
    try {
      await openAndClose(page, () => page.getByTestId('complete-button').click(), '#reward-dialog');
      await assertStill(page, errors, 'reward');
    } finally {
      await context.close();
    }
  }
  {
    const { context, page, errors } = await open('#/', P1_FIRST_THREE, { width: 375, ready: '[data-testid="quest-card"]' });
    try {
      await openAndClose(page, () => page.locator('#menu-toggle').click(), '#drawer');
      await assertStill(page, errors, 'drawer');
    } finally {
      await context.close();
    }
  }
});

test('reduced motion: day controls, figures and transitions skip motion', TIMEOUT, async () => {
  const { context, page, errors } = await open('#/', P1_FIRST_THREE, { ready: '[data-testid="quest-card"]' });
  try {
    await page.getByTestId('quest-card').locator('.btn-primary').click();
    await page.locator('.lesson-body h2').first().waitFor();
    await page.locator('.quest-log button').nth(2).click();

    await go(page, '#/day/p1-d05', '[data-testid="complete-button"]');
    await page.getByTestId('complete-button').click({ force: true }); // aria-disabled 버튼은 Playwright 가 기다리므로 바로 누른다
    await page.locator('#complete-reason.is-alert').waitFor();
    await page.locator('details.ts-entry > summary').first().click();
    await page.locator('main button[data-expand-all]').click();
    const check = page.locator('li.task input[data-check]').first();
    await check.click();
    await check.click();

    await go(page, '#/day/p1-d01', '.figure-step');
    const step = await page.locator('.figure-step').first().innerText();
    const [, n, total] = /단계 (\d+)\/(\d+)/.exec(step);
    assert.equal(n, total, `step figure starts at the last step: ${step}`);

    await go(page, '#/day/p1-d10', '.fig3d');
    await page.locator('.fig3d').scrollIntoViewIfNeeded();
    await page.locator('.fig3d[data-state="ready"]').waitFor({ timeout: 60_000 });
    const yaw = await page.evaluate(() => {
      const fig = document.querySelector('.fig3d');
      [...fig.closest('figure').querySelectorAll('.figure-views button')].find((b) => b.textContent === '오른쪽으로 →').click();
      return Number(fig.dataset.yaw);
    });
    assert.equal(yaw, Math.round(turnView(HOME_VIEW, -1).yaw));
    await assertStill(page, errors, 'day');
  } finally {
    await context.close();
  }
});
