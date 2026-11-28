import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COMMAND_LANGS,
  GUI_KEYWORDS,
  extractWindowsSteps,
  normalizeCommand,
  mergeCommands,
  renderChecklist,
} from '../../textbook/lib/winsteps.mjs';

const TEXTBOOK = fileURLToPath(new URL('../../textbook', import.meta.url));
const FIXTURE = fileURLToPath(new URL('../fixtures/content', import.meta.url));
const F = '```';

const COMMAND_MD = [
  '## 🛠️ 따라하기',
  '',
  `${F}powershell`,
  'git --version',
  F,
  '',
  '예상 출력(숫자는 달라도 돼요):',
  '',
  `${F}text`,
  'git version 2.56.0.windows.4',
  F,
  '',
].join('\n');

const ofKind = (steps, kind) => steps.filter((s) => s.kind === kind);

test('command step keeps the expected sentence and output block', () => {
  assert.deepEqual(extractWindowsSteps(COMMAND_MD), [
    {
      kind: 'command',
      line: 3,
      section: '🛠️ 따라하기',
      text: 'git --version',
      expect: '예상 출력(숫자는 달라도 돼요):',
      output: 'git version 2.56.0.windows.4',
    },
  ]);
});

test('finds command blocks nested in list items and tilde fences', () => {
  const md = [
    '1. 첫 단계예요.',
    '2. 둘째 단계예요.',
    '',
    '   아래를 입력해요.',
    `   ${F}powershell`,
    '   cd C:\\dev',
    `   ${F}`,
    '',
    '끝이에요.',
    '~~~powershell',
    'ls',
    '~~~',
    '',
  ].join('\n');
  const commands = ofKind(extractWindowsSteps(md), 'command');
  assert.deepEqual(commands.map((s) => s.line), [5, 10]);
  assert.deepEqual(commands.map((s) => s.text), ['cd C:\\dev', 'ls']);
});

test('matches PowerShell fence aliases case-insensitively', () => {
  const md = ['PowerShell', 'pwsh', 'ps1', 'ps', 'bash', 'text']
    .map((lang, i) => `${F}${lang}\necho ${i}\n${F}\n\n문장 ${i}\n`)
    .join('\n');
  const commands = ofKind(extractWindowsSteps(md), 'command');
  assert.deepEqual(commands.map((s) => s.text), ['echo 0', 'echo 1', 'echo 2', 'echo 3']);
  assert.deepEqual(COMMAND_LANGS, ['powershell', 'pwsh', 'ps1', 'ps']);
});

test('command followed by the next numbered step takes that step as its expectation', () => {
  const md = `1. 터미널을 열어요.\n\n${F}powershell\ngit config --global core.editor "code --wait"\n${F}\n\n3. 아무것도 나오지 않으면 성공이에요.\n4. 다음으로 가요.\n`;
  const [cmd] = ofKind(extractWindowsSteps(md), 'command');
  assert.equal(cmd.expect, '아무것도 나오지 않으면 성공이에요.');
  assert.equal(cmd.output, null);
});

test('a follow-up action step is skipped for the step that states the result', () => {
  const md = `1. 아래 두 줄을 입력해요.\n\n${F}powershell\ngit config --global user.name "달빛곰"\n${F}\n\n2. 다시 \`git commit\`을 입력해요.\n3. \`[main (root-commit) …]\` 줄이 나오면 해결된 거예요.\n`;
  const [cmd] = ofKind(extractWindowsSteps(md), 'command');
  assert.equal(cmd.expect, '`[main (root-commit) …]` 줄이 나오면 해결된 거예요.');
});

test('command at end of file or before another block has no expectation', () => {
  const atEnd = extractWindowsSteps(`문장\n\n${F}powershell\ngit status\n${F}`);
  const beforeBlock = extractWindowsSteps(`${F}powershell\ngit log\n${F}\n\n${F}text\ncommit 1\n${F}\n`);
  for (const steps of [atEnd, beforeBlock]) {
    const [cmd] = ofKind(steps, 'command');
    assert.equal(cmd.expect, null);
    assert.equal(cmd.output, null);
  }
});

test('text fence is an error step only under the 🧯 section', () => {
  const md = [
    '## ✅ 정답',
    '',
    `${F}text`,
    '정답 출력',
    F,
    '',
    '## 🧯 자주 막히는 곳',
    '',
    '### git이 안 돼요',
    '',
    `${F}text`,
    "git : 'git' 용어가 cmdlet, 함수, 스크립트 파일 또는 실행할 수 있는 프로그램 이름으로 인식되지 않습니다.",
    F,
    '',
    '## 📝 오늘의 체크리스트',
    '',
    `${F}text`,
    '체크리스트 출력',
    F,
    '',
  ].join('\n');
  const errors = ofKind(extractWindowsSteps(md), 'error');
  assert.equal(errors.length, 1);
  assert.equal(errors[0].section, 'git이 안 돼요');
  assert.equal(errors[0].line, 11);
  assert.match(errors[0].text, /cmdlet/);
});

