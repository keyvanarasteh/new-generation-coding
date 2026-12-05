import { locales, type Locale } from '..';
import { curriculum, type Topic } from '../curriculum';
import type { Assessment } from './assessment-model';
import questions from './exam-questions.json';
import answerKeys from './exam-answer-keys.json';

interface Exam extends Assessment {
  moduleId: string;
  title: Record<Locale, string>;
}

const moduleIds = [
  'problem-solving', 'flowcharts-logic', 'programming-foundations', 'from-plan-to-code',
  'devops-ai', 'testing-delivery', 'practice-projects',
];

function lessonsIn(topic: Topic): string[] {
  return topic.children.flatMap((child) => typeof child === 'string' ? [child] : lessonsIn(child));
}

function hasTranslations(value: Record<Locale, string>) {
  return Object.keys(locales).every((locale) => value[locale as Locale]?.trim());
}

if (moduleIds.length !== curriculum.length ||
  new Set(questions.map((exam) => exam.examId)).size !== questions.length ||
  new Set(answerKeys.map((key) => key.examId)).size !== questions.length ||
  answerKeys.length !== questions.length) {
  throw new Error('Each exam needs a unique question list and answer key.');
}

const exams: Exam[] = questions.map((exam) => {
  const module = curriculum[moduleIds.indexOf(exam.moduleId)];
  const moduleLessons = module ? lessonsIn(module) : [];
  const key = answerKeys.find((entry) => entry.examId === exam.examId);
  if (!key || key.moduleId !== exam.moduleId || key.placement !== exam.placement ||
    new Set(exam.questions.map((question) => question.questionId)).size !== exam.questions.length ||
    key.answers.length !== exam.questions.length ||
    !hasTranslations(exam.title) || !exam.questions.length ||
    new Set(exam.coveredGuideIds).size !== exam.coveredGuideIds.length ||
    exam.coveredGuideIds.some((id) => !moduleLessons.includes(id))) {
    throw new Error(`Invalid question or answer list for ${exam.examId}`);
  }

  for (const question of exam.questions) {
    const answer = key.answers.find((entry) => entry.questionId === question.questionId);
    if (!answer || !Number.isInteger(question.points) || question.points < 1 || question.points !== answer.points ||
      !hasTranslations(question.prompt) || !hasTranslations(question.scenario) || !hasTranslations(answer.reasoning) ||
      question.options.length < 2 || new Set(question.options.map((option) => option.optionId)).size !== question.options.length ||
      question.options.some((option) => !hasTranslations(option.label)) ||
      !question.options.some((option) => option.optionId === answer.acceptedOptionId) ||
      !exam.coveredGuideIds.includes(answer.remediationGuideId) ||
      question.guideIds.some((id) => !exam.coveredGuideIds.includes(id))) {
      throw new Error(`Invalid answer or guide reference for ${question.questionId}`);
    }
  }

  return { id: exam.examId, moduleId: exam.moduleId, title: exam.title, questions: exam.questions, answers: key.answers };
});

export const examModules = curriculum.map(({ title }, index) => {
  const id = moduleIds[index];
  const moduleExams = exams.filter((exam) => exam.moduleId === id);
  const placements = questions.filter((exam) => exam.moduleId === id).map((exam) => exam.placement);
  if (placements.length !== 2 || !placements.includes('midpoint') || !placements.includes('final')) {
    throw new Error(`Expected a midpoint and final exam for ${id}`);
  }
  return { id, title, exams: moduleExams };
});
