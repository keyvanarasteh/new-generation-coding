import type { Locale } from '..';
import { lessonIds } from '../curriculum';
import type { Assessment } from './assessment-model';
import questions from './exam-questions.json';
import answerKeys from './exam-answer-keys.json';

interface Exam extends Assessment {
  title: Record<Locale, string>;
}

export const exams: Exam[] = questions.map((exam) => {
  const key = answerKeys.find((entry) => entry.examId === exam.examId);
  if (!key || key.moduleId !== exam.moduleId || key.placement !== exam.placement ||
    new Set(exam.questions.map((question) => question.questionId)).size !== exam.questions.length ||
    key.answers.length !== exam.questions.length ||
    exam.coveredGuideIds.some((id) => !lessonIds.some((lesson) => lesson === id))) {
    throw new Error(`Invalid question or answer list for ${exam.examId}`);
  }

  for (const question of exam.questions) {
    const answer = key.answers.find((entry) => entry.questionId === question.questionId);
    if (!answer || question.points < 1 || question.points !== answer.points ||
      !question.options.some((option) => option.optionId === answer.acceptedOptionId) ||
      !exam.coveredGuideIds.includes(answer.remediationGuideId) ||
      question.guideIds.some((id) => !exam.coveredGuideIds.includes(id))) {
      throw new Error(`Invalid answer or guide reference for ${question.questionId}`);
    }
  }

  return { id: exam.examId, title: exam.title, questions: exam.questions, answers: key.answers };
});
