import { locales, type Locale } from '.';
import { guides } from './guides';
import { prerequisites } from './expansion/prerequisites';

export type LessonId = 'first-decision' | keyof typeof guides;

export interface Topic {
  title: Record<Locale, string>;
  children: Array<Topic | LessonId>;
}

function topic(en: string, tr: string, fa: string, children: Topic['children']): Topic {
  return { title: { en, tr, fa }, children };
}

type Module = Topic & { purpose: Record<Locale, string> };

function module(en: string, tr: string, fa: string, purpose: Record<Locale, string>, children: Topic['children']): Module {
  return { ...topic(en, tr, fa, children), purpose };
}

export const curriculum: Module[] = [
  module('Problem Solving', 'Problem Çözme', 'حل مسئله', {
    en: 'A precise problem gives you and your teammate the same behavior to check.',
    tr: 'Kesin bir problem tanımı, sana ve ekip arkadaşına aynı davranışı kontrol etme olanağı verir.',
    fa: 'تعریف دقیق مسئله به تو و هم‌تیمی‌ات رفتار مشترکی برای بررسی می‌دهد.',
  }, [
    topic("Defining a problem", "Problemi tanımlama", "تعریف مسئله", [
      'describe-the-problem',
      'spot-missing-rule',
      'separate-rule-from-ui',
      'name-inputs-outputs',
    ]),
    topic("Modeling inputs and limits", "Girdileri ve sınırları modelleme", "مدل‌سازی ورودی‌ها و محدودیت‌ها", [
      'state-assumptions-constraints',
      'define-valid-input-range',
      'handle-missing-or-invalid-input',
      'distinguish-data-and-state',
    ]),
    topic("Writing examples", "Örnek yazma", "نوشتن نمونه", [
      'check-by-hand',
      'pair-positive-negative-examples',
      'trace-state-before-and-after',
      'write-boundary-example-by-hand',
      'acceptance-check',
    ]),
    topic("Reviewing specifications", "Gereksinimleri inceleme", "بازبینی مشخصات", [
      'check-conflicting-rules',
      'turn-edge-case-into-check',
      'review-spec-for-ambiguity',
    ]),
  ]),
  module('Flowcharts and Logic', 'Akış Şemaları ve Mantık', 'فلوچارت و منطق', {
    en: 'A diagram lets you spot missing steps and decisions before changing code.',
    tr: 'Akış şeması, kodu değiştirmeden önce eksik adım ve kararları görmeni sağlar.',
    fa: 'نمودار کمک می‌کند پیش از تغییر کد گام‌ها و تصمیم‌های جاافتاده را پیدا کنی.',
  }, [
    topic("Sequences", "İşlem sırası", "توالی", [
      'put-steps-in-order',
      'find-missing-step-in-sequence',
      'guard-against-blocked-step',
    ]),
    topic("Decisions", "Kararlar", "تصمیم‌ها", [
      'first-decision',
      'choose-inclusive-or-strict-threshold',
      'invert-rule-with-not',
      'combine-and-or',
      'order-multi-branch-decisions',
      'trace-nested-decision',
      'compare-nested-vs-combined-rules',
      'simplify-redundant-branch',
      'verify-every-branch-reaches-end',
    ]),
    topic("Loops", "Döngüler", "حلقه‌ها", [
      'repeat-until-done',
      'check-zero-iteration-loop',
      'spot-infinite-loop-risk',
      'count-passes-with-loop-table',
      'stop-loop-early-on-match',
    ]),
  ]),
  module('Programming Foundations', 'Programlamanın Temelleri', 'مبانی برنامه‌نویسی', {
    en: 'Tracking small pieces of data makes the behavior of a program easier to explain and debug.',
    tr: 'Küçük veri parçalarını izlemek programı açıklamayı ve hataları bulmayı kolaylaştırır.',
    fa: 'ردگیری بخش‌های کوچک داده توضیح رفتار برنامه و یافتن خطا را آسان‌تر می‌کند.',
  }, [
    topic("Values", "Değerler", "مقدارها", [
      "watch-variable-change",
      "swap-two-variables-safely",
      "use-named-constants-for-limits",
      "pick-value-type",
      "avoid-string-number-mismatch",
      "distinguish-empty-zero-missing",
    ]),
    topic("Collections", "Koleksiyonlar", "مجموعه‌های داده", [
      "walk-through-list",
      "handle-empty-list-safely",
      "filter-matching-items-from-list",
      "count-and-accumulate-across-list",
      "look-up-by-key",
      "handle-missing-key-with-default",
      "compare-list-vs-map-lookup",
    ]),
    topic("Functions", "Fonksiyonlar", "تابع‌ها", [
      "function-input-result",
      "separate-calculation-from-display",
      "pass-multiple-inputs-to-function",
      "keep-functions-pure-and-predictable",
    ]),
  ]),
  module('From Plan to Code', 'Plandan Koda', 'از برنامه تا کد', {
    en: 'Carrying one rule into different languages lets you reuse your reasoning and checks.',
    tr: 'Bir kuralı farklı dillere taşımak, mantığını ve kontrollerini yeniden kullanmanı sağlar.',
    fa: 'انتقال یک قانون به زبان‌های مختلف اجازه می‌دهد استدلال و آزمون‌ها را دوباره به کار ببری.',
  }, [
    topic("Pseudocode", "Sözde kod", "شبه‌کد", [
      "flowchart-to-pseudocode",
      "write-pseudocode-for-else-if-chain",
      "write-pseudocode-for-loop-and-counter",
      "validate-input-before-processing-pseudocode",
    ]),
    topic("Language workshops", "Dil atölyeleri", "کارگاه زبان‌ها", [
      "first-function-python",
      "first-function-javascript",
      "first-function-go",
      "same-inputs-two-languages",
    ]),
    topic("Cross-language transfer", "Diller arası aktarım", "انتقال میان زبان‌ها", [
      "boolean-and-or-python-js-go",
      "write-list-loop-python",
      "write-list-loop-javascript",
      "write-list-loop-go",
      "map-lookup-across-languages",
      "handle-invalid-input-python",
      "handle-invalid-input-javascript",
      "handle-invalid-input-go",
      "port-rule-across-three-languages",
    ]),
  ]),
  module('DevOps-Style Planned Coding with AI', 'Yapay Zekâyla DevOps Tarzı Planlı Kodlama', 'کدنویسی برنامه‌ریزی‌شده با هوش مصنوعی به شیوهٔ DevOps', {
    en: 'A checkable plan lets you review the agent’s work against evidence you understand.',
    tr: 'Kontrol edilebilir bir plan, ajanın işini anladığın kanıtlarla karşılaştırmanı sağlar.',
    fa: 'برنامهٔ قابل بررسی اجازه می‌دهد کار عامل را با مدرکی که می‌فهمی بسنجی.',
  }, [
    topic("Planning", "Planlama", "برنامه‌ریزی", [
      "checkable-agent-task",
      "specify-invalid-input-policy-for-agent",
      "define-out-of-scope-boundaries",
      "provide-minimal-reproducible-context",
      "review-agent-plan",
    ]),
    topic("Working with an agent", "Ajanla çalışma", "کار با عامل", [
      "verify-agent-assumptions-before-edit",
      "ask-for-small-change",
      "guide-agent-from-failing-test",
      "reject-and-rescope-broad-diff",
    ]),
    topic("Review", "İnceleme", "بازبینی", [
      "read-the-diff",
      "spot-silent-test-weakening-in-diff",
      "check-cross-file-contract-drift",
      "commit-explainable-change",
      "write-reversible-commit-history",
    ]),
  ]),
  module('Testing and Delivery', 'Test ve Teslim', 'آزمون و تحویل', {
    en: 'A repeatable check helps you catch an error and prove the fix worked.',
    tr: 'Tekrarlanabilir bir kontrol hatayı yakalamayı ve düzeltmeyi kanıtlamayı kolaylaştırır.',
    fa: 'بررسی تکرارپذیر کمک می‌کند خطا را بگیری و درستی اصلاح را نشان بدهی.',
  }, [
    topic("Boundary cases", "Sınır durumları", "حالت‌های مرزی", [
      "test-boundaries",
      "test-empty-and-single-item-lists",
      topic("Capacity rules", "Kapasite kuralları", "قوانین ظرفیت", [
        "last-available-seat",
        "test-upper-and-lower-capacity-limits",
      ]),
      "test-invalid-negative-and-wrong-type",
    ]),
    topic("Debugging", "Hata ayıklama", "اشکال‌زدایی", [
      "reproduce-bug",
      "isolate-failing-branch-with-trace",
      "compare-expected-vs-actual-diff",
      "diagnose-off-by-one-loop-error",
      "regression-test",
      "verify-bug-fix-does-not-break-neighbors",
      "read-test-output",
    ]),
    topic("Automation", "Otomasyon", "خودکارسازی", [
      "tests-on-every-push",
      "run-multi-language-contract-suite",
      "diagnose-ci-only-test-failure",
      "gate-merges-with-repeatable-checks",
    ]),
  ]),
  module('Practice Projects', 'Uygulama Projeleri', 'پروژه‌های تمرینی', {
    en: 'A small working project shows how your reasoning, code, and tests fit together.',
    tr: 'Çalışan küçük bir proje, mantığının, kodunun ve testlerinin birlikte nasıl işlediğini gösterir.',
    fa: 'پروژه‌ای کوچک و قابل اجرا نشان می‌دهد استدلال، کد و آزمون‌ها چگونه کنار هم کار می‌کنند.',
  }, [
    topic("Guided project", "Rehberli proje", "پروژهٔ هدایت‌شده", [
      "build-room-booking-checker",
      "extend-booking-checker-capacity-and-invalid-guard",
    ]),
    topic("Independent challenges", "Bağımsız alıştırmalar", "تمرین‌های مستقل", [
      "build-library-checkout-checker",
      "build-lab-equipment-loan-checker",
      "build-quiz-scorer",
      "build-event-waitlist-promoter",
      "build-attendance-eligibility-checker",
    ]),
    topic("Cross-language capstone", "Diller arası bitirme projesi", "پروژهٔ نهایی میان‌زبانی", [
      "port-capstone-project-to-second-language",
    ]),
  ]),
];

