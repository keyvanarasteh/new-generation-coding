import type { Locale } from '.';
import type { LessonId } from './curriculum';

type Levels = readonly [basic: string, intermediate: string, stretch: string];
type ProjectBriefs = Partial<Record<LessonId, Record<Locale, Levels>>>;

export const projectBriefs: ProjectBriefs = {
  'build-room-booking-checker': {
    en: ['Draw both decisions and verify all three cases by hand.', 'Implement and test the full rule in one language. Show the focused diff and test output.', 'Port it to a second language. Keep the same cases and add a check for invalid negative input with a documented result.'],
    tr: ['İki kararı çiz ve üç durumu elle doğrula.', 'Kuralın tamamını bir dilde uygula ve test et. Odaklı kod farkını ve test çıktısını göster.', 'Kuralı ikinci bir dile taşı. Aynı testleri koru ve geçersiz negatif girdi için belgelenmiş sonuçlu bir kontrol ekle.'],
    fa: ['هر دو تصمیم را رسم کن و سه حالت را دستی بررسی کن.', 'قاعدهٔ کامل را در یک زبان پیاده و آزمون کن. تفاوت متمرکز کد و خروجی آزمون را نشان بده.', 'قاعده را به زبان دوم منتقل کن. همان آزمون‌ها را نگه دار و برای ورودی منفی نامعتبر یک نتیجهٔ مستند و آزمون اضافه کن.'],
  },
  'build-library-checkout-checker': {
    en: ['Draw the availability check and the three-book limit. Trace the three given examples.', 'Implement one checkout function and test two and three borrowed books.', 'Add a test where both rules fail. Port the function or document how a second implementation would share the same cases.'],
    tr: ['Kitabın rafta olma kontrolünü ve üç kitap sınırını çiz. Verilen üç örneği izle.', 'Bir ödünç alma fonksiyonu uygula ve iki ile üç ödünç kitap durumlarını test et.', 'İki kuralın da sağlanmadığı bir test ekle. Fonksiyonu taşı ya da ikinci uygulamanın aynı durumları nasıl paylaşacağını belgele.'],
    fa: ['بررسی موجود بودن و سقف سه کتاب را رسم کن و سه مثال داده‌شده را دنبال کن.', 'تابع امانت را پیاده و وضعیت دو و سه کتاب امانتی را آزمایش کن.', 'آزمونی اضافه کن که هر دو قاعده برقرار نباشند. تابع را منتقل کن یا روش استفاده از همان حالت‌ها در پیاده‌سازی دوم را بنویس.'],
  },
  'build-quiz-scorer': {
    en: ['Trace the given answers with a table of position, expected letter, actual letter, and running score.', 'Implement the scorer and test partial matches, all incorrect answers, and unequal lengths.', 'Add empty input and a valid all-correct example. Reuse those cases when porting the scorer to a second language.'],
    tr: ['Verilen yanıtları konum, beklenen harf, gerçek harf ve toplam puan tablosuyla izle.', 'Puanlayıcıyı uygula. Kısmi eşleşmeyi, tümü yanlış yanıtları ve farklı uzunlukları test et.', 'Boş girdi ve tümü doğru örneği ekle. Puanlayıcıyı ikinci dile taşırken bu durumları yeniden kullan.'],
    fa: ['پاسخ‌ها را با جدول جایگاه، حرف مورد انتظار، حرف واقعی و نمرهٔ جاری دنبال کن.', 'نمره‌دهنده را پیاده و تطابق جزئی، همهٔ پاسخ‌های نادرست و طول‌های نابرابر را آزمایش کن.', 'ورودی خالی و مثال کاملاً درست اضافه کن و هنگام انتقال به زبان دوم همان موارد را استفاده کن.'],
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
    artifacts: 'Şemanı, beklenen sonuç tablosunu, kodunu, gerçek test çıktısını ve incelediğin commit’i ya da kod farkını ekle.',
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
    artifacts: 'نمودار، جدول نتیجهٔ مورد انتظار، کد، خروجی واقعی آزمون و کامیت یا تفاوت کد بازبینی‌شده را اضافه کن.',
    rubric: 'معیارهای بازبینی',
    checks: [
      'منطق · نمودار همهٔ مسیرها و مرزهای لازم را نشان می‌دهد.',
      'راستی‌آزمایی · آزمون‌ها حالت‌های پذیرش را بررسی می‌کنند و خروجی ثبت‌شده با کد سازگار است.',
      'بازبینی · تغییر هدف مشخصی دارد و می‌توانی تصمیم پیاده‌شده را توضیح بدهی.',
    ],
  },
};
