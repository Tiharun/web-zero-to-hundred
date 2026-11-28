import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { loadCurriculum } from './lib/curriculum.mjs';
import { extractWindowsSteps, mergeCommands, renderChecklist } from './lib/winsteps.mjs';

const { values } = parseArgs({
  options: {
    project: { type: 'string' },
    content: { type: 'string', default: 'content' },
    out: { type: 'string' },
  },
});

const { curriculum } = await loadCurriculum(values.content);
const project = curriculum?.projects.find((p) => p.id === values.project);
if (!project) {
  process.stderr.write(`프로젝트 없음: ${values.project ?? '(--project 없음)'}\n`);
  process.exit(1);
}

const days = await Promise.all(
  project.days.map(async (d) =>
    existsSync(d.file)
      ? { id: d.id, title: d.title, steps: extractWindowsSteps(await readFile(d.file, 'utf8')) }
      : { id: d.id, title: d.title, missing: true },
  ),
);

const md = renderChecklist({ project, days });
if (values.out) await writeFile(values.out, md);
else process.stdout.write(md);

const present = days.filter((d) => !d.missing);
const count = (kind) => present.reduce((n, d) => n + d.steps.filter((s) => s.kind === kind).length, 0);
process.stderr.write(
  `Day ${days.length}개(본문 없음 ${days.length - present.length}개), ` +
    `명령 ${count('command')}개(묶은 뒤 ${mergeCommands(present).length}개), ` +
    `화면·메뉴 후보 ${count('gui')}개, 오류 문구 ${count('error')}개\n`,
);
