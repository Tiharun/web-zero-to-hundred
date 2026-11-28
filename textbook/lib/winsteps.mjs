// Day 본문에서 학습자가 Windows에서 해야 하는 단계(명령·화면·오류 문구)를 뽑아 실기 점검표 초안을 만든다.
import { Marked } from 'marked';

export const COMMAND_LANGS = ['powershell', 'pwsh', 'ps1', 'ps'];

export const GUI_KEYWORDS = [
  'Win +', 'Windows 키', '시작 메뉴', 'Windows 설정', '파일 탐색기', '설치 프로그램', '마법사',
  'SmartScreen', 'UAC', '사용자 계정 컨트롤', '관리자 권한', 'Edge', 'F12', '개발자 도구',
  'Lighthouse', 'Network request blocking', '명령 팔레트', 'Ctrl+Shift+', '마우스 오른쪽',
];

const langOf = (token) => (token.lang ?? '').trim().split(/\s+/)[0].toLowerCase();
const isCommand = (token) => token.type === 'code' && COMMAND_LANGS.includes(langOf(token));
const isTextFence = (token) => token.type === 'code' && langOf(token) === 'text';
const foldPlus = (s) => s.replace(/\s*\+\s*/g, '+');
const KEYS = GUI_KEYWORDS.map(foldPlus);
const MENU_PATH = /→\s*\*\*[^*]+\*\*/;
const hasKeyword = (text) => MENU_PATH.test(text) || KEYS.some((k) => foldPlus(text).includes(k));
const newlines = (s) => s.split('\n').length - 1;
const RESULT_HINT = /성공|해결|나오면|나와요|보이면|보여요|생겨요/;
const ownText = (item) => item.tokens.filter((t) => t.type === 'paragraph' || t.type === 'text').map((t) => t.text).join('\n');

function nextBlock(tokens, i) {
  let j = i + 1;
  while (tokens[j]?.type === 'space') j++;
  return j;
}

export function extractWindowsSteps(markdown) {
  const tokens = new Marked().lexer(markdown.replace(/\r\n/g, '\n'));
  const steps = [];
  let section = '';
  let inFire = false;

  const commandStep = (list, i, line) => {
    const token = list[i];
    const j = nextBlock(list, i);
    const para = list[j]?.type === 'paragraph' ? list[j] : null;
    const items = list[j]?.type === 'list' ? list[j].items.map(ownText) : [];
    const step = items.find((t) => RESULT_HINT.test(t)) ?? items[0] ?? null;
    const after = para ? list[nextBlock(list, j)] : null;
    return {
      kind: 'command',
      line,
      section,
      text: token.text,
      expect: para ? para.text : step || null,
      output: after && isTextFence(after) ? after.text : null,
    };
  };

  const walk = (list, baseLine, inItem = false) => {
    let line = baseLine;
    list.forEach((token, i) => {
      if (token.type === 'heading') {
        section = token.text;
        if (token.depth === 2) inFire = token.text.includes('🧯');
      } else if (isCommand(token)) {
        steps.push(commandStep(list, i, line));
      } else if (inFire && isTextFence(token)) {
        steps.push({ kind: 'error', line, section, text: token.text, expect: null, output: null });
      } else if (!inItem && token.type === 'paragraph' && hasKeyword(token.text)) {
        steps.push({ kind: 'gui', line, section, text: token.text, expect: null, output: null });
      } else if (token.type === 'list') {
        let from = 0;
        for (const item of token.items) {
          const at = token.raw.indexOf(item.raw, from);
          const itemLine = line + newlines(token.raw.slice(0, at));
          from = at + item.raw.length;
          const own = ownText(item);
          if (hasKeyword(own)) steps.push({ kind: 'gui', line: itemLine, section, text: own, expect: null, output: null });
          walk(item.tokens, itemLine, true);
        }
      } else if (token.type === 'blockquote') {
        walk(token.tokens, line);
      }
      line += newlines(token.raw);
    });
  };

  walk(tokens, 1);
  return steps;
}

