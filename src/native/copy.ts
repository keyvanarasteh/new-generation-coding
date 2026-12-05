import type { Locale } from '../content';

export const nativeCopy = {
  en: {
    title: 'App updates', version: 'Installed version', check: 'Check for updates',
    checking: 'Checking for updates…', current: 'You have the latest version.',
    available: 'A course update is ready.', review: 'Review update',
    install: 'Install and restart', installing: 'Installing the update…',
    failed: 'The update could not be completed. Check your connection and try again.',
    mobile: 'Update through the store or download a newer signed release from the channel you installed from.',
    unavailable: 'This build does not receive automatic updates.',
    privacy: 'The desktop app checks GitHub for updates. The installed course works offline and stores your progress on this device.',
    releases: 'View app releases', fixture: 'Practice fixture (JSON)', select: 'Select JSON',
  },
  tr: {
    title: 'Uygulama güncellemeleri', version: 'Yüklü sürüm', check: 'Güncellemeleri denetle',
    checking: 'Güncellemeler denetleniyor…', current: 'En yeni sürüm yüklü.',
    available: 'Ders güncellemesi hazır.', review: 'Güncellemeyi incele',
    install: 'Yükle ve yeniden başlat', installing: 'Güncelleme yükleniyor…',
    failed: 'Güncelleme tamamlanamadı. Bağlantını denetleyip tekrar dene.',
    mobile: 'Yüklediğin mağazadan güncelle veya aynı dağıtım kanalından daha yeni bir imzalı sürüm indir.',
    unavailable: 'Bu derleme otomatik güncelleme almaz.',
    privacy: 'Masaüstü uygulaması güncellemeleri GitHub üzerinden denetler. Yüklü ders çevrimdışı çalışır ve ilerlemeni bu cihazda saklar.',
    releases: 'Uygulama sürümlerini gör', fixture: 'Alıştırma verisi (JSON)', select: 'JSON metnini seç',
  },
  fa: {
    title: 'به‌روزرسانی برنامه', version: 'نسخهٔ نصب‌شده', check: 'بررسی به‌روزرسانی',
    checking: 'در حال بررسی به‌روزرسانی…', current: 'تازه‌ترین نسخه نصب است.',
    available: 'به‌روزرسانی دوره آماده است.', review: 'بررسی نسخهٔ جدید',
    install: 'نصب و راه‌اندازی دوباره', installing: 'در حال نصب به‌روزرسانی…',
    failed: 'به‌روزرسانی انجام نشد. اتصال را بررسی کن و دوباره تلاش کن.',
    mobile: 'از همان فروشگاهی که برنامه را نصب کردی به‌روز کن یا نسخهٔ امضاشدهٔ تازه‌تر را از همان کانال بگیر.',
    unavailable: 'این نسخه به‌روزرسانی خودکار دریافت نمی‌کند.',
    privacy: 'برنامهٔ دسکتاپ به‌روزرسانی‌ها را در گیت‌هاب بررسی می‌کند. دورهٔ نصب‌شده آفلاین کار می‌کند و پیشرفت را روی همین دستگاه نگه می‌دارد.',
    releases: 'مشاهدهٔ نسخه‌های برنامه', fixture: 'دادهٔ تمرین (JSON)', select: 'انتخاب متن JSON',
  },
} satisfies Record<Locale, Record<string, string>>;
