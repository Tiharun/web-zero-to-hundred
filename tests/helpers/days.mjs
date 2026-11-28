import { access } from 'node:fs/promises';
import path from 'node:path';

/**
 * 본문 파일이 있는 Day id 를 교육과정 순서로 돌려준다. Day `p1-d07` 의 파일은 `<contentDir>/p1/day-07.md` 다.
 * @param {string} contentDir
 * @param {{ projects: { id: string, days: { id: string }[] }[] }} cur loadCurriculum 이 돌려준 교육과정(Day 에 id 가 있다)
 * @returns {Promise<string[]>}
 */
export async function writtenDayIds(contentDir, cur) {
  const ids = [];
  for (const project of cur.projects) {
    for (const day of project.days) {
      const num = day.id.slice(day.id.lastIndexOf('-d') + 2);
      const exists = await access(path.join(contentDir, project.id, `day-${num}.md`)).then(() => true, () => false);
      if (exists) ids.push(day.id);
    }
  }
  return ids;
}
