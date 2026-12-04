import type { Locale } from '../content';

const en = {
  shortName: 'Coding',
  loading: 'Opening the course…',
  options: 'Install and offline access',
  install: 'Install app',
  instructions: 'On iPhone or iPad, open Safari’s Share menu and choose Add to Home Screen. On desktop, use your browser’s install or Add to Dock command if available.',
  offlineReady: 'Lessons are available offline on this device.',
  offline: 'You’re offline.',
  update: 'A course update is ready.',
  reload: 'Reload to update',
  offlineTitle: 'This page is unavailable offline',
  offlineBody: 'Open the curriculum to continue with the lessons saved on this device.',
};

export const pwaCopy: Record<Locale, typeof en> = {
  en,
  tr: {
    shortName: 'Kodlama',
    loading: 'Ders açılıyor…',
    options: 'Kurulum ve çevrimdışı erişim',
    install: 'Uygulamayı kur',
    instructions: 'iPhone veya iPad’de Safari’nin Paylaş menüsünü aç ve Ana Ekrana Ekle’yi seç. Masaüstünde tarayıcında varsa yükleme veya Dock’a Ekle komutunu kullan.',
    offlineReady: 'Derslere bu cihazda çevrimdışı erişebilirsin.',
    offline: 'Çevrimdışısın.',
    update: 'Ders güncellemesi hazır.',
    reload: 'Güncellemek için yeniden yükle',
    offlineTitle: 'Bu sayfaya çevrimdışı erişilemiyor',
    offlineBody: 'Bu cihazda kayıtlı derslere devam etmek için ders programını aç.',
  },
  fa: {
    shortName: 'کدنویسی',
    loading: 'دوره در حال باز شدن است…',
    options: 'نصب و دسترسی آفلاین',
    install: 'نصب برنامه',
    instructions: 'در آیفون یا آیپد، منوی اشتراک‌گذاری سافاری را باز کن و Add to Home Screen را انتخاب کن. در رایانه، اگر مرورگر پشتیبانی می‌کند از گزینهٔ نصب یا Add to Dock استفاده کن.',
    offlineReady: 'درس‌ها روی این دستگاه آفلاین در دسترس‌اند.',
    offline: 'آفلاین هستی.',
    update: 'به‌روزرسانی دوره آماده است.',
    reload: 'بارگذاری دوباره برای به‌روزرسانی',
    offlineTitle: 'این صفحه آفلاین در دسترس نیست',
    offlineBody: 'برنامهٔ درسی را باز کن و درس‌های ذخیره‌شده روی این دستگاه را ادامه بده.',
  },
};
