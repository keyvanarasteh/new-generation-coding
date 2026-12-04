import type { Locale } from '../content';

const en = {
  heading: 'Optional analytics',
  description: 'Allow Google Analytics to measure visits to public course pages? Your choice does not affect lessons or saved progress.',
  allow: 'Allow analytics',
  deny: 'Decline analytics',
  withdraw: 'Turn off analytics',
  granted: 'Analytics are allowed in this browser.',
  denied: 'Analytics are off in this browser.',
  unset: 'Analytics are off until you allow them.',
  unavailable: 'The browser could not save your choice. Analytics are off on this page.',
  privacy: 'Privacy notice',
};

export const analyticsCopy: Record<Locale, typeof en> = {
  en,
  tr: {
    heading: 'İsteğe bağlı analitik',
    description: 'Google Analytics herkese açık ders sayfalarına yapılan ziyaretleri ölçsün mü? Seçimin dersleri veya kayıtlı ilerlemeni etkilemez.',
    allow: 'Analitiğe izin ver',
    deny: 'Analitiği reddet',
    withdraw: 'Analitiği kapat',
    granted: 'Bu tarayıcıda analitiğe izin verildi.',
    denied: 'Bu tarayıcıda analitik kapalı.',
    unset: 'İzin verene kadar analitik kapalı.',
    unavailable: 'Tarayıcı seçimini kaydedemedi. Bu sayfada analitik kapalı.',
    privacy: 'Gizlilik bildirimi',
  },
  fa: {
    heading: 'آمار بازدید اختیاری',
    description: 'به گوگل آنالیتیکس اجازه می‌دهی بازدید از صفحه‌های عمومی دوره را اندازه‌گیری کند؟ انتخابت روی درس‌ها یا پیشرفت ذخیره‌شده‌ات اثری ندارد.',
    allow: 'اجازه به آمار بازدید',
    deny: 'رد آمار بازدید',
    withdraw: 'خاموش کردن آمار بازدید',
    granted: 'آمار بازدید در این مرورگر فعال است.',
    denied: 'آمار بازدید در این مرورگر خاموش است.',
    unset: 'آمار بازدید تا زمانی که اجازه بدهی خاموش است.',
    unavailable: 'مرورگر نتوانست انتخابت را ذخیره کند. آمار بازدید در این صفحه خاموش است.',
    privacy: 'اطلاعیهٔ حریم خصوصی',
  },
};
