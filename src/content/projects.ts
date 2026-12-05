import type { Locale } from '.';
import type { LessonId } from './curriculum';

type Levels = readonly [basic: string, intermediate: string, stretch: string];
type ProjectBriefs = Partial<Record<LessonId, Record<Locale, Levels>>>;

export const projectBriefs: ProjectBriefs = {
  'build-room-booking-checker': {
    en: ['Draw both decisions and verify all three cases by hand.', 'Implement and test the full rule in one language. Show the focused diff and test output.', 'Port it to a second language. Keep the same cases and add a check for invalid negative input with a documented result.'],
    tr: ['İki kararı çiz ve üç durumu elle doğrula.', 'Kuralın tamamını bir dilde uygula ve test et. Odaklı kod değişikliğini (diff) ve test çıktısını göster.', 'Kuralı ikinci bir dile taşı. Aynı testleri koru ve geçersiz negatif girdi için belgelenmiş sonuçlu bir kontrol ekle.'],
    fa: ['هر دو تصمیم را رسم کن و سه حالت را دستی بررسی کن.', 'قانون کامل را در یک زبان پیاده و آزمون کن. تفاوت متمرکز کد و خروجی آزمون را نشان بده.', 'قانون را به زبان دوم منتقل کن. همان آزمون‌ها را نگه دار و برای ورودی منفی نامعتبر یک نتیجهٔ مستند و آزمون اضافه کن.'],
  },
  'build-library-checkout-checker': {
    en: ['Draw the availability check and the three-book limit. Trace the three given examples.', 'Implement one checkout function and test two and three borrowed books.', 'Add a test where both rules fail. Port the function or document how a second implementation would share the same cases.'],
    tr: ['Kitabın rafta olma kontrolünü ve üç kitap sınırını çiz. Verilen üç örneği izle.', 'Bir ödünç alma fonksiyonu uygula ve iki ile üç ödünç kitap durumlarını test et.', 'İki kuralın da sağlanmadığı bir test ekle. Fonksiyonu taşı ya da ikinci uygulamanın aynı durumları nasıl paylaşacağını belgele.'],
    fa: ['بررسی موجود بودن و سقف سه کتاب را رسم کن و سه مثال داده‌شده را دنبال کن.', 'تابع امانت را پیاده و وضعیت دو و سه کتاب امانتی را آزمایش کن.', 'آزمونی اضافه کن که هر دو قانون برقرار نباشند. تابع را منتقل کن یا روش استفاده از همان حالت‌ها در پیاده‌سازی دوم را بنویس.'],
  },
  'build-quiz-scorer': {
    en: ['Trace the given answers with a table of position, expected letter, actual letter, and running score.', 'Implement the scorer and test partial matches, all incorrect answers, and unequal lengths.', 'Add empty input and a valid all-correct example. Reuse those cases when porting the scorer to a second language.'],
    tr: ['Verilen yanıtları konum, beklenen harf, gerçek harf ve toplam puan tablosuyla izle.', 'Puanlayıcıyı uygula. Kısmi eşleşmeyi, tümü yanlış yanıtları ve farklı uzunlukları test et.', 'Boş girdi ve tümü doğru örneği ekle. Puanlayıcıyı ikinci dile taşırken bu durumları yeniden kullan.'],
    fa: ['پاسخ‌ها را با جدول جایگاه، حرف مورد انتظار، حرف واقعی و نمرهٔ جاری دنبال کن.', 'نمره‌دهنده را پیاده و تطابق جزئی، همهٔ پاسخ‌های نادرست و طول‌های نابرابر را آزمایش کن.', 'ورودی خالی و مثال کاملاً درست اضافه کن و هنگام انتقال به زبان دوم همان موارد را استفاده کن.'],
  },
  "extend-booking-checker-capacity-and-invalid-guard": {
    en: ["Implement `canBookGroup` with exact-fit (`<=`) and permission checks plus 4 core tests.", "Add explicit `INVALID_GROUP_BOOKING` validation for `requestedSeats < 1`, `freeSeats < 0`, and wrong types.", "Return remaining seats after an accepted booking while leaving state unchanged on decline."],
    tr: ["`canBookGroup` fonksiyonunu `<=` kapasite ve izin kontrolleriyle yaz, 4 temel test ekle.", "`requestedSeats < 1`, `freeSeats < 0` ve yanlış türler için `INVALID_GROUP_BOOKING` doğrulaması ekle.", "Kabul edilen rezervasyondan sonra kalan koltuk sayısını döndür; ret durumunda durumu değiştirme."],
    fa: ["`canBookGroup` را با بررسی `<=` و مجوز و ۴ آزمون اصلی پیاده‌سازی کن.", "نگهبان `INVALID_GROUP_BOOKING` را برای `requestedSeats < 1`، `freeSeats < 0` و نوع نادرست اضافه کن.", "پس از پذیرش، صندلی باقی‌مانده را برگردان و هنگام رد وضعیت را بدون تغییر بگذار."],
  },
  "build-lab-equipment-loan-checker": {
    en: ["Implement map lookup with safe default `0` and clearance check.", "Reject empty `itemCode`, non-object `stockMap`, or non-boolean clearance with `INVALID_LOAN_INPUT`.", "Add a `requestedQty` parameter and return a descriptive reason string alongside the boolean."],
    tr: ["Varsayılan `0` ile güvenli harita araması ve izin kontrolünü yaz.", "Boş `itemCode` veya yanlış türler için `INVALID_LOAN_INPUT` hatası döndür.", "`requestedQty` parametresi ekleyip kararın yanında kısa neden metni döndür."],
    fa: ["جست‌وجوی امن با پیش‌فرض `0` و بررسی مجوز ایمنی را بنویس.", "برای `itemCode` خالی یا نوع نادرست خطای `INVALID_LOAN_INPUT` برگردان.", "پارامتر `requestedQty` بیفزا و همراه نتیجهٔ بولی، دلیل کوتاه برگردان."],
  },
  "build-event-waitlist-promoter": {
    en: ["Filter eligible entries in order and return up to `openSeats` names.", "Validate `openSeats >= 0` and array input (`INVALID_WAITLIST_INPUT`) plus verify empty waitlist returns `[]`.", "Return both `{ promoted, remaining }` without mutating the original waitlist."],
    tr: ["Uygun öğeleri sırayla filtreleyip en fazla `openSeats` ad döndür.", "`openSeats >= 0` ve dizi doğrulaması (`INVALID_WAITLIST_INPUT`) ekle; boş listenin `[]` döndüğünü sına.", "Girdi listesini bozmadan `{ promoted, remaining }` nesnesi döndür."],
    fa: ["افراد واجد شرایط را به ترتیب پالایش کن و تا سقف `openSeats` نام برگردان.", "اعتبارسنجی `openSeats >= 0` و آرایه (`INVALID_WAITLIST_INPUT`) و حالت فهرست خالی را بیفزا.", "بدون تغییر فهرست اصلی، هر دو فهرست `{ promoted, remaining }` را برگردان."],
  },
  "build-attendance-eligibility-checker": {
    en: ["Implement the 3 ordered attendance tiers (`ELIGIBLE`, `WARNING`, `INELIGIBLE`) with exact 80% and 60% tests.", "Guard `totalSessions <= 0`, `attended < 0`, `attended > totalSessions`, and non-integers with `INVALID_ATTENDANCE`.", "Accept a boolean array `[true, false, true]` of session records and compute `attended` and `totalSessions` first."],
    tr: ["Sıralı 3 devam katmanını (`ELIGIBLE`, `WARNING`, `INELIGIBLE`) %80 ve %60 testleriyle yaz.", "`totalSessions <= 0`, `attended < 0`, `attended > totalSessions` ve yanlış türleri `INVALID_ATTENDANCE` ile koru.", "`[true, false, true]` boolean oturum listesinden devam sayısını hesaplayan yardımcı ekle."],
    fa: ["سه ردهٔ مرتب (`ELIGIBLE`، `WARNING`، `INELIGIBLE`) را با آزمون‌های دقیق ۸۰٪ و ۶۰٪ پیاده‌سازی کن.", "نگهبان `INVALID_ATTENDANCE` را برای `totalSessions <= 0`، منفی و بیش از کل جلسات اضافه کن.", "آرایهٔ بولی جلسات مثل `[true, false, true]` را بپذیر و ابتدا شمارش را انجام بده."],
  },
  "port-capstone-project-to-second-language": {
    en: ["Port `checkAttendance` to a second language and pass all typical + boundary cases.", "Verify exact `INVALID_ATTENDANCE` error parity across both languages using one shared fixture file.", "Add a CI workflow running both language test commands and reporting each runtime separately."],
    tr: ["`checkAttendance` fonksiyonunu ikinci bir dile taşı ve tipik + sınır testlerini geçir.", "Tek ortak fixture dosyasıyla her iki dilde tam `INVALID_ATTENDANCE` hata eşitliğini doğrula.", "Her iki dil test komutunu çalıştıran ve ayrı raporlayan bir CI iş akışı ekle."],
    fa: ["`checkAttendance` را به زبان دوم ببر و آزمون‌های عادی و مرزی را بگذران.", "همسانی دقیق خطای `INVALID_ATTENDANCE` را با یک فایل fixture مشترک در هر دو زبان بسنج.", "جریان CI بساز که فرمان آزمون هر دو زبان را اجرا و جداگانه گزارش کند."],
  },
};

