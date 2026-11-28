// THIRD-PARTY-NOTICES.md 가 배포본에 넣는 글꼴·라이브러리와 빌드·테스트 도구를 빠짐없이, 실제 버전·라이선스로 적는지 본다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FONT_FACES } from '../../textbook/lib/fonts.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const readNotices = () => readFile(path.join(ROOT, 'THIRD-PARTY-NOTICES.md'), 'utf8');
const lines = (doc) => doc.split(/\r?\n/);

test('notices list every bundled font with its license file and new name', async () => {
  const doc = await readNotices();
  const licenses = (await readdir(path.join(ROOT, 'textbook', 'fonts'))).filter((f) => /^OFL-.*\.txt$/.test(f));
  assert.ok(licenses.length >= FONT_FACES.length);
  for (const f of licenses) assert.ok(doc.includes(`textbook/fonts/${f}`), f);
  for (const face of FONT_FACES) {
    const row = lines(doc).find((l) => l.includes(face.file));
    assert.ok(row, face.file);
    assert.ok(row.includes(face.family), `${face.file}: ${face.family}`);
    assert.ok(licenses.some((f) => row.includes(`textbook/fonts/${f}`)), `${face.file}: 라이선스 파일`);
  }
});

test('notices list every dev dependency with its exact version and license', async () => {
  const doc = await readNotices();
  const pkg = JSON.parse(await readFile(path.join(ROOT, 'textbook', 'package.json'), 'utf8'));
  for (const [name, version] of Object.entries(pkg.devDependencies)) {
    const meta = JSON.parse(await readFile(path.join(ROOT, 'textbook', 'node_modules', name, 'package.json'), 'utf8'));
    assert.equal(meta.version, version, `${name}: 설치된 버전`);
    const row = lines(doc).find((l) => l.includes(`\`${name}\``) && l.includes(version) && l.includes(meta.license));
    assert.ok(row, `${name} ${version} ${meta.license}`);
  }
});

test('notices say three.js ships inside index.html', async () => {
  const row = lines(await readNotices()).find((l) => l.includes('`three`'));
  assert.ok(row);
  assert.match(row, /index\.html/);
  assert.match(row, /MIT/);
});

test('notices do not copy e-mail addresses', async () => {
  assert.doesNotMatch(await readNotices(), /[\w.+-]+@[\w-]+\.[\w.]+/);
});
