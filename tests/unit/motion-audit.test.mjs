// 동작 줄이기 감사: JS 애니메이션·부드러운 스크롤·화면 전환을 부르는 곳을 고정한다.
// 새 호출이 생기면 여기서 깨진다. 그 호출이 동작 줄이기 분기(motion.js 의 env.reduce)를 거치게 고친 뒤 목록을 바꾼다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../../textbook/src/', import.meta.url));

async function sources() {
  const out = [];
  for (const rel of await readdir(SRC, { recursive: true })) {
    if (rel.endsWith('.js')) out.push({ rel: rel.replace(/\\/g, '/'), text: await readFile(path.join(SRC, rel), 'utf8') });
  }
  return out;
}

const filesWith = async (re) => (await sources()).filter((f) => re.test(f.text)).map((f) => f.rel).sort();

test('only motion.js and toast.js call element.animate', async () => {
  assert.deepEqual(await filesWith(/\.animate\(/), ['app/motion.js', 'app/views/toast.js']);
});

test('smooth scrolling always has a reduced-motion branch', async () => {
  const lines = (await sources()).flatMap((f) => f.text.split('\n').map((line, i) => ({ at: `${f.rel}:${i + 1}`, line })).filter((l) => l.line.includes("'smooth'")));
  assert.ok(lines.length > 0);
  assert.deepEqual(lines.filter((l) => !/behavior:\s*env\.reduce \? 'auto' : 'smooth'/.test(l.line)).map((l) => l.at), []);
});

test('only motion.js starts view transitions', async () => {
  assert.deepEqual(await filesWith(/startViewTransition/), ['app/motion.js']);
});