const en = {
  heading: 'Your turn',
  mistake: 'Common mistake',
  evidence: 'Check your work',
  project: 'Project brief',
  levels: ['Basic', 'Intermediate', 'Stretch'],
  delivery: 'What to hand in',
  artifacts: 'Include your diagram, expected-result table, code, actual test output, and the commit or diff you reviewed.',
  rubric: 'Review criteria',
  checks: [
    'Logic · Your diagram shows every required path and boundary.',
    'Verification · The tests exercise the stated acceptance cases and the recorded results match the code.',
    'Review · The change is focused and you can explain the decision it implements.',
  ],
};
export const taskCopy: Record<Locale, typeof en> = {
  en,
  tr: {
    heading: 'Sıra sende', mistake: 'Sık yapılan hata', evidence: 'Çalışmanı kontrol et',
    project: 'Proje yönergesi', levels: ['Temel', 'Orta', 'İleri'], delivery: 'Teslim içeriği',
    artifacts: 'Şemanı, beklenen sonuç tablosunu, kodunu, gerçek test çıktısını ve incelediğin commit’i ya da kod değişikliğini (diff) ekle.',
    rubric: 'Değerlendirme ölçütleri',
    checks: [
      'Mantık · Şema gereken yolları ve sınırları gösteriyor.',
      'Doğrulama · Testler kabul durumlarını kapsıyor ve kayıtlı sonuçlar kodla eşleşiyor.',
      'İnceleme · Değişiklik odaklı ve uyguladığı kararı açıklayabiliyorsun.',
    ],
  },
  fa: {
    heading: 'نوبت توست', mistake: 'اشتباه رایج', evidence: 'کارت را بررسی کن',
    project: 'شرح پروژه', levels: ['پایه', 'متوسط', 'پیشرفته'], delivery: 'چیزهایی که باید تحویل بدهی',
    artifacts: 'نمودار، جدول نتیجهٔ مورد انتظار، کد، خروجی واقعی آزمون و کامیت یا تغییرات کد (diff) بازبینی‌شده را اضافه کن.',
    rubric: 'معیارهای بازبینی',
    checks: [
      'منطق · نمودار همهٔ مسیرها و مرزهای لازم را نشان می‌دهد.',
      'راستی‌آزمایی · آزمون‌ها حالت‌های پذیرش را بررسی می‌کنند و خروجی ثبت‌شده با کد سازگار است.',
      'بازبینی · تغییر هدف مشخصی دارد و می‌توانی تصمیم پیاده‌شده را توضیح بدهی.',
    ],
  },
};
