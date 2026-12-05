import { guide } from './model';

const python = {
  label: 'Python',
  source: `# booking.py
def can_book(free_seats: int) -> bool:
    return free_seats > 0

assert can_book(1)
assert not can_book(0)
print("OK")

# python3 booking.py`,
};

const javascript = {
  label: 'JavaScript',
  source: `// booking.mjs
import assert from "node:assert/strict";

function canBook(freeSeats) {
  return freeSeats > 0;
}

assert.equal(canBook(1), true);
assert.equal(canBook(0), false);
console.log("OK");

// node booking.mjs`,
};

const go = {
  label: 'Go',
  source: `// booking.go
package main

import "fmt"

func canBook(freeSeats int) bool {
	return freeSeats > 0
}

func main() {
	if !canBook(1) || canBook(0) {
		panic("booking rule failed")
	}
	fmt.Println("OK")
}

// go run booking.go`,
};

export const workshops = {
  'flowchart-to-pseudocode': guide('order',
    ['Turn a Flowchart into Pseudocode', 'Pseudocode describes steps in structured language without requiring a particular syntax.', 'The flowchart reads free seats and accepts a booking when the count is above zero.', 'Select the operations in the order the pseudocode should perform them.',
      [['READ free seats', 'This corresponds to the input box.'], ['IF free seats > 0', 'This corresponds to the decision diamond.'], ['RETURN accepted on Yes, declined on No', 'The branch determines the returned value.']],
      'Trace the diagram and the pseudocode with the same input. Both representations should return the same result.'],
    ['Akış Şemasını Sözde Koda Dönüştür', 'Sözde kod, adımları belirli bir dilin söz dizimine bağlı kalmadan yapılandırır.', 'Şema boş koltuk sayısını okur ve sayı sıfırdan büyükse rezervasyonu kabul eder.', 'Sözde kodun yapacağı işlemleri sırayla seç.',
      [['Boş koltuk sayısını OKU', 'Bu adım girdi kutusuna karşılık gelir.'], ['EĞER boş koltuk > 0', 'Bu adım karar elmasına karşılık gelir.'], ['Evet yolunda kabul, Hayır yolunda ret DÖNDÜR', 'Dönen değeri seçilen yol belirler.']],
      'Şemayı ve sözde kodu aynı girdiyle izle. İkisi de aynı sonucu vermeli.'],
    ['فلوچارت را به شبه‌کد تبدیل کن', 'شبه‌کد گام‌ها را به شکل ساختاریافته و مستقل از نحو یک زبان بیان می‌کند.', 'فلوچارت تعداد صندلی‌های خالی را می‌خواند و اگر بیشتر از صفر باشد رزرو را می‌پذیرد.', 'عملیات شبه‌کد را به ترتیب انتخاب کن.',
      [['تعداد صندلی خالی را بخوان', 'این گام معادل شکل ورودی است.'], ['اگر تعداد صندلی خالی > ۰', 'این گام معادل لوزی تصمیم است.'], ['در شاخهٔ بله پذیرش و در شاخهٔ خیر رد را برگردان', 'شاخه نتیجهٔ بازگشتی را تعیین می‌کند.']],
      'فلوچارت و شبه‌کد را با یک ورودی دنبال کن. هر دو باید نتیجهٔ یکسان بدهند.']),
  'first-function-python': guide('compare',
    ['Run Your First Function in Python', 'In Python, def introduces a function and indentation groups its body.', 'Save the example as booking.py and run python3 booking.py.', 'Predict each result, then run the two assertions.',
      [['can_book(1)', 'Returns True. The first assertion passes.'], ['can_book(0)', 'Returns False. The second assertion passes.']],
      'Both assertions run before OK is printed. Change > to >= and check which assertion fails.'],
    ['İlk Python Fonksiyonunu Çalıştır', 'Python’da def fonksiyonu tanıtır, girinti ise gövdeyi gruplar.', 'Örneği booking.py olarak kaydet ve python3 booking.py çalıştır.', 'Her sonucu tahmin et, ardından iki doğrulamayı çalıştır.',
      [['can_book(1)', 'True döner. İlk doğrulama geçer.'], ['can_book(0)', 'False döner. İkinci doğrulama geçer.']],
      'OK yazılmadan önce iki doğrulama çalışır. > işaretini >= yap ve hangisinin başarısız olduğunu gör.'],
    ['اولین تابع پایتونت را اجرا کن', 'در پایتون def تابع را معرفی می‌کند و تورفتگی بدنهٔ آن را مشخص می‌کند.', 'نمونه را با نام booking.py ذخیره و دستور python3 booking.py را اجرا کن.', 'هر نتیجه را پیش‌بینی کن و سپس دو بررسی را اجرا کن.',
      [['can_book(1)', 'مقدار True برمی‌گردد و بررسی اول می‌گذرد.'], ['can_book(0)', 'مقدار False برمی‌گردد و بررسی دوم می‌گذرد.']],
      'هر دو بررسی پیش از نمایش OK اجرا می‌شوند. > را به >= عوض کن و ببین کدام بررسی شکست می‌خورد.'], [python]),
  'first-function-javascript': guide('compare',
    ['Run Your First Function in JavaScript', 'A JavaScript function can return a boolean. Node.js can run this example from a terminal.', 'Save the example as booking.mjs and run node booking.mjs.', 'Predict what assert.equal compares for the two inputs.',
      [['canBook(1)', 'The actual value true matches the expected value true.'], ['canBook(0)', 'The actual value false matches the expected value false.']],
      'Both assertions must pass before the terminal prints OK. Change the zero expectation to true to see a failure.'],
    ['İlk JavaScript Fonksiyonunu Çalıştır', 'JavaScript fonksiyonu bir mantıksal değer döndürebilir. Bu örneği terminalde Node.js çalıştırır.', 'Örneği booking.mjs olarak kaydet ve node booking.mjs çalıştır.', 'İki girdi için assert.equal’ın neyi karşılaştırdığını tahmin et.',
      [['canBook(1)', 'Gerçek true değeri beklenen true ile eşleşir.'], ['canBook(0)', 'Gerçek false değeri beklenen false ile eşleşir.']],
      'Terminalin OK yazması için iki doğrulama da geçmelidir. Hata görmek için sıfırın beklenen sonucunu true yap.'],
    ['اولین تابع جاوااسکریپتت را اجرا کن', 'تابع جاوااسکریپت می‌تواند مقدار بولی برگرداند. Node.js این نمونه را در ترمینال اجرا می‌کند.', 'نمونه را با نام booking.mjs ذخیره و node booking.mjs را اجرا کن.', 'پیش‌بینی کن assert.equal برای هر ورودی چه مقادیری را مقایسه می‌کند.',
      [['canBook(1)', 'مقدار واقعی true با مقدار مورد انتظار true برابر است.'], ['canBook(0)', 'مقدار واقعی false با مقدار مورد انتظار false برابر است.']],
      'برای نمایش OK هر دو بررسی باید موفق شوند. برای دیدن شکست، نتیجهٔ مورد انتظار صفر را به true عوض کن.'], [javascript]),
  'first-function-go': guide('compare',
    ['Run Your First Function in Go', 'The Go function signature names the input type int and the return type bool.', 'Save the example as booking.go and run go run booking.go.', 'Predict the two return values before the program checks them.',
      [['canBook(1)', 'Returns true. The first failure condition is false.'], ['canBook(0)', 'Returns false. The second failure condition is false.']],
      'Since neither failure condition is true, main prints OK. Try passing text where an integer is required and read the error.'],
    ['İlk Go Fonksiyonunu Çalıştır', 'Go fonksiyonunun imzası girdi türünü int, dönüş türünü bool olarak belirtir.', 'Örneği booking.go olarak kaydet ve go run booking.go çalıştır.', 'Program kontrol etmeden önce iki dönüş değerini tahmin et.',
      [['canBook(1)', 'true döner. İlk başarısızlık koşulu yanlış olur.'], ['canBook(0)', 'false döner. İkinci başarısızlık koşulu yanlış olur.']],
      'İki başarısızlık koşulu da yanlış olduğundan main OK yazar. Tam sayı yerine metin verip hatayı oku.'],
    ['اولین تابع Go را اجرا کن', 'امضای تابع Go نوع ورودی را int و نوع خروجی را bool مشخص می‌کند.', 'نمونه را با نام booking.go ذخیره و go run booking.go را اجرا کن.', 'قبل از بررسی برنامه، دو مقدار بازگشتی را پیش‌بینی کن.',
      [['canBook(1)', 'مقدار true برمی‌گردد. شرط شکست اول نادرست است.'], ['canBook(0)', 'مقدار false برمی‌گردد. شرط شکست دوم نادرست است.']],
      'چون هیچ شرط شکستی برقرار نیست، main عبارت OK را چاپ می‌کند. به‌جای عدد صحیح متن بده و خطا را بخوان.'], [go]),
  'same-inputs-two-languages': guide('compare',
    ['Check the Same Inputs in Two Languages', 'Two implementations of the same rule should agree on the behavior you specified.', 'The booking function accepts 1 or more free seats. Run the same checks in Python and JavaScript.', 'Predict what both implementations should return.',
      [['1 free seat', 'Both return their language’s true boolean.'], ['0 free seats', 'Both return their language’s false boolean.'], ['2 free seats', 'Both should return true. Add this case to each set of checks.']],
      'Treat the expected cases as a shared contract. After changing one implementation, rerun the same cases in both.'],
    ['Aynı Girdileri İki Dilde Kontrol Et', 'Aynı kuralın iki uygulaması tanımlanan davranışta aynı sonucu vermelidir.', 'Rezervasyon fonksiyonu bir veya daha çok boş koltuğu kabul eder. Aynı kontrolleri Python ve JavaScript’te çalıştır.', 'Her iki uygulamanın ne döndüreceğini tahmin et.',
      [['1 boş koltuk', 'İkisi de kendi dilindeki doğru değerini döndürür.'], ['0 boş koltuk', 'İkisi de kendi dilindeki yanlış değerini döndürür.'], ['2 boş koltuk', 'İkisi de doğru dönmeli. Bu durumu iki kontrol dizisine de ekle.']],
      'Beklenen sonuçları ortak bir ortak kural olarak düşün. Bir uygulamayı değiştirince aynı durumları iki dilde tekrar çalıştır.'],
    ['ورودی‌های یکسان را در دو زبان بررسی کن', 'دو پیاده‌سازی یک قانون باید در رفتار تعریف‌شده با هم توافق داشته باشند.', 'تابع رزرو یک صندلی خالی یا بیشتر را می‌پذیرد. بررسی‌های یکسان را در پایتون و جاوااسکریپت اجرا کن.', 'پیش‌بینی کن هر دو پیاده‌سازی چه چیزی برمی‌گردانند.',
      [['۱ صندلی خالی', 'هر دو مقدار بولی درستِ زبان خود را برمی‌گردانند.'], ['۰ صندلی خالی', 'هر دو مقدار بولی نادرستِ زبان خود را برمی‌گردانند.'], ['۲ صندلی خالی', 'هر دو باید درست برگردانند. این مورد را به بررسی‌های هر دو زبان اضافه کن.']],
      'نمونه‌های مورد انتظار را قوانین مشترک بدان. پس از تغییر یک پیاده‌سازی، همان موارد را در هر دو زبان دوباره اجرا کن.'], [python, javascript]),
};
