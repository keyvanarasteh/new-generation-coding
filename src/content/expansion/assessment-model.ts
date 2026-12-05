import type { Locale } from '..';

type Localized = Record<Locale, string>;

export interface Question {
  questionId: string;
  guideIds: string[];
  points: number;
  scenario?: Localized;
  prompt: Localized;
  options: { optionId: string; label: Localized }[];
}

export interface Answer {
  questionId: string;
  acceptedOptionId: string;
  points: number;
  remediationGuideId: string;
  reasoning: Localized;
}

export interface Assessment {
  id: string;
  questions: Question[];
  answers: Answer[];
}

export const assessmentCopy = {
  en: {
    exams: 'Micro-exams',
    examModules: 'Jump to a module',
    intro: 'Try a midpoint or final exam for the module you are studying. Pick one answer for each question, then compare your reasoning with the worked answers.',
    retrieval: 'Quick check',
    grade: 'Check answers',
    reveal: 'Show the answer and reasoning',
    correct: 'Correct answer',
    review: 'Review this guide',
    score: '{earned} of {total} points.',
  },
  tr: {
    exams: 'Mini sınavlar',
    examModules: 'Modüle git',
    intro: 'Çalıştığın modülün ara veya modül sonu sınavını dene. Her soru için bir yanıt seç, ardından düşünceni açıklamalı yanıtlarla karşılaştır.',
    retrieval: 'Kısa kontrol',
    grade: 'Yanıtları kontrol et',
    reveal: 'Yanıtı ve gerekçesini göster',
    correct: 'Doğru yanıt',
    review: 'Bu rehberi gözden geçir',
    score: '{total} puan üzerinden {earned} puan.',
  },
  fa: {
    exams: 'آزمون‌های کوتاه',
    examModules: 'رفتن به فصل',
    intro: 'آزمون میانی یا پایانی فصلی را که می‌خوانی انجام بده. برای هر سؤال یک پاسخ انتخاب کن و سپس استدلالت را با پاسخ‌های تشریحی مقایسه کن.',
    retrieval: 'بررسی کوتاه',
    grade: 'بررسی پاسخ‌ها',
    reveal: 'نمایش پاسخ و استدلال',
    correct: 'پاسخ درست',
    review: 'مرور این راهنما',
    score: '{earned} از {total} امتیاز.',
  },
} satisfies Record<Locale, Record<string, string>>;