export function normalizeCommand(code) {
  return code
    .split('\n')
    .map((l) => l.trim().replace(/\s+/g, ' ').replace(/"[^"]*"/g, '"…"'))
    .filter((l) => l !== '')
    .join('\n');
}

export function mergeCommands(days) {
  const byKey = new Map();
  for (const { id, steps } of days) {
    for (const step of steps) {
      if (step.kind !== 'command') continue;
      const key = normalizeCommand(step.text);
      let m = byKey.get(key);
      if (!m) {
        m = { key, text: step.text, days: [], first: { id, line: step.line }, expects: [], outputs: [] };
        byKey.set(key, m);
      }
      if (!m.days.includes(id)) m.days.push(id);
      if (step.expect !== null && !m.expects.includes(step.expect)) m.expects.push(step.expect);
      if (step.output !== null && !m.outputs.includes(step.output)) m.outputs.push(step.output);
    }
  }
  return [...byKey.values()];
}

const cell = (s) => s.replace(/\|/g, '\\|').replace(/\n/g, '<br>');

function codeSpan(line) {
  const longest = Math.max(0, ...(line.match(/`+/g) ?? []).map((r) => r.length));
  if (longest === 0) return `\`${line}\``;
  const fence = '`'.repeat(longest + 1);
  return `${fence} ${line} ${fence}`;
}

const codeCell = (text) =>
  cell(
    text
      .split('\n')
      .filter((l) => l.trim() !== '')
      .map(codeSpan)
      .join('\n'),
  );

const ids = (prefix, n) => {
  const width = Math.max(2, String(n).length);
  return (i) => `${prefix}${String(i + 1).padStart(width, '0')}`;
};

function table(head, rows) {
  if (rows.length === 0) return ['없음'];
  return [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)];
}

export function renderChecklist({ project, days }) {
  const missing = days.filter((d) => d.missing).map((d) => d.id);
  const present = days.filter((d) => !d.missing);
  const located = (kind) => present.flatMap((d) => d.steps.filter((s) => s.kind === kind).map((s) => ({ ...s, at: `${d.id}:${s.line}` })));

  const commands = mergeCommands(present);
  const gui = located('gui');
  const errors = located('error');
  const cId = ids('W-C', commands.length);
  const gId = ids('W-G', gui.length);
  const eId = ids('W-E', errors.length);

  const said = (m) => [...m.expects.map(cell), ...m.outputs.map(codeCell)].join('<br>') || '—';
  const where = (m) => [`${m.first.id}:${m.first.line}`, ...m.days.filter((d) => d !== m.first.id)].join(', ');

  return [
    `# ${project.title} Windows 실기 점검표 (자동 추출 초안)`,
    '',
    `- 원본: \`textbook/content/${project.id}/day-NN.md\``,
    `- 만든 명령: \`npm run winsteps -- --project ${project.id}\``,
    `- 본문 없음: ${missing.length ? missing.join(', ') : '없음'}`,
    '',
    '## 1. 명령 (W-C)',
    '',
    ...table(['id', '명령', '나오는 Day', '본문이 말하는 결과', '결과'], commands.map((m, i) => [cId(i), codeCell(m.text), where(m), said(m), '미확인'])),
    '',
    '## 2. 화면·메뉴 후보 (W-G)',
    '',
    ...table(['id', '위치', '섹션', '문장', '결과'], gui.map((s, i) => [gId(i), s.at, cell(s.section), cell(s.text), '미확인'])),
    '',
    '## 3. 오류 문구 (W-E)',
    '',
    ...table(['id', '위치', '증상', '문구', '결과'], errors.map((s, i) => [eId(i), s.at, cell(s.section), codeCell(s.text), '미확인'])),
    '',
  ].join('\n');
}
