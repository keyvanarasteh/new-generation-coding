import type { Locale } from '../content';

type Document = {
  title: string;
  description: string;
  sections: readonly (readonly [heading: string, body: string])[];
};

export const legalSlugs = ['terms', 'privacy', 'browser-storage', 'acceptable-use', 'third-party', 'accessibility'] as const;
export type LegalSlug = (typeof legalSlugs)[number];

export const legalDocuments: Record<LegalSlug, Record<Locale, Document>> = {
  terms: {
    en: {
      title: 'Terms of use',
      description: 'The course, its examples, and its open-source license.',
      sections: [
        ['Using the course', 'New Generation Coding is an educational resource maintained by Keyvan Arasteh. Review and test the examples in your own environment before relying on their results. If you use an external coding agent, review its changes and its provider’s terms before sharing your code.'],
        ['License and availability', 'The project source and materials in the repository are available under Apache License 2.0. Its terms govern copying, modification, redistribution, and warranties for the licensed work. The site is offered as available. Mandatory rights under applicable law are preserved.'],
      ],
    },
    tr: {
      title: 'Kullanım koşulları',
      description: 'Ders, örnekler ve açık kaynak lisansı.',
      sections: [
        ['Dersi kullanma', 'Yeni Nesil Kodlama, Keyvan Arasteh tarafından yürütülen bir eğitim kaynağıdır. Sonuçlara güvenmeden önce örnekleri kendi ortamında incele ve test et. Harici bir kodlama ajanı kullanıyorsan kodunu paylaşmadan önce ajanın değişikliklerini ve sağlayıcının koşullarını incele.'],
        ['Lisans ve erişim', 'Depodaki proje kaynakları ve materyalleri Apache Lisansı 2.0 ile sunulur. Lisans, kopyalama, değiştirme, yeniden dağıtım ve garanti koşullarını belirler. Site mevcut haliyle sağlanır. Uygulanabilir hukuktaki zorunlu haklar saklıdır.'],
      ],
    },
    fa: {
      title: 'شرایط استفاده',
      description: 'دوره، نمونه‌ها و مجوز متن‌باز.',
      sections: [
        ['استفاده از دوره', 'برنامه‌نویسی نسل نو منبعی آموزشی است که کیوان آراسته آن را نگهداری می‌کند. پیش از اتکا به نتیجه‌ها، نمونه‌ها را در محیط خودت بررسی و آزمایش کن. اگر از عامل کدنویسی بیرونی استفاده می‌کنی، پیش از اشتراک کد تغییرات و شرایط ارائه‌دهنده را بررسی کن.'],
        ['مجوز و دسترسی', 'منبع و مطالب پروژه در مخزن با مجوز آپاچی ۲٫۰ ارائه می‌شوند. شرایط مجوز بر کپی، تغییر، بازتوزیع و تضمین‌های اثر دارای مجوز حاکم است. سایت به همان شکلی که در دسترس است ارائه می‌شود. حقوق الزامی طبق قانون قابل اجرا محفوظ است.'],
      ],
    },
  },
  privacy: {
    en: {
      title: 'Privacy notice',
      description: 'What the course stores, what you can send, and who receives it.',
      sections: [
        ['Project contact and hosting', 'Keyvan Arasteh operates the course and is the contact for privacy requests about course submissions. GitHub Pages hosts the site and processes network requests under GitHub’s privacy statement. The course has no accounts. Lesson completion stays in your browser.'],
        ['Public feedback', 'Choosing Send feedback sends your category, title, message and site language to Qrofessor Core API for course support. The endpoint stores the submission and connection IP, may make submitted fields available in its public feed, and can forward the report to the team via Telegram. The form asks you to acknowledge that visibility before sending.'],
        ['Optional diagnostic reports', 'Diagnostics are off initially. When enabled in Settings, the latest eligible browser error stays on this device for review. Choosing Send report authorizes sending the visible report to Core API’s restricted-read telemetry store for diagnosis. The service also receives the connection IP and browser user agent. The report uses a random ID, public course route, error category, language, and optional course script and line number.'],
        ['Optional usage analytics', 'When Google Analytics is configured and you choose Allow analytics, Google receives measurements for public home and lesson pages so we can understand course usage. These include the public page route, course language, a cookie identifier and standard connection, browser, device and session information. The integration excludes account identifiers, lesson completion, feedback and diagnostic reports. You can turn off future collection in Settings. Contact the maintainer privately about data already sent.'],
        ['Storage, control and rights', 'You can delete the local draft or turn off capture in Settings. Reports that have already reached a service must be handled through the maintainer. No fixed server retention period is stated for this course. Contact the maintainer privately with the report ID if you have one to ask about retention, access, correction or deletion, or exercise other applicable data rights.'],
      ],
    },
    tr: {
      title: 'Gizlilik bildirimi',
      description: 'Dersin neyi sakladığı, ne gönderebildiğin ve veriyi kimin aldığı.',
      sections: [
        ['Proje sorumlusu ve barındırma', 'Dersi Keyvan Arasteh işletir ve ders bildirimlerine ilişkin gizlilik taleplerini kabul eder. Siteyi GitHub Pages barındırır ve ağ isteklerini GitHub gizlilik bildirimi kapsamında işler. Ders hesabı yoktur. Tamamlanan dersler tarayıcında kalır.'],
        ['Herkese açık geri bildirim', 'Geri bildirim gönder’i seçtiğinde kategori, başlık, mesaj ve site dili ders desteği için Qrofessor Core API’ye gider. Servis bildirimi ve bağlantı IP adresini saklar, gönderilen alanları herkese açık akışında gösterebilir ve bildirimi Telegram üzerinden ekibe iletebilir. Form, göndermeden önce bu görünürlüğü onaylamanı ister.'],
        ['İsteğe bağlı tanılama raporları', 'Tanılama başlangıçta kapalıdır. Ayarlar’dan açınca son uygun tarayıcı hatası incelemek için cihazda kalır. Raporu gönder’i seçmek, görünen raporun tanılama için Core API’nin erişimi kısıtlı telemetri deposuna iletilmesine izin verir. Servis bağlantı IP adresini ve tarayıcı tanımlayıcısını da alır. Rapor rastgele kimlik, herkese açık ders yolu, hata türü, dil ve varsa ders betiği ile satır numarasını içerir.'],
        ['İsteğe bağlı kullanım analitiği', 'Google Analytics yapılandırıldığında ve analitiğe izin verdiğinde Google, ders kullanımını anlamamız için herkese açık ana sayfa ve ders ziyaretlerine ilişkin ölçümleri alır. Bunlar herkese açık sayfa yolu, ders dili, çerez tanımlayıcısı ve standart bağlantı, tarayıcı, cihaz ve oturum bilgilerini içerir. Hesap kimlikleri, ders tamamlama bilgisi, geri bildirim ve tanılama raporları gönderilmez. Ayarlar’dan gelecekteki veri toplamayı kapatabilirsin. Gönderilmiş veriler için proje sorumlusuyla özel olarak iletişime geç.'],
        ['Saklama, denetim ve haklar', 'Yerel taslağı Ayarlar’dan silebilir veya kaydı kapatabilirsin. Servise ulaşan raporlar için proje sorumlusuyla iletişim kur. Bu ders için belirli bir sunucu saklama süresi yayımlanmamıştır. Saklama, erişim, düzeltme, silme veya geçerli diğer veri hakların için varsa rapor kimliğiyle özel olarak iletişime geç.'],
      ],
    },
    fa: {
      title: 'اطلاعیهٔ حریم خصوصی',
      description: 'دوره چه چیزی ذخیره می‌کند، چه چیزی می‌توانی بفرستی و گیرنده کیست.',
      sections: [
        ['تماس با پروژه و میزبانی', 'کیوان آراسته دوره را اداره می‌کند و مسئول ارتباط دربارهٔ درخواست‌های حریم خصوصی ارسال‌های دوره است. گیت‌هاب پیجز سایت را میزبانی و درخواست‌های شبکه را طبق اطلاعیهٔ حریم خصوصی گیت‌هاب پردازش می‌کند. دوره حساب کاربری ندارد و تکمیل درس‌ها در مرورگر می‌ماند.'],
        ['بازخورد عمومی', 'با انتخاب «ارسال بازخورد»، دسته، عنوان، پیام و زبان سایت برای پشتیبانی دوره به Qrofessor Core API می‌رسند. سرویس پیام و IP اتصال را ذخیره می‌کند، می‌تواند فیلدهای ارسال‌شده را در فهرست عمومی نشان دهد و گزارش را از راه تلگرام به تیم برساند. فرم پیش از ارسال تأیید می‌خواهد که این وضعیت را می‌دانی.'],
        ['گزارش عیب‌یابی اختیاری', 'عیب‌یابی در ابتدا خاموش است. اگر در تنظیمات روشن شود، آخرین خطای واجد شرایط برای بررسی روی دستگاه می‌ماند. انتخاب «ارسال گزارش» اجازه می‌دهد گزارش مشاهده‌شده برای عیب‌یابی به بخش تله‌متری با دسترسی محدود Core API برود. سرویس IP اتصال و شناسهٔ مرورگر را نیز دریافت می‌کند. گزارش شناسهٔ تصادفی، مسیر عمومی درس، دستهٔ خطا، زبان و در صورت وجود نام فایل و شمارهٔ خط دارد.'],
        ['آمار بازدید اختیاری', 'اگر گوگل آنالیتیکس تنظیم شده باشد و اجازه بدهی، گوگل برای شناخت نحوهٔ استفاده از دوره، آمار بازدید از صفحهٔ اصلی و صفحه‌های عمومی درس را دریافت می‌کند. این داده‌ها شامل مسیر عمومی صفحه، زبان دوره، شناسهٔ کوکی و اطلاعات معمول اتصال، مرورگر، دستگاه و نشست است. شناسهٔ حساب، وضعیت تکمیل درس، بازخورد و گزارش عیب‌یابی ارسال نمی‌شود. می‌توانی گردآوری داده‌های بعدی را در تنظیمات خاموش کنی. دربارهٔ داده‌های ارسال‌شده، خصوصی با مسئول پروژه تماس بگیر.'],
        ['نگهداری، کنترل و حقوق', 'در تنظیمات می‌توانی پیش‌نویس محلی را حذف یا ثبت خطا را خاموش کنی. برای گزارش‌های رسیده به سرویس با مسئول پروژه تماس بگیر. برای این دوره دورهٔ ثابت نگهداری سرور اعلام نشده است. برای پرسش دربارهٔ نگهداری، دسترسی، اصلاح یا حذف، یا اعمال سایر حقوق دادهٔ قابل اجرا، به‌صورت خصوصی و در صورت وجود با شناسهٔ گزارش تماس بگیر.'],
      ],
    },
  },
  'browser-storage': {
    en: {
      title: 'Cookies and browser storage',
      description: 'Progress, the offline cache, and diagnostic preferences.',
      sections: [
        ['What this course stores', 'Browser storage keeps completed lessons, your chosen color mode, any analytics choice, and, if enabled, the diagnostic preference and one draft. Session storage records that the launch screen was shown in the tab. The service worker caches the published course and its assets for offline reading.'],
        ['Analytics cookies', 'When analytics is available and you allow it, Google Analytics can set first-party course cookies named ngcga_ga and ngcga_ga_… to measure visits and sessions. Turning analytics off in Settings stops future measurement and removes those cookies where the browser allows it.'],
        ['Clear saved data', 'Turning off diagnostics in Settings removes the local diagnostic draft. Clearing site data in your browser removes progress, preferences, and cached lessons for that site. GitHub and external sites can have their own storage practices.'],
      ],
    },
    tr: {
      title: 'Çerezler ve tarayıcı deposu',
      description: 'İlerleme, çevrimdışı önbellek ve tanılama tercihleri.',
      sections: [
        ['Dersin sakladığı veriler', 'Tarayıcı deposunda tamamlanan dersler, seçilen renk modu, varsa analitik tercihi ve açılırsa tanılama tercihi ile bir taslak tutulur. Oturum deposu açılış ekranının sekmede gösterildiğini hatırlar. Servis çalışanı yayımlanan dersi ve dosyalarını çevrimdışı erişim için önbelleğe alır.'],
        ['Analitik çerezleri', 'Analitik kullanılabilir durumdaysa ve izin verirsen Google Analytics, ziyaretleri ve oturumları ölçmek için ngcga_ga ve ngcga_ga_… adlı birinci taraf ders çerezlerini oluşturabilir. Ayarlar’dan analitiği kapatmak sonraki ölçümleri durdurur ve tarayıcı izin veriyorsa bu çerezleri siler.'],
        ['Kayıtlı verileri silme', 'Ayarlar’dan tanılamayı kapatmak yerel taslağı siler. Tarayıcıdan site verilerini temizlemek ilerlemeyi, tercihleri ve önbellekteki dersleri kaldırır. GitHub ve harici siteler farklı yöntemler kullanabilir.'],
      ],
    },
    fa: {
      title: 'کوکی و فضای ذخیره‌سازی مرورگر',
      description: 'پیشرفت، حافظهٔ آفلاین و تنظیمات عیب‌یابی.',
      sections: [
        ['دوره چه چیزی ذخیره می‌کند', 'فضای مرورگر درس‌های تکمیل‌شده، حالت رنگ انتخابی، انتخاب آمار بازدید و در صورت فعال‌سازی، تنظیم عیب‌یابی و یک پیش‌نویس را نگه می‌دارد. فضای نشست نمایش صفحهٔ شروع در زبانه را ثبت می‌کند. سرویس‌ورکر دوره و فایل‌های منتشرشده را برای دسترسی آفلاین ذخیره می‌کند.'],
        ['کوکی‌های آمار بازدید', 'اگر آمار بازدید در دسترس باشد و اجازه بدهی، گوگل آنالیتیکس می‌تواند برای اندازه‌گیری بازدیدها و نشست‌ها کوکی‌های متعلق به همین سایت را با نام‌های ngcga_ga و ngcga_ga_… تنظیم کند. خاموش کردن آمار بازدید در تنظیمات اندازه‌گیری‌های بعدی را متوقف می‌کند و اگر مرورگر اجازه بدهد این کوکی‌ها را پاک می‌کند.'],
        ['پاک کردن داده‌های ذخیره‌شده', 'خاموش کردن عیب‌یابی در تنظیمات پیش‌نویس محلی را حذف می‌کند. پاک کردن داده‌های سایت در مرورگر، پیشرفت، تنظیمات و درس‌های آفلاین را برمی‌دارد. گیت‌هاب و سایت‌های بیرونی ممکن است روش‌های ذخیره‌سازی خودشان را داشته باشند.'],
      ],
    },
  },
  'acceptable-use': {
    en: {
      title: 'Acceptable use',
      description: 'Use the examples and feedback channels responsibly.',
      sections: [
        ['Practice in an authorized environment', 'Use the exercises on your own materials or systems you have permission to use. Respect other people’s privacy, intellectual property, and access controls.'],
        ['Keep reporting channels useful', 'Send relevant feedback and avoid harassment, spam, and private information in public submissions. Report security concerns directly to the maintainer using the private contact on the feedback page.'],
      ],
    },
    tr: {
      title: 'Kabul edilebilir kullanım',
      description: 'Örnekleri ve geri bildirim kanallarını sorumlu biçimde kullan.',
      sections: [
        ['Yetkili ortamda alıştırma yap', 'Alıştırmaları kendi materyallerinde ya da kullanmaya yetkili olduğun sistemlerde yap. Başkalarının gizliliğine, fikri haklarına ve erişim denetimlerine saygı göster.'],
        ['Bildirim kanallarını amacına uygun kullan', 'Konuyla ilgili bildirim gönder. Herkese açık bildirimlerde özel bilgi, taciz ve istenmeyen mesajlar bulunmasın. Güvenlik sorunlarında geri bildirim sayfasındaki özel iletişim yolunu kullan.'],
      ],
    },
    fa: {
      title: 'استفادهٔ پذیرفتنی',
      description: 'از نمونه‌ها و راه‌های بازخورد مسئولانه استفاده کن.',
      sections: [
        ['در محیط مجاز تمرین کن', 'تمرین‌ها را روی منابع خودت یا سامانه‌هایی که اجازهٔ استفاده از آن‌ها را داری انجام بده. به حریم خصوصی، مالکیت فکری و کنترل دسترسی دیگران احترام بگذار.'],
        ['راه‌های گزارش را مفید نگه دار', 'بازخورد مرتبط بفرست و در گزارش عمومی از آزار، پیام ناخواسته و اطلاعات خصوصی پرهیز کن. مشکل امنیتی را از راه تماس خصوصی در صفحهٔ بازخورد به مسئول پروژه گزارش بده.'],
      ],
    },
  },
  'third-party': {
    en: {
      title: 'License and third-party notices',
      description: 'The project license and the tools used to build and host the site.',
      sections: [
        ['Course license', 'The original course source and materials are distributed under Apache License 2.0. The repository LICENSE file contains the governing license text.'],
        ['Persian typography', 'Vazirmatn is provided by the Vazirmatn Project Authors under the SIL Open Font License 1.1. The course serves the font from this site.'],
        ['Build and test tools', 'Astro is distributed under the MIT License. Sharp and Playwright are distributed under Apache License 2.0. These tools have their own dependency notices. GitHub Pages hosts the rendered site, and Qrofessor Core API receives feedback and optional diagnostics under their respective service terms.'],
      ],
    },
    tr: {
      title: 'Lisans ve üçüncü taraf bildirimleri',
      description: 'Proje lisansı ve sitenin derleme ve barındırma araçları.',
      sections: [
        ['Ders lisansı', 'Dersin özgün kaynak kodu ve materyalleri Apache Lisansı 2.0 ile dağıtılır. Geçerli lisans metni depodaki LICENSE dosyasındadır.'],
        ['Farsça yazı tipi', 'Vazirmatn, Vazirmatn Projesi yazarları tarafından SIL Açık Yazı Tipi Lisansı 1.1 ile sunulur. Yazı tipi bu siteden yüklenir.'],
        ['Derleme ve test araçları', 'Astro MIT Lisansı, Sharp ve Playwright Apache Lisansı 2.0 ile dağıtılır. Araçların bağımlılıkları kendi lisans bildirimlerine sahiptir. GitHub Pages oluşturulan siteyi barındırır. Qrofessor Core API geri bildirim ve isteğe bağlı tanılamaları kendi hizmet koşulları kapsamında alır.'],
      ],
    },
    fa: {
      title: 'مجوز و اطلاعیه‌های طرف ثالث',
      description: 'مجوز پروژه و ابزارهای ساخت و میزبانی سایت.',
      sections: [
        ['مجوز دوره', 'کد منبع و مطالب اصلی دوره با مجوز آپاچی ۲٫۰ توزیع می‌شوند. متن حاکم مجوز در فایل LICENSE مخزن آمده است.'],
        ['قلم فارسی', 'وزیرمتن ساختهٔ پدیدآورندگان پروژهٔ وزیرمتن است و با مجوز آزاد قلم SIL نسخهٔ ۱٫۱ منتشر می‌شود. قلم از همین وب‌سایت بارگیری می‌شود.'],
        ['ابزارهای ساخت و آزمون', 'Astro با مجوز MIT و Sharp و Playwright با مجوز آپاچی ۲٫۰ توزیع می‌شوند. وابستگی‌های آن‌ها اطلاعیه‌های جداگانه دارند. گیت‌هاب پیجز میزبان سایت است و Qrofessor Core API طبق شرایط خدمات خود بازخورد و گزارش اختیاری عیب‌یابی را دریافت می‌کند.'],
      ],
    },
  },
  accessibility: {
    en: {
      title: 'Accessibility statement',
      description: 'Keyboard interaction, language support and reduced motion.',
      sections: [
        ['Design approach', 'The course aims to meet WCAG 2.2 AA. It includes keyboard-operable controls, visible focus, right-to-left Persian, and reduced-motion support. Lesson explanations and practice checks are readable without JavaScript.'],
        ['Limits and feedback', 'Interactive exercises, install controls, progress, and report submission depend on browser support and JavaScript. The course has automated checks for selected accessibility behaviors. Contact the maintainer or choose Accessibility on the feedback page to report a barrier.'],
      ],
    },
    tr: {
      title: 'Erişilebilirlik bildirimi',
      description: 'Klavye etkileşimi, dil desteği ve azaltılmış hareket.',
      sections: [
        ['Tasarım yaklaşımı', 'Ders WCAG 2.2 AA düzeyini hedefler. Klavyeyle kullanılabilen kontroller, görünür odak, sağdan sola Farsça ve azaltılmış hareket desteği vardır. Ders açıklamaları ve alıştırma kontrolleri JavaScript olmadan okunabilir.'],
        ['Sınırlar ve geri bildirim', 'Etkileşimli alıştırmalar, kurulum, ilerleme ve rapor gönderimi tarayıcı desteğine ve JavaScript’e bağlıdır. Seçili erişilebilirlik davranışları otomatik olarak test edilir. Bir engeli bildirmek için proje sorumlusuna ulaş veya geri bildirim sayfasında Erişilebilirlik’i seç.'],
      ],
    },
    fa: {
      title: 'بیانیهٔ دسترس‌پذیری',
      description: 'کنترل با صفحه‌کلید، پشتیبانی زبان و کاهش حرکت.',
      sections: [
        ['روش طراحی', 'دوره سطح WCAG 2.2 AA را هدف می‌گیرد. کنترل با صفحه‌کلید، نشانگر فوکوس، فارسی راست‌به‌چپ و کاهش حرکت در نظر گرفته شده‌اند. توضیح درس و بررسی تمرین بدون جاوااسکریپت هم خواندنی است.'],
        ['محدودیت و بازخورد', 'تمرین تعاملی، نصب، پیشرفت و ارسال گزارش به پشتیبانی مرورگر و جاوااسکریپت وابسته‌اند. برخی ویژگی‌های دسترس‌پذیری آزمون خودکار دارند. برای گزارش مانع، با مسئول پروژه تماس بگیر یا در صفحهٔ بازخورد «دسترس‌پذیری» را انتخاب کن.'],
      ],
    },
  },
};
