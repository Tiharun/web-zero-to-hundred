import { fenceMask, normalizeSource } from './markdown.mjs';

export const RULES = Object.freeze([
  'time-total',
  'time-parts',
  'time-steps',
  'time-tasks',
  'task-count',
  'step-success',
  'answer-tasks',
  'answer-final',
  'symptom-count',
  'symptom-ref',
  'symptom-collection',
  'checklist-size',
  'next-preview',
  'start-link',
]);

const SECTIONS = {
  goal: '🎯 오늘의 목표',
  concept: '📖 개념 이해',
  follow: '🛠 따라하기',
  tasks: '✍ 과제',
  answers: '✅ 정답',
  symptoms: '🧯 자주 막히는 곳',
  checklist: '📝 오늘의 체크리스트',
  more: '📚 더 알아보기',
};
const PARTS = ['개념 이해', '따라하기', '과제', '정리'];
const ORDINALS = { 첫: 1, '첫 번째': 1, '두 번째': 2, '세 번째': 3, '네 번째': 4, '다섯 번째': 5, '여섯 번째': 6 };
const FINAL_ANSWER = '오늘 끝 상태 전체 코드';

const H2 = /^##[ \t]+(.*?)[ \t]*$/;
const H3 = /^###[ \t]+(.*?)[ \t]*$/;
const TIME_LINE = /^\*\*예상 시간:\s*(\d+)분\*\*(.*)$/;
const STEP = /^(\d+)단계\s*·.*\((\d+)분\)$/;
const STEP_HEAD = /^(\d+)단계(?:\s|·|$)/;
const TASK = /^과제\s+(\d+)\s*·.*?(\d+)분\)$/;
const TASK_HEAD = /^과제\s+(\d+)(?:\s|·|$)/;
const ANSWER = /^:::answer[ \t]+(.*?)[ \t]*$/;
const SUCCESS = /^:::success[ \t]*$/;
const CHECK_ITEM = /^- \[[ xX]\] /;
const REF = /아래 🧯(?: 자주 막히는 곳)?(의)?(?:\s*(?:["“]([^"”]*)["”]|(첫 번째|첫|두 번째|세 번째|네 번째|다섯 번째|여섯 번째) 항목))?/g;
const PREVIEW = '➡ **다음 Day 예고:**';

const stripVs = (s) => s.replace(/️/g, '').trim();

export function normalizeTitle(s) {
  return String(s)
    .normalize('NFC')
    .replace(/[`*"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.+$/, '')
    .trim()
    .replace(/[A-Z]/g, (c) => c.toLowerCase());
}

function splitSections(lines, mask) {
  const sections = {};
  const order = [];
  lines.forEach((line, i) => {
    if (mask[i]) return;
    const m = H2.exec(line);
    if (!m) return;
    const name = stripVs(m[1]);
    const key = Object.keys(SECTIONS).find((k) => SECTIONS[k] === name) ?? null;
    order.push({ key, start: i });
  });
  order.forEach((s, n) => {
    const end = n + 1 < order.length ? order[n + 1].start : lines.length;
    if (s.key && !sections[s.key]) sections[s.key] = { start: s.start, end };
  });
  return sections;
}

function* rangeLines(lines, mask, sec) {
  if (!sec) return;
  for (let i = sec.start + 1; i < sec.end; i++) if (!mask[i]) yield [i, lines[i]];
}

function headings(lines, mask, sec) {
  const out = [];
  for (const [i, line] of rangeLines(lines, mask, sec)) {
    const m = H3.exec(line);
    if (m) out.push({ i, title: m[1] });
  }
  return out;
}

export function lintDay(src, ctx) {
  const lines = normalizeSource(src).split('\n');
  const mask = fenceMask(lines);
  const sec = splitSections(lines, mask);
  const findings = [];
  const add = (rule, level, i, message) => findings.push({ rule, level, line: i + 1, message });
  const head = (key) => sec[key]?.start ?? 0;

  const timeLines = [];
  lines.forEach((line, i) => {
    if (mask[i]) return;
    const m = TIME_LINE.exec(line);
    if (m) timeLines.push({ i, total: Number(m[1]), rest: m[2] });
  });
  let parts = null;
  if (timeLines.length !== 1) {
    add('time-total', 'error', timeLines[1]?.i ?? head('goal'), `**예상 시간: N분** 줄이 ${timeLines.length}개예요. 한 번만 써 주세요.`);
  } else {
    const t = timeLines[0];
    if (t.total !== ctx.minutes) add('time-total', 'error', t.i, `예상 시간 ${t.total}분이 curriculum.json의 ${ctx.minutes}분과 달라요.`);
    const found = PARTS.map((name) => new RegExp(`${name}\\s+(\\d+)분`).exec(t.rest));
    const absent = PARTS.filter((_, k) => !found[k]);
    if (absent.length) {
      add('time-parts', 'error', t.i, `시간 내역에 ${absent.join(', ')}이(가) 없어요. "(개념 이해 a분 · 따라하기 b분 · 과제 c분 · 정리 d분)" 모양으로 써 주세요.`);
    } else {
      parts = found.map((m) => Number(m[1]));
      const sum = parts.reduce((a, b) => a + b, 0);
      if (sum !== t.total) add('time-parts', 'error', t.i, `시간 내역의 합 ${sum}분이 예상 시간 ${t.total}분과 달라요.`);
    }
  }

  const steps = headings(lines, mask, sec.follow)
    .map((h, n, all) => ({ ...h, end: all[n + 1]?.i ?? sec.follow.end }))
    .filter((h) => STEP_HEAD.test(h.title));
  let stepSum = 0;
  steps.forEach((s, n) => {
    const m = STEP.exec(s.title);
    const num = Number(STEP_HEAD.exec(s.title)[1]);
    if (num !== n + 1) add('time-steps', 'error', s.i, `단계 번호가 ${n + 1}이어야 하는데 ${num}이에요. 1단계부터 빠짐없이 이어 주세요.`);
    if (!m) add('time-steps', 'error', s.i, '단계 제목 끝에 "(M분)"이 없어요.');
    else stepSum += Number(m[2]);
    let ok = false;
    for (let i = s.i + 1; i < s.end; i++) if (!mask[i] && SUCCESS.test(lines[i])) ok = true;
    if (!ok) add('step-success', 'error', s.i, '이 단계에 :::success(이렇게 보이면 성공)가 없어요.');
  });
  if (parts && stepSum !== parts[1]) add('time-steps', 'error', head('follow'), `단계 시간의 합 ${stepSum}분이 따라하기 ${parts[1]}분과 달라요.`);

  const tasks = headings(lines, mask, sec.tasks).filter((h) => TASK_HEAD.test(h.title));
  let taskSum = 0;
  for (const t of tasks) {
    const m = TASK.exec(t.title);
    if (!m) add('time-tasks', 'error', t.i, '과제 제목 끝에 "(난이도, M분)"이 없어요.');
    else taskSum += Number(m[2]);
  }
  if (parts && taskSum !== parts[2]) add('time-tasks', 'error', head('tasks'), `과제 시간의 합 ${taskSum}분이 과제 ${parts[2]}분과 달라요.`);
  if (tasks.length < 1 || tasks.length > 3) add('task-count', 'error', head('tasks'), `과제가 ${tasks.length}개예요. 1~3개로 써 주세요.`);

  const answers = [];
  for (const [i, line] of rangeLines(lines, mask, sec.answers)) {
    const m = ANSWER.exec(line);
    if (m) answers.push({ i, title: m[1] });
  }
  for (const t of tasks) {
    const k = TASK_HEAD.exec(t.title)[1];
    const n = answers.filter((a) => new RegExp(`^과제 ${k} 정답(?:\\s|·|$)`).test(a.title)).length;
    if (n !== 1) add('answer-tasks', 'error', t.i, `":::answer 과제 ${k} 정답 · …" 블록이 ${n}개예요. 하나만 있어야 해요.`);
  }
  const last = answers.at(-1);
  if (!last || last.title !== FINAL_ANSWER) add('answer-final', 'error', last?.i ?? head('answers'), `마지막 정답 블록은 ":::answer ${FINAL_ANSWER}"이어야 해요.`);

  const symptoms = headings(lines, mask, sec.symptoms);
  if (symptoms.length < 3 || symptoms.length > 6) add('symptom-count', 'error', head('symptoms'), `🧯 항목이 ${symptoms.length}개예요. 3~6개로 두고 나머지는 문제 해결 모음으로 옮겨 주세요.`);
  const normSymptoms = symptoms.map((s) => normalizeTitle(s.title));

  lines.forEach((line, i) => {
    if (mask[i] || (sec.symptoms && i > sec.symptoms.start && i < sec.symptoms.end)) return;
    for (const m of line.matchAll(REF)) {
      const [, , quoted, ordinal] = m;
      if (quoted !== undefined) {
        const frags = quoted.split(/…|\.\.\./).map(normalizeTitle).filter(Boolean);
        if (!normSymptoms.some((t) => frags.every((f) => t.includes(f)))) add('symptom-ref', 'error', i, `"아래 🧯"가 가리키는 "${quoted}" 항목이 이 Day의 🧯에 없어요.`);
      } else if (ordinal !== undefined) {
        const n = ORDINALS[ordinal];
        if (n > symptoms.length) add('symptom-ref', 'error', i, `"아래 🧯의 ${ordinal} 항목"을 가리키는데 🧯 항목은 ${symptoms.length}개예요.`);
      } else if (!symptoms.length) {
        add('symptom-ref', 'error', i, '"아래 🧯"를 가리키는데 이 Day에 🧯 항목이 없어요.');
      }
    }
  });

  const mine = ctx.collection.filter((e) => e.day === ctx.id);
  const mineNorm = new Set(mine.map((e) => normalizeTitle(e.title)));
  symptoms.forEach((s, n) => {
    if (mineNorm.has(normSymptoms[n])) return;
    const list = mine.length ? mine.map((e) => `"${e.title}"`).join(', ') : '(모음에 이 Day 항목이 없어요)';
    add('symptom-collection', 'check', s.i, `🧯 "${s.title}"과 같은 제목이 문제 해결 모음에 없어요. 같은 뜻인지 보세요. 이 Day의 모음 제목: ${list}`);
  });

  let items = 0;
  for (const [, line] of rangeLines(lines, mask, sec.checklist)) if (CHECK_ITEM.test(line)) items++;
  if (items < 5 || items > 8) add('checklist-size', 'error', head('checklist'), `체크리스트 항목이 ${items}개예요. 5~8개로 써 주세요.`);

  if (ctx.nextId) {
    let li = lines.length - 1;
    while (li > 0 && !lines[li].trim()) li--;
    const tail = stripVs(lines[li]);
    if (!tail.startsWith(PREVIEW) || !tail.includes(`(#/day/${ctx.nextId})`)) {
      add('next-preview', 'error', li, `마지막 줄은 "➡️ **다음 Day 예고:**"로 시작하고 (#/day/${ctx.nextId}) 링크를 담아야 해요.`);
    }
  }

  if (ctx.prevId) {
    const open = lines.findIndex((l, i) => !mask[i] && /^:::path[ \t]+📂 시작 상태[ \t]*$/.test(l));
    let ok = false;
    if (open >= 0) {
      for (let i = open + 1; i < lines.length && !/^:::[ \t]*$/.test(lines[i]); i++) if (lines[i].includes(`(#/day/${ctx.prevId})`)) ok = true;
    }
    if (!ok) add('start-link', 'error', open >= 0 ? open : head('goal'), `":::path 📂 시작 상태" 블록에 앞 Day 링크 (#/day/${ctx.prevId})가 없어요.`);
  }

  return findings
    .map((f, n) => ({ f, n }))
    .sort((a, b) => a.f.line - b.f.line || RULES.indexOf(a.f.rule) - RULES.indexOf(b.f.rule) || a.n - b.n)
    .map(({ f }) => f);
}
