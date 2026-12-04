import type { Locale } from '../content';

export const courseRepository = 'https://github.com/keyvanarasteh/new-generation-coding';
export const maintainerEmail = 'keyvan.arasteh@live.com';
export const coreApi = 'https://qrofessor.com/api';

export function courseHome(locale: Locale) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
  return locale === 'en' ? base : `${base}${locale}/`;
}
