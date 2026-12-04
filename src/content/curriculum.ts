import type { Locale } from '.';

export const lessonIds = ['first-decision'] as const;
export type LessonId = (typeof lessonIds)[number];

export interface Topic {
  title: Record<Locale, string>;
  children: Array<Topic | LessonId>;
}

export const curriculum: Topic[] = [
  {
    title: { en: 'Problem solving', tr: 'Problem çözme', fa: 'حل مسئله' },
    children: [
      {
        title: { en: 'Flowcharts', tr: 'Akış şemaları', fa: 'فلوچارت‌ها' },
        children: ['first-decision'],
      },
    ],
  },
];

const listedLessons = new Set<LessonId>();

function validateTopic(topic: Topic, depth: number) {
  if (depth > 6) throw new Error('Curriculum classifications can be nested up to six levels.');
  for (const child of topic.children) {
    if (typeof child !== 'string') {
      validateTopic(child, depth + 1);
      continue;
    }
    if (!lessonIds.includes(child) || listedLessons.has(child)) {
      throw new Error(`Unknown or duplicate curriculum lesson: ${child}`);
    }
    listedLessons.add(child);
  }
}

for (const topic of curriculum) validateTopic(topic, 1);
if (listedLessons.size !== lessonIds.length) throw new Error('Every lesson must appear in the curriculum.');

export function lessonPath(locale: Locale, lesson: LessonId) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return `${base}${prefix}/learn/${lesson}/`;
}
