import en from './en';
import tr from './tr';
import fa from './fa';

export const locales = {
  en: { label: 'English', direction: 'ltr', copy: en },
  tr: { label: 'Türkçe', direction: 'ltr', copy: tr },
  fa: { label: 'فارسی', direction: 'rtl', copy: fa },
} as const;

export type Locale = keyof typeof locales;
export type Copy = typeof en;
