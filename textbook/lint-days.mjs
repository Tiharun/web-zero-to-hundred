import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { loadCurriculum } from './lib/curriculum.mjs';
import { lintDay } from './lib/daylint.mjs';
import { parseTroubleshooting, readMarkdownDir } from './lib/glossary.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const HERE = fileURLToPath(new URL('.', import.meta.url));

const { values } = parseArgs({
  options: {
    only: { type: 'string' },
    content: { type: 'string', default: path.join(HERE, 'content') },
  },
});

const fail = (code, message) => {
  process.stderr.write(`${message}\n`);
  process.exit(code);
};

const { curriculum, errors } = await loadCurriculum(values.content);
if (!curriculum) fail(2, errors.map((e) => e.message).join('\n'));

const { groups } = parseTroubleshooting(await readMarkdownDir(path.join(values.content, 'troubleshooting')));
const collectionOf = (pid) => groups.find((g) => g.project === pid)?.entries ?? [];

const all = curriculum.projects.flatMap((p) =>
  p.days.map((d, i) => ({ day: d, project: p, prevId: p.days[i - 1]?.id ?? null, nextId: p.days[i + 1]?.id ?? null })),
);

let targets;
if (values.only) {
  const ids = values.only.split(',').map((s) => s.trim()).filter(Boolean);
  const unknown = ids.filter((id) => !all.some((t) => t.day.id === id));
  if (unknown.length) fail(2, `curriculum.json에 없는 Day id예요: ${unknown.join(', ')}`);
  targets = all.filter((t) => ids.includes(t.day.id));
  const absent = targets.filter((t) => t.day.missing).map((t) => t.day.id);
  if (absent.length) fail(2, `본문 파일이 없는 Day예요: ${absent.join(', ')}`);
} else {
  targets = all.filter((t) => !t.day.missing);
}

const shown = (file) => {
  const rel = path.relative(ROOT, file);
  return (rel.startsWith('..') || path.isAbsolute(rel) ? file : rel).split(path.sep).join('/');
};

let errorCount = 0;
let checkCount = 0;
for (const { day, project, prevId, nextId } of targets) {
  const src = await readFile(day.file, 'utf8');
  const findings = lintDay(src, { id: day.id, minutes: day.minutes, prevId, nextId, collection: collectionOf(project.id) });
  for (const f of findings) {
    if (f.level === 'error') errorCount++;
    else checkCount++;
    process.stdout.write(`${shown(day.file)}:${f.line} ${f.level} ${f.rule} ${f.message}\n`);
  }
}
process.stdout.write(`검사한 Day ${targets.length}개, 오류 ${errorCount}개, 확인 ${checkCount}개\n`);
process.exit(errorCount ? 1 : 0);