const listedLessons = new Set<LessonId>();
const purposeByLesson = new Map<LessonId, Module['purpose']>();

function validateTopic(category: Topic, depth: number, purpose: Module['purpose']) {
  if (depth > 6) throw new Error('Curriculum classifications can be nested up to six levels.');
  for (const child of category.children) {
    if (typeof child !== 'string') {
      validateTopic(child, depth + 1, purpose);
      continue;
    }
    if ((child !== 'first-decision' && !Object.hasOwn(guides, child)) || listedLessons.has(child)) {
      throw new Error(`Unknown or duplicate curriculum lesson: ${child}`);
    }
    listedLessons.add(child);
    purposeByLesson.set(child, purpose);
  }
}

for (const category of curriculum) validateTopic(category, 1, category.purpose);
if (listedLessons.size !== Object.keys(guides).length + 1) {
  throw new Error('Every lesson must appear in the curriculum.');
}
export const lessonIds = [...listedLessons];

for (const [lesson, requirements] of Object.entries(prerequisites)) {
  const lessonIndex = lessonIds.findIndex((id) => id === lesson);
  if (lessonIndex < 0 || new Set(requirements).size !== requirements.length ||
    requirements.some((requirement) => {
      const index = lessonIds.indexOf(requirement);
      return index < 0 || index >= lessonIndex;
    })) {
    throw new Error(`Prerequisites must be distinct earlier lessons: ${lesson}`);
  }
}

export function lessonPurpose(locale: Locale, lesson: LessonId) {
  return purposeByLesson.get(lesson)![locale];
}

export function lessonTitle(locale: Locale, lesson: LessonId) {
  return lesson === 'first-decision' ? locales[locale].copy.lessonTitles[lesson] : guides[lesson].text[locale][0];
}

export function lessonPath(locale: Locale, lesson: LessonId) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return `${base}${prefix}/learn/${lesson}/`;
}
