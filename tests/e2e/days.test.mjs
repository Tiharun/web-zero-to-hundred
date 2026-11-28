// 쓴 Day 전수 e2e: 본문 파일이 있는 모든 Day 를 한 탭에서 차례로 열고, 새 디자인 틀과 조작 부품이 동작하는지 본다.
// 1280px 다크(동작 허용)와 375px 라이트(동작 줄이기) 두 설정. 그림(3D 포함)을 연달아 열고 떠나도 콘솔 오류 0, WebGL 캔버스는 하나 이하.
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
import { writtenDayIds } from '../helpers/days.mjs';
import { startStaticServer } from '../helpers/static-server.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const CONTENT = path.join(ROOT, 'textbook', 'content');
const CONFIGS = [
  { width: 1280, theme: 'dark', reducedMotion: 'no-preference' },
  { width: 375, theme: 'light', reducedMotion: 'reduce' },
];

let tmp;
let server;
let browser;
let curriculum;
let dayIds;

before(async () => {
  ({ curriculum } = await loadCurriculum(CONTENT));
  dayIds = await writtenDayIds(CONTENT, curriculum);
  tmp = await mkdtemp(path.join(tmpdir(), 'wzh-days-'));
  const r = await build({ contentDir: CONTENT, allowMissing: true });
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

/** 열린 Day 하나: 새 디자인 표지를 보고, 정답·증상·체크리스트·그림을 조작한다. 찾은 문제 문장을 돌려준다. tally 에 조작한 수를 더한다 */
async function checkDay(page, width, tally) {
  const look = await page.evaluate((wide) => {
    const out = [];
    const lesson = document.querySelector('main .lesson');
    if (!document.querySelector('.lesson-head .lesson-num')?.checkVisibility()) out.push('Day 번호(.lesson-num)가 보이지 않음');
    const log = lesson.querySelector(wide ? '.quest-log' : '.quest-mini');
    const sections = lesson.querySelectorAll('.lesson-body h2').length;
    if (!log) out.push(`${wide ? '.quest-log' : '.quest-mini'} 없음`);
    else if (log.querySelectorAll('.quest-list li').length !== sections) out.push(`퀘스트 로그 단계 ${log.querySelectorAll('.quest-list li').length}, h2 ${sections}`);
    for (const sel of ['.completion', '.day-nav']) if (!lesson.querySelector(sel)) out.push(`${sel} 없음`);
    if (document.querySelector('.day-outline')) out.push('옛 .day-outline 이 남음');
    return out;
  }, width >= 1280);

  const { out: operated, answers, symptoms, checks } = await page.evaluate(() => {
    const out = [];
    for (const d of document.querySelectorAll('main details.answer')) {
      d.querySelector(':scope > summary').click();
      d.previousElementSibling?.querySelector('[data-testid="answer-gate-confirm"]')?.click();
      if (!d.open) out.push(`정답 ${d.dataset.answer} 이 열리지 않음`);
    }
    for (const d of document.querySelectorAll('main details.ts-entry')) {
      if (!d.open) d.querySelector(':scope > summary').click();
      if (!d.open) out.push(`증상 ${d.id} 이 열리지 않음`);
    }
    const box = document.querySelector('main li.task input[data-check]');
    if (box) {
      const was = box.checked;
      box.click();
      if (box.checked === was) out.push('체크리스트 칸이 바뀌지 않음');
      box.click();
      if (box.checked !== was) out.push('체크리스트 칸이 원래대로 돌아오지 않음');
    }
    return { out, answers: document.querySelectorAll('main details.answer[open]').length, symptoms: document.querySelectorAll('main details.ts-entry[open]').length, checks: box ? 1 : 0 };
  });
  tally.answers += answers;
  tally.symptoms += symptoms;
  tally.checks += checks;

  await page.evaluate(async () => {
    const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
    for (let i = 0; i < 200 && scrollY + innerHeight < document.documentElement.scrollHeight - 1; i++) {
      scrollBy(0, innerHeight);
      await frame();
      await frame();
    }
  });
  const fig3d = page.locator('main .fig3d');
  if ((await fig3d.count()) > 0) {
    await fig3d.scrollIntoViewIfNeeded();
    await page.locator('main .fig3d[data-state="ready"], main .fig3d[data-state="static"]').waitFor({ timeout: 30_000 });
    tally.fig3d++;
  }
  const next = page.locator('main .figure-next');
  if ((await next.count()) > 0) {
    await next.first().click();
    tally.steps++;
  }

  const after = await page.evaluate(() => {
    const out = [];
    const fallback = document.querySelectorAll('main figure.figure.is-fallback').length;
    if (fallback) out.push(`대체 설명으로 바뀐 그림 ${fallback}개`);
    const canvases = document.querySelectorAll('canvas').length;
    if (canvases > 1) out.push(`canvas ${canvases}개`);
    if (document.documentElement.scrollWidth > innerWidth) out.push(`가로 스크롤 ${document.documentElement.scrollWidth} > ${innerWidth}`);
    return out;
  });
  return [...look, ...operated, ...after];
}

test('every written day opens in the new design and its controls work', { timeout: 600_000 }, async () => {
  assert.ok(dayIds.length >= 50, `쓴 Day ${dayIds.length}개`);
  const completed = Object.fromEntries(curriculum.projects.flatMap((p) => p.days.map((d) => [d.id, '2026-01-01T00:00:00.000Z'])));
  const problems = [];
  const seen = [];
  const tally = { answers: 0, symptoms: 0, checks: 0, fig3d: 0, steps: 0 };
  for (const { width, theme, reducedMotion } of CONFIGS) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion, locale: 'ko-KR', colorScheme: theme });
    await context.addInitScript(({ key, value }) => localStorage.setItem(key, value), {
      key: STORAGE_KEY,
      value: JSON.stringify({ version: 1, completed, checks: {}, lastDay: null, theme }),
    });
    const page = await context.newPage();
    const errors = collectConsoleErrors(page);
    await page.goto(`${server.url}index.html#/`);
    await page.locator('main h1').first().waitFor();
    let count = 0;
    try {
      for (const id of dayIds) {
        errors.length = 0;
        await page.evaluate((h) => {
          location.hash = h;
        }, `#/day/${id}`);
        await page.locator(`main .lesson[data-day-id="${id}"] .lesson-body h2`).first().waitFor();
        await page.evaluate(() => document.fonts.ready.then(() => true));
        const found = await checkDay(page, width, tally);
        for (const e of errors) found.push(`콘솔 오류: ${e}`);
        for (const p of found) problems.push(`${width} ${id}: ${p}`);
        count++;
      }
    } finally {
      await context.close();
    }
    seen.push(`${width} ${theme} ${count}개`);
  }
  console.log(`days: ${seen.join(', ')}, 문제 ${problems.length}, 연 정답 ${tally.answers}, 연 증상 ${tally.symptoms}, 체크 칸 ${tally.checks}, 3D ${tally.fig3d}, 단계 그림 ${tally.steps}`);
  assert.deepEqual(problems, []);
  assert.deepEqual(seen, CONFIGS.map((c) => `${c.width} ${c.theme} ${dayIds.length}개`));
});
