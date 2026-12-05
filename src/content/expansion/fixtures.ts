import { lessonIds, type LessonId } from '../curriculum';
import suites from '../../../examples/expanded/cases.json';

const fixtureIds = new Set<string>();
const fixturesByLesson = new Map<string, typeof suites>();

for (const suite of suites) {
  if (!/^[a-z][a-z0-9-]*$/.test(suite.fixtureId) || fixtureIds.has(suite.fixtureId) ||
    new Set(suite.cases.map((item) => item.caseId)).size !== suite.cases.length) {
    throw new Error(`Invalid or duplicate fixture ID: ${suite.fixtureId}`);
  }
  fixtureIds.add(suite.fixtureId);
  for (const id of suite.lessonIds) {
    if (!lessonIds.some((lesson) => lesson === id)) {
      throw new Error(`Unknown lesson for ${suite.fixtureId}: ${id}`);
    }
    const fixtures = fixturesByLesson.get(id) ?? [];
    fixtures.push(suite);
    fixturesByLesson.set(id, fixtures);
  }
}

export { suites };

export function fixturesForLesson(lesson: LessonId) {
  return fixturesByLesson.get(lesson) ?? [];
}
