import { locales, type Locale } from '.';
import { guides } from './guides';

export type LessonId = 'first-decision' | keyof typeof guides;

export interface Topic {
  title: Record<Locale, string>;
  children: Array<Topic | LessonId>;
}

function topic(en: string, tr: string, fa: string, children: Topic['children']): Topic {
  return { title: { en, tr, fa }, children };
}

export const curriculum: Topic[] = [
  topic('Problem Solving', 'Problem Çözme', 'حل مسئله', [
    topic('Defining a problem', 'Problemi tanımlama', 'تعریف مسئله', [
      'describe-the-problem', 'name-inputs-outputs',
    ]),
    topic('Writing examples', 'Örnek yazma', 'نوشتن نمونه', [
      'check-by-hand', 'acceptance-check',
    ]),
  ]),
  topic('Flowcharts and Logic', 'Akış Şemaları ve Mantık', 'فلوچارت و منطق', [
    topic('Sequences', 'İşlem sırası', 'توالی', ['put-steps-in-order']),
    topic('Decisions', 'Kararlar', 'تصمیم‌ها', [
      'first-decision', 'combine-and-or', 'trace-nested-decision',
    ]),
    topic('Loops', 'Döngüler', 'حلقه‌ها', ['repeat-until-done']),
  ]),
  topic('Programming Foundations', 'Programlamanın Temelleri', 'مبانی برنامه‌نویسی', [
    topic('Values', 'Değerler', 'مقدارها', ['watch-variable-change', 'pick-value-type']),
    topic('Collections', 'Koleksiyonlar', 'مجموعه‌های داده', ['walk-through-list', 'look-up-by-key']),
    topic('Functions', 'Fonksiyonlar', 'تابع‌ها', ['function-input-result']),
  ]),
  topic('From Plan to Code', 'Plandan Koda', 'از برنامه تا کد', [
    topic('Pseudocode', 'Sözde kod', 'شبه‌کد', ['flowchart-to-pseudocode']),
    topic('Language workshops', 'Dil atölyeleri', 'کارگاه زبان‌ها', [
      'first-function-python', 'first-function-javascript', 'first-function-go', 'same-inputs-two-languages',
    ]),
  ]),
  topic('DevOps-Style Planned Coding with AI', 'Yapay Zekâyla DevOps Tarzı Planlı Kodlama', 'کدنویسی برنامه‌ریزی‌شده با هوش مصنوعی به شیوهٔ DevOps', [
    topic('Planning', 'Planlama', 'برنامه‌ریزی', ['checkable-agent-task', 'review-agent-plan']),
    topic('Working with an agent', 'Ajanla çalışma', 'کار با عامل', ['ask-for-small-change']),
    topic('Review', 'İnceleme', 'بازبینی', ['read-the-diff', 'commit-explainable-change']),
  ]),
  topic('Testing and Delivery', 'Test ve Teslim', 'آزمون و تحویل', [
    topic('Boundary cases', 'Sınır durumları', 'حالت‌های مرزی', [
      'test-boundaries',
      topic('Capacity rules', 'Kapasite kuralları', 'قواعد ظرفیت', ['last-available-seat']),
    ]),
    topic('Debugging', 'Hata ayıklama', 'اشکال‌زدایی', [
      'reproduce-bug', 'regression-test', 'read-test-output',
    ]),
    topic('Automation', 'Otomasyon', 'خودکارسازی', ['tests-on-every-push']),
  ]),
  topic('Practice Projects', 'Uygulama Projeleri', 'پروژه‌های تمرینی', [
    topic('Guided project', 'Rehberli proje', 'پروژهٔ هدایت‌شده', ['build-room-booking-checker']),
    topic('Independent challenges', 'Bağımsız alıştırmalar', 'تمرین‌های مستقل', [
      'build-library-checkout-checker', 'build-quiz-scorer',
    ]),
  ]),
];

const listedLessons = new Set<LessonId>();

function validateTopic(category: Topic, depth: number) {
  if (depth > 6) throw new Error('Curriculum classifications can be nested up to six levels.');
  for (const child of category.children) {
    if (typeof child !== 'string') {
      validateTopic(child, depth + 1);
      continue;
    }
    if ((child !== 'first-decision' && !Object.hasOwn(guides, child)) || listedLessons.has(child)) {
      throw new Error(`Unknown or duplicate curriculum lesson: ${child}`);
    }
    listedLessons.add(child);
  }
}

for (const category of curriculum) validateTopic(category, 1);
if (listedLessons.size !== Object.keys(guides).length + 1) {
  throw new Error('Every lesson must appear in the curriculum.');
}
export const lessonIds = [...listedLessons];

export function lessonTitle(locale: Locale, lesson: LessonId) {
  return lesson === 'first-decision' ? locales[locale].copy.lessonTitles[lesson] : guides[lesson].text[locale][0];
}

export function lessonPath(locale: Locale, lesson: LessonId) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return `${base}${prefix}/learn/${lesson}/`;
}