test('gui step for a list item that names a Windows screen', () => {
  const md = '- SmartScreen 창에서 **추가 정보**를 눌러요.\n\n파일을 저장해요.\n';
  const steps = extractWindowsSteps(md);
  assert.equal(steps.length, 1);
  assert.equal(steps[0].kind, 'gui');
  assert.equal(steps[0].line, 1);
  assert.match(steps[0].text, /SmartScreen/);
  assert.ok(GUI_KEYWORDS.includes('SmartScreen'));
  assert.equal(steps[0].expect, null);
  assert.equal(steps[0].output, null);
});

test('gui keywords match shortcuts written with spaces around plus', () => {
  const steps = extractWindowsSteps('`Ctrl + Shift + G`를 눌러 소스 제어를 열어요.\n\n`Win + R`을 눌러요.\n\n1 + 1은 2예요.\n');
  assert.deepEqual(steps.map((s) => [s.kind, s.line]), [['gui', 1], ['gui', 3]]);
});

test('gui step for a bold menu path', () => {
  const steps = extractWindowsSteps('GitHub 오른쪽 위 프로필 → **Settings** → **Emails**를 열어요.\n\n요청 → 응답 순서예요.\n');
  assert.deepEqual(steps.map((s) => [s.kind, s.line]), [['gui', 1]]);
});

test('CRLF input gives the same steps and line numbers', () => {
  assert.deepEqual(extractWindowsSteps(COMMAND_MD.replace(/\n/g, '\r\n')), extractWindowsSteps(COMMAND_MD));
});

test('normalizeCommand folds whitespace and quoted text', () => {
  assert.equal(normalizeCommand('  git commit -m "Day 11: Flexbox"  \n\n  git   push '), 'git commit -m "…"\ngit push');
});

test('mergeCommands groups days that differ only in quoted text', () => {
  const step = (text, line, output = null) => ({ kind: 'command', line, section: '', text, expect: null, output });
  const merged = mergeCommands([
    { id: 'p1-d11', steps: [step('git commit -m "Day 11"', 10, '[main a1] Day 11')] },
    { id: 'p1-d12', steps: [step('git commit -m "Day 12"', 20), step('git push', 22)] },
  ]);
  assert.equal(merged.length, 2);
  assert.deepEqual(merged[0], {
    key: 'git commit -m "…"',
    text: 'git commit -m "Day 11"',
    days: ['p1-d11', 'p1-d12'],
    first: { id: 'p1-d11', line: 10 },
    expects: [],
    outputs: ['[main a1] Day 11'],
  });
  assert.equal(merged[1].key, 'git push');
});

const cells = (row) => row.replace(/\\\|/g, '').split('|').length;

test('renderChecklist escapes table cells and backticks', () => {
  const step = (text, line) => ({ kind: 'command', line, section: '', text, expect: null, output: null });
  const md = renderChecklist({
    project: { id: 'p1', title: '크리에이터 홈페이지' },
    days: [
      {
        id: 'p1-d03',
        title: 'Day 3',
        steps: [step('Get-Content a.txt | Select-Object -First 1', 5), step('Get-ChildItem `\n  -Recurse', 9)],
      },
    ],
  });
  assert.match(md, /\\\|/);
  const lines = md.split('\n');
  const head = lines.find((l) => l.startsWith('| id | 명령 |'));
  const twoLine = lines.find((l) => l.includes('-Recurse'));
  assert.match(twoLine, /<br>/);
  assert.ok(twoLine.includes('`` Get-ChildItem ` ``'));
  for (const row of lines.filter((l) => l.startsWith('| W-C'))) assert.equal(cells(row), cells(head));
});

test('renderChecklist lists missing days and empty sections', () => {
  const md = renderChecklist({
    project: { id: 'p9', title: '테스트' },
    days: [
      { id: 'p9-d01', title: '하나', steps: [] },
      { id: 'p9-d02', title: '둘', missing: true },
    ],
  });
  assert.match(md, /^# 테스트 Windows 실기 점검표 \(자동 추출 초안\)/);
  assert.match(md, /본문 없음: p9-d02/);
  assert.equal(md.match(/^없음$/gm)?.length, 3);
  assert.equal(md.match(/미확인/g), null);
});

const tmp = mkdtempSync(path.join(tmpdir(), 'wzh-winsteps-'));
after(() => rmSync(tmp, { recursive: true, force: true }));

test('cli skips missing day files and lists them', () => {
  cpSync(FIXTURE, tmp, { recursive: true });
  appendFileSync(path.join(tmp, 'fa', 'day-01.md'), `\n${F}powershell\ngit --version\n${F}\n`);
  rmSync(path.join(tmp, 'fa', 'day-02.md'));
  const run = (...args) => spawnSync(process.execPath, ['winsteps.mjs', ...args], { cwd: TEXTBOOK, encoding: 'utf8' });

  const ok = run('--project', 'fa', '--content', tmp);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /W-C01/);
  assert.match(ok.stdout, /본문 없음: fa-d02/);
  assert.match(ok.stderr, /본문 없음 1개/);

  const bad = run('--project', 'nope', '--content', tmp);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /프로젝트 없음: nope/);
});
