import { guide } from './model';

export const verification = {
  'test-boundaries': guide('compare',
    ['Test Just Below, At, and Above the Limit', 'A boundary is where expected behavior changes. Test it and its nearest neighbors.', 'A quiz score passes at 60 or higher.', 'Predict the result at each score, then compare the three outcomes.',
      [['59', 'Failed. One point below the first passing score.'], ['60', 'Passed. The rule includes the boundary.'], ['61', 'Passed. One point above the boundary.']],
      'If the code uses > 60, the middle test fails. The other two checks would still pass.'],
    ['Sınırın Altını, Kendisini ve Üstünü Test Et', 'Sınır beklenen davranışın değiştiği yerdir. Sınırı ve iki komşusunu test et.', 'Sınavda 60 ve üzeri puan geçer.', 'Her puanın sonucunu tahmin et, sonra üç sonucu karşılaştır.',
      [['59', 'Kaldı. Geçme puanının bir altında.'], ['60', 'Geçti. Kural sınırı içeriyor.'], ['61', 'Geçti. Sınırın bir üstünde.']],
      'Kod > 60 kullanırsa ortadaki test başarısız olur. Diğer iki kontrol yine geçer.'],
    ['پایین‌تر، روی مرز و بالاتر از آن را آزمایش کن', 'مرز جایی است که رفتار مورد انتظار تغییر می‌کند. خود مرز و دو همسایه‌اش را امتحان کن.', 'نمرهٔ قبولی آزمون ۶۰ یا بالاتر است.', 'نتیجهٔ هر نمره را پیش‌بینی و سه نتیجه را مقایسه کن.',
      [['۵۹', 'رد. یک امتیاز پایین‌تر از اولین نمرهٔ قبولی.'], ['۶۰', 'قبول. قاعده خود مقدار مرزی را هم شامل می‌شود.'], ['۶۱', 'قبول. یک امتیاز بالاتر از مرز.']],
      'اگر کد از > 60 استفاده کند، آزمون وسط شکست می‌خورد. دو بررسی دیگر همچنان موفق‌اند.']),
  'last-available-seat': { ...guide('compare',
    ['Test the Last Available Seat', 'A capacity rule changes between one free seat and zero free seats.', 'The room accepts bookings only when freeSeats is greater than zero.', 'Choose a seat count and predict the decision before opening the result.',
      [['0 free seats', 'Declined. The room is full.'], ['1 free seat', 'Accepted. The last seat may be booked.'], ['2 free seats', 'Accepted. The booking leaves room for another seat.']],
      'A check using >= 0 would overbook a full room. Keep both 0 and 1 in the test set.'],
    ['Son Boş Koltuğu Test Et', 'Kapasite kuralı bir boş koltuk ile sıfır boş koltuk arasında değişir.', 'Oda yalnızca freeSeats sıfırdan büyükse rezervasyon kabul eder.', 'Koltuk sayısını seç ve sonucu açmadan önce kararı tahmin et.',
      [['0 boş koltuk', 'Reddedildi. Oda dolu.'], ['1 boş koltuk', 'Kabul edildi. Son koltuk ayırtılabilir.'], ['2 boş koltuk', 'Kabul edildi. Bir koltuk daha kalır.']],
      '>= 0 ile yapılan kontrol dolu odaya rezervasyon açar. Test grubunda hem 0 hem 1 bulunsun.'],
    ['آخرین صندلی خالی را آزمایش کن', 'قاعدهٔ ظرفیت بین یک صندلی خالی و صفر صندلی عوض می‌شود.', 'اتاق تنها زمانی رزرو می‌پذیرد که freeSeats بیشتر از صفر باشد.', 'تعداد صندلی را انتخاب کن و قبل از دیدن پاسخ، تصمیم را پیش‌بینی کن.',
      [['۰ صندلی خالی', 'رد. اتاق پر است.'], ['۱ صندلی خالی', 'پذیرش. آخرین صندلی را می‌توان رزرو کرد.'], ['۲ صندلی خالی', 'پذیرش. بعد از رزرو یک صندلی دیگر خالی می‌ماند.']],
      'بررسی با >= 0 برای اتاق پر هم رزرو ثبت می‌کند. هر دو مقدار ۰ و ۱ را در آزمون‌ها نگه دار.']), visual: 'room-capacity' as const },
  'reproduce-bug': guide('compare',
    ['Reproduce a Bug with One Input', 'A reproduction names the input, expected output, and actual output.', 'The program sometimes accepts bookings for full rooms.', 'Choose the smallest report another learner can verify.',
      [['Booking is broken', 'The other learner cannot reproduce a specific failure.'], ['Call canBook(0)', 'Expected false. Actual true. This is enough to reproduce the failure.']],
      'Run the same input again. If the result depends on state, include the state in the reproduction.'],
    ['Bir Hatayı Tek Girdiyle Yeniden Üret', 'Bir yeniden üretim girdiyi, beklenen çıktıyı ve gerçek çıktıyı belirtir.', 'Program bazen dolu odalara rezervasyon kabul ediyor.', 'Başka bir öğrencinin doğrulayabileceği en küçük raporu seç.',
      [['Rezervasyon bozuk', 'Diğer öğrenci belirli bir hatayı yeniden üretemez.'], ['canBook(0) çağır', 'Beklenen false. Gerçek true. Bu, hatayı yeniden üretmek için yeterli.']],
      'Aynı girdiyi tekrar çalıştır. Sonuç programa ait bir duruma bağlıysa o durumu da yaz.'],
    ['خطا را با یک ورودی بازتولید کن', 'بازتولید، ورودی، خروجی مورد انتظار و خروجی واقعی را مشخص می‌کند.', 'برنامه گاهی برای اتاق پر رزرو می‌پذیرد.', 'کوچک‌ترین گزارشی را که شاگرد دیگری می‌تواند بررسی کند انتخاب کن.',
      [['رزرو خراب است', 'شاگرد دیگر نمی‌تواند خطای مشخصی را بازتولید کند.'], ['تابع canBook(0) را فراخوانی کن', 'انتظار false است. نتیجهٔ واقعی true است. همین برای بازتولید کافی است.']],
      'همان ورودی را دوباره اجرا کن. اگر نتیجه به وضعیت برنامه وابسته است، آن وضعیت را هم ثبت کن.']),
  'regression-test': guide('order',
    ['Turn a Bug into a Regression Test', 'A regression test guards a behavior that broke before.', 'The old condition freeSeats >= 0 allowed a booking in a full room.', 'Order the steps that prove the test catches the bug and the fix corrects it.',
      [['Add a check that canBook(0) is false', 'The expected behavior is captured.'], ['Run it against the buggy implementation', 'The test fails for the known reason.'], ['Fix the comparison and rerun the tests', 'The zero-seat check passes. Keep it in the suite.']],
      'If the test passes on the buggy version, inspect what it calls and what it actually asserts.'],
    ['Hatayı Gerileme Testine Dönüştür', 'Gerileme testi daha önce bozulan bir davranışı korur.', 'Eski freeSeats >= 0 koşulu dolu odaya rezervasyon kabul ediyordu.', 'Testin hatayı yakalayıp düzeltmenin işe yaradığını gösteren adımları sırala.',
      [['canBook(0) sonucunun false olduğunu kontrol eden test ekle', 'Beklenen davranış kayda geçti.'], ['Testi hatalı sürümde çalıştır', 'Test bilinen nedenle başarısız olur.'], ['Karşılaştırmayı düzelt ve testleri tekrar çalıştır', 'Sıfır koltuk kontrolü geçer. Test dizisinde kalsın.']],
      'Test hatalı sürümde de geçiyorsa neyi çağırdığını ve hangi sonucu doğruladığını incele.'],
    ['خطا را به آزمون جلوگیری از بازگشت تبدیل کن', 'این آزمون از رفتاری که قبلاً خراب شده محافظت می‌کند.', 'شرط قدیمی freeSeats >= 0 برای اتاق پر رزرو را مجاز می‌کرد.', 'گام‌هایی را مرتب کن که نشان دهند آزمون خطا را می‌گیرد و اصلاح مؤثر است.',
      [['بررسی کن که canBook(0) مقدار false بدهد', 'رفتار مورد انتظار ثبت شد.'], ['آزمون را روی نسخهٔ خطادار اجرا کن', 'آزمون به همان دلیل شناخته‌شده شکست می‌خورد.'], ['مقایسه را درست و آزمون‌ها را دوباره اجرا کن', 'بررسی صفر صندلی موفق است. آن را نگه دار.']],
      'اگر آزمون نسخهٔ خطادار را هم قبول کرد، ببین چه چیزی را فراخوانی و چه نتیجه‌ای را بررسی می‌کند.']),
  'read-test-output': guide('compare',
    ['Read the Actual Test Output', 'A test report should show the command, its result, and enough detail to trace a failure.', 'An agent says the booking fix is done. Compare three possible reports.', 'Which report gives evidence of the correct check actually passing?',
      [['“Looks good”', 'This says nothing about which tests ran.'], ['“0 tests discovered”', 'The intended tests did not run.'], ['“node --test booking.test.mjs · 3 passed”', 'The named test run reports three passing cases. Check the cases cover the rule.']],
      'When a check fails, identify the failing case and compare the expected value with the actual value.'],
    ['Gerçek Test Çıktısını Oku', 'Test raporu komutu, sonucu ve hatayı izlemek için gereken ayrıntıyı göstermeli.', 'Ajan rezervasyon düzeltmesinin tamamlandığını söylüyor. Üç olası raporu karşılaştır.', 'Hangi rapor doğru kontrolün gerçekten geçtiğine kanıt sunar?',
      [['“İyi görünüyor”', 'Hangi testlerin çalıştığını söylemiyor.'], ['“0 test bulundu”', 'Planlanan testler çalışmadı.'], ['“node --test booking.test.mjs · 3 test geçti”', 'Belirtilen test çalıştırmasında üç durum geçmiş. Durumların kuralı kapsadığını kontrol et.']],
      'Bir test kalırsa ilgili durumu bul ve beklenen değerle gerçek değeri karşılaştır.'],
    ['خروجی واقعی آزمون را بخوان', 'گزارش آزمون باید دستور، نتیجه و جزئیات لازم برای پیگیری شکست را نشان دهد.', 'عامل می‌گوید اصلاح رزرو آماده است. سه گزارش احتمالی را مقایسه کن.', 'کدام گزارش مدرک می‌دهد که بررسی مورد نظر واقعاً موفق بوده؟',
      [['«خوب به نظر می‌رسد»', 'نشان نمی‌دهد کدام آزمون‌ها اجرا شدند.'], ['«۰ آزمون پیدا شد»', 'آزمون‌های مورد نظر اجرا نشدند.'], ['«node --test booking.test.mjs · سه آزمون موفق»', 'در اجرای مشخص‌شده سه حالت موفق‌اند. بررسی کن که حالت‌ها قاعده را پوشش می‌دهند.']],
      'وقتی آزمونی شکست می‌خورد، حالت ناموفق را پیدا کن و مقدار واقعی را با مقدار مورد انتظار مقایسه کن.']),
  'tests-on-every-push': guide('trace',
    ['Run Your Tests on Every Push', 'Continuous integration runs written checks against a pushed commit in a repeatable environment.', 'You push a booking change. The project has a workflow that runs its test command.', 'Follow the pushed commit through the checks.',
      [['Check out the pushed commit', 'The runner reads the files associated with that commit.'], ['Set up the runtime and run the project’s test command', 'The same booking cases are evaluated in a clean job.'], ['Read the resulting status', 'A failed check gives you a run and a log to investigate.']],
      'Begin with a test command that works locally. Use the same command in the workflow. A required check needs a separate branch protection setting.'],
    ['Her Push İşleminde Testlerini Çalıştır', 'Sürekli entegrasyon yazılı kontrolleri gönderilen commit üzerinde tekrarlanabilir bir ortamda çalıştırır.', 'Rezervasyon değişikliğini gönderiyorsun. İş akışı projenin test komutunu çalıştırıyor.', 'Gönderilen commit’i kontroller boyunca izle.',
      [['Gönderilen commit’i al', 'Çalıştırıcı o commit’e ait dosyaları okur.'], ['Çalışma ortamını kur ve projenin test komutunu çalıştır', 'Aynı rezervasyon örnekleri temiz bir işte değerlendirilir.'], ['Son durumu oku', 'Kontrol kalırsa inceleyebileceğin bir çalışma ve günlük oluşur.']],
      'Önce yerelde çalışan bir test komutu edin. İş akışında aynı komutu kullan. Zorunlu kontrol ayrı bir dal koruma ayarı gerektirir.'],
    ['در هر push آزمون‌ها را اجرا کن', 'یکپارچه‌سازی پیوسته بررسی‌ها را روی کامیت ارسال‌شده در محیطی تکرارپذیر اجرا می‌کند.', 'تغییر رزرو را می‌فرستی. گردش کار دستور آزمون پروژه را اجرا می‌کند.', 'کامیت ارسال‌شده را در طول بررسی‌ها دنبال کن.',
      [['کامیت ارسال‌شده را دریافت کن', 'اجراکننده فایل‌های همان کامیت را می‌خواند.'], ['محیط اجرا را راه بینداز و دستور آزمون را اجرا کن', 'همان حالت‌های رزرو در یک اجرای تمیز بررسی می‌شوند.'], ['نتیجه را بخوان', 'در صورت شکست، یک اجرا و گزارش قابل بررسی داری.']],
      'با دستوری شروع کن که محلی کار می‌کند و همان را در گردش کار استفاده کن. اجباری کردن بررسی به تنظیم جداگانهٔ محافظت از شاخه نیاز دارد.'],
    [{ label: '.github/workflows/test.yml', source: `name: Test booking
on: push
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 24
      - run: node booking.mjs` }]),
};
