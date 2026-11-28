import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lintDay, normalizeTitle } from '../../textbook/lib/daylint.mjs';
import { dayFixture } from '../helpers/day-fixture.mjs';

const SYMPTOMS = ['증상 A', '증상 B', '증상 C'];
const ctxFor = (over = {}) => ({
  id: 'p2-d11',
  minutes: 100,
  prevId: 'p2-d10',
  nextId: 'p2-d12',
  collection: SYMPTOMS.map((title) => ({ title, day: 'p2-d11' })),
  ...over,
});
const base = dayFixture();
const lineOf = (src, needle) => src.split('\n').findIndex((l) => l.includes(needle)) + 1;
const swap = (src, from, to) => {
  assert.ok(src.includes(from), `fixture has ${from}`);
  return src.replace(from, to);
};
const rules = (findings) => findings.map((f) => f.rule);
const only = (findings, rule) => {
  assert.deepEqual([...new Set(rules(findings))], [rule], JSON.stringify(findings));
  return findings;
};

test('a conforming day has no findings', () => {
  assert.deepEqual(lintDay(base, ctxFor()), []);
});

test('time-total: header minutes differ from curriculum', () => {
  const f = only(lintDay(base, ctxFor({ minutes: 90 })), 'time-total');
  assert.equal(f.length, 1);
  assert.equal(f[0].level, 'error');
  assert.equal(f[0].line, lineOf(base, '**예상 시간'));
});

test('time-parts: breakdown does not add up', () => {
  const src = swap(base, '정리 7분', '정리 8분');
  assert.equal(only(lintDay(src, ctxFor()), 'time-parts').length, 1);
});

test('time-steps: step minutes do not add up to the follow-along part', () => {
  const src = swap(base, '(27분)', '(28분)');
  assert.equal(only(lintDay(src, ctxFor()), 'time-steps').length, 1);
});

test('time-steps: a skipped step number is an error', () => {
  const src = swap(base, '### 2단계 ·', '### 3단계 ·');
  assert.equal(only(lintDay(src, ctxFor()), 'time-steps').length, 1);
});

test('time-tasks: task minutes do not add up to the task part', () => {
  const src = swap(base, '쉬움 ⭐, 10분', '쉬움 ⭐, 11분');
  assert.equal(only(lintDay(src, ctxFor()), 'time-tasks').length, 1);
});

