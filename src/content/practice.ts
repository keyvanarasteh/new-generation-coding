import type { LessonId } from './curriculum';
import type { Locale } from '.';
import { expandedPractice } from './expansion/practice';

type NoteText = readonly [commonMistake: string, task: string, expectedEvidence: string];

const note = (en: NoteText, tr: NoteText, fa: NoteText): Record<Locale, NoteText> => ({ en, tr, fa });

export const practice = {
  ...expandedPractice,
  'describe-the-problem': note(
    ['Starting with a tool or screen before stating the rule.', 'Write a one-sentence rule for borrowing a library book.', 'Your sentence names the reader, the action, and the condition for borrowing.'],
    ['Kuralı yazmadan araç ya da ekran seçmek.', 'Kütüphaneden kitap ödünç almak için tek cümlelik bir kural yaz.', 'Cümlende okur, eylem ve ödünç alma koşulu var.'],
    ['انتخاب ابزار یا صفحه پیش از بیان قانون.', 'برای امانت کتاب یک قانون یک‌جمله‌ای بنویس.', 'جمله خواننده، عمل و شرط امانت را مشخص می‌کند.']),
  'name-inputs-outputs': note(
    ['Treating the checker’s decision as an input the student supplies.', 'For a new request, sort “chosen room,” “requested time,” and “confirmation message.”', 'The room and time are inputs. The confirmation message is an output.'],
    ['Kontrol programının kararını öğrencinin verdiği bir girdi sanmak.', 'Yeni istek için “seçilen oda”, “istenen saat” ve “onay mesajı” kartlarını ayır.', 'Oda ile saat girdidir. Onay mesajı çıktıdır.'],
    ['در نظر گرفتن تصمیم برنامه به‌عنوان ورودی دانشجو.', 'برای درخواستی تازه «اتاق انتخابی»، «زمان درخواستی» و «پیام تأیید» را دسته‌بندی کن.', 'اتاق و زمان ورودی‌اند. پیام تأیید خروجی است.']),
  'check-by-hand': note(
    ['Leaving out the initial schedule state.', 'Write a request for the same slot once when it is free and once when occupied.', 'Two input–result pairs differ only in slot availability and have opposite decisions.'],
    ['Takvimin başlangıç durumunu yazmamak.', 'Aynı saat için biri boşken, biri doluyken iki istek yaz.', 'İki girdi-sonuç çifti yalnız uygunlukta farklı ve kararları zıt.'],
    ['حذف وضعیت اولیهٔ برنامهٔ زمانی.', 'برای یک بازه، یک درخواست در حالت خالی و یکی در حالت پر بنویس.', 'دو جفت ورودی و نتیجه تنها در وضعیت بازه فرق دارند و تصمیم‌هایشان مخالف است.']),
  'acceptance-check': note(
    ['Writing “works” without a verifiable outcome.', 'Write a check for a free slot. State the exact input state and the expected decision.', 'A teammate can run the case and independently tell whether it passes.'],
    ['Doğrulanabilir sonuç vermeden “çalışıyor” demek.', 'Boş saat için bir kontrol yaz. Girdinin durumunu ve beklenen kararı belirt.', 'Bir ekip arkadaşı örneği çalıştırıp geçip geçmediğini belirleyebilir.'],
    ['نوشتن «کار می‌کند» بدون نتیجهٔ قابل بررسی.', 'برای بازهٔ خالی یک آزمون بنویس. وضعیت ورودی و تصمیم مورد انتظار را مشخص کن.', 'هم‌تیمی می‌تواند مورد را اجرا و موفقیت آن را بررسی کند.']),
  'put-steps-in-order': note(
    ['Checking the schedule before identifying the requested slot.', 'Run the incorrect sequence once. Then draw and run a correct one.', 'A flowchart with Start, three actions, and End. The corrected sequence reaches a decision.'],
    ['İstenen saati belirlemeden takvimi kontrol etmek.', 'Önce yanlış sırayı çalıştır. Ardından doğru sırayı çiz ve çalıştır.', 'Başla, üç işlem ve Bitir içeren bir şema. Düzeltilen sıra karara ulaşır.'],
    ['بررسی برنامه پیش از تعیین زمان درخواستی.', 'یک بار ترتیب اشتباه را اجرا کن. سپس ترتیب درست را رسم و اجرا کن.', 'فلوچارتی با شروع، سه عمل و پایان. توالی درست به تصمیم می‌رسد.']),
  'first-decision': note(
    ['Leaving the boundary score out of the prediction.', 'Trace 59, 60, and 61, then apply the same reasoning to zero and one free seat.', 'Five predicted decisions match their traces, including both exact boundaries.'],
    ['Tahmine sınır puanını katmamak.', '59, 60 ve 61’i takip et. Aynı mantığı sıfır ve bir boş koltuğa uygula.', 'İki sınır değeri dahil beş tahmin izlenen sonuçlarla eşleşiyor.'],
    ['جا انداختن نمرهٔ مرزی از پیش‌بینی.', '۵۹، ۶۰ و ۶۱ را دنبال کن و همان استدلال را برای صفر و یک صندلی خالی به کار ببر.', 'پنج پیش‌بینی با مسیرها سازگارند و هر دو مقدار مرزی را پوشش می‌دهند.']),
  'combine-and-or': note(
    ['Assuming OR fails when both inputs are true.', 'Draw the four possible pairs of boolean inputs and evaluate AND and OR for each.', 'A four-row truth table. The row with two true inputs returns true for both operators.'],
    ['İki girdi de doğruyken VEYA’nın yanlış olduğunu sanmak.', 'İki mantıksal girdinin dört birleşimini çiz ve her satır için VE ile VEYA’yı hesapla.', 'Dört satırlı doğruluk tablosu. İki girdi doğruysa iki işlem de doğru döndürür.'],
    ['فرض اینکه OR با دو ورودی درست نادرست است.', 'چهار ترکیب ورودی بولی را رسم و AND و OR را برای هر سطر حساب کن.', 'جدول درستی چهارسطری که در سطر دو ورودی درست هر دو عملگر مقدار درست می‌دهند.']),
  'trace-nested-decision': note(
    ['Running the inner permission check on a branch that already declined.', 'Trace an occupied slot and then a free slot with permission.', 'The first path skips the inner check. The second reaches it and accepts.'],
    ['Reddedilmiş bir dalda içteki izin kontrolünü çalıştırmak.', 'Dolu bir saati ve izinli bir boş saati izle.', 'İlk yol iç kontrolü atlar. İkinci yol kontrole ulaşır ve kabul eder.'],
    ['اجرای بررسی داخلی روی شاخه‌ای که قبلاً رد شده است.', 'بازهٔ پر و سپس بازهٔ خالی با مجوز را ردگیری کن.', 'مسیر اول از بررسی داخلی می‌گذرد و مسیر دوم به آن می‌رسد و می‌پذیرد.']),
  'repeat-until-done': note(
    ['Repeating an action without changing the condition.', 'Trace the loop for zero books and for two books, including the final check.', 'Two traces show zero and two iterations. Both end with zero books left.'],
    ['Koşulu değiştirmeden işlemi tekrarlamak.', 'Son kontrolü de yazarak döngüyü sıfır ve iki kitapla izle.', 'İki iz sıfır ve iki tekrar gösterir. İkisinde de kitap kalmaz.'],
    ['تکرار عمل بدون تغییر شرط.', 'حلقه را برای صفر و دو کتاب، همراه بررسی پایانی، دنبال کن.', 'دو ردگیری با صفر و دو تکرار که هر دو با صفر کتاب پایان می‌یابند.']),
  'watch-variable-change': note(
    ['Reading the old value after an assignment.', 'Start with two seats. Book one, book one more, then cancel one. Record the value after each event.', 'The trace shows 2, 1, 0, 1 in that order.'],
    ['Atama sonrasında eski değeri kullanmak.', 'İki koltukla başla. İki kez birer yer ayırt, sonra birini iptal et. Her olaydan sonra değeri yaz.', 'İz sırasıyla 2, 1, 0 ve 1 değerlerini gösterir.'],
    ['استفاده از مقدار قبلی پس از مقداردهی.', 'با دو صندلی شروع کن، دو رزرو انجام بده، یکی را لغو کن و هر مقدار را ثبت کن.', 'ردگیری به ترتیب ۲، ۱، ۰ و ۱ را نشان می‌دهد.']),
  'pick-value-type': note(
    ['Converting room IDs to numbers and losing leading zeros.', 'Choose types for room “004,” a count of four seats, and a yes-or-no open flag.', 'Text, integer, and boolean, with one reason for each.'],
    ['Oda kodunu sayıya çevirip baştaki sıfırları kaybetmek.', '“004” kodu, dört koltuk sayısı ve açık mı bilgisi için tür seç.', 'Metin, tam sayı ve mantıksal değer. Her biri için bir gerekçe yaz.'],
    ['تبدیل شناسه به عدد و از دست دادن صفرهای ابتدایی.', 'برای شناسهٔ «004»، تعداد چهار صندلی و وضعیت باز بودن نوع تعیین کن.', 'متن، عدد صحیح و بولی، همراه یک دلیل برای هر مورد.']),
  'walk-through-list': note(
    ['Returning the first match when the task asks for every match.', 'Trace a list with one occupied room and two free rooms. Collect all free rooms.', 'The result contains both free rooms in the original order.'],
    ['Görev tüm eşleşmeleri isterken ilkinde durmak.', 'Bir dolu ve iki boş odalı listeyi dolaş. Tüm boş odaları topla.', 'Sonuç her iki boş odayı özgün sırayla içerir.'],
    ['توقف در اولین مورد وقتی همهٔ موارد خواسته شده‌اند.', 'فهرست یک اتاق پر و دو اتاق خالی را دنبال کن و همهٔ اتاق‌های خالی را جمع کن.', 'نتیجه هر دو اتاق خالی را به ترتیب اولیه دارد.']),
  'look-up-by-key': note(
    ['Interpreting a missing schedule record as free.', 'Write a result for one free key, one busy key, and one unknown key.', 'Three results distinguish free, busy, and missing.'],
    ['Eksik takvim kaydını boş sanmak.', 'Boş, dolu ve bilinmeyen birer anahtar için sonuç yaz.', 'Üç sonuç boş, dolu ve eksik durumlarını ayırır.'],
    ['تفسیر رکورد ناموجود به‌عنوان بازهٔ خالی.', 'برای کلید خالی، پر و ناشناخته یک نتیجه بنویس.', 'سه نتیجهٔ مجزا برای خالی، پر و ناموجود.']),
  'function-input-result': note(
    ['Printing a value when the caller needs it returned.', 'Trace the call canBook(0) and write what the caller can do with the result.', 'The caller receives false and can choose the decline branch.'],
    ['Fonksiyonu çağıran kod dönüş beklerken değeri yalnız ekrana yazmak.', 'canBook(0) çağrısını izle ve çağıranın sonuçla ne yapabileceğini yaz.', 'Çağıran false alır ve ret yolunu seçebilir.'],
    ['چاپ مقدار وقتی کد فراخوانی‌کننده به مقدار بازگشتی نیاز دارد.', 'فراخوانی canBook(0) را دنبال کن و کاربرد نتیجه در کد فراخوانی‌کننده را بنویس.', 'کد فراخوانی‌کننده false می‌گیرد و می‌تواند شاخهٔ رد را انتخاب کند.']),
  'flowchart-to-pseudocode': note(
    ['Writing only the Yes outcome of a decision.', 'Write pseudocode for the seat check and show expected results for 0 and 1.', 'The pseudocode has one input, a decision, and a return value on each path.'],
    ['Bir kararın yalnız Evet sonucunu yazmak.', 'Koltuk denetimini sözde kodla yaz ve 0 ile 1 için sonuçları göster.', 'Sözde kodda bir girdi, bir karar ve her yol için dönüş değeri var.'],
    ['نوشتن فقط نتیجهٔ شاخهٔ بله.', 'شبه‌کد بررسی صندلی را بنویس و خروجی ۰ و ۱ را نشان بده.', 'شبه‌کد یک ورودی، یک تصمیم و مقدار بازگشتی در هر شاخه دارد.']),
  'first-function-python': note(
    ['Placing return outside the function body.', 'Run the Python checker with the shared contract. Then change the comparison and rerun.', 'Capture the passing checks and identify which case fails after the change.'],
    ['return satırını fonksiyon gövdesinin dışında bırakmak.', 'ortak kuralyi Python örneğinde çalıştır. Karşılaştırmayı değiştirip tekrar çalıştır.', 'Geçen kontrolleri kaydet ve değişiklikten sonra hangi durumun kaldığını belirt.'],
    ['قرار دادن return بیرون از بدنهٔ تابع.', 'برنامهٔ بررسی پایتون را با قوانین مشترک اجرا کن. مقایسه را تغییر بده و دوباره اجرا کن.', 'موارد موفق را ثبت کن و مورد ناموفق پس از تغییر را مشخص کن.']),
  'first-function-javascript': note(
    ['Comparing a boolean output with the text “true.”', 'Run the JavaScript contract and explain the type of the result for one free seat.', 'Three checks pass, and the explanation identifies a boolean.'],
    ['Mantıksal sonucu “true” metniyle karşılaştırmak.', 'JavaScript ortak kurallarını çalıştır ve bir boş koltuk için sonuç türünü açıkla.', 'Üç kontrol geçer ve açıklama mantıksal değer türünü belirtir.'],
    ['مقایسهٔ خروجی بولی با متن «true».', 'قانون مشترک جاوااسکریپت را اجرا کن و نوع نتیجهٔ یک صندلی خالی را توضیح بده.', 'سه بررسی موفق و توضیحی که نوع بولی را مشخص می‌کند.']),
  'first-function-go': note(
    ['Passing a string where the function expects an int.', 'Run the Go contract. Then write down the input and return types from the function signature.', 'Three cases pass. The signature accepts an int and returns a bool.'],
    ['Fonksiyon int beklerken metin vermek.', 'Go ortak kurallarını çalıştır. Ardından imzadan girdi ve dönüş türlerini yaz.', 'Üç durum geçer. İmza int alır, bool döndürür.'],
    ['دادن متن وقتی تابع int می‌خواهد.', 'قانون مشترک Go را اجرا کن و نوع ورودی و خروجی را از امضای تابع بنویس.', 'سه حالت موفق‌اند. امضا int می‌گیرد و bool برمی‌گرداند.']),
  'same-inputs-two-languages': note(
    ['Changing the expected behavior to fit the second implementation.', 'Implement the booking rule in a second language and run the unchanged shared cases.', 'Both implementations pass. One sentence distinguishes what changed in the code from what stayed the same in the rule.'],
    ['Beklenen davranışı ikinci uygulamaya uydurmak için değiştirmek.', 'Kuralı ikinci bir dilde uygula ve ortak örnekleri değiştirmeden çalıştır.', 'Her iki uygulama geçer. Bir cümle kodda neyin değiştiğini, kuralda neyin aynı kaldığını açıklar.'],
    ['تغییر انتظارها برای سازگار کردن پیاده‌سازی دوم.', 'قانون را در زبان دوم پیاده و نمونه‌های مشترک را بدون تغییر اجرا کن.', 'هر دو پیاده‌سازی موفق‌اند. در یک جمله تغییرات کد (diff) و ثبات قانون را توضیح بده.']),
  'checkable-agent-task': note(
    ['Giving the agent only a feature name and letting it invent the rules.', 'Write an agent task with the booking rule, scope, and checks for zero, one, and two seats.', 'The task asks for a plan first, then a focused diff and the actual test output.'],
    ['Ajana yalnız özellik adı verip kuralları tahmin ettirmek.', 'Rezervasyon kuralı, kapsamı ve sıfır, bir, iki koltuk kontrolleriyle bir ajan görevi yaz.', 'Görev önce planı, sonra odaklı kod değişikliğini (diff) ve gerçek test çıktısını ister.'],
    ['دادن نام قابلیت و واگذاری حدس قانون به عامل.', 'برای عامل کاری با قانون، محدوده و آزمون‌های صفر، یک و دو صندلی بنویس.', 'کار ابتدا برنامه و سپس تفاوت متمرکز کد و خروجی واقعی آزمون را درخواست می‌کند.']),
  'review-agent-plan': note(
    ['Approving a plan that covers free seats only.', 'Review a plan with no zero-seat test. Write one correction before allowing edits.', 'The revised plan names the missing test and the file or function it covers.'],
    ['Yalnız boş koltuğu kapsayan planı onaylamak.', 'Sıfır koltuk testi olmayan bir planı incele. Düzenlemeden önce bir düzeltme yaz.', 'Yeni plan eksik testin adını ve kapsadığı dosya ya da fonksiyonu belirtir.'],
    ['تأیید برنامه‌ای که فقط صندلی خالی را پوشش می‌دهد.', 'برنامه‌ای بدون آزمون صفر صندلی بررسی کن و پیش از ویرایش یک اصلاح بنویس.', 'برنامهٔ بازبینی‌شده آزمون جاافتاده و فایل یا تابع مرتبط را مشخص می‌کند.']),
  'ask-for-small-change': note(
    ['Mixing a behavior fix with unrelated interface work.', 'Split a booking bug fix and a redesign into two tasks. Name the verification for the first.', 'Each task has a separate scope. The first asks for the failing boundary check.'],
    ['Davranış düzeltmesini ilgisiz arayüz işine karıştırmak.', 'Rezervasyon hatasını ve tasarım yenilemesini iki göreve ayır. İlkinin doğrulamasını yaz.', 'Kapsamlar ayrı. İlk görev başarısız sınır kontrolünü ister.'],
    ['آمیختن رفع خطای رفتار با کار نامرتبط رابط.', 'رفع خطای رزرو و بازطراحی را جدا کن و راه بررسی کار اول را بنویس.', 'محدوده‌ها جدا هستند و کار اول آزمون مرزی ناموفق را مشخص می‌کند.']),
  'read-the-diff': note(
    ['Accepting a plausible comparison without checking the boundary.', 'Predict the zero-seat test, run both commands, and identify the exact line that fixes it.', 'A failing before run, a passing after run, and the reviewed change from >= 0 to > 0.'],
    ['Sınırı kontrol etmeden makul görünen karşılaştırmayı kabul etmek.', 'Sıfır koltuk testini tahmin et, iki komutu çalıştır ve düzelten satırı göster.', 'Düzeltme öncesi başarısız, sonrası başarılı çıktı ve >= 0’dan > 0’a geçişi gösteren fark.'],
    ['پذیرش مقایسهٔ ظاهراً درست بدون بررسی مرز.', 'نتیجهٔ آزمون صفر صندلی را پیش‌بینی کن، هر دو دستور را اجرا کن و خط اصلاح را مشخص کن.', 'اجرای ناموفق قبل، اجرای موفق بعد و تغییر بررسی‌شده از >= 0 به > 0.']),
  'commit-explainable-change': note(
    ['Committing files that were never part of the task.', 'Inspect the staged diff and write a commit message that describes the change to zero-seat bookings.', 'The diff contains the rule and its test, and the message states the behavior change.'],
    ['Görevle ilgisiz dosyaları commit etmek.', 'Hazırlanan farkı incele ve sıfır koltuk davranışını anlatan bir commit mesajı yaz.', 'Fark kural ve testi içerir. Mesaj davranış değişikliğini açıklar.'],
    ['ثبت فایل‌هایی که به کار ربطی ندارند.', 'تفاوت آماده را بررسی کن و پیام کامیتی دربارهٔ رفتار رزرو با صفر صندلی بنویس.', 'تفاوت شامل قانون و آزمون است و پیام تغییر رفتار را توضیح می‌دهد.']),
  'test-boundaries': note(
    ['Testing only values far from the cutoff.', 'Write checks at 59, 60, and 61. Change the comparison to > 60 and identify the failing check.', 'Only the case at 60 fails after that change.'],
    ['Yalnızca eşikten uzak değerleri test etmek.', '59, 60 ve 61 için kontroller yaz. Karşılaştırmayı > 60 yap ve kalan testi bul.', 'Değişiklikten sonra yalnızca 60 durumu başarısız olur.'],
    ['آزمایش فقط مقادیر دور از مرز.', 'حالت‌های ۵۹، ۶۰ و ۶۱ را بنویس. مقایسه را > 60 کن و حالت ناموفق را بیاب.', 'بعد از تغییر تنها حالت ۶۰ ناموفق است.']),
  'last-available-seat': note(
    ['Using a comparison that admits a booking when the room is full.', 'Write the expected result for 0, 1, and 2 free seats before you run the checker.', 'The expected results are false, true, and true.'],
    ['Oda doluyken rezervasyona izin veren bir karşılaştırma kullanmak.', 'Kontrol programıyi çalıştırmadan önce 0, 1 ve 2 boş koltuk için beklenen sonuçları yaz.', 'Beklenen sonuçlar sırasıyla false, true, true.'],
    ['استفاده از مقایسه‌ای که برای اتاق پر رزرو می‌پذیرد.', 'پیش از اجرا، نتیجهٔ مورد انتظار ۰، ۱ و ۲ صندلی خالی را بنویس.', 'نتیجه‌ها به ترتیب false، true و true هستند.']),
  'reproduce-bug': note(
    ['Reporting only that the program is broken.', 'Write a one-case reproduction another learner could run from a terminal.', 'The report includes the command or call, its input, the expected result, and the actual result.'],
    ['Yalnızca programın bozuk olduğunu bildirmek.', 'Başka bir öğrencinin terminalde çalıştırabileceği tek durumluk bir hata örneği yaz.', 'Raporda komut ya da çağrı, girdi, beklenen ve gerçek sonuç var.'],
    ['گزارش اینکه برنامه خراب است بدون جزئیات.', 'یک مورد بازتولید بنویس که هم‌تیمی دیگری بتواند در ترمینال اجرا کند.', 'گزارش دستور یا فراخوانی، ورودی، نتیجهٔ مورد انتظار و نتیجهٔ واقعی را دارد.']),
  'regression-test': note(
    ['Writing a test that already passes on the faulty version.', 'Run the zero-seat check on the faulty version, then rerun it after the fix.', 'The same check fails before and passes after, with the same expected output.'],
    ['Hatalı sürümde de geçen bir test yazmak.', 'Sıfır koltuk kontrolünü hatalı sürümde, sonra düzeltmeden sonra çalıştır.', 'Aynı kontrol aynı beklentiyle önce kalır, sonra geçer.'],
    ['نوشتن آزمونی که نسخهٔ خطادار را هم قبول می‌کند.', 'آزمون صفر صندلی را روی نسخهٔ خطادار و سپس بعد از اصلاح اجرا کن.', 'همان آزمون با همان انتظار اول شکست می‌خورد و بعد موفق می‌شود.']),
  'read-test-output': note(
    ['Treating zero discovered tests as evidence of success.', 'Run the shared JavaScript test suite and write down which cases were executed.', 'The command and output identify the zero-, one-, and two-seat checks.'],
    ['Test bulunmamasını başarı kanıtı saymak.', 'Ortak JavaScript testlerini çalıştır ve hangi durumların çalıştığını yaz.', 'Komut ve çıktı sıfır, bir ve iki koltuk kontrollerini gösterir.'],
    ['تلقی پیدا نشدن آزمون به‌عنوان مدرک موفقیت.', 'آزمون‌های مشترک جاوااسکریپت را اجرا و حالت‌های اجراشده را یادداشت کن.', 'دستور و خروجی، آزمون‌های صفر، یک و دو صندلی را مشخص می‌کنند.']),
  'tests-on-every-push': note(
    ['Using a CI command that silently skips the local tests.', 'Configure a push workflow with the same test command you ran locally. Inspect the first run.', 'The run identifies the pushed commit and shows the expected cases executing.'],
    ['Yerel testleri sessizce atlayan bir CI komutu kullanmak.', 'Yerelde kullandığın test komutuyla bir push iş akışı kur. İlk çalışmayı incele.', 'Çalışma gönderilen commit’i ve beklenen örneklerin yürütüldüğünü gösterir.'],
    ['استفاده از دستوری در CI که آزمون‌های محلی را رد می‌کند.', 'گردش کار push را با همان دستور محلی پیکربندی کن و اولین اجرا را ببین.', 'اجرا کامیت ارسال‌شده و آزمون‌های مورد انتظار را مشخص می‌کند.']),
  'build-room-booking-checker': note(
    ['Implementing the seat rule and forgetting permission.', 'Submit your flowchart, acceptance cases, one implementation, and the actual test output.', 'Both decline branches are visible and the reviewed change passes all the stated cases.'],
    ['Koltuk kuralını yazıp izni unutmak.', 'Akış şemasını, kabul durumlarını, uygulamayı ve gerçek test çıktısını hazırla.', 'İki ret yolu da görülür ve incelenen değişiklik tanımlı kontrollerden geçer.'],
    ['پیاده‌سازی شرط صندلی و فراموش کردن مجوز.', 'فلوچارت، حالت‌های پذیرش، یک پیاده‌سازی و خروجی واقعی آزمون را آماده کن.', 'هر دو شاخهٔ رد مشخص‌اند و تغییر بررسی‌شده همهٔ حالت‌های تعریف‌شده را می‌گذراند.']),
  'build-library-checkout-checker': note(
    ['Allowing checkout when a reader already has exactly three books.', 'Build the checker and include a case where both rules fail.', 'The flowchart and tests show the exact limit and both independent reasons to decline.'],
    ['Okurda tam üç kitap varken ödünç vermek.', 'Kontrol programıyi yap ve iki koşulun da sağlanmadığı bir durum ekle.', 'Şema ve testler tam sınırı ve iki bağımsız ret gerekçesini gösterir.'],
    ['امانت دادن وقتی خواننده دقیقاً سه کتاب دارد.', 'برنامهٔ بررسی را بساز و حالتی را اضافه کن که هر دو قانون برقرار نباشند.', 'فلوچارت و آزمون‌ها مقدار مرزی و دو دلیل مستقل رد را نشان می‌دهند.']),
  'build-quiz-scorer': note(
    ['Counting an answer that occurs elsewhere in the key.', 'Build the scorer and test partial matches, a shifted array, and unequal lengths.', 'The results are 2, 0, and invalid input for the three given examples.'],
    ['Anahtarda başka konumda bulunan bir yanıtı doğru saymak.', 'Puanlayıcıyı yap ve kısmi eşleşmeyi, kaydırılmış diziyi ve farklı uzunlukları test et.', 'Verilen üç örneğin sonucu 2, 0 ve geçersiz girdi.'],
    ['شمردن پاسخی که در جایگاه دیگری از کلید آمده است.', 'نمره‌دهنده را بساز و تطابق جزئی، فهرست جابه‌جا و طول‌های نابرابر را آزمایش کن.', 'نتیجهٔ سه نمونهٔ داده‌شده ۲، ۰ و ورودی نامعتبر است.']),
} satisfies Record<LessonId, Record<Locale, NoteText>>;
