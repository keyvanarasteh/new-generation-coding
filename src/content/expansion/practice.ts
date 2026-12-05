export const expandedPractice = {
  "spot-missing-rule": {
    en: ["Adding polite adjectives like \"fast\" or \"easy\" instead of the approval rule.", "Rewrite \"Build a locker assignment tool\" so it states who requests a locker and the exact condition that approves or declines it.", "One sentence naming the student, the locker request, and a concrete decline condition such as zero free lockers."],
    tr: ["Kural yerine \"hızlı\" ya da \"kolay\" gibi sıfatlar eklemek.", "\"Dolap atama aracı yap\" isteğini, kimin dolap istediğini ve kabul/ret koşulunu belirtecek şekilde yeniden yaz.", "Öğrenciyi, dolap isteğini ve sıfır boş dolap gibi net bir ret koşulunu içeren tek cümle."],
    fa: ["افزودن صفت‌هایی مثل «سریع» یا «ساده» به‌جای شرط تصمیم.", "درخواست «ابزار تخصیص کمد بساز» را طوری بازنویسی کن که درخواست‌کننده و شرط دقیق پذیرش یا رد مشخص باشد.", "یک جمله که دانشجو، درخواست کمد و شرط رد مشخص (مانند صفر کمد خالی) را بیان کند."],
  },
  "separate-rule-from-ui": {
    en: ["Mixing colors or button labels into the acceptance criteria of a calculation function.", "From a library checkout note, separate \"max 3 borrowed books\" and \"highlight overdue count in bold text\" into rule vs. screen detail.", "The 3-book limit is marked as a core rule; bold text styling is marked as a screen detail."],
    tr: ["Renk veya düğme metinlerini hesaplama fonksiyonunun kabul kriterine karıştırmak.", "Bir kütüphane notunda \"en fazla 3 ödünç kitap\" ile \"gecikme sayısını kalın yaz\" ifadelerini kural ve ekran ayrıntısı olarak ayır.", "3 kitap sınırı temel kural; kalın yazı ekran ayrıntısı olarak ayrılır."],
    fa: ["آمیختن رنگ یا متن دکمه با معیار پذیرش تابع تصمیم.", "در یادداشت کتابخانه، «حداکثر ۳ کتاب امانتی» و «نمایش تعداد دیرکرد با خط پررنگ» را به قانون و جزئیات صفحه تفکیک کن.", "سقف ۳ کتاب به‌عنوان قانون اصلی و خط پررنگ به‌عنوان جزئیات صفحه مشخص شده است."],
  },
  "state-assumptions-constraints": {
    en: ["Leaving out whether zero seats or fractional numbers like 1.5 are allowed.", "List two explicit constraints for a study-room seat count input (e.g., whole integer, maximum room capacity 12).", "Two written constraints naming allowed type and numeric bounds."],
    tr: ["Sıfırın ya da 1.5 gibi kesirli sayıların geçerli olup olmadığını yazmamak.", "Çalışma odası koltuk sayısı girdisi için iki açık kısıt yaz (ör. tam sayı, azami 12 koltuk).", "İzin verilen türü ve sayısal sınırları belirten iki yazılı kısıt."],
    fa: ["مشخص نکردن اینکه آیا صفر یا عدد اعشاری مثل 1.5 مجاز است یا نه.", "برای ورودی تعداد صندلی اتاق مطالعه دو محدودیت صریح بنویس (مانند عدد صحیح و حداکثر ظرفیت ۱۲).", "دو محدودیت مکتوب که نوع مجاز و کران‌های عددی را بیان می‌کنند."],
  },
  "define-valid-input-range": {
    en: ["Forgetting the upper bound so freeSeats = 50 is accepted for an 8-seat room.", "Declare the valid range for a study room with 8 total seats (requestedSeats and freeSeats).", "Exact inclusive ranges: freeSeats in 0..8 and requestedSeats in 1..8 (whole integers)."],
    tr: ["Üst sınırı unutup 8 koltuklu oda için freeSeats = 50 değerini kabul etmek.", "Toplam 8 koltuklu bir çalışma odası için freeSeats ve requestedSeats geçerli aralıklarını yaz.", "Tam sayı aralıkları: freeSeats 0..8 ve requestedSeats 1..8."],
    fa: ["فراموش کردن کران بالا به طوری که freeSeats = 50 برای اتاق ۸ نفره مجاز شود.", "برای اتاق مطالعهٔ ۸ صندلی، بازهٔ معتبر freeSeats و requestedSeats را بنویس.", "بازه‌های صحیح و شامل کران: freeSeats در 0..8 و requestedSeats در 1..8."],
  },
  "handle-missing-or-invalid-input": {
    en: ["Writing an expected output for invalid input without first declaring whether invalid input returns an error or a fallback value.", "Write a one-line invalid-input policy for the Classroom Quiz Scorer when answer length differs from key length, plus one example case.", "A stated policy (\"unequal lengths return INVALID_LENGTH error\") paired with key [A,B,C] and answers [A,B] → INVALID_LENGTH."],
    tr: ["Politikayı açıklamadan geçersiz girdi için beklenen sonuç yazmak.", "Sınıf Sınavı Puanlayıcısı için yanıt uzunluğu anahtardan farklıysa uygulanacak geçersiz girdi politikasını ve bir örneği yaz.", "Açık politika (\"farklı uzunluklar INVALID_LENGTH hatası döndürür\") ve [A,B,C] ile [A,B] → INVALID_LENGTH örneği."],
    fa: ["نوشتن خروجی مورد انتظار برای دادهٔ نامعتبر بدون اعلام قبلی سیاست خطا.", "برای نمره‌دهندهٔ آزمون کلاسی وقتی طول پاسخ با کلید برابر نیست، یک سیاست یک‌جمله‌ای و یک نمونه بنویس.", "سیاست صریح («طول نابرابر خطای INVALID_LENGTH می‌دهد») همراه نمونهٔ [A,B,C] و [A,B] ← INVALID_LENGTH."],
  },
  "distinguish-data-and-state": {
    en: ["Testing a request without recording the starting schedule state.", "For a room booking check, list two request items and one stored state item.", "Request items: room ID and time slot; Stored state: schedule availability map."],
    tr: ["Başlangıç takvim durumunu belirtmeden isteği test etmek.", "Oda rezervasyon kontrolü için iki istek öğesi ve bir kayıtlı durum öğesi yaz.", "İstek öğeleri: oda kodu ve saat; Kayıtlı durum: takvim uygunluk kaydı."],
    fa: ["آزمون درخواست بدون ثبت وضعیت اولیهٔ تقویم اتاق‌ها.", "برای بررسی رزرو اتاق، دو مورد درخواست و یک مورد وضعیت ذخیره‌شده نام ببر.", "موارد درخواست: شناسهٔ اتاق و بازهٔ زمانی؛ وضعیت ذخیره‌شده: جدول وضعیت اتاق‌ها."],
  },
  "pair-positive-negative-examples": {
    en: ["Changing both book availability and borrowed count in the same declining example.", "Write a clean positive/negative pair for the Library Checkout rule that isolates the 3-book limit.", "(available=true, borrowed=2) → true paired with (available=true, borrowed=3) → false."],
    tr: ["Ret örneğinde hem kitabın rafta olmasını hem ödünç sayısını aynı anda değiştirmek.", "Kütüphane ödünç alma kuralında 3 kitap sınırını yalıtan temiz bir kabul/ret çifti yaz.", "(available=true, borrowed=2) → true ile (available=true, borrowed=3) → false."],
    fa: ["تغییر دادن هم‌زمان موجودی کتاب و تعداد کتاب امانتی در نمونهٔ رد.", "برای قانون امانت کتابخانه یک جفت پذیرش/رد بنویس که فقط سقف ۳ کتاب را آزمایش کند.", "(available=true, borrowed=2) ← true در کنار (available=true, borrowed=3) ← false."],
  },
  "trace-state-before-and-after": {
    en: ["Incrementing borrowed count even when the second request is declined at the limit.", "Trace a library reader starting at borrowed = 2 through two consecutive checkout requests for available books.", "After request 1: Accept, borrowed = 3. After request 2: Decline, borrowed stays 3."],
    tr: ["İkinci istek sınırda reddedildiği hâlde ödünç sayısını artırmak.", "borrowed = 2 ile başlayan okuru, raftaki iki kitap için art arda gelen iki ödünç isteği boyunca izle.", "1. istek sonrası: Kabul, borrowed = 3. 2. istek sonrası: Ret, borrowed 3 kalır."],
    fa: ["افزودن به شمارندهٔ کتاب حتی پس از رد شدن درخواست دوم در سقف مجاز.", "خواننده‌ای با borrowed = 2 را در دو درخواست امانت پیاپی برای کتاب‌های موجود دنبال کن.", "پس از درخواست ۱: پذیرش، borrowed = 3. پس از درخواست ۲: رد، borrowed روی ۳ می‌ماند."],
  },
  "write-boundary-example-by-hand": {
    en: ["Testing 0 minutes and 30 minutes while skipping 9, 10, and 11.", "Write a three-neighbor hand example for a workshop requiring at least 10 minutes of check-in buffer.", "9 → Declined, 10 → Accepted, 11 → Accepted."],
    tr: ["9, 10 ve 11 yerine yalnızca 0 ve 30 dakikayı test etmek.", "En az 10 dakika giriş süresi isteyen bir atölye için üç komşulu sınır örneği yaz.", "9 → Ret, 10 → Kabul, 11 → Kabul."],
    fa: ["آزمودن ۰ و ۳۰ دقیقه و جا انداختن ۹، ۱۰ و ۱۱.", "برای کارگاهی که دست‌کم ۱۰ دقیقه زمان ورود می‌خواهد، سه نمونهٔ مرزی بنویس.", "۹ ← رد، ۱۰ ← پذیرش، ۱۱ ← پذیرش."],
  },
  "check-conflicting-rules": {
    en: ["Leaving both sentences unchanged and hoping the programmer guesses safety-first.", "Resolve this conflict: \"Honor students get automatic library checkout\" vs. \"Reference-only books never leave the library.\"", "A precedence sentence (\"Reference-only restriction overrides honor-student status\") plus the overlap example → Decline."],
    tr: ["İki cümleyi olduğu gibi bırakıp programcının tahmin etmesini beklemek.", "\"Onur öğrencileri otomatik kitap alabilir\" ile \"Başvuru kitapları kütüphaneden çıkamaz\" çelişkisini çöz.", "Öncelik cümlesi (\"Başvuru kitabı yasağı önceliklidir\") ve kesişim örneği → Ret."],
    fa: ["رها کردن هر دو جمله بدون تعیین اولویت.", "این تعارض را حل کن: «دانشجویان ممتاز امانت خودکار دارند» در برابر «کتاب‌های مرجع هرگز از کتابخانه خارج نمی‌شوند.»", "جملهٔ اولویت («ممنوعیت خروج کتاب مرجع بر وضعیت ممتاز اولویت دارد») همراه نمونهٔ هم‌پوشانی ← رد."],
  },
  "turn-edge-case-into-check": {
    en: ["Writing \"handle negative numbers safely\" without naming the exact expected output or error.", "Convert the edge case \"negative freeSeats\" into a concrete three-part acceptance check.", "Input freeSeats = -1, Policy = invalid input error, Check = returns INVALID_FREE_SEATS."],
    tr: ["Beklenen çıktıyı ya da hatayı yazmadan \"negatifleri güvenle yönet\" demek.", "\"Negatif freeSeats\" uç durumunu üç parçalı somut bir kabul kontrolüne dönüştür.", "Girdi freeSeats = -1, Politika = geçersiz girdi hatası, Kontrol = INVALID_FREE_SEATS döner."],
    fa: ["نوشتن «اعداد منفی را ایمن مدیریت کن» بدون بیان خروجی یا خطای دقیق.", "حالت خاص «freeSeats منفی» را به یک معیار پذیرش سه‌بخشی و دقیق تبدیل کن.", "ورودی freeSeats = -1، سیاست = خطای ورودی نامعتبر، معیار = بازگشت INVALID_FREE_SEATS."],
  },
  "review-spec-for-ambiguity": {
    en: ["Leaving \"good enough\" or the valid score range (0..100) undefined.", "Audit \"Students pass when their score is good enough\" and rewrite it into an unambiguous 2-sentence contract.", "Input integer score in 0..100; score < 0 or > 100 returns INVALID_SCORE; score >= 60 returns Pass, else Try again."],
    tr: ["\"Yeterince iyi\" eşiğini ya da 0..100 geçerli aralığını tanımsız bırakmak.", "\"Puanı yeterince iyi olan öğrenci geçer\" cümlesini denetleyip belirsizliği olmayan 2 cümlelik ortak kurallara çevir.", "Girdi 0..100 tam sayı score; aralık dışı INVALID_SCORE; score >= 60 Geçti, aksi Tekrar dene."],
    fa: ["تعریف نکردن مرز «به اندازهٔ کافی خوب» یا بازهٔ معتبر ۰ تا ۱۰۰.", "جملهٔ «دانشجو وقتی نمره‌اش به اندازهٔ کافی خوب باشد قبول است» را بازبینی و به قانون مشترک ۲ جمله‌ای بی‌ابهام تبدیل کن.", "ورودی عدد صحیح در بازهٔ 0..100؛ خارج از بازه INVALID_SCORE؛ score >= 60 قبول وگرنه تلاش دوباره."],
  },
  "find-missing-step-in-sequence": {
    en: ["Adding a second check instead of adding the missing state update (writing roomStatus = booked).", "Compare a 4-step study-room booking sequence (1. Read roomStatus, 2. Confirm roomStatus is free, 3. Print ticket, 4. End) against what happens when two students book the same room, and write down the exact missing step and where it belongs.", "Identify Step 3.5 as 'Set roomStatus = booked' placed immediately before printing the ticket or ending the sequence."],
    tr: ["Eksik durum güncellemesini (roomStatus = booked yazmak) eklemek yerine ikinci bir kontrol eklemek.", "4 adımlı bir çalışma odası rezervasyon dizisini (1. roomStatus oku, 2. roomStatus boş mu doğrula, 3. Bilet yazdır, 4. Bitir) iki öğrenci aynı odayı ayırtmaya çalıştığında ne olacağıyla karşılaştırın ve eksik adımı ile yerini yazın.", "3.5 adımını 'roomStatus = booked olarak ayarla' şeklinde tanımlayıp bileti yazdırmadan veya diziyi bitirmeden hemen önceye yerleştirmek."],
    fa: ["اضافه کردن یک بررسی دوباره به جای اضافه کردن گام به‌روزرسانی وضعیت (نوشتن roomStatus = booked).", "یک توالی ۴ مرحله‌ای رزرو اتاق مطالعه (۱. خواندن roomStatus، ۲. تایید آزاد بودن roomStatus، ۳. چاپ بلیت، ۴. پایان) را در حالتی که دو دانشجو هم‌زمان یک اتاق را رزرو می‌کنند بررسی کنید و گام جاافتاده و جای دقیق آن را بنویسید.", "مشخص کردن گام ۳.۵ به عنوان «تنظیم roomStatus = booked» بلافاصله پیش از چاپ بلیت یا پایان توالی."],
  },
  "guard-against-blocked-step": {
    en: ["Placing (C) Mark room as booked before checking (B) studentId is active or (D) room is free.", "Put these 4 study-room booking steps into a safe order: (A) Print door code, (B) Check studentId is active, (C) Mark room as booked, (D) Check room is free.", "Order B -> D -> C -> A (or D -> B -> C -> A), with both checks strictly before marking the room booked and printing the code."],
    tr: ["(B) studentId aktif mi veya (D) oda boş mu kontrollerinden önce (C) Odayı rezerve edildi olarak işaretlemek.", "Şu 4 çalışma odası rezervasyon adımını güvenli sıraya koyun: (A) Kapı kodunu yazdır, (B) studentId aktif mi kontrol et, (C) Odayı rezerve edildi olarak işaretle, (D) Oda boş mu kontrol et.", "B -> D -> C -> A (veya D -> B -> C -> A) sırası; her iki kontrolün de odayı işaretlemeden ve kodu yazdırmadan kesinlikle önce gelmesi."],
    fa: ["قرار دادن (C) علامت‌گذاری اتاق به‌عنوان رزروشده پیش از بررسی (B) فعال بودن studentId یا (D) آزاد بودن اتاق.", "این ۴ گام رزرو اتاق مطالعه را به ترتیب ایمن بچینید: (A) چاپ کد در، (B) بررسی فعال بودن studentId، (C) علامت‌گذاری اتاق به‌عنوان رزروشده، (D) بررسی آزاد بودن اتاق.", "ترتیب B -> D -> C -> A (یا D -> B -> C -> A)، به‌طوری که هر دو بررسی دقیقاً پیش از علامت‌گذاری اتاق و چاپ کد قرار بگیرند."],
  },
  "choose-inclusive-or-strict-threshold": {
    en: ["Using < 4 instead of <= 4 for 'up to 4', or >= 3 instead of > 3 for 'more than 3'.", "A library rule states: 'A student may borrow up to 4 books at once, and gets a reminder if overdueDays is more than 3.' Write the exact operator and boundary result for books = 4 and overdueDays = 3.", "books <= 4 gives true at books = 4 (allowed); overdueDays > 3 gives false at overdueDays = 3 (no reminder yet)."],
    tr: ["'En fazla 4' için <= 4 yerine < 4 kullanmak veya '3'ten fazla' için > 3 yerine >= 3 kullanmak.", "Bir kütüphane kuralı şöyle der: 'Bir öğrenci aynı anda en fazla 4 kitap ödünç alabilir ve overdueDays 3'ten fazla ise hatırlatma alır.' books = 4 ve overdueDays = 3 için doğru operatörü ve sınır sonucunu yazın.", "books <= 4 ifadesi books = 4 değerinde true verir (izin verilir); overdueDays > 3 ifadesi overdueDays = 3 değerinde false verir (henüz hatırlatma yok)."],
    fa: ["استفاده از < 4 به جای <= 4 برای «حداکثر ۴»، یا >= 3 به جای > 3 برای «بیشتر از ۳».", "قانون کتابخانه می‌گوید: «یک دانشجو می‌تواند هم‌زمان حداکثر ۴ کتاب امانت بگیرد و اگر overdueDays بیشتر از ۳ باشد یادآوری دریافت می‌کند.» عملگر دقیق و نتیجه مرزی را برای books = 4 و overdueDays = 3 بنویسید.", "books <= 4 در books = 4 مقدار true می‌دهد (مجاز)؛ overdueDays > 3 در overdueDays = 3 مقدار false می‌دهد (هنوز یادآوری ارسال نمی‌شود)."],
  },
  "invert-rule-with-not": {
    en: ["Keeping 'isNotReturned' and dropping NOT, or flipping both the name and keeping NOT in the same direction.", "Rewrite this confusing rule without a double negative: 'Allow lab equipment loan if NOT isNotReturnedPreviousLoan.' Give both the renamed flag and the clear NOT expression.", "Rename the flag to hasUnreturnedLoan (or previousLoanReturned) and write 'NOT hasUnreturnedLoan' (or 'previousLoanReturned == true')."],
    tr: ["'isNotReturned' adını koruyup DEĞİL ifadesini atmak veya hem adı ters çevirip hem de DEĞİL ifadesini aynı yönde bırakmak.", "Şu kafa karıştırıcı kuralı çift olumsuzluk olmadan yeniden yazın: 'DEĞİL isNotReturnedPreviousLoan ise laboratuvar ekipmanı ödüncüne izin ver.' Hem yeniden adlandırılmış bayrağı hem de açık DEĞİL ifadesini yazın.", "Bayrağı hasUnreturnedLoan (veya previousLoanReturned) olarak adlandırıp 'DEĞİL hasUnreturnedLoan' (veya 'previousLoanReturned == true') yazmak."],
    fa: ["نگه داشتن نام 'isNotReturned' و حذف NOT، یا برعکس کردن نام و هم‌زمان نگه داشتن NOT در همان جهت.", "این قانون گیج‌کننده را بدون دوگانه‌منفی بازنویسی کنید: «اگر NOT isNotReturnedPreviousLoan بود، اجازه امانت تجهیزات آزمایشگاه بده.» هم نام جدید پرچم و هم عبارت روشن NOT را بنویسید.", "تغییر نام پرچم به hasUnreturnedLoan (یا previousLoanReturned) و نوشتن 'NOT hasUnreturnedLoan' (یا 'previousLoanReturned == true')."],
  },
  "order-multi-branch-decisions": {
    en: ["Checking daysLate >= 1 first, which traps 15 days and 35 days inside Small Fee.", "Order a library late-fee tier flowchart from highest to lowest daysLate: 30+ days -> Account Frozen, 14+ days -> High Fee, 1+ days -> Small Fee, 0 days -> On Time.", "A four-step decision chain ordered daysLate >= 30, then >= 14, then >= 1, with 0 falling to On Time."],
    tr: ["Önce daysLate >= 1 kontrolü yaparak 15 ve 35 günlük gecikmeleri Küçük Ücret dalında yakalamak.", "Bir kütüphane gecikme cezası akış şemasını daysLate değerine göre en yüksekten en düşüğe sırala: 30+ gün -> Hesap Donduruldu, 14+ gün -> Yüksek Ücret, 1+ gün -> Küçük Ücret, 0 gün -> Zamanında.", "daysLate >= 30, ardından >= 14, ardından >= 1 şeklinde sıralanmış ve 0 değerini Zamanında dalına gönderen dört adımlı bir karar zinciri."],
    fa: ["بررسی daysLate >= 1 در ابتدا، که دیرکردهای ۱۵ و ۳۵ روزه را در شاخهٔ جریمهٔ کم گرفتار می‌کند.", "فلوچارت جریمهٔ دیرکرد کتابخانه را بر اساس daysLate از بیشترین به کمترین مرتب کن: ۳۰+ روز -> مسدود شدن حساب، ۱۴+ روز -> جریمهٔ زیاد، ۱+ روز -> جریمهٔ کم، ۰ روز -> به‌موقع.", "یک زنجیرهٔ تصمیم چهارمرحله‌ای با ترتیب daysLate >= 30، سپس >= 14، سپس >= 1، و رفتن مقدار ۰ به شاخهٔ به‌موقع."],
  },
  "compare-nested-vs-combined-rules": {
    en: ["Using a combined AND diamond that only outputs Booking Rejected when distinct instructions are required.", "Design a study-room booking check for two rules: groupSize >= 2 and roomIsFree == true. Choose nested or combined AND so the student knows whether to add a teammate or pick another time.", "A nested two-diamond flowchart where groupSize >= 2 failing outputs Need at least 2 students, and roomIsFree == true failing outputs Room already booked."],
    tr: ["Ayrı yönlendirmeler gerekirken yalnızca Rezervasyon Reddedildi çıktısı veren birleşik VE baklavası kullanmak.", "İki kural için bir çalışma odası rezervasyon kontrolü tasarla: groupSize >= 2 ve roomIsFree == true. Öğrencinin bir arkadaş mı eklemesi yoksa başka bir saat mi seçmesi gerektiğini bilmesi için iç içe veya birleşik VE seç.", "groupSize >= 2 başarısız olduğunda En az 2 öğrenci gerekli, roomIsFree == true başarısız olduğunda Oda zaten dolu çıktısını veren iki baklavalı iç içe bir akış şeması."],
    fa: ["استفاده از یک لوزی ترکیبی AND که با وجود نیاز به راهنمایی جداگانه، فقط پیام کلی رزرو رد شد را چاپ می‌کند.", "یک بررسی رزرو اتاق مطالعه برای دو قانون طراحی کن: groupSize >= 2 و roomIsFree == true. بین تودرتو و ترکیب AND طوری انتخاب کن که دانشجو بفهمد باید هم‌گروهی اضافه کند یا زمان دیگری بردارد.", "یک فلوچارت تودرتوی دولوزی که در آن رد شدن groupSize >= 2 خروجی حداقل ۲ دانشجو لازم است و رد شدن roomIsFree == true خروجی اتاق قبلاً رزرو شده را بدهد."],
  },
  "simplify-redundant-branch": {
    en: ["Deleting Diamond 1 instead of Diamond 2, or forgetting to test seatsLeft = 0 and seatsLeft = 1 after simplifying.", "Inspect an event waitlist flowchart: Diamond 1 checks seatsLeft == 0 -> Yes: Waitlist. Its No arrow goes to Diamond 2: seatsLeft <= 0 -> Yes: Waitlist, No: Reserve Seat. Assuming seatsLeft >= 0, simplify the flowchart.", "One diamond (seatsLeft == 0) with Yes -> Waitlist and No -> Reserve Seat, producing the exact same result for seatsLeft = 0, 1, and 5."],
    tr: ["2. Baklava yerine 1. Baklavayı silmek veya sadeleştirdikten sonra seatsLeft = 0 ve seatsLeft = 1 değerlerini test etmeyi unutmak.", "Bir etkinlik bekleme listesi akış şemasını incele: 1. Baklava seatsLeft == 0 -> Evet: Bekleme Listesi (Waitlist). Hayır oku 2. Baklavaya gider: seatsLeft <= 0 -> Evet: Waitlist, Hayır: Koltuk Ayır (Reserve Seat). seatsLeft >= 0 varsayımıyla akış şemasını sadeleştir.", "Evet -> Waitlist ve Hayır -> Reserve Seat dallarına sahip tek bir baklava (seatsLeft == 0) ve seatsLeft = 0, 1, 5 için aynı sonuçlar."],
    fa: ["حذف لوزی ۱ به جای لوزی ۲، یا فراموش کردن آزمایش مقدارهای seatsLeft = 0 و seatsLeft = 1 پس از ساده‌سازی.", "فلوچارت فهرست انتظار رویداد را بررسی کن: لوزی ۱ می‌پرسد seatsLeft == 0 -> بله: Waitlist. پیکان خیر آن به لوزی ۲ می‌رود: seatsLeft <= 0 -> بله: Waitlist و خیر: Reserve Seat. با فرض seatsLeft >= 0 فلوچارت را ساده کن.", "یک لوزی (seatsLeft == 0) با بله -> Waitlist و خیر -> Reserve Seat که برای seatsLeft = 0، ۱ و ۵ دقیقاً همان نتیجه را می‌دهد."],
  },
  "verify-every-branch-reaches-end": {
    en: ["Testing only the happy path (cardActive = true, fineBalance = 0) and assuming the whole flowchart is complete.", "Audit a library checkout flowchart with two checks: cardActive == true and fineBalance == 0. One No arrow has no output box. Trace all 3 paths and write the missing output -> End step.", "A 3-path audit list showing Start -> output -> End for all three branches, including the repaired No branch."],
    tr: ["Yalnızca mutlu yolu (cardActive = true, fineBalance = 0) test edip tüm akış şemasının eksiksiz olduğunu varsaymak.", "İki kontrollü bir kütüphane kitap alma akış şemasını denetle: cardActive == true ve fineBalance == 0. Hayır oklarından birinde çıktı kutusu eksik. Her 3 yolu izle ve eksik çıktı -> Bitiş adımını yaz.", "Onarılan Hayır dalı da dahil olmak üzere üç dalın tamamı için Başlangıç -> çıktı -> Bitiş gösteren 3 yollu bir denetim listesi."],
    fa: ["آزمایش کردن فقط مسیر خوش‌بینانه (cardActive = true, fineBalance = 0) و فرض اینکه کل فلوچارت کامل است.", "فلوچارت امانت کتاب در کتابخانه را با دو بررسی بازبینی کن: cardActive == true و fineBalance == 0. یکی از پیکان‌های خیر جعبهٔ خروجی ندارد. هر ۳ مسیر را دنبال کن و مرحلهٔ جاافتادهٔ خروجی -> پایان را بنویس.", "یک فهرست بازبینی ۳ مسیره که برای هر سه شاخه از جمله شاخهٔ خیر اصلاح‌شده، جریان شروع -> خروجی -> پایان را نشان دهد."],
  },
  "check-zero-iteration-loop": {
    en: ["Assuming every loop runs at least once and forcing one extra scan or alert when the starting count is 0.", "Trace the study-room booking waitlist loop: while pendingGuests > 0, send one seat alert and subtract 1. Record the pass count for pendingGuests = 0 and pendingGuests = 1.", "A trace showing 0 > 0 evaluates to false on the first check (0 alerts sent) and 1 > 0 runs once before stopping (1 alert sent)."],
    tr: ["Her döngünün en az bir kez çalışacağını varsayıp başlangıç sayısı 0 iken fazladan bir tarama veya uyarı eklemek.", "Çalışma odası bekleme listesi döngüsünü izle: pendingGuests > 0 iken bir koltuk uyarısı gönder ve 1 çıkar. pendingGuests = 0 ve pendingGuests = 1 için tur sayısını yaz.", "İlk denetimde 0 > 0'ın yanlış çıktığını (0 uyarı gönderildiğini) ve 1 > 0'ın durmadan önce bir kez çalıştığını (1 uyarı gönderildiğini) gösteren iz."],
    fa: ["فرض کردن اینکه هر حلقه دست‌کم یک بار اجرا می‌شود و انجام یک اسکن یا اعلان اضافه وقتی مقدار اولیه ۰ است.", "حلقه فهرست انتظار اتاق مطالعه را ردگیری کن: تا وقتی pendingGuests > 0 است یک اعلان صندلی بفرست و ۱ کم کن. تعداد دورها را برای pendingGuests = 0 و pendingGuests = 1 بنویس.", "ردگیری که نشان دهد 0 > 0 در نخستین بررسی نادرست است (۰ اعلان) و 1 > 0 پیش از توقف یک بار اجرا می‌شود (۱ اعلان)."],
  },
  "spot-infinite-loop-risk": {
    en: ["Checking only the while condition and forgetting to verify that the loop body actually updates the tested variable toward the stop value.", "Compare two event waitlist loops starting at seatsNeeded = 4 while seatsNeeded > 0: Loop X sets seatsNeeded = seatsNeeded - 1; Loop Y checks seatsNeeded > 0 and prints a reminder without updating seatsNeeded. Explain which one terminates and why.", "Identification that Loop X terminates in 4 passes (4 -> 3 -> 2 -> 1 -> 0) while Loop Y loops forever because seatsNeeded stays 4."],
    tr: ["Yalnızca while koşuluna bakıp döngü gövdesinin denetlenen değişkeni gerçekten durma değerine doğru güncelleyip güncellemediğini kontrol etmeyi unutmak.", "seatsNeeded = 4 ile başlayan ve seatsNeeded > 0 iken çalışan iki etkinlik bekleme listesi döngüsünü karşılaştır: Döngü X seatsNeeded = seatsNeeded - 1 yapar; Döngü Y seatsNeeded değerini güncellemeden hatırlatma yazdırır. Hangisinin duracağını ve nedenini açıkla.", "Döngü X'in 4 turda durduğunun (4 -> 3 -> 2 -> 1 -> 0), Döngü Y'nin ise seatsNeeded hep 4 kaldığı için sonsuza dek sürdüğünün belirtilmesi."],
    fa: ["تنها بررسی کردن شرط while و فراموش کردن اینکه آیا بدنه حلقه واقعاً متغیر بررسی‌شده را به‌سوی مقدار توقف تغییر می‌دهد یا نه.", "دو حلقه فهرست انتظار رویداد را که با seatsNeeded = 4 شروع می‌شوند و شرط seatsNeeded > 0 دارند مقایسه کن: حلقه X مقدار seatsNeeded = seatsNeeded - 1 را انجام می‌دهد؛ حلقه Y بدون تغییر seatsNeeded فقط یک یادآور چاپ می‌کند. توضیح بده کدام‌یک متوقف می‌شود و چرا.", "نشان دادن اینکه حلقه X در ۴ دور متوقف می‌شود (4 -> 3 -> 2 -> 1 -> 0) در حالی که حلقه Y چون seatsNeeded برابر ۴ می‌ماند تا ابد ادامه پیدا می‌کند."],
  },
  "count-passes-with-loop-table": {
    en: ["Using integer division 7 / 3 = 2 and forgetting the final pass needed for the remaining 1 paper.", "Build a loop trace table for grading papersLeft = 7 with batchSize = 3 while papersLeft > 0. List pass number, papersLeft at start of pass, and papersLeft after pass.", "A 3-row trace table: Pass 1 (7 -> 4), Pass 2 (4 -> 1), Pass 3 (1 -> 0), then stop at 0 > 0 false."],
    tr: ["Tam sayı bölmesiyle 7 / 3 = 2 deyip kalan 1 kağıt için gereken son turu unutmak.", "papersLeft > 0 iken papersLeft = 7 ve batchSize = 3 için bir döngü iz tablosu oluştur. Tur numarasını, tur başındaki papersLeft değerini ve tur sonundaki papersLeft değerini yaz.", "3 satırlık bir iz tablosu: 1. Tur (7 -> 4), 2. Tur (4 -> 1), 3. Tur (1 -> 0), ardından 0 > 0 yanlış olduğu için durma."],
    fa: ["استفاده از تقسیم صحیح 7 / 3 = 2 و فراموش کردن دور آخر برای ۱ برگه باقیمانده.", "برای تصحیح papersLeft = 7 با batchSize = 3 تا وقتی papersLeft > 0 است، یک جدول ردگیری بساز. شماره دور، مقدار papersLeft در آغاز دور و مقدار پس از دور را فهرست کن.", "یک جدول ردگیری ۳ سطری: دور ۱ (7 -> 4)، دور ۲ (4 -> 1)، دور ۳ (1 -> 0)، و سپس توقف به دلیل نادرست بودن 0 > 0."],
  },
  "stop-loop-early-on-match": {
    en: ["Scanning the whole list even after finding \"free\" at index 1, which uses 4 passes and overwrites matchIndex with 2.", "Trace an event waitlist loop scanning slots = [\"taken\", \"free\", \"free\", \"taken\"] for target = \"free\". Record the index checked on each pass and the pass number where it stops.", "Trace showing Pass 1 checks index 0 (\"taken\"), Pass 2 checks index 1 (\"free\"), sets matchIndex = 1, and stops after 2 passes."],
    tr: ["İndeks 1'de \"free\" bulunduktan sonra bile tüm listeyi taramaya devam edip 4 tur harcamak ve matchIndex değerini 2 ile ezmek.", "slots = [\"taken\", \"free\", \"free\", \"taken\"] listesinde target = \"free\" arayan bir etkinlik bekleme listesi döngüsünü izle. Her turda denetlenen indeksi ve durduğu tur numarasını yaz.", "1. turun indeks 0'ı (\"taken\"), 2. turun indeks 1'i (\"free\") denetlediğini, matchIndex = 1 yapıp 2 tur sonunda durduğunu gösteren iz."],
    fa: ["ادامه دادن پیمایش کل فهرست حتی پس از پیدا کردن \"free\" در اندیس ۱ که ۴ دور مصرف می‌کند و matchIndex را به ۲ تغییر می‌دهد.", "حلقه فهرست انتظار رویداد را در slots = [\"taken\", \"free\", \"free\", \"taken\"] برای target = \"free\" ردگیری کن. اندیس بررسی‌شده در هر دور و شماره دوری که حلقه متوقف می‌شود را بنویس.", "ردگیری که نشان دهد دور ۱ اندیس ۰ (\"taken\") را بررسی می‌کند، دور ۲ اندیس ۱ (\"free\") را بررسی می‌کند، matchIndex = 1 قرار می‌دهد و پس از ۲ دور متوقف می‌شود."],
  },
  "swap-two-variables-safely": {
    en: ["Writing seatLeft = seatRight first without saving seatLeft in temp.", "Trace swapping seatLeft = \"A1\" and seatRight = \"B2\" step by step, writing all three variable values after each step.", "After step 1: temp=\"A1\"; step 2: seatLeft=\"B2\"; step 3: seatRight=\"A1\"."],
    tr: ["seatLeft değerini temp içine almadan seatLeft = seatRight yazmak.", "seatLeft = \"A1\" ve seatRight = \"B2\" takasını adım adım izle; her adımdan sonra üç değişkenin değerini yaz.", "1. adım: temp=\"A1\"; 2. adım: seatLeft=\"B2\"; 3. adım: seatRight=\"A1\"."],
    fa: ["نوشتن seatLeft = seatRight پیش از ذخیره کردن seatLeft در temp.", "جابه‌جایی seatLeft = \"A1\" و seatRight = \"B2\" را گام‌به‌گام دنبال کن و پس از هر گام مقدار هر سه متغیر را بنویس.", "گام ۱: temp=\"A1\"؛ گام ۲: seatLeft=\"B2\"؛ گام ۳: seatRight=\"A1\"."],
  },
  "use-named-constants-for-limits": {
    en: ["Naming constants NUM_1 and NUM_2 instead of describing the rule.", "Replace the magic numbers in \"score >= 60 and score <= 100\" with two well-named constants.", "PASSING_SCORE = 60 and MAX_QUIZ_SCORE = 100; score >= PASSING_SCORE and score <= MAX_QUIZ_SCORE."],
    tr: ["Kuralı anlatmak yerine NUM_1 ve NUM_2 gibi anlamsız adlar koymak.", "\"score >= 60 and score <= 100\" içindeki ham sayıları iki açık sabit adıyla değiştir.", "PASSING_SCORE = 60 ve MAX_QUIZ_SCORE = 100."],
    fa: ["گذاشتن نام‌های بی‌معنی مثل NUM_1 و NUM_2 به‌جای بیان قانون.", "عددهای خام در «score >= 60 and score <= 100» را با دو ثابت نام‌دار جایگزین کن.", "PASSING_SCORE = 60 و MAX_QUIZ_SCORE = 100."],
  },
  "avoid-string-number-mismatch": {
    en: ["Relying on loose coercion so \"60\" silently passes in one language and crashes in Python or Go.", "Explain why \"60\" === 60 is false in strict comparison and write one test case that catches string score input.", "Input score = \"60\" -> rejected with INVALID_SCORE (not silently coerced)."],
    tr: ["Gevşek dönüşüme güvenip Python veya Go’da çökecek davranış bırakmak.", "Katı karşılaştırmada \"60\" === 60 ifadesinin neden false olduğunu açıkla ve metin puanı yakalayan bir test yaz.", "Girdi score = \"60\" -> INVALID_SCORE ile reddedilir."],
    fa: ["تکیه بر تبدیل خودکار که در یک زبان می‌گذرد و در پایتون یا Go خطا می‌دهد.", "توضیح بده چرا در مقایسهٔ سخت‌گیرانه \"60\" === 60 برابر false است و یک آزمون برای گرفتن ورودی متنی بنویس.", "ورودی score = \"60\" ← با خطای INVALID_SCORE رد می‌شود."],
  },
  "distinguish-empty-zero-missing": {
    en: ["Treating 0 free seats as missing input instead of a valid full room.", "Explain what happens to freeSeats = 0 if someone writes \"if (!freeSeats) return INVALID_FREE_SEATS\".", "freeSeats = 0 is valid and must return false (Decline), while null/undefined returns INVALID_FREE_SEATS."],
    tr: ["0 boş koltuğu dolu oda yerine eksik girdi saymak.", "Biri \"if (!freeSeats) return INVALID_FREE_SEATS\" yazarsa freeSeats = 0 için ne olacağını açıkla.", "freeSeats = 0 geçerlidir ve false (Reddet) döndürür; null/undefined ise INVALID_FREE_SEATS döndürür."],
    fa: ["اشتباه گرفتن ۰ صندلی آزاد با ورودی ناموجود به‌جای اتاق پر.", "توضیح بده اگر کسی «if (!freeSeats) return INVALID_FREE_SEATS» بنویسد برای freeSeats = 0 چه پیش می‌آید.", "مقدار freeSeats = 0 معتبر است و باید false (رد) برگرداند، در حالی که null خطای INVALID_FREE_SEATS می‌دهد."],
  },
  "handle-empty-list-safely": {
    en: ["Dividing total by 0 in averageScore([]) instead of guarding empty input first.", "State the safe empty-list output for: (1) countOpenRooms([]), (2) promoteWaitlist([], 2), and (3) averageScore([]).", "countOpenRooms -> 0; promoteWaitlist -> []; averageScore([]) -> INVALID_EMPTY_SCORES (or explicit null)."],
    tr: ["averageScore([]) içinde toplamı 0’a bölmek.", "(1) countOpenRooms([]), (2) promoteWaitlist([], 2) ve (3) averageScore([]) için güvenli boş liste çıktılarını yaz.", "countOpenRooms -> 0; promoteWaitlist -> []; averageScore([]) -> INVALID_EMPTY_SCORES."],
    fa: ["تقسیم بر صفر در averageScore([]) به‌جای محافظت از ورودی خالی.", "خروجی ایمن فهرست خالی را برای countOpenRooms([])، promoteWaitlist([], 2) و averageScore([]) بنویس.", "countOpenRooms ← 0؛ promoteWaitlist ← []؛ averageScore([]) ← INVALID_EMPTY_SCORES."],
  },
  "filter-matching-items-from-list": {
    en: ["Overwriting the result list with [item] on every match instead of appending.", "Trace filtering freeSeats > 0 on rooms = [0, 3, 0, 1] and state the final collected list.", "Result is [3, 1]; original [0, 3, 0, 1] is untouched."],
    tr: ["Her eşleşmede eklemek yerine sonuç listesini [item] ile ezmek.", "rooms = [0, 3, 0, 1] üzerinde freeSeats > 0 filtresini izle ve sonuç listesini yaz.", "Sonuç [3, 1]; özgün [0, 3, 0, 1] değişmez."],
    fa: ["جایگزین کردن کل فهرست نتیجه با [item] در هر تطابق به‌جای افزودن به انتها.", "فیلتر freeSeats > 0 را روی rooms = [0, 3, 0, 1] دنبال کن و فهرست خروجی را بنویس.", "نتیجه [3, 1] است و فهرست اصلی [0, 3, 0, 1] تغییر نمی‌کند."],
  },
  "count-and-accumulate-across-list": {
    en: ["Adding seats (+ item) when the rule asks for the number of open rooms (+ 1).", "Trace both countOpenRooms([0, 2, 1]) and totalFreeSeats([0, 2, 1]) and contrast the two final numbers.", "countOpenRooms -> 2 rooms; totalFreeSeats -> 3 seats."],
    tr: ["Açık oda sayısı istenirken +1 yerine koltuk sayısını eklemek.", "countOpenRooms([0, 2, 1]) ve totalFreeSeats([0, 2, 1]) sonuçlarını izleyip karşılaştır.", "countOpenRooms -> 2 oda; totalFreeSeats -> 3 koltuk."],
    fa: ["افزودن مقدار عضو (+ item) وقتی مسئله تعداد اتاق‌های آزاد (+ 1) را خواسته است.", "هر دو تابع countOpenRooms([0, 2, 1]) و totalFreeSeats([0, 2, 1]) را دنبال کن و نتیجهٔ آن‌ها را مقایسه کن.", "countOpenRooms ← ۲ اتاق؛ totalFreeSeats ← ۳ صندلی."],
  },
  "handle-missing-key-with-default": {
    en: ["Returning 0 for \"PROJ-9\" so a typo looks identical to an out-of-stock microphone.", "Given equipmentStock = { \"MIC-1\": 0, \"CAM-2\": 3 }, state the exact return values for \"MIC-1\", \"CAM-2\", and \"PROJ-9\".", "MIC-1 -> 0 (out of stock); CAM-2 -> 3 (available); PROJ-9 -> UNKNOWN_ITEM."],
    tr: ["\"PROJ-9\" için 0 döndürüp yazım hatasını stokta yokmuş gibi göstermek.", "equipmentStock = { \"MIC-1\": 0, \"CAM-2\": 3 } için \"MIC-1\", \"CAM-2\" ve \"PROJ-9\" dönüş değerlerini yaz.", "MIC-1 -> 0 (stok yok); CAM-2 -> 3 (müsait); PROJ-9 -> UNKNOWN_ITEM."],
    fa: ["برگرداندن 0 برای \"PROJ-9\" که اشتباه تایپی را شبیه تمام شدن موجودی نشان می‌دهد.", "با equipmentStock = { \"MIC-1\": 0, \"CAM-2\": 3 } خروجی دقیق برای \"MIC-1\"، \"CAM-2\" و \"PROJ-9\" را بنویس.", "MIC-1 ← 0 (ناموجود در قفسه)؛ CAM-2 ← 3 (موجود)؛ PROJ-9 ← UNKNOWN_ITEM."],
  },
  "compare-list-vs-map-lookup": {
    en: ["Using a map for a queue where arrival order is the core rule.", "Pick list or map for (a) storing each student’s remaining print quota by studentId, and (b) keeping the daily print job queue.", "(a) Map keyed by studentId; (b) Ordered list for the print queue."],
    tr: ["Geliş sırasının kural olduğu bir kuyruk için anahtar-değer tablosu seçmek.", "(a) studentId ile kalan baskı kotası sorgusu ve (b) günlük baskı kuyruğu için liste mi anahtar-değer tablosu mi seçeceğini yaz.", "(a) studentId anahtarlı anahtar-değer tablosu; (b) baskı kuyruğu için sıralı liste."],
    fa: ["استفاده از جدول کلید-مقدار برای صفی که ترتیب ورود در آن قانون اصلی است.", "برای (الف) سهمیهٔ چاپ هر دانشجو بر اساس studentId و (ب) صف روزانهٔ چاپ، فهرست یا جدول کلید-مقدار را انتخاب کن.", "(الف) جدول کلید-مقدار با کلید studentId؛ (ب) فهرست مرتب برای صف چاپ."],
  },
  "separate-calculation-from-display": {
    en: ["Leaving print() inside did_pass and forgetting return.", "Refactor \"def did_pass(score): print(score >= 60)\" so a test can assert did_pass(60) is True.", "def did_pass(score): return score >= 60."],
    tr: ["return eklemeden print() çağrısını içeride bırakmak.", "\"def did_pass(score): print(score >= 60)\" fonksiyonunu did_pass(60) is True testi geçecek şekilde düzenle.", "def did_pass(score): return score >= 60."],
    fa: ["نگه داشتن print() و فراموش کردن دستور return.", "تابع «def did_pass(score): print(score >= 60)» را طوری اصلاح کن که آزمون did_pass(60) is True قبول شود.", "def did_pass(score): return score >= 60."],
  },
  "pass-multiple-inputs-to-function": {
    en: ["Passing (2, true) in reversed order.", "Trace canCheckout(isAvailable, borrowedCount) for (true, 2) and (true, 3).", "(true, 2) -> true; (true, 3) -> false."],
    tr: ["Argümanları (2, true) diye ters sırada vermek.", "canCheckout(isAvailable, borrowedCount) için (true, 2) ve (true, 3) çağrılarını izle.", "(true, 2) -> true; (true, 3) -> false."],
    fa: ["فرستادن آرگومان‌ها به ترتیب برعکس (2, true).", "تابع canCheckout(isAvailable, borrowedCount) را برای (true, 2) و (true, 3) دنبال کن.", "(true, 2) ← true؛ (true, 3) ← false."],
  },
  "keep-functions-pure-and-predictable": {
    en: ["Leaving a hidden global read inside the function while claiming the test is repeatable.", "Convert \"canBorrowToday()\" which reads the hidden global currentDay into a pure function signature and write 2 deterministic tests.", "canBorrowOnDay(dayName); canBorrowOnDay(\"Monday\") -> true, canBorrowOnDay(\"Sunday\") -> false."],
    tr: ["İçeride gizli küresel okuma bırakıp testin tekrarlanabilir olduğunu varsaymak.", "Gizli küresel currentDay okuyan \"canBorrowToday()\" fonksiyonunu saf bir imzaya çevir ve 2 deterministik test yaz.", "canBorrowOnDay(dayName); canBorrowOnDay(\"Monday\") -> true, canBorrowOnDay(\"Sunday\") -> false."],
    fa: ["باقی گذاشتن خواندن متغیر سراسری درون تابع و تصور تکرارپذیر بودن آزمون.", "تابع «canBorrowToday()» را که متغیر سراسری currentDay را می‌خواند به امضای خالص تبدیل کن و ۲ آزمون قطعی بنویس.", "canBorrowOnDay(dayName)؛ canBorrowOnDay(\"Monday\") ← true و canBorrowOnDay(\"Sunday\") ← false."],
  },
  "write-pseudocode-for-else-if-chain": {
    en: ["Writing separate IF statements without ELSE IF so multiple branches execute or overwrite each other.", "Write 3-branch pseudocode for room status: freeSeats == 0 -> \"Full\", freeSeats == 1 -> \"Last seat\", else -> \"Open\".", "IF freeSeats == 0 -> \"Full\"; ELSE IF freeSeats == 1 -> \"Last seat\"; ELSE -> \"Open\"."],
    tr: ["ELSE IF olmadan bağımsız IF blokları yazmak.", "Oda durumu için 3 dallı sözde kod yaz: freeSeats == 0 -> \"Dolu\", == 1 -> \"Son koltuk\", aksi halde -> \"Açık\".", "IF freeSeats == 0 -> \"Dolu\"; ELSE IF freeSeats == 1 -> \"Son koltuk\"; ELSE -> \"Açık\"."],
    fa: ["نوشتن IFهای مستقل بدون ELSE IF.", "شبه‌کد سه‌شاخه برای وضعیت اتاق بنویس: freeSeats == 0 ← «پر»، == 1 ← «آخرین صندلی»، وگرنه ← «باز».", "IF freeSeats == 0 ← «پر»؛ ELSE IF freeSeats == 1 ← «آخرین صندلی»؛ ELSE ← «باز»."],
  },
  "write-pseudocode-for-loop-and-counter": {
    en: ["Indenting RETURN inside the FOR EACH block so the function returns after checking only scores[0].", "Write 4-line pseudocode for count_passing(scores) counting scores >= 60.", "SET passed = 0; FOR EACH s IN scores: IF s >= 60 THEN passed = passed + 1; RETURN passed (unindented)."],
    tr: ["RETURN satırını FOR EACH içine girintilemek.", "scores >= 60 olanları sayan count_passing(scores) için 4 satırlık sözde kod yaz.", "SET passed = 0; FOR EACH s IN scores: IF s >= 60 THEN passed = passed + 1; RETURN passed."],
    fa: ["تورفتگی دادن RETURN درون بلوک FOR EACH.", "شبه‌کد ۴ خطی count_passing(scores) را برای شمارش نمره‌های >= 60 بنویس.", "SET passed = 0; FOR EACH s IN scores: IF s >= 60 THEN passed = passed + 1; RETURN passed."],
  },
  "validate-input-before-processing-pseudocode": {
    en: ["Checking score >= 60 first so score = 150 returns Pass before the guard runs.", "Add an early guard clause to did_pass(score) rejecting score < 0 or score > 100 with \"INVALID_SCORE\".", "IF score < 0 OR score > 100 THEN RETURN ERROR \"INVALID_SCORE\"; RETURN score >= 60."],
    tr: ["Önce score >= 60 yazıp score = 150 değerini yanlışlıkla geçirmek.", "did_pass(score) başına score < 0 veya score > 100 için \"INVALID_SCORE\" koruması ekle.", "IF score < 0 OR score > 100 THEN RETURN ERROR \"INVALID_SCORE\"; RETURN score >= 60."],
    fa: ["بررسی score >= 60 در ابتدا که باعث می‌شود score = 150 به‌اشتباه قبول شود.", "به ابتدای did_pass(score) نگهبان «score < 0 یا score > 100 ← INVALID_SCORE» اضافه کن.", "IF score < 0 OR score > 100 THEN RETURN ERROR \"INVALID_SCORE\"; RETURN score >= 60."],
  },
  "boolean-and-or-python-js-go": {
    en: ["Writing && in Python or using a single & instead of && in JavaScript/Go.", "Write \"hasStudentCard OR hasGuestPass\" in Python, JavaScript, and Go.", "Python: has_student_card or has_guest_pass; JS/Go: hasStudentCard || hasGuestPass."],
    tr: ["Python’da && yazmak veya JS/Go’da çift yerine tek & kullanmak.", "\"hasStudentCard VEYA hasGuestPass\" kuralını Python, JavaScript ve Go’da yaz.", "Python: has_student_card or has_guest_pass; JS/Go: hasStudentCard || hasGuestPass."],
    fa: ["نوشتن && در پایتون یا استفاده از تک & در جاوااسکریپت و Go.", "قانون «hasStudentCard OR hasGuestPass» را به پایتون، جاوااسکریپت و Go بنویس.", "Python: has_student_card or has_guest_pass؛ JS/Go: hasStudentCard || hasGuestPass."],
  },
  "write-list-loop-python": {
    en: ["Indenting return inside the for loop.", "Write count_passing(scores) in Python using a for loop and add 3 assert lines for [], [60], and [59, 60, 85].", "assert count_passing([]) == 0; assert count_passing([60]) == 1; assert count_passing([59, 60, 85]) == 2."],
    tr: ["return satırını for bloğunun içine girintilemek.", "Python’da count_passing(scores) yaz ve [], [60], [59, 60, 85] için 3 assert ekle.", "assert count_passing([]) == 0; assert count_passing([60]) == 1; assert count_passing([59, 60, 85]) == 2."],
    fa: ["تورفتگی دادن return درون حلقهٔ for.", "تابع count_passing(scores) را در پایتون بنویس و ۳ خط assert برای []، [60] و [59, 60, 85] اضافه کن.", "assert count_passing([]) == 0؛ assert count_passing([60]) == 1؛ assert count_passing([59, 60, 85]) == 2."],
  },
  "write-list-loop-javascript": {
    en: ["Declaring const openRooms = 0 and then trying to do openRooms += 1, or using for..in instead of for..of.", "Implement countPassing(scores) in JavaScript with for..of and verify [], [60], and [59, 60, 85].", "let passed = 0; for (const s of scores) { if (s >= 60) passed += 1; } return passed."],
    tr: ["Sayacı const tanımlayıp artırmaya çalışmak veya for..in kullanmak.", "JavaScript’te for..of ile countPassing(scores) yaz ve [], [60], [59, 60, 85] durumlarını doğrula.", "let passed = 0; for (const s of scores) { if (s >= 60) passed += 1; } return passed."],
    fa: ["تعریف شمارنده با const یا استفاده از for..in به‌جای for..of.", "تابع countPassing(scores) را در جاوااسکریپت با for..of بنویس و []، [60] و [59, 60, 85] را بررسی کن.", "let passed = 0; for (const s of scores) { if (s >= 60) passed += 1; } return passed."],
  },
  "write-list-loop-go": {
    en: ["Writing \"for score := range scores\" and accidentally testing index >= 60 instead of score >= 60.", "Write countPassing(scores []int) int in Go using range and state what happens if you omit the underscore _.", "for _, score := range scores { if score >= 60 { passed++ } }."],
    tr: ["\"for score := range scores\" yazarak puan yerine dizini >= 60 ile kıyaslamak.", "Go’da countPassing(scores []int) int yaz ve alt çizgiyi _ atlarsan ne olacağını açıkla.", "for _, score := range scores { if score >= 60 { passed++ } }."],
    fa: ["نوشتن «for score := range scores» و سنجش اندیس با >= 60.", "تابع countPassing(scores []int) int را در Go با range بنویس و بگو حذف _ چه خطایی می‌سازد.", "for _, score := range scores { if score >= 60 { passed++ } }."],
  },
  "map-lookup-across-languages": {
    en: ["Using || fallback on numeric map values where 0 is a real valid value.", "Explain why \"rooms[id] || 'UNKNOWN_ROOM'\" in JavaScript fails for { \"Room-B\": 0 }.", "0 is falsy in JS, so rooms[\"Room-B\"] || \"UNKNOWN_ROOM\" wrongly returns \"UNKNOWN_ROOM\" instead of 0."],
    tr: ["0’ın geçerli olduğu sayısal değerlerde || yedeklemesi kullanmak.", "JavaScript’te { \"Room-B\": 0 } için \"rooms[id] || 'UNKNOWN_ROOM'\" ifadesinin neden bozulduğunu açıkla.", "JS’de 0 falsy olduğundan \"Room-B\" için 0 yerine yanlışlıkla \"UNKNOWN_ROOM\" döner."],
    fa: ["استفاده از عملگر || برای مقدار عددی که 0 در آن معتبر است.", "توضیح بده چرا «rooms[id] || \"UNKNOWN_ROOM\"» در جاوااسکریپت برای { \"Room-B\": 0 } خطا می‌دهد.", "در جاوااسکریپت 0 falsy است، پس به‌جای 0 به اشتباه \"UNKNOWN_ROOM\" برمی‌گرداند."],
  },
  "handle-invalid-input-python": {
    en: ["Returning False for -5 instead of raising the documented ValueError.", "Add a ValueError(\"INVALID_SCORE\") guard to did_pass_quiz(score) in Python for score < 0, score > 100, or non-integers.", "Raises ValueError(\"INVALID_SCORE\") on -5, 105, and \"60\"."],
    tr: ["-5 için ValueError fırlatmak yerine sessizce False döndürmek.", "Python’daki did_pass_quiz(score) içine score < 0, > 100 ve tam sayı olmayanlar için ValueError(\"INVALID_SCORE\") ekle.", "-5, 105 ve \"60\" için ValueError(\"INVALID_SCORE\") fırlatır."],
    fa: ["برگرداندن False برای -5 به‌جای پرتاب ValueError مستند.", "به did_pass_quiz(score) در پایتون نگهبان ValueError(\"INVALID_SCORE\") برای < 0، > 100 و غیرصحیح اضافه کن.", "برای -5، 105 و \"60\" خطای ValueError(\"INVALID_SCORE\") پرتاب می‌کند."],
  },
  "handle-invalid-input-javascript": {
    en: ["Calling canBook(\"2\") directly inside assert.throws(canBook(\"2\")) instead of wrapping it in an arrow function () => canBook(\"2\").", "Write an assert.throws test in Node checking that canBook(\"2\") throws /INVALID_FREE_SEATS/.", "assert.throws(() => canBook(\"2\"), /INVALID_FREE_SEATS/)."],
    tr: ["Ok fonksiyonu () => ... içine almadan doğrudan assert.throws(canBook(\"2\")) yazmak.", "Node’da canBook(\"2\") çağrısının /INVALID_FREE_SEATS/ fırlattığını doğrulayan assert.throws satırını yaz.", "assert.throws(() => canBook(\"2\"), /INVALID_FREE_SEATS/)."],
    fa: ["صدا زدن مستقیم canBook(\"2\") به‌جای گذاشتن آن درون تابع () => canBook(\"2\").", "یک آزمون assert.throws در Node بنویس که بررسی کند canBook(\"2\") خطای /INVALID_FREE_SEATS/ می‌دهد.", "assert.throws(() => canBook(\"2\"), /INVALID_FREE_SEATS/)."],
  },
  "handle-invalid-input-go": {
    en: ["Ignoring the returned err with _ in tests instead of checking err != nil.", "Write the Go function signature and guard for didPassQuiz(score int) (bool, error) checking score < 0 || score > 100.", "if score < 0 || score > 100 { return false, errors.New(\"INVALID_SCORE\") }."],
    tr: ["Testlerde err değerini _ ile yok saymak.", "didPassQuiz(score int) (bool, error) için score < 0 || score > 100 korumasını yaz.", "if score < 0 || score > 100 { return false, errors.New(\"INVALID_SCORE\") }."],
    fa: ["نادیده گرفتن err با _ در آزمون‌ها به‌جای بررسی err != nil.", "امضای didPassQuiz(score int) (bool, error) و نگهبان score < 0 || score > 100 را در Go بنویس.", "if score < 0 || score > 100 { return false, errors.New(\"INVALID_SCORE\") }."],
  },
  "port-rule-across-three-languages": {
    en: ["Allowing requested = 0 in one language while rejecting it in the other two.", "Add a fourth case checking freeSeats = 4, requested = 2, hasPermission = false and verify all three snippets return false.", "Python -> False, JS -> false, Go -> (false, nil)."],
    tr: ["requested = 0 değerine bir dilde izin verip diğer ikisinde hata fırlatmak.", "freeSeats = 4, requested = 2, hasPermission = false durumunu ekle ve üç dilde de false döndüğünü doğrula.", "Python -> False, JS -> false, Go -> (false, nil)."],
    fa: ["مجاز دانستن requested = 0 در یک زبان و رد کردن آن در دو زبان دیگر.", "حالت چهارم freeSeats = 4، requested = 2، hasPermission = false را اضافه کن و خروجی هر سه زبان را بررسی کن.", "Python ← False، JS ← false، Go ← (false, nil)."],
  },
  "specify-invalid-input-policy-for-agent": {
    en: ["Writing \"handle unequal lists safely\" without naming the expected error code.", "Add an explicit invalid-input sentence to: \"Write scoreQuiz(answerKey, studentAnswers) returning total matching answers.\"", "If answerKey.length != studentAnswers.length, raise/return INVALID_LENGTH."],
    tr: ["Hata kodunu söylemeden \"farklı uzunlukları güvenle yönet\" yazmak.", "\"scoreQuiz(answerKey, studentAnswers) yaz\" görevine açık geçersiz girdi kuralı ekle.", "Uzunluklar eşit değilse INVALID_LENGTH döndür/fırlat."],
    fa: ["نوشتن «طول‌های نابرابر را ایمن مدیریت کن» بدون ذکر کد خطای دقیق.", "به «scoreQuiz(answerKey, studentAnswers) را بنویس» یک شرط صریح ورودی نامعتبر اضافه کن.", "اگر طول دو فهرست برابر نبود، خطای INVALID_LENGTH برگردان."],
  },
  "define-out-of-scope-boundaries": {
    en: ["Leaving out-of-scope blank so the agent renames functions or changes unrelated files.", "Write a 2-bullet \"Out of scope\" list for a task fixing an off-by-one bug in quizScorer.py.", "Do not rename score_quiz; do not modify booking files or test runner config."],
    tr: ["Kapsam dışını boş bırakarak ilgisiz yeniden adlandırmalara kapı açmak.", "quizScorer.py içindeki sınır hatasını düzeltme görevi için 2 maddelik \"Kapsam dışı\" listesi yaz.", "score_quiz adını değiştirme; rezervasyon dosyalarına dokunma."],
    fa: ["خالی گذاشتن بخش خارج از محدوده که به تغییر نام و ویرایش فایل‌های دیگر منجر می‌شود.", "برای رفع خطای مرزی در quizScorer.py یک فهرست ۲ موردی از کارهای خارج از محدوده بنویس.", "نام score_quiz را عوض نکن؛ به فایل‌های رزرو اتاق دست نزن."],
  },
  "provide-minimal-reproducible-context": {
    en: ["Describing the symptom without giving the concrete input (60) or test command.", "Draft a 3-sentence minimal reproducible brief for a bug where didPassQuiz(60) returns false instead of true in quiz.py.", "Names quiz.py, input 60 (actual false vs expected true), and command pytest test_quiz.py."],
    tr: ["Somut girdi (60) veya test komutunu yazmamak.", "quiz.py içinde didPassQuiz(60) fonksiyonunun true yerine false döndürmesi için 3 cümlelik özet yaz.", "quiz.py, girdi 60 (gerçek false, beklenen true) ve pytest test_quiz.py komutu."],
    fa: ["توضیح کلی مشکل بدون ذکر ورودی 60 یا دستور آزمون.", "یک شرح ۳ جمله‌ای حداقلی برای خطایی در quiz.py بنویس که در آن didPassQuiz(60) به‌جای true مقدار false می‌دهد.", "نام فایل quiz.py، ورودی 60 (واقعی false و مورد انتظار true) و دستور pytest test_quiz.py."],
  },
  "verify-agent-assumptions-before-edit": {
    en: ["Approving \"never see an error\" without realizing it confuses missing rooms with full rooms.", "Spot the hidden assumption in: \"For missing room IDs in lookupRoom, return 0 so callers never see an error.\"", "Correct the plan: return explicit \"UNKNOWN_ROOM\" for absent keys and reserve 0 for known full rooms."],
    tr: ["Eksik oda ile dolu odanın karışacağını görmeden onaylamak.", "\"lookupRoom içinde eksik oda kimliği için 0 döndür ki hata çıkmasın\" planındaki gizli varsayımı yakala.", "Planı düzelt: eksik anahtar için \"UNKNOWN_ROOM\" döndür, 0’ı bilinen dolu odaya ayır."],
    fa: ["تأیید کردن آن بدون توجه به اینکه اتاق ناموجود با اتاق پر یکی می‌شود.", "فرض پنهان در «در lookupRoom برای کلید ناموجود 0 برگردان تا خطایی دیده نشود» را پیدا کن.", "اصلاح برنامه: برای کلید ناموجود \"UNKNOWN_ROOM\" برگردان و 0 را برای اتاق پر نگه دار."],
  },
  "guide-agent-from-failing-test": {
    en: ["Asking the agent to edit code and add tests simultaneously without confirming the test fails first.", "Write a 2-sentence prompt asking an agent to follow red-green workflow for a bug where canCheckout(true, 3) returns true.", "Step 1: Add test canCheckout(true, 3) === false and show it failing; Step 2: Change <= 3 to < 3 and rerun all tests."],
    tr: ["Testin önce kaldığını görmeden kod ve testi aynı anda değiştirmek.", "canCheckout(true, 3) hatası için ajana kırmızı-yeşil akış isteyen 2 cümlelik istem yaz.", "Önce canCheckout(true, 3) === false testini ekleyip kaldığını göster; sonra <= 3 yerine < 3 yapıp tüm testleri çalıştır."],
    fa: ["تغییر هم‌زمان کد و آزمون بدون دیدن شکست اولیه.", "یک دستور ۲ جمله‌ای برای عامل بنویس که روش قرمز-سبز را برای خطای canCheckout(true, 3) === true دنبال کند.", "ابتدا آزمون canCheckout(true, 3) === false را اضافه و شکست آن را نشان بده؛ سپس <= 3 را به < 3 تغییر بده و همهٔ آزمون‌ها را اجرا کن."],
  },
  "reject-and-rescope-broad-diff": {
    en: ["Keeping styles.css and README.md changes just because they look harmless.", "Write a 2-sentence rescope reply when an agent edited quiz.py, quiz_test.py, styles.css, and README.md for a 1-line score >= 60 fix.", "Revert styles.css and README.md; keep only the score >= 60 fix in quiz.py and its test in quiz_test.py."],
    tr: ["Zararsız görünüyor diye ilgisiz değişiklikleri bırakmak.", "quiz.py’deki 1 satırlık düzeltme için styles.css ve README.md de değiştiyse 2 cümlelik daraltma yanıtı yaz.", "styles.css ve README.md geri alınsın; yalnızca quiz.py ve quiz_test.py kalsın."],
    fa: ["نگه داشتن تغییرات styles.css و README.md به خیال بی‌ضرر بودن.", "اگر برای اصلاح ۱ خط در quiz.py فایل‌های styles.css و README.md هم تغییر کرده باشند، پاسخ ۲ جمله‌ای محدودسازی بنویس.", "فایل‌های styles.css و README.md برگردانده شوند و فقط quiz.py و quiz_test.py بمانند."],
  },
  "spot-silent-test-weakening-in-diff": {
    en: ["Trusting the green \"4/4 passed\" summary without noticing 1 test was deleted (was 5/5).", "Spot what is wrong in a diff that deletes assert.throws(() => canBook(-1)) to make tests pass.", "Reject the diff; restore the invalid-input test and fix the missing freeSeats < 0 guard in production code."],
    tr: ["Test sayısının 5’ten 4’e düştüğünü fark etmeden \"4/4 geçti\" özetine güvenmek.", "Testleri geçirmek için assert.throws(() => canBook(-1)) satırını silen farktaki sorunu açıkla.", "Farkı reddet; geçersiz girdi testini geri getir ve koda freeSeats < 0 korumasını ekle."],
    fa: ["اعتماد به پیام «۴/۴ قبول» بدون توجه به حذف شدن ۱ آزمون (از ۵/۵).", "ایراد تفاوتی را توضیح بده که برای سبز شدن آزمون‌ها خط assert.throws(() => canBook(-1)) را حذف کرده است.", "تفاوت را رد کن؛ آزمون ورودی نامعتبر را برگردان و نگهبان freeSeats < 0 را در کد اضافه کن."],
  },
  "check-cross-file-contract-drift": {
    en: ["Updating only the JavaScript evaluator and forgetting fixtures, Python/Go snippets, and lesson copy.", "List the 4 file groups to check if PASSING_SCORE changes from 60 to 65 across this course repo.", "1. Shared fixture JSON, 2. Reference implementations (Python/JS/Go), 3. Automated tests, 4. Localized lesson text."],
    tr: ["Yalnızca JavaScript kodunu güncelleyip testleri ve Python/Go parçalarını unutmak.", "PASSING_SCORE 60’tan 65’e çıkarsa kontrol edilecek 4 dosya grubunu listele.", "1. Ortak test JSON’ı, 2. Python/JS/Go kodları, 3. Otomatik testler, 4. Yerelleştirilmiş ders metni."],
    fa: ["به‌روزرسانی فقط کد جاوااسکریپت و فراموش کردن آزمون‌ها و کد پایتون/Go.", "اگر PASSING_SCORE از ۶۰ به ۶۵ تغییر کند، ۴ گروه فایلی را که باید بررسی شوند نام ببر.", "۱. فایل آزمون JSON، ۲. پیاده‌سازی‌های پایتون/JS/Go، ۳. آزمون‌های خودکار، ۴. متن‌های سه‌زبانه."],
  },
  "write-reversible-commit-history": {
    en: ["Bundling all three into one commit called \"updates\".", "Split three pending changes (negative-seat guard, library limit constant, README typo) into clean atomic commit titles.", "Commit 1: Reject negative freeSeats with INVALID_FREE_SEATS; Commit 2: Extract MAX_BORROWED_BOOKS constant; Commit 3: Fix README typo."],
    tr: ["Üçünü tek bir \"güncellemeler\" commit’inde birleştirmek.", "Üç bekleyen değişikliği (negatif koltuk koruması, kütüphane limit sabiti, README yazım hatası) atomik commit başlıklarına ayır.", "1. Negatif freeSeats için INVALID_FREE_SEATS ekle; 2. MAX_BORROWED_BOOKS sabitini çıkar; 3. README yazım hatasını düzelt."],
    fa: ["ریختن هر سه تغییر در یک کامیت با عنوان «به‌روزرسانی».", "سه تغییر آماده (نگهبان صندلی منفی، ثابت سقف کتابخانه، غلط املایی README) را به سه عنوان کامیت اتمی تقسیم کن.", "۱. رد freeSeats منفی با INVALID_FREE_SEATS؛ ۲. استخراج ثابت MAX_BORROWED_BOOKS؛ ۳. اصلاح غلط املایی README."],
  },
  "test-upper-and-lower-capacity-limits": {
    en: ["Testing only 0 and 4 while skipping 8 and 9.", "List the 4 boundary test inputs for valid workshop attendance hours in [1, 8].", "0 (invalid/false), 1 (true), 8 (true), 9 (invalid/false)."],
    tr: ["8 ve 9’u atlayıp yalnızca 0 ve 4’ü test etmek.", "[1, 8] geçerli atölye katılım saatleri için 4 sınır test girdisini yaz.", "0 (red), 1 (kabul), 8 (kabul), 9 (red)."],
    fa: ["آزمودن فقط 0 و 4 و جا انداختن 8 و 9.", "چهار ورودی مرزی برای ساعت‌های معتبر کارگاه در بازهٔ [1, 8] بنویس.", "0 (رد)، 1 (قبول)، 8 (قبول)، 9 (رد)."],
  },
  "test-empty-and-single-item-lists": {
    en: ["Testing only 3-question quizzes and never verifying ([], []) or ([\"A\"], [\"A\"]).", "Write 0-item, 1-item, and 3-item test cases for scoreQuiz(answerKey, studentAnswers).", "([], []) -> 0; ([\"A\"], [\"A\"]) -> 1; ([\"A\",\"B\",\"C\"], [\"A\",\"X\",\"C\"]) -> 2."],
    tr: ["Yalnızca 3 soruluk sınavları test edip ([], []) ve ([\"A\"], [\"A\"]) durumlarını atlamak.", "scoreQuiz(answerKey, studentAnswers) için 0, 1 ve 3 öğeli test durumları yaz.", "([], []) -> 0; ([\"A\"], [\"A\"]) -> 1; ([\"A\",\"B\",\"C\"], [\"A\",\"X\",\"C\"]) -> 2."],
    fa: ["آزمودن فقط آزمون‌های ۳ سؤالی و رها کردن ([], []) و ([\"A\"], [\"A\"]).", "برای scoreQuiz(answerKey, studentAnswers) سه آزمون ۰ عضوی، ۱ عضوی و ۳ عضوی بنویس.", "([], []) ← 0؛ ([\"A\"], [\"A\"]) ← 1؛ ([\"A\",\"B\",\"C\"], [\"A\",\"X\",\"C\"]) ← 2."],
  },
  "test-invalid-negative-and-wrong-type": {
    en: ["Asserting only \"throws any error\" without checking the error code string.", "Write 3 invalid-input fixture cases for canCheckoutBook(isAvailable, borrowedCount) expecting INVALID_CHECKOUT_INPUT.", "(true, -1), (\"yes\", 1), and (true, null) all produce INVALID_CHECKOUT_INPUT."],
    tr: ["Hata kodunu kontrol etmeden \"herhangi bir hata fırlatır\" yazmak.", "canCheckoutBook(isAvailable, borrowedCount) için INVALID_CHECKOUT_INPUT bekleyen 3 geçersiz test yaz.", "(true, -1), (\"yes\", 1) ve (true, null) -> INVALID_CHECKOUT_INPUT."],
    fa: ["بررسی تنها «پرتاب هر نوع خطا» بدون تطبیق کد خطا.", "برای canCheckoutBook(isAvailable, borrowedCount) سه آزمون نامعتبر با انتظار INVALID_CHECKOUT_INPUT بنویس.", "(true, -1)، (\"yes\", 1) و (true, null) همگی INVALID_CHECKOUT_INPUT برمی‌گردانند."],
  },
  "isolate-failing-branch-with-trace": {
    en: ["Changing multiple lines at once before finding which branch first disagreed with the expected trace.", "Trace a library checkout bug where (isAvailable=false, borrowedCount=1) wrongly returned true using `if (isAvailable || borrowedCount < 3)`.", "A 3-step trace showing Step 1 evaluates `isAvailable || borrowedCount < 3` as `false || true -> true`, isolating the `||` operator."],
    tr: ["İlk sapma dalını bulmadan birden fazla satırı aynı anda değiştirmek.", "`if (isAvailable || borrowedCount < 3)` kuralında (isAvailable=false, borrowedCount=1) girdisinin neden yanlışlıkla true döndürdüğünü 3 adımda izle.", "`false || true -> true` sonucunu ve hatalı `||` operatörünü gösteren 3 adımlı iz."],
    fa: ["تغییر دادن چند خط هم‌زمان پیش از یافتن نخستین شاخهٔ منحرف‌شده.", "ورودی (isAvailable=false, borrowedCount=1) را در شرط خطادار `if (isAvailable || borrowedCount < 3)` در ۳ گام ردگیری کن.", "ردگیری ۳ گامی که نشان می‌دهد `false || true -> true` باعث خطا شده و عملگر `||` ریشهٔ مشکل است."],
  },
  "compare-expected-vs-actual-diff": {
    en: ["Seeing the same names and assuming the test is flaky instead of checking list order.", "Classify `Expected: [\"Ana\", \"Bo\"] · Actual: [\"Bo\", \"Ana\"]` and state what kind of bug to look for.", "Order mismatch bug: elements match, so check sorting or insertion order in the promoter loop."],
    tr: ["Aynı adları görüp liste sırasını kontrol etmek yerine testin kararsız olduğunu sanmak.", "`Beklenen: [\"Ana\", \"Bo\"] · Gerçek: [\"Bo\", \"Ana\"]` farkını sınıflandır ve nerede hata arayacağını yaz.", "Sıralama uyuşmazlığı: öğeler aynı, bu yüzden döngüdeki ekleme veya sıralama sırası incelenmeli."],
    fa: ["دیدن نام‌های مشابه و نادیده گرفتن ترتیب عضوهای فهرست.", "تفاوت `Expected: [\"Ana\", \"Bo\"] · Actual: [\"Bo\", \"Ana\"]` را دسته‌بندی کن و بگو کجای کد باید بررسی شود.", "خطای ترتیب فهرست: اعضا یکسانند، پس باید ترتیب درج یا مرتب‌سازی در حلقه بررسی شود."],
  },
  "diagnose-off-by-one-loop-error": {
    en: ["Confusing the last valid index (`length - 1`) with the loop stop condition (`i < length`).", "Trace what happens if someone writes `for (i = 0; i <= items.length; i++)` on a 2-item list `[\"X\", \"Y\"]`.", "Trace showing i=0 (\"X\"), i=1 (\"Y\"), and i=2 (`undefined` / index-out-of-range error)."],
    tr: ["Son geçerli indeks (`length - 1`) ile döngü koşulunu (`i < length`) karıştırmak.", "2 öğeli `[\"X\", \"Y\"]` listesinde `i <= items.length` yazılırsa hangi indekslerin çalışacağını izle.", "i=0 (\"X\"), i=1 (\"Y\") ve i=2 (`undefined` / sınır dışı hata) gösteren iz tablosu."],
    fa: ["اشتباه گرفتن آخرین اندیس معتبر (`length - 1`) با شرط ادامهٔ حلقه (`i < length`).", "اگر روی فهرست دو عضوی `[\"X\", \"Y\"]` شرط `i <= items.length` نوشته شود چه اندیس‌هایی اجرا می‌شوند؟ ردگیری کن.", "جدول ردگیری با i=0 («X»)، i=1 («Y») و i=2 (خطای خارج از محدوده یا `undefined`)."],
  },
  "verify-bug-fix-does-not-break-neighbors": {
    en: ["Running only the single regression test for 60 and assuming 59, 0, 100, and -1 still pass.", "After fixing `score > 60` to pass `score = 60`, list the four neighbor/endpoint cases you must rerun immediately.", "Rerun list covering 59 (false), 60 (true), 61 (true), 0 (false), 100 (true), and -1 / 101 (INVALID_SCORE)."],
    tr: ["Yalnızca 60 testini çalıştırıp 59, 0, 100 ve -1’in sağlam kaldığını varsaymak.", "`score = 60` testini geçirmek için düzeltme yaptıktan sonra hemen yeniden çalıştırman gereken komşu durumları listele.", "59 (false), 60 (true), 61 (true), 0 (false), 100 (true) ve -1 / 101 (INVALID_SCORE) listesi."],
    fa: ["اجرای تنها آزمون نمرهٔ ۶۰ و فرض سالم ماندن ۵۹، ۰، ۱۰۰ و ۱-.", "پس از اصلاح شرط `score > 60` برای قبولی نمرهٔ ۶۰، حالت‌های همسایه‌ای را که باید دوباره اجرا کنی فهرست کن.", "فهرست شامل ۵۹ (false)، ۶۰ (true)، ۶۱ (true)، ۰ (false)، ۱۰۰ (true) و ۱-/۱۰۱ (INVALID_SCORE)."],
  },
  "run-multi-language-contract-suite": {
    en: ["Running only JavaScript tests in CI while claiming Python and Go are also verified.", "Add a step name and command to the workflow YAML for running a Python contract test script alongside `npm test`.", "Two explicit steps: `run: npm test` and `run: python3 scripts/verify-python-contracts.py`, reporting each runner’s result separately."],
    tr: ["CI’da yalnız JavaScript çalıştırıp Python ve Go’nun da doğrulandığını iddia etmek.", "İş akışı YAML dosyasına `npm test` yanında Python ortak kural test betiğini çalıştıran bir adım ekle.", "`run: npm test` ve `run: python3 scripts/verify-python-contracts.py` adımları ve ayrı raporlama."],
    fa: ["اجرای فقط آزمون جاوااسکریپت در CI و ادعای تأیید پایتون و Go.", "به YAML جریان CI در کنار `npm test` گامی برای اجرای اسکریپت آزمون قانون مشترک پایتون اضافه کن.", "دو گام صریح `run: npm test` و `run: python3 scripts/verify-python-contracts.py` با گزارش جداگانه."],
  },
  "diagnose-ci-only-test-failure": {
    en: ["Re-running tests with old `node_modules` and untracked local files still sitting in the folder.", "Write a 2-step checklist to reproduce a clean CI build locally before pushing.", "Check `git status` for untracked fixtures/files, then run clean install (`npm ci` / `npm install`) + `npm test` + `npm run build`."],
    tr: ["Eski `node_modules` ve izlenmeyen yerel dosyalar dururken yalnızca testi tekrar çalıştırmak.", "Push öncesinde temiz bir CI derlemesini yerelde denemek için 2 adımlı kontrol listesi yaz.", "İzlenmeyen dosyalar için `git status` kontrolü, ardından temiz kurulum + `npm test` + `npm run build`."],
    fa: ["اجرای دوبارهٔ آزمون با `node_modules` قدیمی و فایل‌های ثبت‌نشدهٔ محلی.", "یک فهرست ۲ گامی برای بازتولید ساخت تمیز CI پیش از push بنویس.", "بررسی `git status` برای فایل‌های ثبت‌نشده و سپس نصب تمیز + `npm test` + `npm run build`."],
  },
  "gate-merges-with-repeatable-checks": {
    en: ["Merging immediately after pushing without waiting for CI checks to finish.", "Write a 3-item merge checklist for porting new course guides back into the main repository.", "Checklist requiring (1) passing validation & contract tests, (2) clean production build in CI, and (3) diff review confirming baseline IDs are unchanged."],
    tr: ["CI kontrollerinin bitmesini beklemeden push sonrası hemen birleştirmek.", "Yeni kurs kılavuzlarını ana depoya taşırken kullanılacak 3 maddelik birleştirme kontrol listesi yaz.", "(1) doğrulama ve ortak kural testleri, (2) temiz CI derlemesi, (3) temel ID’lerin korunduğunu gösteren diff incelemesi."],
    fa: ["ادغام فوری پس از push بدون انتظار برای پایان بررسی‌های CI.", "یک فهرست ۳ موردی برای ادغام راهنماهای جدید در مخزن اصلی بنویس.", "فهرست شامل (۱) قبولی آزمون‌ها و اعتبارسنج، (۲) ساخت تمیز در CI و (۳) بازبینی تفاوت برای حفظ شناسه‌های پایه."],
  },
  "extend-booking-checker-capacity-and-invalid-guard": {
    en: ["Allowing `requestedSeats = 0` to return `true` because `0 <= freeSeats` evaluates true.", "Implement `canBookGroup` in Python or JavaScript and run all 6 cases in `fixture-extended-group-booking`.", "Working function, passing test output covering exact fit, over-capacity, no permission, and `requestedSeats = 0` error."],
    tr: ["`0 <= freeSeats` doğru çıktığı için `requestedSeats = 0` değerini yanlışlıkla kabul etmek.", "`canBookGroup` fonksiyonunu Python veya JavaScript’te yaz ve `fixture-extended-group-booking` içindeki tüm durumları çalıştır.", "Çalışan kod ve tam eşleşme, kapasite aşımı, izinsiz ve `requestedSeats = 0` hatasını kapsayan test çıktısı."],
    fa: ["پذیرش `requestedSeats = 0` به دلیل درست بودن `0 <= freeSeats`.", "تابع `canBookGroup` را در پایتون یا جاوااسکریپت بنویس و همهٔ حالت‌های `fixture-extended-group-booking` را اجرا کن.", "کد کاری و خروجی آزمون شامل تطابق دقیق، فراتر از ظرفیت، نبود مجوز و خطای `requestedSeats = 0`."],
  },
  "build-lab-equipment-loan-checker": {
    en: ["Reading `stockMap[itemCode] > 0` without handling missing keys or negative stock entries.", "Implement `canLoanEquipment` and verify all cases in `fixture-lab-equipment-loan`, including unknown key, zero stock, no clearance, and empty itemCode.", "Function + passing test output for in-stock, zero-stock, unknown-key, no-clearance, and invalid-input cases."],
    tr: ["Eksik anahtarı veya boş ekipman kodunu kontrol etmeden `stockMap[itemCode] > 0` yazmak.", "`canLoanEquipment` fonksiyonunu yaz ve `fixture-lab-equipment-loan` içindeki tüm durumları doğrula.", "Stokta var, sıfır stok, bilinmeyen anahtar, izinsiz ve geçersiz girdi testlerinin geçtiği çıktı."],
    fa: ["خواندن مستقیم `stockMap[itemCode] > 0` بدون بررسی کلید ناموجود یا رشتهٔ خالی.", "تابع `canLoanEquipment` را پیاده‌سازی کن و همهٔ موارد `fixture-lab-equipment-loan` را با آزمون بسنج.", "کد و خروجی آزمون موفق برای موجود، صفر، کلید ناموجود، بدون مجوز و ورودی نامعتبر."],
  },
  "build-event-waitlist-promoter": {
    en: ["Slicing the first `openSeats` entries BEFORE filtering out ineligible students.", "Implement `promoteWaitlist` and run all cases in `fixture-waitlist-promoter`, asserting the input array is not mutated.", "Passing test suite proving `[Ana(T), Bo(F), Cem(T)]` with `openSeats = 2` returns `[\"Ana\", \"Cem\"]`, not `[\"Ana\"]`."],
    tr: ["Uygun olmayanları elemeden ÖNCE ilk `openSeats` öğeyi dilimlemek.", "`promoteWaitlist` fonksiyonunu yaz, `fixture-waitlist-promoter` testlerini çalıştır ve girdi listesinin değişmediğini doğrula.", "`[Ana(T), Bo(F), Cem(T)]`, `openSeats = 2` girdisinin `[\"Ana\"]` yerine `[\"Ana\", \"Cem\"]` döndürdüğünü kanıtlayan test çıktısı."],
    fa: ["برش زدن `openSeats` عضو اول پیش از حذف افراد فاقد شرایط.", "تابع `promoteWaitlist` را بنویس، موارد `fixture-waitlist-promoter` را اجرا کن و تغییر نکردن آرایهٔ ورودی را بررسی کن.", "آزمون موفق که برای `[Ana(T), Bo(F), Cem(T)]` و `openSeats = 2` خروجی `[\"Ana\", \"Cem\"]` می‌دهد."],
  },
  "build-attendance-eligibility-checker": {
    en: ["Checking `>= 60%` before `>= 80%`, which traps 90% students in `\"WARNING\"`, or forgetting `totalSessions === 0`.", "Implement `checkAttendance` and pass every case in `fixture-attendance-eligibility`, including `3/5` (60%), `4/5` (80%), `0/0`, and `11/10`.", "Function using integer boundary comparison + passing test output for all 3 tiers and invalid cases."],
    tr: ["`>= %60` dalını `>= %80`’den önce yazıp %90 devamı `\"WARNING\"` içine hapsetmek.", "`checkAttendance` fonksiyonunu yaz ve `3/5` (%60), `4/5` (%80), `0/0` ve `11/10` dahil tüm `fixture-attendance-eligibility` durumlarını geçir.", "Tam sayı eşik karşılaştırmalı kod ve 3 katman + geçersiz durumların geçtiği test çıktısı."],
    fa: ["بررسی `>= 60%` پیش از `>= 80%` که حضور ۹۰٪ را به اشتباه در `\"WARNING\"` می‌اندازد.", "تابع `checkAttendance` را بنویس و همهٔ حالت‌های `fixture-attendance-eligibility` از جمله `3/5`، `4/5`، `0/0` و `11/10` را بگذران.", "کد با مقایسهٔ عدد صحیح و خروجی آزمون موفق برای هر ۳ رده و حالت‌های نامعتبر."],
  },
  "port-capstone-project-to-second-language": {
    en: ["Writing brand-new informal tests in the second language that omit invalid-input cases from the first language.", "Port one Module 7 project (`checkAttendance` or `canLoanEquipment`) into a second language and run both implementations against the same fixture JSON.", "Two language files, one shared fixture suite, and separate recorded pass counts from both actual language runners."],
    tr: ["İkinci dilde geçersiz girdi durumlarını dışarıda bırakan yeni ve eksik testler yazmak.", "Modül 7 projelerinden birini (`checkAttendance` veya `canLoanEquipment`) ikinci bir dile taşı ve iki uygulamayı aynı fixture JSON ile çalıştır.", "İki dil dosyası, bir ortak fixture paketi ve her iki çalıştırıcıdan ayrı ayrı kaydedilmiş geçiş sayıları."],
    fa: ["نوشتن آزمون‌های تازه و ناقص در زبان دوم که حالت‌های ورودی نامعتبر زبان اول را جا می‌اندازد.", "یکی از پروژه‌های فصل ۷ (`checkAttendance` یا `canLoanEquipment`) را به زبان دوم منتقل کن و هر دو را با یک fixture JSON مشترک اجرا کن.", "دو فایل کد، یک فایل fixture مشترک و شمارش جداگانهٔ آزمون‌های قبول‌شده از هر دو سرور اجرا."],
  },
} as const;