test('task-count: zero or four tasks', () => {
  const none = base
    .replace(/### 과제 1[^\n]*\n\n- 조건\n\n/, '')
    .replace(/### 과제 2[^\n]*\n\n- 조건\n\n/, '')
    .replace(/:::answer 과제 [12][^\n]*\n답이에요.\n:::\n\n/g, '')
    .replace('과제 18분', '과제 0분')
    .replace('따라하기 55분', '따라하기 73분')
    .replace('(27분)', '(45분)');
  assert.ok(rules(lintDay(none, ctxFor())).includes('task-count'));
  assert.equal(lintDay(none, ctxFor()).filter((f) => f.rule === 'task-count').length, 1);

  const extra = ['### 과제 3 · 셋 (쉬움 ⭐, 0분)', '', '- 조건', '', '### 과제 4 · 넷 (쉬움 ⭐, 0분)', '', '- 조건', ''].join('\n');
  const answers = [':::answer 과제 3 정답 · 셋', '답.', ':::', '', ':::answer 과제 4 정답 · 넷', '답.', ':::', ''].join('\n');
  const four = swap(swap(base, '## ✅ 정답', `${extra}\n## ✅ 정답`), ':::answer 오늘 끝', `${answers}\n:::answer 오늘 끝`);
  const f = only(lintDay(four, ctxFor()), 'task-count');
  assert.equal(f.length, 1);
});

test('step-success: a step without :::success', () => {
  const src = swap(base, '파일을 저장해요.\n\n:::success\n저장됐어요.\n:::', '파일을 저장해요.');
  const f = only(lintDay(src, ctxFor()), 'step-success');
  assert.equal(f.length, 1);
  assert.equal(f[0].line, lineOf(src, '### 2단계'));
});

test('answer-tasks and answer-final', () => {
  const missing = swap(base, ':::answer 과제 2 정답 · 둘째 정답\n답이에요.\n:::\n\n', '');
  assert.equal(only(lintDay(missing, ctxFor()), 'answer-tasks').length, 1);
  const renamed = swap(base, ':::answer 오늘 끝 상태 전체 코드', ':::answer 전체 코드');
  assert.equal(only(lintDay(renamed, ctxFor()), 'answer-final').length, 1);
});

test('symptom-count: two or seven symptoms', () => {
  const two = ['증상 A', '증상 B'];
  const f2 = lintDay(dayFixture({ symptoms: two }), ctxFor({ collection: two.map((title) => ({ title, day: 'p2-d11' })) }));
  assert.equal(only(f2, 'symptom-count').length, 1);
  const seven = ['1', '2', '3', '4', '5', '6', '7'].map((n) => `증상 ${n}`);
  const f7 = lintDay(dayFixture({ symptoms: seven }), ctxFor({ collection: seven.map((title) => ({ title, day: 'p2-d11' })) }));
  assert.equal(only(f7, 'symptom-count').length, 1);
});

test('symptom-ref: quoted title must exist, ordinal must be in range', () => {
  const bad = swap(base, '터미널에서 명령을 쳐요.', '안 되면 아래 🧯의 "없는 제목" 항목을 보세요.');
  const f = only(lintDay(bad, ctxFor()), 'symptom-ref');
  assert.equal(f.length, 1);
  assert.equal(f[0].line, lineOf(bad, '없는 제목'));

  const second = swap(base, '터미널에서 명령을 쳐요.', '안 되면 아래 🧯의 두 번째 항목을 보세요.');
  assert.deepEqual(lintDay(second, ctxFor()), []);
  const fourth = swap(base, '터미널에서 명령을 쳐요.', '안 되면 아래 🧯의 네 번째 항목을 보세요.');
  assert.equal(only(lintDay(fourth, ctxFor()), 'symptom-ref').length, 1);
  const plain = swap(base, '터미널에서 명령을 쳐요.', '안 되면 아래 🧯 자주 막히는 곳을 보세요.');
  assert.deepEqual(lintDay(plain, ctxFor()), []);
});

test('symptom-collection: a different title in the collection is a check with the day titles', () => {
  const collection = [{ title: '전혀 다른 문장', day: 'p2-d11' }, { title: '증상 B', day: 'p2-d11' }, { title: '증상 C', day: 'p2-d11' }, { title: '증상 A', day: 'p2-d12' }];
  const f = only(lintDay(base, ctxFor({ collection })), 'symptom-collection');
  assert.equal(f.length, 1);
  assert.equal(f[0].level, 'check');
  assert.match(f[0].message, /전혀 다른 문장/);
  assert.match(f[0].message, /증상 B/);
  assert.doesNotMatch(f[0].message, /p2-d12/);

  const src = dayFixture({ symptoms: ['`warning CS8602: Dereference.`', '증상 B', '증상 C'] });
  const loose = [{ title: 'warning CS8602: dereference', day: 'p2-d11' }, { title: '증상 B', day: 'p2-d11' }, { title: '증상 C', day: 'p2-d11' }];
  assert.deepEqual(lintDay(src, ctxFor({ collection: loose })), []);
});

test('checklist-size: four or nine items', () => {
  const four = swap(base, '- [ ] 다섯\n', '');
  assert.equal(only(lintDay(four, ctxFor()), 'checklist-size').length, 1);
  const nine = swap(base, '- [ ] 다섯\n', '- [ ] 다섯\n- [ ] 6\n- [ ] 7\n- [ ] 8\n- [ ] 9\n');
  assert.equal(only(lintDay(nine, ctxFor()), 'checklist-size').length, 1);
});

test('next-preview and start-link: wrong ids', () => {
  const next = swap(base, '(#/day/p2-d12)', '(#/day/p2-d13)');
  assert.equal(only(lintDay(next, ctxFor()), 'next-preview').length, 1);
  const start = swap(base, '(#/day/p2-d10)', '(#/day/p2-d09)');
  assert.equal(only(lintDay(start, ctxFor()), 'start-link').length, 1);
});

test('next-preview: the preview must be the last non-empty line', () => {
  const src = base + '\n덧붙인 문장\n';
  assert.equal(only(lintDay(src, ctxFor()), 'next-preview').length, 1);
});

test('CRLF source gives the same findings and line numbers', () => {
  const broken = swap(swap(base, '정리 7분', '정리 8분'), '- [ ] 다섯\n', '');
  const lf = lintDay(broken, ctxFor());
  assert.ok(lf.length >= 2);
  assert.deepEqual(lintDay(broken.replace(/\n/g, '\r\n'), ctxFor()), lf);
});

test('ignores headings and markers inside code fences', () => {
  const fence = ['```text', '### 9단계 · 가짜 (99분)', ':::success', '아래 🧯의 "가짜" 항목', '### 과제 9 · 가짜 (쉬움 ⭐, 99분)', '- [ ] 가짜', '```'].join('\n');
  const src = swap(swap(swap(base, '터미널에서 명령을 쳐요.', fence), '모아 보기는', `${fence}\n\n모아 보기는`), '- [ ] 다섯\n', `- [ ] 다섯\n\n${fence}\n`);
  assert.deepEqual(lintDay(src, ctxFor()), []);
});

test('quoted reference with ellipsis and backticks matches a symptom heading', () => {
  const title = '응답이 `Error: getaddrinfo ENOTFOUND my-site.github.io`이거나 아무것도 안 와요';
  const src = swap(
    dayFixture({ symptoms: [title, '증상 B', '증상 C'] }),
    '터미널에서 명령을 쳐요.',
    '없으면 아래 🧯의 "응답이 `Error: getaddrinfo ENOTFOUND …`이거나 아무것도 안 와요" 항목처럼 해요.',
  );
  const collection = [title, '증상 B', '증상 C'].map((t) => ({ title: t, day: 'p2-d11' }));
  assert.deepEqual(lintDay(src, ctxFor({ collection })), []);
});

test('missing or malformed time line is an error, not a crash', () => {
  const gone = base.replace(/\*\*예상 시간[^\n]*\n/, '');
  const f1 = lintDay(gone, ctxFor());
  assert.ok(f1.some((f) => f.rule === 'time-total' && f.level === 'error'));
  const typo = swap(base, '개념 이해 20분', '개념이해 20분');
  const f2 = only(lintDay(typo, ctxFor()), 'time-parts');
  assert.equal(f2.length, 1);
});

test('first and last day skip the link rules', () => {
  const src = dayFixture({ prevId: null, nextId: null });
  assert.deepEqual(lintDay(src, ctxFor({ prevId: null, nextId: null })), []);
});

test('findings are sorted by line', () => {
  const src = swap(swap(base, '- [ ] 다섯\n', ''), '정리 7분', '정리 8분');
  const lines = lintDay(src, ctxFor()).map((f) => f.line);
  assert.deepEqual(lines, [...lines].sort((a, b) => a - b));
});

test('normalizeTitle folds backticks, quotes, final period and ASCII case', () => {
  assert.equal(normalizeTitle('`warning CS8602: Dereference.`'), normalizeTitle('warning CS8602: dereference'));
  assert.equal(normalizeTitle('“Windows 보안 경고”  창이 떠요'), normalizeTitle('Windows 보안 경고 창이 떠요'));
});
