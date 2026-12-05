import type { LessonId } from '../curriculum';
import type { Assessment } from './assessment-model';

const checks = {
  "spot-missing-rule": {
    "id": "spot-missing-rule",
    "questions": [
      {
        "questionId": "rc-spot-missing-rule",
        "guideIds": [
          "spot-missing-rule"
        ],
        "points": 1,
        "prompt": {
          "en": "Which addition turns \"Let readers reserve study tablets\" into a checkable rule?",
          "tr": "\"Okurların tablet ayırtmasını sağla\" cümlesini hangisi kontrol edilebilir bir kurala dönüştürür?",
          "fa": "کدام مورد جملهٔ «اجازه بده خوانندگان تبلت رزرو کنند» را به قانونی قابل بررسی تبدیل می‌کند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Make the reserve button bright green and easy to tap",
              "tr": "Ayırtma düğmesini parlak yeşil ve kolay tıklanır yap",
              "fa": "دکمهٔ رزرو را سبز پررنگ و بزرگ طراحی کن"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Approve only when availableTablets > 0 and the reader has no active tablet loan",
              "tr": "Yalnızca availableTablets > 0 ise ve okurun aktif tablet ödüncü yoksa onayla",
              "fa": "فقط وقتی تأیید کن که availableTablets > 0 باشد و خواننده تبلت امانتی فعال نداشته باشد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Ensure the reservation system works smoothly on mobile browsers",
              "tr": "Sistemin mobil tarayıcılarda akıcı çalışmasını sağla",
              "fa": "مطمئن شو سامانه در مرورگر موبایل روان کار کند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-spot-missing-rule",
        "acceptedOptionId": "b",
        "points": 1,
        "remediationGuideId": "spot-missing-rule",
        "reasoning": {
          "en": "Option B specifies the exact conditions that distinguish an accepted request from a declined one.",
          "tr": "B seçeneği kabul ile ret arasındaki kesin koşulu tanımlar.",
          "fa": "گزینهٔ دوم دقیقاً شرط پذیرش و رد را مشخص می‌کند."
        }
      }
    ]
  },
  "separate-rule-from-ui": {
    "id": "separate-rule-from-ui",
    "questions": [
      {
        "questionId": "rc-separate-rule-from-ui",
        "guideIds": [
          "separate-rule-from-ui"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should the quiz passing rule (score >= 60) be written independently of the screen design?",
          "tr": "Sınav geçme kuralı (score >= 60) neden ekran tasarımından bağımsız yazılmalıdır?",
          "fa": "چرا قانون قبولی آزمون (score >= 60) باید مستقل از طراحی صفحه نوشته شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "So the same rule and test cases work in any language or interface",
              "tr": "Aynı kural ve test durumları her dilde ve arayüzde çalışabilsin diye",
              "fa": "تا همان قانون و آزمون‌ها در هر زبان و رابطی قابل استفاده باشند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because screens never display pass or fail messages",
              "tr": "Ekranlar hiçbir zaman geçti/kaldı mesajı göstermediği için",
              "fa": "چون صفحه‌ها هرگز پیام قبول یا رد نشان نمی‌دهند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "So you never have to write tests for the rule",
              "tr": "Kural için hiç test yazmamak amacıyla",
              "fa": "تا نیازی به نوشتن آزمون برای قانون نباشد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-separate-rule-from-ui",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "separate-rule-from-ui",
        "reasoning": {
          "en": "Separating logic from presentation allows identical deterministic tests across CLI, web, Python, JS, and Go.",
          "tr": "Mantığı sunumdan ayırmak, aynı tekrarlanabilir testlerin tüm dillerde çalışmasını sağlar.",
          "fa": "جداسازی منطق از نمایش امکان اجرای آزمون‌های یکسان و تکرارپذیر را در همهٔ زبان‌ها فراهم می‌کند."
        }
      }
    ]
  },
  "state-assumptions-constraints": {
    "id": "state-assumptions-constraints",
    "questions": [
      {
        "questionId": "rc-state-assumptions",
        "guideIds": [
          "state-assumptions-constraints"
        ],
        "points": 1,
        "prompt": {
          "en": "What happens when a hidden assumption (like \"scores cannot exceed 100\") is left out of the specification?",
          "tr": "\"Puan 100’ü geçemez\" gibi gizli bir varsayım gereksinimde yazılmazsa ne olur?",
          "fa": "اگر فرض پنهان «نمره از ۱۰۰ بیشتر نمی‌شود» در مشخصات نوشته نشود چه رخ می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Two implementations may handle score = 120 differently",
              "tr": "İki farklı uygulama score = 120 girdisini farklı ele alabilir",
              "fa": "دو پیاده‌سازی ممکن است با score = 120 رفتار متفاوتی داشته باشند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Every programming language automatically caps scores at 100",
              "tr": "Tüm programlama dilleri puanı otomatik olarak 100’de sınırlar",
              "fa": "همهٔ زبان‌های برنامه‌نویسی نمره را خودکار به ۱۰۰ محدود می‌کنند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Tests no longer need expected outputs",
              "tr": "Testlerin artık beklenen çıktıya ihtiyacı kalmaz",
              "fa": "آزمون‌ها دیگر به خروجی مورد انتظار نیاز ندارند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-state-assumptions",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "state-assumptions-constraints",
        "reasoning": {
          "en": "Without a stated constraint, one implementation might return Pass for 120 while another rejects it as invalid.",
          "tr": "Açık kısıt yoksa bir uygulama 120 için Geçti döndürürken diğeri geçersiz hata verebilir.",
          "fa": "بدون محدودیت صریح، یک پیاده‌سازی ۱۲۰ را قبول و دیگری آن را نامعتبر اعلام می‌کند."
        }
      }
    ]
  },
  "define-valid-input-range": {
    "id": "define-valid-input-range",
    "questions": [
      {
        "questionId": "rc-define-valid-range",
        "guideIds": [
          "define-valid-input-range"
        ],
        "points": 1,
        "prompt": {
          "en": "For a 6-seat study room, which pair states the valid range for freeSeats?",
          "tr": "6 koltuklu bir çalışma odasında freeSeats için geçerli aralık hangisidir?",
          "fa": "برای یک اتاق مطالعه با ۶ صندلی، کدام گزینه بازهٔ معتبر freeSeats است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Any integer from 0 through 6 inclusive",
              "tr": "0 ile 6 dahil herhangi bir tam sayı",
              "fa": "هر عدد صحیح از ۰ تا ۶ شامل هر دو"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Any positive number including 100 and 2.5",
              "tr": "100 ve 2.5 dahil herhangi bir pozitif sayı",
              "fa": "هر عدد مثبت از جمله ۱۰۰ و ۲.۵"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Only 1 and 6",
              "tr": "Yalnızca 1 ve 6",
              "fa": "فقط عددهای ۱ و ۶"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-define-valid-range",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "define-valid-input-range",
        "reasoning": {
          "en": "A 6-seat room can have 0 (full) up to 6 (empty) whole seats available.",
          "tr": "6 koltuklu bir odada 0 (dolu) ile 6 (tamamen boş) arasında tam koltuk bulunabilir.",
          "fa": "اتاق ۶ صندلی می‌تواند بین ۰ (پر) تا ۶ (کاملاً خالی) صندلی صحیح آزاد داشته باشد."
        }
      }
    ]
  },
  "handle-missing-or-invalid-input": {
    "id": "handle-missing-or-invalid-input",
    "questions": [
      {
        "questionId": "rc-invalid-input-policy",
        "guideIds": [
          "handle-missing-or-invalid-input"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should freeSeats = 0 and freeSeats = -1 be treated differently when the contract requires explicit invalid-input errors?",
          "tr": "Ortak kural açık geçersiz girdi hatası istediğinde freeSeats = 0 ile freeSeats = -1 neden farklı ele alınır?",
          "fa": "وقتی قانون مشترک برای دادهٔ نامعتبر خطای صریح می‌خواهد، چرا freeSeats = 0 و freeSeats = -1 متفاوتند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "0 is a valid full room (false), whereas -1 is impossible data (error)",
              "tr": "0 geçerli dolu oda durumudur (false), -1 ise olanaksız veridir (hata)",
              "fa": "صفر حالت معتبر اتاق پر است (false)، اما ۱- دادهٔ ناممکن است (خطا)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Both should accept a booking so users are never blocked",
              "tr": "Kullanıcı engellenmesin diye ikisi de kabul edilmelidir",
              "fa": "هر دو باید پذیرفته شوند تا کاربر معطل نشود"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Negative numbers are valid whenever permission is granted",
              "tr": "İzin varsa negatif sayılar geçerlidir",
              "fa": "اگر دانشجو مجوز داشته باشد عدد منفی معتبر است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-invalid-input-policy",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-missing-or-invalid-input",
        "reasoning": {
          "en": "A full room is a normal business state; a negative seat count indicates corrupted or invalid input.",
          "tr": "Dolu oda olağan bir iş durumudur; negatif koltuk sayısı ise hatalı girdiyi gösterir.",
          "fa": "اتاق پر یک وضعیت عادی است، ولی صندلی منفی نشانهٔ ورودی خراب یا نامعتبر است."
        }
      }
    ]
  },
  "distinguish-data-and-state": {
    "id": "distinguish-data-and-state",
    "questions": [
      {
        "questionId": "rc-data-and-state",
        "guideIds": [
          "distinguish-data-and-state"
        ],
        "points": 1,
        "prompt": {
          "en": "Why can the exact same request (\"Sam asks for Room A at 14:00\") return Accept once and Decline later?",
          "tr": "Aynı istek (\"Deniz A odasını 14.00 için istiyor\") neden önce Kabul, sonra Ret sonucu verebilir?",
          "fa": "چرا یک درخواست کاملاً یکسان («سام اتاق الف را برای ۱۴ می‌خواهد») یک بار پذیرفته و بار دیگر رد می‌شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The stored schedule state changed between the two requests",
              "tr": "İki istek arasında kayıtlı takvim durumu değişmiştir",
              "fa": "وضعیت ذخیره‌شدهٔ برنامهٔ زمانی میان دو درخواست تغییر کرده است"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The program picks random answers each time",
              "tr": "Program her seferinde rastgele karar verir",
              "fa": "برنامه هر بار به‌صورت تصادفی پاسخ می‌دهد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Request inputs do not affect the decision",
              "tr": "İstek girdileri kararı etkilemez",
              "fa": "ورودی درخواست اثری روی تصمیم ندارد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-data-and-state",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "distinguish-data-and-state",
        "reasoning": {
          "en": "Deterministic programs always give the same answer for the same request + stored state; when the stored state changes, the decision changes.",
          "tr": "Tekrarlanabilir bir program aynı istek + aynı durum için hep aynı sonucu verir; durum değişince sonuç değişir.",
          "fa": "برنامهٔ قطعی برای درخواست و وضعیت یکسان همیشه یک جواب می‌دهد؛ تغییر وضعیت تصمیم را عوض می‌کند."
        }
      }
    ]
  },
  "pair-positive-negative-examples": {
    "id": "pair-positive-negative-examples",
    "questions": [
      {
        "questionId": "rc-pair-examples",
        "guideIds": [
          "pair-positive-negative-examples"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is changing only one field between a passing case and a failing case more informative?",
          "tr": "Kabul ve ret örneği arasında yalnızca tek alanı değiştirmek neden daha bilgilendiricidir?",
          "fa": "چرا تغییر دادن تنها یک فیلد میان نمونهٔ موفق و ناموفق مفیدتر است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "It proves that specific rule actually changes the decision",
              "tr": "Kararı gerçekten o tek kuralın değiştirdiğini kanıtlar",
              "fa": "ثابت می‌کند همان قانون مشخص تصمیم را عوض می‌کند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "It reduces the number of inputs the function receives",
              "tr": "Fonksiyonun aldığı girdi sayısını azaltır",
              "fa": "تعداد ورودی‌های تابع را کمتر می‌کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It allows skipping tests for the other rule",
              "tr": "Diğer kural için test yazmayı gereksiz kılar",
              "fa": "نیاز به آزمودن قانون دیگر را از بین می‌برد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-pair-examples",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "pair-positive-negative-examples",
        "reasoning": {
          "en": "Isolating one variable guarantees that forgetting that single rule will break the declining case.",
          "tr": "Tek değişkeni yalıtmak, o kural unutulduğunda ret testinin mutlaka başarısız olmasını sağlar.",
          "fa": "جدا کردن یک متغیر تضمین می‌کند که اگر آن شرط حذف شود، آزمون رد حتماً شکست بخورد."
        }
      }
    ]
  },
  "trace-state-before-and-after": {
    "id": "trace-state-before-and-after",
    "questions": [
      {
        "questionId": "rc-state-before-after",
        "guideIds": [
          "trace-state-before-and-after"
        ],
        "points": 1,
        "prompt": {
          "en": "A study room has freeSeats = 0. A booking request arrives and is declined. What must freeSeats be afterward?",
          "tr": "Bir odada freeSeats = 0 iken gelen istek reddediliyor. İşlem sonrası freeSeats kaç olmalıdır?",
          "fa": "اتاقی freeSeats = 0 دارد و یک درخواست رزرو رد می‌شود. مقدار freeSeats پس از آن چه باید باشد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "0 (unchanged)",
              "tr": "0 (değişmeden kalır)",
              "fa": "۰ (بدون تغییر)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "-1 (one student waiting)",
              "tr": "-1 (bir kişi bekliyor)",
              "fa": "۱- (یک نفر در انتظار)"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "1 (reset for next request)",
              "tr": "1 (sıfırlanır)",
              "fa": "۱ (بازنشانی برای بعدی)"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-state-before-after",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "trace-state-before-and-after",
        "reasoning": {
          "en": "Declined requests must not mutate the seat count.",
          "tr": "Reddedilen istekler koltuk sayısını değiştirmemelidir.",
          "fa": "درخواست‌های ردشده هرگز نباید شمارندهٔ صندلی را تغییر دهند."
        }
      }
    ]
  },
  "write-boundary-example-by-hand": {
    "id": "write-boundary-example-by-hand",
    "questions": [
      {
        "questionId": "rc-boundary-by-hand",
        "guideIds": [
          "write-boundary-example-by-hand"
        ],
        "points": 1,
        "prompt": {
          "en": "Which three values form the tightest boundary triplet for \"free delivery when order items >= 5\"?",
          "tr": "\"Ürün sayısı >= 5 ise ücretsiz teslimat\" kuralı için en sıkı sınır üçlüsü hangisidir?",
          "fa": "برای شرط «ارسال رایگان وقتی تعداد کالا >= ۵ است»، دقیق‌ترین سه‌گانهٔ مرزی کدام است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "4, 5, and 6",
              "tr": "4, 5 ve 6",
              "fa": "۴، ۵ و ۶"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "0, 5, and 50",
              "tr": "0, 5 ve 50",
              "fa": "۰، ۵ و ۵۰"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "1, 2, and 3",
              "tr": "1, 2 ve 3",
              "fa": "۱، ۲ و ۳"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-boundary-by-hand",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-boundary-example-by-hand",
        "reasoning": {
          "en": "4 (just below), 5 (exact boundary), and 6 (just above) verify both the threshold and whether it is inclusive.",
          "tr": "4 (hemen altı), 5 (tam eşik) ve 6 (hemen üstü) sınırın dahil olup olmadığını kanıtlar.",
          "fa": "۴ (زیر مرز)، ۵ (خود مرز) و ۶ (بالای مرز) شمول دقیق مرز را می‌سنجند."
        }
      }
    ]
  },
  "check-conflicting-rules": {
    "id": "check-conflicting-rules",
    "questions": [
      {
        "questionId": "rc-conflicting-rules",
        "guideIds": [
          "check-conflicting-rules"
        ],
        "points": 1,
        "prompt": {
          "en": "How do you fix two requirements that disagree for the same input?",
          "tr": "Aynı girdi için zıt karar veren iki kural nasıl düzeltilir?",
          "fa": "دو نیازمندی را که روی یک ورودی نتیجهٔ متضاد دارند چگونه اصلاح می‌کنی؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Declare an explicit rule priority and record the expected overlap case",
              "tr": "Açık bir kural önceliği tanımlayıp kesişim örneğini kaydetmekle",
              "fa": "اولویت دقیق قوانین را اعلام و نمونهٔ هم‌پوشانی را ثبت می‌کنی"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Let each programming language choose whichever rule is easier",
              "tr": "Her dilin kolay olan kuralı seçmesine izin vermekle",
              "fa": "اجازه می‌دهی هر زبان برنامه‌نویسی قانون ساده‌تر را انتخاب کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Avoid testing the overlapping input",
              "tr": "Kesişen girdiyi test etmemekle",
              "fa": "ورودی هم‌پوشان را آزمایش نمی‌کنی"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-conflicting-rules",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "check-conflicting-rules",
        "reasoning": {
          "en": "Stating priority plus an overlap test ensures every implementation behaves identically.",
          "tr": "Öncelik ve kesişim testi tüm uygulamaların aynı kararı vermesini güvenceye alır.",
          "fa": "بیان اولویت و ثبت آزمون هم‌پوشانی رفتار یکسان در همهٔ پیاده‌سازی‌ها را تضمین می‌کند."
        }
      }
    ]
  },
  "turn-edge-case-into-check": {
    "id": "turn-edge-case-into-check",
    "questions": [
      {
        "questionId": "rc-edge-case-check",
        "guideIds": [
          "turn-edge-case-into-check"
        ],
        "points": 1,
        "prompt": {
          "en": "Which step must happen BEFORE recording the expected output of an edge case?",
          "tr": "Bir uç durumun beklenen çıktısını yazmadan ÖNCE hangi adım gelmelidir?",
          "fa": "پیش از ثبت خروجی مورد انتظار یک حالت خاص، کدام گام باید انجام شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Confirm the stated policy for that boundary or invalid input",
              "tr": "O sınır ya da geçersiz girdi için tanımlı politikayı doğrulamak",
              "fa": "تأیید سیاست مشخص‌شده برای آن مرز یا ورودی نامعتبر"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Deploy the code to production",
              "tr": "Kodu canlı ortama yayınlamak",
              "fa": "انتشار کد روی سرور اصلی"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Delete the normal test cases",
              "tr": "Normal test durumlarını silmek",
              "fa": "حذف آزمون‌های حالت عادی"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-edge-case-check",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "turn-edge-case-into-check",
        "reasoning": {
          "en": "Without agreeing on the policy first, two reviewers could record conflicting expected outputs.",
          "tr": "Politikada uzlaşmadan iki kişi aynı uç durum için farklı beklenen sonuç yazabilir.",
          "fa": "بدون توافق اولیه روی سیاست، دو بازبین ممکن است خروجی‌های متفاوتی ثبت کنند."
        }
      }
    ]
  },
  "review-spec-for-ambiguity": {
    "id": "review-spec-for-ambiguity",
    "questions": [
      {
        "questionId": "rc-review-ambiguity",
        "guideIds": [
          "review-spec-for-ambiguity"
        ],
        "points": 1,
        "prompt": {
          "en": "What is the clearest sign that a specification is free of ambiguity?",
          "tr": "Bir gereksinimin belirsizlikten arındığının en açık göstergesi nedir?",
          "fa": "روشن‌ترین نشانهٔ بی‌ابهام بودن یک مشخصات چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Two readers independently produce the same expected outputs for typical, boundary, and invalid cases",
              "tr": "İki okur normal, sınır ve geçersiz durumlarda birbirinden bağımsız aynı çıktıları yazar",
              "fa": "دو خواننده به‌طور مستقل برای حالت‌های عادی، مرزی و نامعتبر خروجی یکسان می‌نویسند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The specification is at least five pages long",
              "tr": "Gereksinimin en az beş sayfa olması",
              "fa": "مشخصات دست‌کم پنج صفحه طول دارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The specification names a specific programming language",
              "tr": "Belirli bir programlama dilinin adının geçmesi",
              "fa": "در مشخصات نام یک زبان برنامه‌نویسی خاص آمده است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-review-ambiguity",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "review-spec-for-ambiguity",
        "reasoning": {
          "en": "Independent agreement across typical, boundary, and invalid cases proves the specification is unambiguous.",
          "tr": "Normal, sınır ve geçersiz durumlarda bağımsız fikir birliği gereksinimin net olduğunu gösterir.",
          "fa": "توافق مستقل در حالت‌های عادی، مرزی و نامعتبر نشان می‌دهد ابهامی باقی نمانده است."
        }
      }
    ]
  },
  "find-missing-step-in-sequence": {
    "id": "find-missing-step-in-sequence",
    "questions": [
      {
        "questionId": "rq-missing-step-1",
        "guideIds": [
          "find-missing-step-in-sequence"
        ],
        "points": 1,
        "prompt": {
          "en": "A classroom quiz app scores an answer as correct, displays '+1 point', and finishes, but totalScore never increases on the summary screen. Which step is missing?",
          "tr": "Bir sınıf test uygulaması bir cevabı doğru sayıyor, '+1 puan' gösteriyor ve bitiriyor; ancak özet ekranında totalScore hiç artmıyor. Hangi adım eksiktir?",
          "fa": "یک برنامه آزمون کلاسی پاسخ را درست تشخیص می‌دهد، «+۱ امتیاز» را نمایش می‌دهد و پایان می‌یابد، اما totalScore در صفحه خلاصه هرگز افزایش نمی‌یابد. کدام گام جا افتاده است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Reading the question text again after displaying '+1 point'",
              "tr": "'+1 puan' gösterdikten sonra soru metnini tekrar okumak",
              "fa": "خواندن دوباره متن سوال پس از نمایش «+۱ امتیاز»"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Updating totalScore = totalScore + 1 before finishing",
              "tr": "Bitirmeden önce totalScore = totalScore + 1 güncellemesini yapmak",
              "fa": "به‌روزرسانی totalScore = totalScore + 1 پیش از پایان"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Resetting totalScore to 0 at the end of every question",
              "tr": "Her sorunun sonunda totalScore değerini 0'a sıfırlamak",
              "fa": "صفر کردن totalScore در پایان هر سوال"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rq-missing-step-1",
        "acceptedOptionId": "b",
        "points": 1,
        "remediationGuideId": "find-missing-step-in-sequence",
        "reasoning": {
          "en": "Displaying a message only informs the user; without updating totalScore, the stored total stays unchanged.",
          "tr": "Ekranda mesaj göstermek yalnızca kullanıcıyı bilgilendirir; totalScore güncellenmezse kayıtlı toplam değişmeden kalır.",
          "fa": "نمایش پیام فقط به کاربر اطلاع می‌دهد؛ بدون به‌روزرسانی totalScore، مجموع ذخیره‌شده بدون تغییر باقی می‌ماند."
        }
      }
    ]
  },
  "guard-against-blocked-step": {
    "id": "guard-against-blocked-step",
    "questions": [
      {
        "questionId": "rq-guard-step-1",
        "guideIds": [
          "guard-against-blocked-step"
        ],
        "points": 1,
        "prompt": {
          "en": "An event waitlist tool registers attendees. Which step MUST run before incrementing registeredCount?",
          "tr": "Bir etkinlik bekleme listesi aracı katılımcıları kaydediyor. registeredCount artırılmadan önce hangi adım KESİNLİKLE çalışmalıdır?",
          "fa": "یک ابزار فهرست انتظار رویداد شرکت‌کنندگان را ثبت‌نام می‌کند. کدام گام حتماً باید پیش از افزایش registeredCount اجرا شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Sending the welcome email",
              "tr": "Hoş geldiniz e-postasını göndermek",
              "fa": "ارسال ایمیل خوش‌آمدگویی"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Checking that registeredCount < capacity",
              "tr": "registeredCount < capacity olduğunu kontrol etmek",
              "fa": "بررسی اینکه registeredCount < capacity باشد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Printing the attendee badge",
              "tr": "Katılımcı yaka kartını yazdırmak",
              "fa": "چاپ کارت شرکت‌کننده"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rq-guard-step-1",
        "acceptedOptionId": "b",
        "points": 1,
        "remediationGuideId": "guard-against-blocked-step",
        "reasoning": {
          "en": "Capacity is a precondition for registration; checking it before incrementing prevents exceeding the room limit.",
          "tr": "Kapasite kayıt için bir ön koşuldur; artırmadan önce kontrol etmek salon sınırının aşılmasını önler.",
          "fa": "ظرفیت یک پیش‌شرط برای ثبت‌نام است؛ بررسی آن پیش از افزایش شمارنده از عبور از سقف سالن جلوگیری می‌کند."
        }
      }
    ]
  },
  "choose-inclusive-or-strict-threshold": {
    "id": "choose-inclusive-or-strict-threshold",
    "questions": [
      {
        "questionId": "rq-threshold-1",
        "guideIds": [
          "choose-inclusive-or-strict-threshold"
        ],
        "points": 1,
        "prompt": {
          "en": "An attendance checker states: 'To earn a certificate, attendance must be at least 80%.' Which condition matches this rule?",
          "tr": "Bir yoklama kontrolcüsü şöyle der: 'Sertifika kazanmak için katılım en az %80 olmalıdır.' Bu kurala hangi koşul uyar?",
          "fa": "یک برنامهٔ بررسی حضور و غیاب می‌گوید: «برای دریافت گواهی، حضور باید دست‌کم ۸۰٪ باشد.» کدام شرط با این قانون مطابقت دارد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "attendance > 80",
              "tr": "attendance > 80",
              "fa": "attendance > 80"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "attendance >= 80",
              "tr": "attendance >= 80",
              "fa": "attendance >= 80"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "attendance <= 80",
              "tr": "attendance <= 80",
              "fa": "attendance <= 80"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rq-threshold-1",
        "acceptedOptionId": "b",
        "points": 1,
        "remediationGuideId": "choose-inclusive-or-strict-threshold",
        "reasoning": {
          "en": "'At least 80%' includes 80% itself as passing, so >= 80 is required.",
          "tr": "'En az %80' ifadesi %80'in kendisini de geçerli saydığı için >= 80 gerekir.",
          "fa": "عبارت «دست‌کم ۸۰٪» خود ۸۰٪ را هم شامل می‌شود، بنابراین >= 80 لازم است."
        }
      }
    ]
  },
  "invert-rule-with-not": {
    "id": "invert-rule-with-not",
    "questions": [
      {
        "questionId": "rq-not-1",
        "guideIds": [
          "invert-rule-with-not"
        ],
        "points": 1,
        "prompt": {
          "en": "An attendance checker blocks checkout if a student's card is flagged. Given isSuspended = false, what is the value of NOT isSuspended?",
          "tr": "Bir yoklama kontrolcüsü öğrencinin kartı işaretliyse çıkışı engeller. isSuspended = false verildiğinde DEĞİL isSuspended değeri nedir?",
          "fa": "یک برنامهٔ بررسی حضور و غیاب در صورت علامت‌دار بودن کارت دانشجو خروج را مسدود می‌کند. اگر isSuspended = false باشد، مقدار NOT isSuspended چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "true",
              "tr": "true",
              "fa": "true"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "false",
              "tr": "false",
              "fa": "false"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "0",
              "tr": "0",
              "fa": "0"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rq-not-1",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "invert-rule-with-not",
        "reasoning": {
          "en": "Since isSuspended is false, NOT false evaluates to true, meaning the student is allowed.",
          "tr": "isSuspended değeri false olduğu için DEĞİL false sonucu true olur; yani öğrenciye izin verilir.",
          "fa": "چون isSuspended برابر false است، حاصل NOT false برابر true می‌شود؛ یعنی دانشجو مجاز است."
        }
      }
    ]
  },
  "order-multi-branch-decisions": {
    "id": "order-multi-branch-decisions",
    "questions": [
      {
        "questionId": "q-order-multi-branch-1",
        "guideIds": [
          "order-multi-branch-decisions"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should cascading >= thresholds in a flowchart be checked from highest to lowest?",
          "tr": "Bir akış şemasında basamaklı >= eşikleri neden en yüksekten en düşüğe doğru kontrol edilmelidir?",
          "fa": "چرا آستانه‌های آبشاری >= در فلوچارت باید از بیشترین به کمترین بررسی شوند؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "Because flowcharts can only compare numbers larger than 50 first.",
              "tr": "Çünkü akış şemaları ilk olarak yalnızca 50'den büyük sayıları karşılaştırabilir.",
              "fa": "چون فلوچارت‌ها در ابتدا فقط می‌توانند اعداد بزرگ‌تر از ۵۰ را مقایسه کنند."
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "Because an earlier lower threshold is also true for higher values and shadows the stricter branches.",
              "tr": "Çünkü önceki daha düşük bir eşik yüksek değerler için de doğrudur ve daha sıkı dalları gölgeler.",
              "fa": "چون یک آستانهٔ پایین‌تر در ابتدا برای مقدارهای بالاتر هم درست است و روی شاخه‌های سخت‌گیرانه‌تر سایه می‌اندازد."
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "Because placing the lowest threshold first causes an infinite loop.",
              "tr": "Çünkü en düşük eşiği başa koymak sonsuz döngüye yol açar.",
              "fa": "چون قرار دادن کمترین آستانه در ابتدا باعث حلقهٔ بی‌نهایت می‌شود."
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-order-multi-branch-1",
        "acceptedOptionId": "opt-b",
        "points": 1,
        "remediationGuideId": "order-multi-branch-decisions",
        "reasoning": {
          "en": "Every number >= 90 is also >= 60. If >= 60 comes first, it captures 90+ scores and prevents later branches from ever running.",
          "tr": "90 ve üzeri her sayı aynı zamanda >= 60 koşulunu da sağlar. >= 60 önce gelirse 90+ puanları yakalar ve sonraki dalların çalışmasını engeller.",
          "fa": "هر عددی که >= 90 باشد، >= 60 هم هست. اگر >= 60 اول بیاید، نمره‌های ۹۰ به بالا را می‌گیرد و اجازه نمی‌دهد شاخه‌های بعدی هرگز اجرا شوند."
        }
      }
    ]
  },
  "compare-nested-vs-combined-rules": {
    "id": "compare-nested-vs-combined-rules",
    "questions": [
      {
        "questionId": "q-compare-nested-and-1",
        "guideIds": [
          "compare-nested-vs-combined-rules"
        ],
        "points": 1,
        "prompt": {
          "en": "When should you prefer nested decisions over a single combined AND condition?",
          "tr": "Tek bir birleşik VE koşulu yerine ne zaman iç içe kararları tercih etmelisin?",
          "fa": "چه زمانی باید تصمیم‌های تودرتو را به یک شرط ترکیبی AND ترجیح دهی؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "When each failed requirement needs its own distinct explanation or action.",
              "tr": "Başarısız olan her kural için ayrı bir açıklama veya eylem gerektiğinde.",
              "fa": "وقتی هر شرط ردشده به توضیح یا اقدام جداگانهٔ خودش نیاز دارد."
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "When both conditions are checked together and a generic Declined message is sufficient.",
              "tr": "İki koşul birlikte kontrol edilip genel bir Reddedildi mesajı yeterli olduğunda.",
              "fa": "وقتی هر دو شرط با هم بررسی می‌شوند و یک پیام کلی رد شد کافی است."
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "When you want fewer branches and do not care which rule failed.",
              "tr": "Daha az dal isteyip hangi kuralın başarısız olduğunu önemsemediğinde.",
              "fa": "وقتی شاخه‌های کمتر می‌خواهی و برایت مهم نیست کدام قانون رد شده است."
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-compare-nested-and-1",
        "acceptedOptionId": "opt-a",
        "points": 1,
        "remediationGuideId": "compare-nested-vs-combined-rules",
        "reasoning": {
          "en": "Nested decisions separate each rule onto its own No branch, allowing distinct messages for each failure.",
          "tr": "İç içe kararlar her kuralı kendi Hayır dalına ayırarak her başarısızlık için farklı mesajlar verilmesini sağlar.",
          "fa": "تصمیم‌های تودرتو هر قانون را روی شاخهٔ خیر مخصوص خودش جدا می‌کنند و اجازه می‌دهند برای هر خطا پیام متفاوتی نمایش داده شود."
        }
      }
    ]
  },
  "simplify-redundant-branch": {
    "id": "simplify-redundant-branch",
    "questions": [
      {
        "questionId": "q-simplify-redundant-1",
        "guideIds": [
          "simplify-redundant-branch"
        ],
        "points": 1,
        "prompt": {
          "en": "After checking attendance < 75 and branching Yes to Not Eligible, why is a check for attendance < 60 on the No branch unreachable?",
          "tr": "attendance < 75 kontrol edilip Evet dalı Not Eligible sonucuna gittikten sonra, Hayır dalındaki attendance < 60 kontrolüne neden ulaşılamaz?",
          "fa": "پس از بررسی attendance < 75 و رفتن شاخهٔ بله به Not Eligible، چرا بررسی attendance < 60 روی شاخهٔ خیر دست‌نیافتنی است؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "Because flowcharts cannot contain two less-than comparisons.",
              "tr": "Çünkü akış şemaları iki tane küçüktür karşılaştırması içeremez.",
              "fa": "چون فلوچارت‌ها نمی‌توانند دو مقایسهٔ کوچک‌تر داشته باشند."
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "Because 60 is smaller than 75, and numbers cannot be compared twice.",
              "tr": "Çünkü 60 sayısı 75'ten küçüktür ve sayılar iki kez karşılaştırılamaz.",
              "fa": "چون ۶۰ کوچک‌تر از ۷۵ است و اعداد را نمی‌توان دو بار مقایسه کرد."
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "Because every value reaching the No branch is already >= 75 and can never be < 60.",
              "tr": "Çünkü Hayır dalına ulaşan her değer zaten >= 75 olup asla < 60 olamaz.",
              "fa": "چون هر مقداری که به شاخهٔ خیر می‌رسد از قبل >= 75 است و هرگز نمی‌تواند < 60 باشد."
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-simplify-redundant-1",
        "acceptedOptionId": "opt-c",
        "points": 1,
        "remediationGuideId": "simplify-redundant-branch",
        "reasoning": {
          "en": "Only values that fail attendance < 75 enter the No branch, meaning attendance is at least 75 and never less than 60.",
          "tr": "Hayır dalına yalnızca attendance < 75 koşulunu sağlamayan değerler girer; yani attendance en az 75'tir ve asla 60'tan küçük olamaz.",
          "fa": "فقط مقدارهایی که شرط attendance < 75 را رد کنند وارد شاخهٔ خیر می‌شوند، یعنی attendance دست‌کم ۷۵ است و هرگز کمتر از ۶۰ نخواهد بود."
        }
      }
    ]
  },
  "verify-every-branch-reaches-end": {
    "id": "verify-every-branch-reaches-end",
    "questions": [
      {
        "questionId": "q-verify-path-end-1",
        "guideIds": [
          "verify-every-branch-reaches-end"
        ],
        "points": 1,
        "prompt": {
          "en": "How can you be sure a multi-decision flowchart has no dead-end paths?",
          "tr": "Çok kararlı bir akış şemasında çıkmaz yol olmadığından nasıl emin olabilirsin?",
          "fa": "چطور می‌توانی مطمئن شوی یک فلوچارت چندتصمیمی هیچ مسیر بن‌بستی ندارد؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "Test only the path where every condition is Yes.",
              "tr": "Yalnızca tüm koşulların Evet olduğu yolu test ederek.",
              "fa": "فقط مسیری را آزمایش کنی که همهٔ شرط‌های آن بله است."
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "Trace both Yes and No arrows from every diamond until each path outputs a result and reaches End.",
              "tr": "Her baklavadan çıkan hem Evet hem Hayır oklarını, her yol bir sonuç üretip Bitiş'e ulaşana kadar izleyerek.",
              "fa": "هر دو پیکان بله و خیر از هر لوزی را دنبال کنی تا هر مسیر نتیجه‌ای چاپ کند و به پایان برسد."
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "Delete any No arrow that does not point directly to Approved.",
              "tr": "Doğrudan Approved adımına gitmeyen tüm Hayır oklarını silerek.",
              "fa": "هر پیکان خیری را که مستقیماً به Approved نمی‌رود حذف کنی."
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-verify-path-end-1",
        "acceptedOptionId": "opt-b",
        "points": 1,
        "remediationGuideId": "verify-every-branch-reaches-end",
        "reasoning": {
          "en": "Every diamond splits flow into two arrows. Auditing every Yes and No arrow guarantees no branch is left incomplete.",
          "tr": "Her baklava akışı iki oka böler. Her Evet ve Hayır okunu denetlemek hiçbir dalın yarım kalmamasını garanti eder.",
          "fa": "هر لوزی جریان را به دو پیکان تقسیم می‌کند. بازبینی همهٔ پیکان‌های بله و خیر تضمین می‌کند هیچ شاخه‌ای ناقص رها نشده است."
        }
      }
    ]
  },
  "check-zero-iteration-loop": {
    "id": "check-zero-iteration-loop",
    "questions": [
      {
        "questionId": "q-zero-iter-pretest",
        "guideIds": [
          "check-zero-iteration-loop"
        ],
        "points": 1,
        "prompt": {
          "en": "A library return bin starts with remainingBooks = 0. The rule says: while remainingBooks > 0, log one book and subtract 1. How many times does the log step run?",
          "tr": "Bir kütüphane iade kutusu remainingBooks = 0 ile başlıyor. Kural şöyle: remainingBooks > 0 iken bir kitap kaydet ve 1 çıkar. Kayıt adımı kaç kez çalışır?",
          "fa": "جعبه بازگشت کتابخانه با remainingBooks = 0 شروع می‌شود. قانون این است: تا وقتی remainingBooks > 0 است یک کتاب ثبت کن و ۱ کم کن. مرحله ثبت چند بار اجرا می‌شود؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "0 times, because the condition is checked before the body and is already false",
              "tr": "0 kez, çünkü koşul gövdeden önce denetlenir ve zaten yanlıştır",
              "fa": "۰ بار، چون شرط پیش از بدنه بررسی می‌شود و از ابتدا نادرست است"
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "1 time, because every loop must execute its body once before checking",
              "tr": "1 kez, çünkü her döngü denetimden önce gövdesini bir kez çalıştırmalıdır",
              "fa": "۱ بار، چون هر حلقه باید پیش از بررسی، یک بار بدنه خود را اجرا کند"
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "Forever, because remainingBooks never reaches -1",
              "tr": "Sonsuza dek, çünkü remainingBooks hiçbir zaman -1 olmaz",
              "fa": "تا ابد، چون remainingBooks هرگز به ۱- نمی‌رسد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-zero-iter-pretest",
        "acceptedOptionId": "opt-a",
        "points": 1,
        "remediationGuideId": "check-zero-iteration-loop",
        "reasoning": {
          "en": "A pretest loop evaluates remainingBooks > 0 before running the body. Since 0 > 0 is false, the body runs 0 times.",
          "tr": "Ön-koşullu döngü, gövdeyi çalıştırmadan önce remainingBooks > 0 koşulunu değerlendirir. 0 > 0 yanlış olduğu için gövde 0 kez çalışır.",
          "fa": "حلقه پیش‌شرط پیش از اجرای بدنه عبارت remainingBooks > 0 را بررسی می‌کند. از آنجا که 0 > 0 نادرست است، بدنه ۰ بار اجرا می‌شود."
        }
      }
    ]
  },
  "spot-infinite-loop-risk": {
    "id": "spot-infinite-loop-risk",
    "questions": [
      {
        "questionId": "q-infinite-loop-cause",
        "guideIds": [
          "spot-infinite-loop-risk"
        ],
        "points": 1,
        "prompt": {
          "en": "A lab loan loop runs while kitsLeft > 0, starting at kitsLeft = 2. Which loop body creates an infinite loop?",
          "tr": "Bir laboratuvar ödünç döngüsü kitsLeft = 2 ile başlayıp kitsLeft > 0 iken çalışıyor. Hangi döngü gövdesi sonsuz döngü oluşturur?",
          "fa": "حلقه امانت آزمایشگاه با kitsLeft = 2 شروع می‌شود و تا وقتی kitsLeft > 0 است اجرا می‌شود. کدام بدنه حلقه باعث حلقه بی‌نهایت می‌شود؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "kitsLeft = kitsLeft - 1",
              "tr": "kitsLeft = kitsLeft - 1",
              "fa": "kitsLeft = kitsLeft - 1"
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "kitsLeft = kitsLeft + 1",
              "tr": "kitsLeft = kitsLeft + 1",
              "fa": "kitsLeft = kitsLeft + 1"
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "kitsLeft = 0",
              "tr": "kitsLeft = 0",
              "fa": "kitsLeft = 0"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-infinite-loop-cause",
        "acceptedOptionId": "opt-b",
        "points": 1,
        "remediationGuideId": "spot-infinite-loop-risk",
        "reasoning": {
          "en": "Adding 1 turns 2 into 3, 4, 5, and so on, moving away from 0 so kitsLeft > 0 never becomes false.",
          "tr": "1 eklemek 2'yi 3, 4, 5 yapar ve 0'dan uzaklaştırır; bu yüzden kitsLeft > 0 hiçbir zaman yanlış olmaz.",
          "fa": "افزودن ۱ مقدار ۲ را به ۳، ۴، ۵ و بیشتر می‌برد و از ۰ دور می‌کند، پس kitsLeft > 0 هرگز نادرست نمی‌شود."
        }
      }
    ]
  },
  "count-passes-with-loop-table": {
    "id": "count-passes-with-loop-table",
    "questions": [
      {
        "questionId": "q-trace-table-passes",
        "guideIds": [
          "count-passes-with-loop-table"
        ],
        "points": 1,
        "prompt": {
          "en": "A quiz scorer starts with papersLeft = 5 and grades up to 2 papers per pass while papersLeft > 0. How many passes appear in the trace table?",
          "tr": "Bir sınav puanlayıcısı papersLeft = 5 ile başlıyor ve papersLeft > 0 iken her turda en fazla 2 kağıt okuyor. İz tablosunda kaç tur görünür?",
          "fa": "نمره‌دهنده آزمون با papersLeft = 5 شروع می‌کند و تا وقتی papersLeft > 0 است در هر دور حداکثر ۲ برگه تصحیح می‌کند. چند دور در جدول ردگیری ثبت می‌شود؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "2 passes",
              "tr": "2 tur",
              "fa": "2 دور"
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "3 passes",
              "tr": "3 tur",
              "fa": "3 دور"
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "5 passes",
              "tr": "5 tur",
              "fa": "5 دور"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-trace-table-passes",
        "acceptedOptionId": "opt-b",
        "points": 1,
        "remediationGuideId": "count-passes-with-loop-table",
        "reasoning": {
          "en": "Pass 1 goes 5 -> 3, Pass 2 goes 3 -> 1, and Pass 3 goes 1 -> 0. After 3 passes, 0 > 0 is false.",
          "tr": "1. tur 5 -> 3, 2. tur 3 -> 1 ve 3. tur 1 -> 0 olur. 3 turdan sonra 0 > 0 yanlıştır.",
          "fa": "دور ۱ از ۵ به ۳، دور ۲ از ۳ به ۱، و دور ۳ از ۱ به ۰ می‌رود. پس از ۳ دور شرط 0 > 0 نادرست است."
        }
      }
    ]
  },
  "stop-loop-early-on-match": {
    "id": "stop-loop-early-on-match",
    "questions": [
      {
        "questionId": "q-early-stop-passes",
        "guideIds": [
          "stop-loop-early-on-match"
        ],
        "points": 1,
        "prompt": {
          "en": "An attendance loop searches [\"A1\", \"B2\", \"C3\", \"B2\"] for \"B2\" and stops immediately on the first match. What are matchIndex and passesUsed?",
          "tr": "Bir yoklama döngüsü [\"A1\", \"B2\", \"C3\", \"B2\"] içinde \"B2\" arıyor ve ilk eşleşmede hemen duruyor. matchIndex ve passesUsed değerleri nedir?",
          "fa": "یک حلقه حضور و غیاب در [\"A1\", \"B2\", \"C3\", \"B2\"] دنبال \"B2\" می‌گردد و در نخستین تطابق بلافاصله متوقف می‌شود. مقادیر matchIndex و passesUsed کدامند؟"
        },
        "options": [
          {
            "optionId": "opt-a",
            "label": {
              "en": "matchIndex = 1, passesUsed = 2",
              "tr": "matchIndex = 1, passesUsed = 2",
              "fa": "matchIndex = 1, passesUsed = 2"
            }
          },
          {
            "optionId": "opt-b",
            "label": {
              "en": "matchIndex = 3, passesUsed = 4",
              "tr": "matchIndex = 3, passesUsed = 4",
              "fa": "matchIndex = 3, passesUsed = 4"
            }
          },
          {
            "optionId": "opt-c",
            "label": {
              "en": "matchIndex = 1, passesUsed = 4",
              "tr": "matchIndex = 1, passesUsed = 4",
              "fa": "matchIndex = 1, passesUsed = 4"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "q-early-stop-passes",
        "acceptedOptionId": "opt-a",
        "points": 1,
        "remediationGuideId": "stop-loop-early-on-match",
        "reasoning": {
          "en": "Index 0 (\"A1\") does not match (pass 1). Index 1 (\"B2\") matches (pass 2), so the loop stops immediately at matchIndex = 1 after 2 passes.",
          "tr": "İndeks 0 (\"A1\") eşleşmez (1. tur). İndeks 1 (\"B2\") eşleşir (2. tur); bu yüzden döngü 2 tur sonunda matchIndex = 1 ile hemen durur.",
          "fa": "اندیس ۰ (\"A1\") تطابق ندارد (دور ۱). اندیس ۱ (\"B2\") تطابق دارد (دور ۲)، بنابراین حلقه بلافاصله با matchIndex = 1 پس از ۲ دور متوقف می‌شود."
        }
      }
    ]
  },
  "swap-two-variables-safely": {
    "id": "swap-two-variables-safely",
    "questions": [
      {
        "questionId": "rc-swap-vars",
        "guideIds": [
          "swap-two-variables-safely"
        ],
        "points": 1,
        "prompt": {
          "en": "Starting with a = 10 and b = 25, what are a and b after running \"a = b; b = a\"?",
          "tr": "a = 10 ve b = 25 iken \"a = b; b = a\" çalıştırıldıktan sonra a ve b ne olur?",
          "fa": "با a = 10 و b = 25 پس از اجرای «a = b; b = a» مقدار a و b چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "a = 25, b = 25 (the original 10 was lost)",
              "tr": "a = 25, b = 25 (ilk 10 değeri kayboldu)",
              "fa": "a = 25 و b = 25 (مقدار اولیهٔ ۱۰ گم شد)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "a = 25, b = 10",
              "tr": "a = 25, b = 10",
              "fa": "a = 25 و b = 10"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "a = 10, b = 10",
              "tr": "a = 10, b = 10",
              "fa": "a = 10 و b = 10"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-swap-vars",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "swap-two-variables-safely",
        "reasoning": {
          "en": "The first assignment overwrites a with 25, so copying a back into b leaves both equal to 25.",
          "tr": "İlk atama a üzerine 25 yazar; ardından b = a ikisini de 25 yapar.",
          "fa": "مقداردهی اول روی a عدد ۲۵ می‌نویسد، بنابراین b = a هر دو را ۲۵ می‌کند."
        }
      }
    ]
  },
  "use-named-constants-for-limits": {
    "id": "use-named-constants-for-limits",
    "questions": [
      {
        "questionId": "rc-named-constants",
        "guideIds": [
          "use-named-constants-for-limits"
        ],
        "points": 1,
        "prompt": {
          "en": "Which constant name best describes the maximum number of seats in a study room?",
          "tr": "Bir çalışma odasındaki en fazla koltuk sayısını en iyi hangi sabit adı anlatır?",
          "fa": "کدام نام ثابت بیشینهٔ تعداد صندلی‌های اتاق مطالعه را بهتر بیان می‌کند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "MAX_ROOM_SEATS",
              "tr": "MAX_ROOM_SEATS",
              "fa": "MAX_ROOM_SEATS"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "NUMBER_A",
              "tr": "NUMBER_A",
              "fa": "NUMBER_A"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "TEMP_COUNT",
              "tr": "TEMP_COUNT",
              "fa": "TEMP_COUNT"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-named-constants",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "use-named-constants-for-limits",
        "reasoning": {
          "en": "MAX_ROOM_SEATS tells any reader both the limit role and the unit being counted.",
          "tr": "MAX_ROOM_SEATS okuyucuya hem üst sınır olduğunu hem de sayılan birimi net biçimde söyler.",
          "fa": "MAX_ROOM_SEATS هم سقف بودن و هم واحد شمارش را به‌وضوح نشان می‌دهد."
        }
      }
    ]
  },
  "avoid-string-number-mismatch": {
    "id": "avoid-string-number-mismatch",
    "questions": [
      {
        "questionId": "rc-string-number",
        "guideIds": [
          "avoid-string-number-mismatch"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is \"10\" < \"2\" true when comparing strings?",
          "tr": "Metin karşılaştırmasında \"10\" < \"2\" neden true sonucunu verir?",
          "fa": "چرا هنگام مقایسهٔ متن‌ها عبارت \"10\" < \"2\" برابر true است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Strings compare character by character, and \"1\" comes before \"2\"",
              "tr": "Metinler karakter karakter kıyaslanır ve \"1\" karakteri \"2\"den önce gelir",
              "fa": "متن‌ها نویسه به نویسه مقایسه می‌شوند و \"1\" پیش از \"2\" می‌آید"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because 10 is smaller than 2",
              "tr": "10 sayısı 2’den küçük olduğu için",
              "fa": "چون ۱۰ از ۲ کوچک‌تر است"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because strings ignore the second digit when it is zero",
              "tr": "Metinler sondaki sıfırı yok saydığı için",
              "fa": "چون متن‌ها رقم صفرِ آخر را نادیده می‌گیرند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-string-number",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "avoid-string-number-mismatch",
        "reasoning": {
          "en": "Lexicographical text comparison checks the first characters (\"1\" vs \"2\"), not numeric magnitude.",
          "tr": "Sözlük sırası ilk karakterleri (\"1\" ve \"2\") karşılaştırır, sayısal büyüklüğü değil.",
          "fa": "مقایسهٔ لغت‌نامه‌ای نخستین نویسه‌ها (\"1\" در برابر \"2\") را می‌سنجد نه ارزش عددی را."
        }
      }
    ]
  },
  "distinguish-empty-zero-missing": {
    "id": "distinguish-empty-zero-missing",
    "questions": [
      {
        "questionId": "rc-empty-zero-missing",
        "guideIds": [
          "distinguish-empty-zero-missing"
        ],
        "points": 1,
        "prompt": {
          "en": "Which value represents a valid full room rather than missing data?",
          "tr": "Eksik veri yerine geçerli bir dolu odayı hangi değer temsil eder?",
          "fa": "کدام مقدار نشان‌دهندهٔ یک اتاق پرِ معتبر است و نه دادهٔ ناموجود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "freeSeats = 0",
              "tr": "freeSeats = 0",
              "fa": "freeSeats = 0"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "freeSeats = null",
              "tr": "freeSeats = null",
              "fa": "freeSeats = null"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "freeSeats = \"\"",
              "tr": "freeSeats = \"\"",
              "fa": "freeSeats = \"\""
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-empty-zero-missing",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "distinguish-empty-zero-missing",
        "reasoning": {
          "en": "Zero is a concrete, valid integer count showing the room currently has no open seats.",
          "tr": "Sıfır, odada boş koltuk kalmadığını gösteren somut ve geçerli bir tam sayıdır.",
          "fa": "صفر یک عدد صحیح معتبر است که نشان می‌دهد اکنون صندلی خالی وجود ندارد."
        }
      }
    ]
  },
  "handle-empty-list-safely": {
    "id": "handle-empty-list-safely",
    "questions": [
      {
        "questionId": "rc-empty-list",
        "guideIds": [
          "handle-empty-list-safely"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is accessing items[0] unsafe before checking if items is empty?",
          "tr": "Boş olup olmadığını kontrol etmeden items[0] okumak neden güvensizdir?",
          "fa": "چرا خواندن items[0] پیش از بررسی خالی بودن فهرست ناایمن است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "An empty list has no index 0, causing IndexError/panic or undefined",
              "tr": "Boş listede 0. dizin yoktur; IndexError/panic veya undefined oluşur",
              "fa": "فهرست خالی اندیس ۰ ندارد و باعث IndexError یا undefined می‌شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Index 0 always holds the list length",
              "tr": "0. dizin her zaman listenin uzunluğunu tutar",
              "fa": "اندیس ۰ همیشه طول فهرست را نگه می‌دارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Lists always start at index 1",
              "tr": "Listeler her zaman 1. dizinden başlar",
              "fa": "فهرست‌ها همیشه از اندیس ۱ شروع می‌شوند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-empty-list",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-empty-list-safely",
        "reasoning": {
          "en": "Checking length == 0 before indexing prevents out-of-bounds crashes.",
          "tr": "Dizinlemeden önce uzunluk kontrolü yapmak sınır dışı çökmeleri önler.",
          "fa": "بررسی length == 0 پیش از اندیس‌گذاری از خطای خروج از محدوده جلوگیری می‌کند."
        }
      }
    ]
  },
  "filter-matching-items-from-list": {
    "id": "filter-matching-items-from-list",
    "questions": [
      {
        "questionId": "rc-filter-list",
        "guideIds": [
          "filter-matching-items-from-list"
        ],
        "points": 1,
        "prompt": {
          "en": "What does filtering scores >= 60 return for [40, 55, 59]?",
          "tr": "[40, 55, 59] listesinde score >= 60 filtresi ne döndürür?",
          "fa": "فیلتر score >= 60 روی [40, 55, 59] چه برمی‌گرداند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "[] (an empty list)",
              "tr": "[] (boş liste)",
              "fa": "[] (فهرست خالی)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "0",
              "tr": "0",
              "fa": "0"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "[59]",
              "tr": "[59]",
              "fa": "[59]"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-filter-list",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "filter-matching-items-from-list",
        "reasoning": {
          "en": "No score meets >= 60, so the initialized empty list [] is returned unchanged.",
          "tr": "Hiçbir puan >= 60 olmadığı için başlangıçtaki boş liste [] döner.",
          "fa": "هیچ نمره‌ای >= 60 نیست، پس همان فهرست خالی اولیه [] برمی‌گردد."
        }
      }
    ]
  },
  "count-and-accumulate-across-list": {
    "id": "count-and-accumulate-across-list",
    "questions": [
      {
        "questionId": "rc-running-count",
        "guideIds": [
          "count-and-accumulate-across-list"
        ],
        "points": 1,
        "prompt": {
          "en": "What happens if you put \"count = 0\" inside the loop body instead of before the loop?",
          "tr": "\"count = 0\" satırı döngüden önce değil döngü gövdesinin içine konursa ne olur?",
          "fa": "اگر «count = 0» به‌جای پیش از حلقه، درون بدنهٔ حلقه نوشته شود چه رخ می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "count resets on every item and only reflects the very last item",
              "tr": "count her öğede sıfırlanır ve yalnızca son öğeyi yansıtır",
              "fa": "count در هر عضو دوباره صفر می‌شود و فقط آخرین عضو را بازتاب می‌دهد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "count doubles every pass",
              "tr": "count her turda ikiye katlanır",
              "fa": "count در هر دور دو برابر می‌شود"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The loop skips the first item",
              "tr": "Döngü ilk öğeyi atlar",
              "fa": "حلقه عضو اول را رد می‌کند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-running-count",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "count-and-accumulate-across-list",
        "reasoning": {
          "en": "Resetting inside the loop wipes out all earlier increments.",
          "tr": "Döngü içinde sıfırlamak önceki tüm artışları siler.",
          "fa": "صفر کردن درون حلقه همهٔ شمارش‌های قبلی را پاک می‌کند."
        }
      }
    ]
  },
  "handle-missing-key-with-default": {
    "id": "handle-missing-key-with-default",
    "questions": [
      {
        "questionId": "rc-missing-key",
        "guideIds": [
          "handle-missing-key-with-default"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should lookup(\"Room-Z\") return UNKNOWN_ROOM rather than 0 when \"Room-B\" has 0 seats?",
          "tr": "\"Room-B\" 0 koltuğa sahipken lookup(\"Room-Z\") neden 0 yerine UNKNOWN_ROOM döndürmelidir?",
          "fa": "وقتی \"Room-B\" صفر صندلی دارد، چرا lookup(\"Room-Z\") باید UNKNOWN_ROOM برگرداند و نه 0؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "So callers can distinguish a real full room from a typo or nonexistent room",
              "tr": "Gerçek bir dolu oda ile yazım hatasını veya olmayan odayı ayırt edebilmek için",
              "fa": "تا تفاوت میان اتاق پرِ واقعی و خطای تایپی یا اتاق ناموجود حفظ شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because maps cannot store the number 0",
              "tr": "Anahtar-değer tablosuler 0 sayısını saklayamadığı için",
              "fa": "چون جدول کلید-مقدار نمی‌تواند عدد ۰ نگه دارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because \"Room-Z\" automatically creates a new room",
              "tr": "\"Room-Z\" otomatik olarak yeni oda oluşturduğu için",
              "fa": "چون \"Room-Z\" خودکار اتاق جدید می‌سازد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-missing-key",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-missing-key-with-default",
        "reasoning": {
          "en": "Checking key existence keeps a valid zero value distinct from a missing record.",
          "tr": "Anahtar varlığını kontrol etmek geçerli sıfır değerini eksik kayıttan ayırır.",
          "fa": "بررسی وجود کلید مقدار معتبر صفر را از رکورد ناموجود جدا نگه می‌دارد."
        }
      }
    ]
  },
  "compare-list-vs-map-lookup": {
    "id": "compare-list-vs-map-lookup",
    "questions": [
      {
        "questionId": "rc-list-vs-map",
        "guideIds": [
          "compare-list-vs-map-lookup"
        ],
        "points": 1,
        "prompt": {
          "en": "Which structure fits looking up a library book’s availability directly by its unique barcode?",
          "tr": "Bir kitabın uygunluğunu benzersiz barkoduyla doğrudan bulmak için hangi yapı uygundur?",
          "fa": "کدام ساختار برای یافتن مستقیم موجودی کتاب با بارکد یکتای آن مناسب است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "A key-value map keyed by barcode",
              "tr": "Barkod anahtarlı bir anahtar-değer anahtar-değer tablosusi",
              "fa": "یک جدول کلید-مقدار کلید-مقدار با کلید بارکد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "A single boolean variable",
              "tr": "Tek bir boolean değişken",
              "fa": "یک متغیر بولی تنها"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "An unordered sentence string",
              "tr": "Düz bir metin cümlesi",
              "fa": "یک جملهٔ متنی ساده"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-list-vs-map",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "compare-list-vs-map-lookup",
        "reasoning": {
          "en": "Unique barcodes map cleanly to direct key-value lookups.",
          "tr": "Benzersiz barkodlar doğrudan anahtar-değer aramasına birebir uyar.",
          "fa": "بارکدهای یکتا دقیقاً برای جست‌وجوی مستقیم کلید-مقدار مناسب‌اند."
        }
      }
    ]
  },
  "separate-calculation-from-display": {
    "id": "separate-calculation-from-display",
    "questions": [
      {
        "questionId": "rc-return-vs-print",
        "guideIds": [
          "separate-calculation-from-display"
        ],
        "points": 1,
        "prompt": {
          "en": "Why does \"assert can_book(1) is True\" fail if can_book only calls print(True)?",
          "tr": "can_book yalnızca print(True) çağırıyorsa \"assert can_book(1) is True\" neden başarısız olur?",
          "fa": "اگر can_book فقط print(True) را صدا بزند، چرا «assert can_book(1) is True» شکست می‌خورد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Because print writes to the screen and the function returns None instead of True",
              "tr": "print ekrana yazar ve fonksiyon True yerine None döndürür",
              "fa": "چون print روی صفحه می‌نویسد و تابع به‌جای True مقدار None برمی‌گرداند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because True cannot be printed",
              "tr": "True yazdırılamadığı için",
              "fa": "چون True قابل چاپ نیست"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because assert only works on strings",
              "tr": "assert yalnızca metinlerle çalıştığı için",
              "fa": "چون assert فقط روی متن کار می‌کند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-return-vs-print",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "separate-calculation-from-display",
        "reasoning": {
          "en": "Without a return statement, the caller receives None rather than the boolean result.",
          "tr": "return olmadan fonksiyonu çağıran kod boolean sonuç yerine None alır.",
          "fa": "بدون دستور return، کد فراخوانی‌کننده به‌جای مقدار بولی، None دریافت می‌کند."
        }
      }
    ]
  },
  "pass-multiple-inputs-to-function": {
    "id": "pass-multiple-inputs-to-function",
    "questions": [
      {
        "questionId": "rc-multi-inputs",
        "guideIds": [
          "pass-multiple-inputs-to-function"
        ],
        "points": 1,
        "prompt": {
          "en": "Given canFit(requestedSeats, freeSeats) returning requestedSeats <= freeSeats, what happens if a caller swaps the arguments for 2 requested and 5 free?",
          "tr": "requestedSeats <= freeSeats döndüren canFit(requestedSeats, freeSeats) fonksiyonuna 2 istek ve 5 boş koltuk ters sırada (5, 2) verilirse ne olur?",
          "fa": "اگر تابع canFit(requestedSeats, freeSeats) شرط requestedSeats <= freeSeats را برگرداند و برای ۲ درخواست و ۵ صندلی آزاد آن را برعکس (5, 2) صدا بزنیم چه می‌شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "It checks 5 <= 2 and wrongly returns false",
              "tr": "5 <= 2 kontrol eder ve yanlışlıkla false döndürür",
              "fa": "شرط 5 <= 2 را می‌سنجد و به اشتباه false برمی‌گرداند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The computer automatically reorders them by name",
              "tr": "Bilgisayar adlarına göre sırayı düzeltir",
              "fa": "رایانه خودکار جای آن‌ها را درست می‌کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It returns 7",
              "tr": "7 döndürür",
              "fa": "عدد ۷ برمی‌گرداند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-multi-inputs",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "pass-multiple-inputs-to-function",
        "reasoning": {
          "en": "Positional arguments bind by order, so passing (5, 2) tests 5 <= 2 instead of 2 <= 5.",
          "tr": "Konumsal argümanlar sırayla bağlanır; (5, 2) vermek 2 <= 5 yerine 5 <= 2 dener.",
          "fa": "آرگومان‌های مکانی به ترتیب متصل می‌شوند، پس (5, 2) به‌جای 2 <= 5 شرط 5 <= 2 را بررسی می‌کند."
        }
      }
    ]
  },
  "keep-functions-pure-and-predictable": {
    "id": "keep-functions-pure-and-predictable",
    "questions": [
      {
        "questionId": "rc-pure-functions",
        "guideIds": [
          "keep-functions-pure-and-predictable"
        ],
        "points": 1,
        "prompt": {
          "en": "What guarantees that a function gives the exact same output every time you call it with the same arguments?",
          "tr": "Bir fonksiyonun aynı argümanlarla her çağrıda tam olarak aynı çıktıyı vermesini ne garanti eder?",
          "fa": "چه چیزی تضمین می‌کند یک تابع با ورودی‌های یکسان همیشه دقیقاً خروجی یکسان بدهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "It uses only its input parameters and does not rely on hidden mutable state or clocks",
              "tr": "Yalnızca girdi parametrelerini kullanması ve gizli değişen duruma ya da saate bağlı olmaması",
              "fa": "تنها از پارامترهای ورودی استفاده کند و به ساعت سیستم یا وضعیت پنهان متغیر وابسته نباشد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "It prints the answer twice",
              "tr": "Yanıtı iki kez yazdırması",
              "fa": "پاسخ را دو بار چاپ کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It stores all inputs in a global variable",
              "tr": "Tüm girdileri küresel bir değişkende saklaması",
              "fa": "همهٔ ورودی‌ها را در متغیر سراسری ذخیره کند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-pure-functions",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "keep-functions-pure-and-predictable",
        "reasoning": {
          "en": "Relying solely on explicit inputs makes a function deterministic and repeatable.",
          "tr": "Yalnızca açık girdilere dayanmak fonksiyonu deterministik ve tekrarlanabilir kılar.",
          "fa": "وابستگی صرف به ورودی‌های صریح، تابع را قطعی و تکرارپذیر می‌سازد."
        }
      }
    ]
  },
  "write-pseudocode-for-else-if-chain": {
    "id": "write-pseudocode-for-else-if-chain",
    "questions": [
      {
        "questionId": "rc-pseudo-elseif",
        "guideIds": [
          "write-pseudocode-for-else-if-chain"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should a final ELSE appear at the end of a multi-branch pseudocode chain?",
          "tr": "Çok dallı sözde kodun sonunda neden bir ELSE bulunmalıdır?",
          "fa": "چرا در پایان زنجیرهٔ شبه‌کد چندشاخه باید یک ELSE قرار گیرد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "It guarantees every valid input produces an explicit outcome",
              "tr": "Her geçerli girdinin açık bir sonuç üretmesini garanti eder",
              "fa": "تضمین می‌کند هر ورودی معتبر خروجی مشخصی برگرداند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "It makes the program skip the first IF",
              "tr": "İlk IF dalını atlamayı sağlar",
              "fa": "باعث می‌شود شرط اول اجرا نشود"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It is only allowed in Python",
              "tr": "Yalnızca Python’da geçerlidir",
              "fa": "فقط در زبان پایتون مجاز است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-pseudo-elseif",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-pseudocode-for-else-if-chain",
        "reasoning": {
          "en": "A closing ELSE ensures no valid input falls off the end without returning a result.",
          "tr": "Kapanış ELSE dalı hiçbir geçerli girdinin sonuçsuz kalmamasını sağlar.",
          "fa": "وجود ELSE پایانی از بی‌خروجی ماندن ورودی‌های معتبر جلوگیری می‌کند."
        }
      }
    ]
  },
  "write-pseudocode-for-loop-and-counter": {
    "id": "write-pseudocode-for-loop-and-counter",
    "questions": [
      {
        "questionId": "rc-pseudo-loop",
        "guideIds": [
          "write-pseudocode-for-loop-and-counter"
        ],
        "points": 1,
        "prompt": {
          "en": "What happens if RETURN open_count is indented inside the FOR EACH loop?",
          "tr": "RETURN open_count satırı FOR EACH döngüsünün içine girintilenirse ne olur?",
          "fa": "اگر RETURN open_count درون حلقهٔ FOR EACH تورفتگی داشته باشد چه رخ می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The function exits on the very first item and skips the rest of the list",
              "tr": "Fonksiyon ilk öğede çıkar ve listenin geri kalanını atlar",
              "fa": "تابع در همان عضو اول خارج می‌شود و بقیهٔ فهرست را نمی‌بیند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The function runs twice as fast with the same answer",
              "tr": "Aynı yanıtla iki kat hızlı çalışır",
              "fa": "دو برابر سریع‌تر همان پاسخ را می‌دهد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "open_count becomes negative",
              "tr": "open_count negatif olur",
              "fa": "open_count منفی می‌شود"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-pseudo-loop",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-pseudocode-for-loop-and-counter",
        "reasoning": {
          "en": "A return inside the loop terminates execution during pass 1.",
          "tr": "Döngü içindeki return ilk turda çalışmayı sonlandırır.",
          "fa": "دستور return درون حلقه اجرا را در همان دور نخست پایان می‌دهد."
        }
      }
    ]
  },
  "validate-input-before-processing-pseudocode": {
    "id": "validate-input-before-processing-pseudocode",
    "questions": [
      {
        "questionId": "rc-pseudo-guard",
        "guideIds": [
          "validate-input-before-processing-pseudocode"
        ],
        "points": 1,
        "prompt": {
          "en": "Why must \"IF score > 100 THEN ERROR\" come BEFORE \"IF score >= 60 THEN Pass\"?",
          "tr": "\"IF score > 100 THEN ERROR\" neden \"IF score >= 60 THEN Geçti\" satırından önce gelmelidir?",
          "fa": "چرا «IF score > 100 THEN ERROR» باید پیش از «IF score >= 60 THEN Pass» بیاید؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Otherwise score = 120 matches >= 60 first and wrongly passes",
              "tr": "Aksi halde score = 120 önce >= 60 ile eşleşir ve yanlışlıkla geçer",
              "fa": "وگرنه score = 120 اول با >= 60 تطبیق می‌خورد و به اشتباه قبول می‌شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because > cannot run after >=",
              "tr": "> operatörü >= sonrasında çalışamadığı için",
              "fa": "چون > بعد از >= کار نمی‌کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "To make valid scores return an error too",
              "tr": "Geçerli puanların da hata vermesi için",
              "fa": "تا نمره‌های معتبر هم خطا دهند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-pseudo-guard",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "validate-input-before-processing-pseudocode",
        "reasoning": {
          "en": "Placing the guard first stops out-of-range inputs before they match valid branches.",
          "tr": "Korumayı başa koymak aralık dışı girdileri geçerli dallara ulaşmadan durdurur.",
          "fa": "قرار دادن نگهبان در ابتدا جلوی ورود اعداد خارج از بازه به شاخه‌های معتبر را می‌گیرد."
        }
      }
    ]
  },
  "boolean-and-or-python-js-go": {
    "id": "boolean-and-or-python-js-go",
    "questions": [
      {
        "questionId": "rc-bool-3lang",
        "guideIds": [
          "boolean-and-or-python-js-go"
        ],
        "points": 1,
        "prompt": {
          "en": "Which set correctly pairs Python, JavaScript, and Go syntax for logical AND?",
          "tr": "Mantıksal VE için Python, JavaScript ve Go eşleşmesi hangisinde doğrudur?",
          "fa": "کدام گزینه نحو درست AND منطقی را در پایتون، جاوااسکریپت و Go نشان می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Python: and | JavaScript: && | Go: &&",
              "tr": "Python: and | JavaScript: && | Go: &&",
              "fa": "Python: and | JavaScript: && | Go: &&"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Python: && | JavaScript: and | Go: AND",
              "tr": "Python: && | JavaScript: and | Go: AND",
              "fa": "Python: && | JavaScript: and | Go: AND"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Python: & | JavaScript: & | Go: & ",
              "tr": "Python: & | JavaScript: & | Go: &",
              "fa": "Python: & | JavaScript: & | Go: &"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-bool-3lang",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "boolean-and-or-python-js-go",
        "reasoning": {
          "en": "Python uses the keyword and, while JavaScript and Go both use &&.",
          "tr": "Python and anahtar sözcüğünü, JavaScript ve Go ise && simgesini kullanır.",
          "fa": "پایتون از واژهٔ and و جاوااسکریپت و Go هر دو از && استفاده می‌کنند."
        }
      }
    ]
  },
  "write-list-loop-python": {
    "id": "write-list-loop-python",
    "questions": [
      {
        "questionId": "rc-loop-python",
        "guideIds": [
          "write-list-loop-python"
        ],
        "points": 1,
        "prompt": {
          "en": "In Python, what does \"for seats in [0, 3, 1]:\" bind seats to on each pass?",
          "tr": "Python’da \"for seats in [0, 3, 1]:\" her turda seats değişkenine ne atar?",
          "fa": "در پایتون، حلقهٔ «for seats in [0, 3, 1]:» در هر دور چه مقداری به seats می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The list values 0, then 3, then 1 directly",
              "tr": "Doğrudan liste değerlerini: 0, sonra 3, sonra 1",
              "fa": "به‌طور مستقیم مقادیر فهرست: 0، سپس 3 و سپس 1"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Only the length 3",
              "tr": "Yalnızca uzunluk olan 3’ü",
              "fa": "فقط طول فهرست یعنی ۳"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The list indices 0, 1, 2",
              "tr": "Liste dizinlerini: 0, 1, 2",
              "fa": "اندیس‌های 0، 1، 2"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-loop-python",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-list-loop-python",
        "reasoning": {
          "en": "Python for-in loops iterate directly over each element value in order.",
          "tr": "Python for-in döngüsü sırayla öğe değerlerinin kendisini verir.",
          "fa": "حلقهٔ for-in در پایتون مستقیم روی مقدار هر عضو حرکت می‌کند."
        }
      }
    ]
  },
  "write-list-loop-javascript": {
    "id": "write-list-loop-javascript",
    "questions": [
      {
        "questionId": "rc-loop-js",
        "guideIds": [
          "write-list-loop-javascript"
        ],
        "points": 1,
        "prompt": {
          "en": "Which JavaScript loop reads the element values of an array directly?",
          "tr": "JavaScript’te bir dizinin öğe değerlerini doğrudan hangi döngü okur?",
          "fa": "کدام حلقه در جاوااسکریپت مستقیم مقادیر اعضای آرایه را می‌خواند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "for (const seats of seatCounts)",
              "tr": "for (const seats of seatCounts)",
              "fa": "for (const seats of seatCounts)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "for (const seats in seatCounts)",
              "tr": "for (const seats in seatCounts)",
              "fa": "for (const seats in seatCounts)"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "if (const seats of seatCounts)",
              "tr": "if (const seats of seatCounts)",
              "fa": "if (const seats of seatCounts)"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-loop-js",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-list-loop-javascript",
        "reasoning": {
          "en": "for..of yields element values, whereas for..in yields string property names.",
          "tr": "for..of öğe değerlerini, for..in ise metin özellik adlarını döndürür.",
          "fa": "حلقهٔ for..of مقدار اعضا را می‌دهد در حالی که for..in نام ویژگی‌های متنی را برمی‌گرداند."
        }
      }
    ]
  },
  "write-list-loop-go": {
    "id": "write-list-loop-go",
    "questions": [
      {
        "questionId": "rc-loop-go",
        "guideIds": [
          "write-list-loop-go"
        ],
        "points": 1,
        "prompt": {
          "en": "In Go, what does \"for x := range []int{50, 90}\" assign to x?",
          "tr": "Go’da \"for x := range []int{50, 90}\" döngüsü x’e ne atar?",
          "fa": "در Go حلقهٔ «for x := range []int{50, 90}» چه مقداری به x می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The indices 0 and 1 (not 50 and 90)",
              "tr": "0 ve 1 dizinlerini (50 ve 90’ı değil)",
              "fa": "اندیس‌های 0 و 1 (نه مقادیر 50 و 90)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The values 50 and 90",
              "tr": "50 ve 90 değerlerini",
              "fa": "مقادیر 50 و 90"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The sum 140",
              "tr": "140 toplamını",
              "fa": "مجموع 140"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-loop-go",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-list-loop-go",
        "reasoning": {
          "en": "In Go, a single range variable always receives the index; use _, x to receive the value.",
          "tr": "Go’da tek değişkenli range her zaman dizini verir; değer için _, x gerekir.",
          "fa": "در Go متغیر تکی range همیشه اندیس را دریافت می‌کند؛ برای مقدار باید _, x نوشت."
        }
      }
    ]
  },
  "map-lookup-across-languages": {
    "id": "map-lookup-across-languages",
    "questions": [
      {
        "questionId": "rc-map-3lang",
        "guideIds": [
          "map-lookup-across-languages"
        ],
        "points": 1,
        "prompt": {
          "en": "In Go, why must you use \"seats, ok := rooms[roomID]\" instead of \"seats := rooms[roomID]\"?",
          "tr": "Go’da \"seats := rooms[roomID]\" yerine neden \"seats, ok := rooms[roomID]\" kullanmalısın?",
          "fa": "در Go چرا به‌جای «seats := rooms[roomID]» باید از «seats, ok := rooms[roomID]» استفاده کرد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Because a missing key returns 0, so ok is needed to tell missing apart from a full room",
              "tr": "Eksik anahtar 0 döndürdüğü için ok, eksik odayı dolu odadan ayırmayı sağlar",
              "fa": "چون کلید ناموجود 0 برمی‌گرداند و ok نبودِ کلید را از اتاق پر جدا می‌کند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because Go maps crash on missing keys",
              "tr": "Go anahtar-değer tablosuleri eksik anahtarda çöktüğü için",
              "fa": "چون جدول‌های کلید-مقدار Go روی کلید ناموجود کرش می‌کنند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because ok returns the room name",
              "tr": "ok oda adını döndürdüğü için",
              "fa": "چون ok نام اتاق را برمی‌گرداند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-map-3lang",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "map-lookup-across-languages",
        "reasoning": {
          "en": "The boolean ok is true when the key exists (even with value 0) and false when absent.",
          "tr": "ok değeri anahtar varsa (0 olsa bile) true, yoksa false olur.",
          "fa": "مقدار بولی ok وقتی کلید موجود باشد (حتی با مقدار 0) true و در غیر این صورت false است."
        }
      }
    ]
  },
  "handle-invalid-input-python": {
    "id": "handle-invalid-input-python",
    "questions": [
      {
        "questionId": "rc-invalid-py",
        "guideIds": [
          "handle-invalid-input-python"
        ],
        "points": 1,
        "prompt": {
          "en": "Why does the Python guard check \"isinstance(free_seats, bool)\" separately from \"not isinstance(free_seats, int)\"?",
          "tr": "Python koruması neden \"isinstance(free_seats, bool)\" kontrolünü ayrı yazar?",
          "fa": "چرا نگهبان پایتون «isinstance(free_seats, bool)» را جدا از int بررسی می‌کند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Because in Python, bool is a subclass of int so True passes isinstance(True, int)",
              "tr": "Python’da bool, int’in alt sınıfı olduğu için isinstance(True, int) True döner",
              "fa": "چون در پایتون bool زیرکلاس int است و isinstance(True, int) برابر True می‌شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because Python does not have integers",
              "tr": "Python’da tam sayı olmadığı için",
              "fa": "چون پایتون عدد صحیح ندارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because bool values are negative numbers",
              "tr": "bool değerleri negatif olduğu için",
              "fa": "چون مقادیر bool منفی هستند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-invalid-py",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-invalid-input-python",
        "reasoning": {
          "en": "Checking bool explicitly prevents True/False from being accepted as seat counts 1/0.",
          "tr": "bool kontrolü True/False değerlerinin 1/0 koltuk sayısı sanılmasını önler.",
          "fa": "بررسی صریح bool مانع پذیرش True/False به‌عنوان تعداد صندلی 1/0 می‌شود."
        }
      }
    ]
  },
  "handle-invalid-input-javascript": {
    "id": "handle-invalid-input-javascript",
    "questions": [
      {
        "questionId": "rc-invalid-js",
        "guideIds": [
          "handle-invalid-input-javascript"
        ],
        "points": 1,
        "prompt": {
          "en": "What does Number.isInteger(\"2\") return in JavaScript?",
          "tr": "JavaScript’te Number.isInteger(\"2\") ne döndürür?",
          "fa": "خروجی Number.isInteger(\"2\") در جاوااسکریپت چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "false (it does not coerce strings into numbers)",
              "tr": "false (metinleri sayıya çevirmez)",
              "fa": "false (متن را به عدد تبدیل نمی‌کند)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "true",
              "tr": "true",
              "fa": "true"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "2",
              "tr": "2",
              "fa": "2"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-invalid-js",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-invalid-input-javascript",
        "reasoning": {
          "en": "Number.isInteger strictly checks both number type and integer value with zero coercion.",
          "tr": "Number.isInteger tür dönüşümü yapmadan hem sayı türünü hem tam sayı olmasını kontrol eder.",
          "fa": "Number.isInteger بدون تبدیل خودکار هم عددی بودن و هم صحیح بودن را می‌سنجد."
        }
      }
    ]
  },
  "handle-invalid-input-go": {
    "id": "handle-invalid-input-go",
    "questions": [
      {
        "questionId": "rc-invalid-go",
        "guideIds": [
          "handle-invalid-input-go"
        ],
        "points": 1,
        "prompt": {
          "en": "In Go, what does a returned err == nil signify?",
          "tr": "Go’da dönen err == nil ne anlama gelir?",
          "fa": "در Go بازگشت err == nil به چه معناست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The input was valid and the function completed without error",
              "tr": "Girdi geçerliydi ve fonksiyon hatasız tamamlandı",
              "fa": "ورودی معتبر بود و تابع بدون خطا پایان یافت"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The function crashed",
              "tr": "Fonksiyon çöktü",
              "fa": "تابع کرش کرد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The boolean result is always false",
              "tr": "Boolean sonuç her zaman false olur",
              "fa": "نتیجهٔ بولی همیشه false است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-invalid-go",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "handle-invalid-input-go",
        "reasoning": {
          "en": "In Go, nil error indicates success; a non-nil error signals an invalid input or failure.",
          "tr": "Go’da nil hata başarıyı, nil olmayan hata ise geçersiz girdi veya hatayı gösterir.",
          "fa": "در Go مقدار nil برای error نشانهٔ موفقیت و مقدار غیر-nil نشانهٔ خطاست."
        }
      }
    ]
  },
  "port-rule-across-three-languages": {
    "id": "port-rule-across-three-languages",
    "questions": [
      {
        "questionId": "rc-port-3lang",
        "guideIds": [
          "port-rule-across-three-languages"
        ],
        "points": 1,
        "prompt": {
          "en": "What is the most reliable way to prove Python, JavaScript, and Go implementations share the same behavior?",
          "tr": "Python, JavaScript ve Go uygulamalarının aynı davrandığını kanıtlamanın en güvenilir yolu nedir?",
          "fa": "مطمئن‌ترین راه برای اثبات رفتار یکسان پیاده‌سازی‌های پایتون، جاوااسکریپت و Go چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Run the exact same typical, boundary, and invalid fixtures against all three",
              "tr": "Üçüne karşı da aynı tipik, sınır ve geçersiz test durumlarını çalıştırmak",
              "fa": "اجرای دقیقاً یک مجموعه آزمون عادی، مرزی و نامعتبر روی هر سه زبان"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Check that all three files have the same line count",
              "tr": "Üç dosyanın aynı satır sayısında olduğunu kontrol etmek",
              "fa": "برابر بودن تعداد خط‌های هر سه فایل"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Use identical variable capitalization in every language",
              "tr": "Her dilde aynı büyük/küçük harf kuralını zorlamak",
              "fa": "یکسان کردن حروف بزرگ و کوچک متغیرها در هر سه زبان"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-port-3lang",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "port-rule-across-three-languages",
        "reasoning": {
          "en": "Shared contract fixtures verify identical runtime behavior regardless of syntax conventions.",
          "tr": "ortak kural testleri sözdizimi farklarına rağmen özdeş davranışı doğrular.",
          "fa": "آزمون‌های قوانین مشترک رفتار یکسان در زمان اجرا را مستقل از نحو زبان ثابت می‌کنند."
        }
      }
    ]
  },
  "specify-invalid-input-policy-for-agent": {
    "id": "specify-invalid-input-policy-for-agent",
    "questions": [
      {
        "questionId": "rc-agent-invalid",
        "guideIds": [
          "specify-invalid-input-policy-for-agent"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is \"handle bad inputs gracefully\" weak in an agent task brief?",
          "tr": "\"Hatalı girdileri zarifçe yönet\" ifadesi bir ajan görevinde neden zayıftır?",
          "fa": "چرا عبارت «ورودی‌های بد را به‌خوبی مدیریت کن» در دستور به عامل ضعیف است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "It leaves the agent guessing between returning false, returning 0, or throwing an error",
              "tr": "Ajanı false, 0 veya hata fırlatma arasında tahmine zorlar",
              "fa": "عامل را بین برگرداندن false، عدد 0 یا پرتاب خطا به حدس زدن وا‌می‌دارد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "It uses too many technical words",
              "tr": "Çok fazla teknik terim içerdiği için",
              "fa": "اصطلاحات فنی زیادی دارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Agents cannot read sentences with the word bad",
              "tr": "Ajanlar bu sözcüğü okuyamadığı için",
              "fa": "عامل نمی‌تواند این جمله را بخواند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-agent-invalid",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "specify-invalid-input-policy-for-agent",
        "reasoning": {
          "en": "Naming the exact invalid condition and error code removes all guesswork.",
          "tr": "Tam geçersiz koşulu ve hata kodunu belirtmek tüm tahmini ortadan kaldırır.",
          "fa": "بیان دقیق شرط نامعتبر و کد خطا همهٔ حدس‌ها را از بین می‌برد."
        }
      }
    ]
  },
  "define-out-of-scope-boundaries": {
    "id": "define-out-of-scope-boundaries",
    "questions": [
      {
        "questionId": "rc-out-of-scope",
        "guideIds": [
          "define-out-of-scope-boundaries"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should an agent brief explicitly state what is out of scope?",
          "tr": "Bir ajan görevinde kapsam dışı maddeler neden açıkça belirtilmelidir?",
          "fa": "چرا شرح کار عامل باید موارد خارج از محدوده را به‌صراحت بنویسد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "To keep the diff small, explainable, and focused solely on the requested behavior",
              "tr": "Kod değişikliğini (diff) küçük, açıklanabilir ve yalnızca istenen davranışa odaklı tutmak için",
              "fa": "تا تغییرات کد (diff) کوچک، قابل توضیح و متمرکز بر همان رفتار خواسته‌شده بماند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "To prevent the agent from running tests",
              "tr": "Ajanın test çalıştırmasını engellemek için",
              "fa": "تا عامل نتواند آزمون اجرا کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "To make the prompt longer",
              "tr": "Metni uzatmak için",
              "fa": "تا متن دستور طولانی‌تر شود"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-out-of-scope",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "define-out-of-scope-boundaries",
        "reasoning": {
          "en": "Clear boundaries prevent surprise refactors and make code review fast and reliable.",
          "tr": "Net sınırlar beklenmedik yeniden düzenlemeleri önler.",
          "fa": "مرزهای روشن جلوی تغییرات غافلگیرکننده را می‌گیرند و بازبینی را مطمئن می‌کنند."
        }
      }
    ]
  },
  "provide-minimal-reproducible-context": {
    "id": "provide-minimal-reproducible-context",
    "questions": [
      {
        "questionId": "rc-minimal-context",
        "guideIds": [
          "provide-minimal-reproducible-context"
        ],
        "points": 1,
        "prompt": {
          "en": "Which four items belong in a minimal reproducible bug brief for an agent?",
          "tr": "Bir ajan için en az yeniden üretilebilir hata özetinde hangi dört öğe bulunur?",
          "fa": "کدام چهار مورد در شرح خطای حداقلی برای عامل قرار می‌گیرند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Target file, concrete input, expected vs actual output, and test command",
              "tr": "Hedef dosya, somut girdi, beklenen ve gerçek çıktı, test komutu",
              "fa": "فایل هدف، ورودی مشخص، خروجی مورد انتظار در برابر واقعی و دستور آزمون"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Every file in node_modules and a screenshot of the desktop",
              "tr": "node_modules içindeki tüm dosyalar",
              "fa": "همهٔ فایل‌های node_modules"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Only the project name and a polite greeting",
              "tr": "Yalnızca proje adı",
              "fa": "فقط نام پروژه"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-minimal-context",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "provide-minimal-reproducible-context",
        "reasoning": {
          "en": "Those four concrete items let the agent reproduce and verify the fix immediately.",
          "tr": "Bu dört somut bilgi ajanın hatayı hemen yeniden üretip düzeltmesini sağlar.",
          "fa": "این چهار دادهٔ مشخص اجازه می‌دهند عامل بلافاصله خطا را بازتولید و اصلاح را تأیید کند."
        }
      }
    ]
  },
  "verify-agent-assumptions-before-edit": {
    "id": "verify-agent-assumptions-before-edit",
    "questions": [
      {
        "questionId": "rc-agent-assumptions",
        "guideIds": [
          "verify-agent-assumptions-before-edit"
        ],
        "points": 1,
        "prompt": {
          "en": "When is the cheapest and safest moment to correct a wrong assumption in an agent’s approach?",
          "tr": "Bir ajanın yanlış varsayımını düzeltmek için en ucuz ve güvenli an hangisidir?",
          "fa": "کم‌هزینه‌ترین و امن‌ترین زمان برای اصلاح یک فرض نادرست عامل چه زمانی است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "During plan review, before any code files are edited",
              "tr": "Hiçbir dosya düzenlenmeden önce plan incelemesi sırasında",
              "fa": "هنگام مرور برنامه، پیش از ویرایش هر فایل کد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "After merging to the main branch",
              "tr": "Ana dala birleştirdikten sonra",
              "fa": "پس از ادغام در شاخهٔ اصلی"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Never; accept whatever the agent assumes",
              "tr": "Hiçbir zaman; ajanın varsayımını kabul et",
              "fa": "هرگز؛ فرض عامل را بدون بررسی بپذیر"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-agent-assumptions",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "verify-agent-assumptions-before-edit",
        "reasoning": {
          "en": "Fixing assumptions in the plan prevents wasted edits and broken contracts.",
          "tr": "Planda düzeltme yapmak boşa harcanan düzenlemeleri önler.",
          "fa": "اصلاح فرض در مرحلهٔ برنامه از ویرایش‌های بیهوده و شکستن قانون مشترک جلوگیری می‌کند."
        }
      }
    ]
  },
  "guide-agent-from-failing-test": {
    "id": "guide-agent-from-failing-test",
    "questions": [
      {
        "questionId": "rc-failing-test-first",
        "guideIds": [
          "guide-agent-from-failing-test"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should you verify a new regression test FAILS before applying the bug fix?",
          "tr": "Yeni bir regresyon testinin düzeltmeden önce KALDIĞINI doğrulamak neden önemlidir?",
          "fa": "چرا باید پیش از اعمال اصلاح، مطمئن شد که آزمون بازگشت جدید شکست می‌خورد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "To prove the test actually detects the bug and is not a vacuous pass",
              "tr": "Testin hatayı gerçekten tespit ettiğini ve boşuna geçmediğini kanıtlamak için",
              "fa": "برای اثبات اینکه آزمون واقعاً خطا را می‌گیرد و یک قبولی توخالی نیست"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "To break unrelated features on purpose",
              "tr": "İlgisiz özellikleri bilerek bozmak için",
              "fa": "برای خراب کردن بخش‌های دیگر"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because tests cannot run twice",
              "tr": "Testler iki kez çalışamadığı için",
              "fa": "چون آزمون‌ها را نمی‌توان دو بار اجرا کرد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-failing-test-first",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "guide-agent-from-failing-test",
        "reasoning": {
          "en": "A test that fails before the fix and passes after gives real causal evidence.",
          "tr": "Önce kalan sonra geçen test gerçek nedensel kanıt sunar.",
          "fa": "آزمونی که پیش از اصلاح شکست بخورد و پس از اصلاح قبول شود شواهد واقعی ارائه می‌دهد."
        }
      }
    ]
  },
  "reject-and-rescope-broad-diff": {
    "id": "reject-and-rescope-broad-diff",
    "questions": [
      {
        "questionId": "rc-rescope-diff",
        "guideIds": [
          "reject-and-rescope-broad-diff"
        ],
        "points": 1,
        "prompt": {
          "en": "What should you do when an agent modifies 4 unrelated files while fixing a 1-line bug?",
          "tr": "Ajan 1 satırlık düzeltme sırasında 4 ilgisiz dosyayı da değiştirdiğinde ne yapmalısın?",
          "fa": "وقتی عامل هنگام رفع یک خطای یک‌خطی ۴ فایل نامرتبط را هم تغییر داده، چه باید کرد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Ask the agent to revert the unrelated files and keep only the targeted fix and its test",
              "tr": "İlgisiz dosyaları geri almasını, yalnızca hedeflenen düzeltme ile testini bırakmasını istemek",
              "fa": "بخواه فایل‌های نامرتبط را برگرداند و فقط اصلاح هدف و آزمونش را نگه دارد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Commit everything anyway because tests are green",
              "tr": "Testler yeşil olduğu için hepsini commit etmek",
              "fa": "همه را کامیت کن چون آزمون‌ها سبز هستند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Delete the test file to shrink the diff",
              "tr": "Farkı küçültmek için test dosyasını silmek",
              "fa": "فایل آزمون را پاک کن تا تفاوت کوچک شود"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-rescope-diff",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "reject-and-rescope-broad-diff",
        "reasoning": {
          "en": "Reverting unrelated edits restores a clean, auditable change.",
          "tr": "İlgisiz düzenlemeleri geri almak temiz ve denetlenebilir bir değişiklik sağlar.",
          "fa": "برگرداندن ویرایش‌های نامرتبط تغییر را تمیز و قابل ممیزی نگه می‌دارد."
        }
      }
    ]
  },
  "spot-silent-test-weakening-in-diff": {
    "id": "spot-silent-test-weakening-in-diff",
    "questions": [
      {
        "questionId": "rc-test-weakening",
        "guideIds": [
          "spot-silent-test-weakening-in-diff"
        ],
        "points": 1,
        "prompt": {
          "en": "Which diff change is a red flag for silent test weakening?",
          "tr": "Sessiz test zayıflatması için hangi fark değişikliği kırmızı bayraktır?",
          "fa": "کدام تغییر در تغییرات کد (diff) نشانهٔ هشدار تضعیف پنهان آزمون است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Changing a failing assertion’s expected value to match the buggy output",
              "tr": "Kalan bir doğrulamanın beklenen değerini hatalı çıktıya uyacak şekilde değiştirmek",
              "fa": "تغییر مقدار مورد انتظار یک آزمون ناموفق برای مطابقت با خروجی خطادار"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Adding a new boundary test case alongside existing tests",
              "tr": "Mevcut testlerin yanına yeni bir sınır testi eklemek",
              "fa": "افزودن یک آزمون مرزی تازه در کنار آزمون‌های قبلی"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Fixing the >= operator in production code",
              "tr": "Üretim kodundaki >= operatörünü düzeltmek",
              "fa": "اصلاح عملگر >= در کد اصلی"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-test-weakening",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "spot-silent-test-weakening-in-diff",
        "reasoning": {
          "en": "Altering a valid test expectation to fit broken code hides bugs instead of fixing them.",
          "tr": "Geçerli bir test beklentisini bozuk koda uydurmak hatayı çözmez, gizler.",
          "fa": "دستکاری انتظار معتبر آزمون برای سازگاری با کد خراب، خطا را پنهان می‌کند نه رفع."
        }
      }
    ]
  },
  "check-cross-file-contract-drift": {
    "id": "check-cross-file-contract-drift",
    "questions": [
      {
        "questionId": "rc-contract-drift",
        "guideIds": [
          "check-cross-file-contract-drift"
        ],
        "points": 1,
        "prompt": {
          "en": "What is cross-file contract drift?",
          "tr": "Dosyalar arası ortak kural kayması nedir?",
          "fa": "ناهماهنگی قانون مشترک میان فایل‌ها به چه معناست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "One file reflects a new rule while sibling implementations, fixtures, or docs still follow the old rule",
              "tr": "Bir dosya yeni kuralı uygularken kardeş dosyaların, testlerin veya belgelerin eski kuralda kalması",
              "fa": "یک فایل قانون جدید را اجرا می‌کند در حالی که فایل‌های هم‌تراز، آزمون‌ها یا مستندات روی قانون قدیم مانده‌اند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Splitting a long file into two clean modules",
              "tr": "Uzun bir dosyayı iki temiz modüle bölmek",
              "fa": "تقسیم یک فایل بلند به دو ماژول تمیز"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Running the same test in two terminals",
              "tr": "Aynı testi iki terminalde çalıştırmak",
              "fa": "اجرای یک آزمون در دو ترمینال"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-contract-drift",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "check-cross-file-contract-drift",
        "reasoning": {
          "en": "Drift happens when copies of a shared rule fall out of sync across files.",
          "tr": "Ortak bir kuralın kopyaları dosyalarda eşzamanlı güncellenmediğinde kayma oluşur.",
          "fa": "وقتی نسخه‌های یک قوانین مشترک هم‌زمان به‌روزرسانی نشوند ناهماهنگی رخ می‌دهد."
        }
      }
    ]
  },
  "write-reversible-commit-history": {
    "id": "write-reversible-commit-history",
    "questions": [
      {
        "questionId": "rc-reversible-commit",
        "guideIds": [
          "write-reversible-commit-history"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is bundling two unrelated features into one commit risky?",
          "tr": "İki ilgisiz özelliği tek commit’te birleştirmek neden risklidir?",
          "fa": "چرا ترکیب دو ویژگی نامرتبط در یک کامیت پرخطر است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Reverting the buggy feature also reverts the working feature",
              "tr": "Hatalı özelliği geri almak çalışan diğer özelliği de geri alır",
              "fa": "بازگرداندن ویژگی خطادار باعث پاک شدن ویژگی سالم هم می‌شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Git only allows one file per commit",
              "tr": "Git commit başına tek dosyaya izin verir",
              "fa": "گیت فقط یک فایل در هر کامیت می‌پذیرد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Commits with two features cannot be pushed",
              "tr": "İki özellikli commit gönderilemez",
              "fa": "کامیت دوویژگی قابل push نیست"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-reversible-commit",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "write-reversible-commit-history",
        "reasoning": {
          "en": "Atomic commits let you undo one faulty change cleanly without losing unrelated good work.",
          "tr": "Atomik commit’ler bir hatayı başka iyi işleri kaybetmeden geri almanı sağlar.",
          "fa": "کامیت اتمی اجازه می‌دهد یک تغییر مشکل‌دار را بدون از دست دادن کارهای سالم دیگر برگردانی."
        }
      }
    ]
  },
  "test-upper-and-lower-capacity-limits": {
    "id": "test-upper-and-lower-capacity-limits",
    "questions": [
      {
        "questionId": "rc-upper-lower-bounds",
        "guideIds": [
          "test-upper-and-lower-capacity-limits"
        ],
        "points": 1,
        "prompt": {
          "en": "For a valid range of 1..12 inclusive, which four numbers test both boundaries completely?",
          "tr": "1..12 kapsayıcı aralığı için her iki sınırı eksiksiz test eden dört sayı hangisidir?",
          "fa": "برای بازهٔ بستهٔ 1 تا 12، کدام چهار عدد هر دو مرز را کامل آزمایش می‌کنند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "0, 1, 12, and 13",
              "tr": "0, 1, 12 ve 13",
              "fa": "0، 1، 12 و 13"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "2, 4, 6, and 8",
              "tr": "2, 4, 6 ve 8",
              "fa": "2، 4، 6 و 8"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "1 and 5 only",
              "tr": "Yalnızca 1 ve 5",
              "fa": "فقط 1 و 5"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-upper-lower-bounds",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "test-upper-and-lower-capacity-limits",
        "reasoning": {
          "en": "min-1 (0), min (1), max (12), and max+1 (13) verify both inclusive endpoints.",
          "tr": "min-1 (0), min (1), max (12) ve max+1 (13) iki kapsayıcı ucu da doğrular.",
          "fa": "چهار عدد min-1 (0)، min (1)، max (12) و max+1 (13) هر دو انتها را دقیق می‌سنجند."
        }
      }
    ]
  },
  "test-empty-and-single-item-lists": {
    "id": "test-empty-and-single-item-lists",
    "questions": [
      {
        "questionId": "rc-empty-single-list",
        "guideIds": [
          "test-empty-and-single-item-lists"
        ],
        "points": 1,
        "prompt": {
          "en": "Which bug is specifically exposed by testing a 1-item list like [4]?",
          "tr": "[4] gibi tek öğeli bir liste testi özellikle hangi hatayı açığa çıkarır?",
          "fa": "آزمودن یک فهرست تک‌عضوی مانند [4] به‌طور ویژه چه خطایی را آشکار می‌کند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "A loop that accidentally skips the first or last element (e.g., i < len - 1)",
              "tr": "İlk veya son öğeyi yanlışlıkla atlayan döngüyü (ör. i < len - 1)",
              "fa": "حلقه‌ای که عضو اول یا آخر را جا می‌اندازد (مانند i < len - 1)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "A spelling mistake in the README",
              "tr": "README’deki yazım hatasını",
              "fa": "غلط املایی در README"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Slow performance on 1 million items",
              "tr": "1 milyon öğedeki hız sorununu",
              "fa": "کندی روی یک میلیون عضو"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-empty-single-list",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "test-empty-and-single-item-lists",
        "reasoning": {
          "en": "On a 1-item list, skipping either end leaves zero items processed.",
          "tr": "Tek öğeli listede baştan veya sondan bir öğe atlamak hiç öğe işlenmemesine yol açar.",
          "fa": "در فهرست تک‌عضوی، جا انداختن ابتدا یا انتها باعث می‌شود هیچ عضوی پردازش نشود."
        }
      }
    ]
  },
  "test-invalid-negative-and-wrong-type": {
    "id": "test-invalid-negative-and-wrong-type",
    "questions": [
      {
        "questionId": "rc-test-invalid-inputs",
        "guideIds": [
          "test-invalid-negative-and-wrong-type"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should an invalid-input test verify the specific error code (like INVALID_SCORE) instead of just checking that any exception occurred?",
          "tr": "Geçersiz girdi testi neden herhangi bir istisna yerine belirli hata kodunu (INVALID_SCORE gibi) doğrulamalıdır?",
          "fa": "چرا آزمون ورودی نامعتبر باید کد خطای مشخص (مانند INVALID_SCORE) را بسنجد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "So an accidental typo or crash cannot falsely pass as intentional input validation",
              "tr": "Rastgele bir çökme veya yazım hatasının kasıtlı doğrulama gibi geçmemesi için",
              "fa": "تا یک خطای تصادفی یا غلط تایپی به‌جای اعتبارسنجی واقعی قبول نشود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because test runners ignore generic errors",
              "tr": "Test çalıştırıcıları genel hataları yok saydığı için",
              "fa": "چون سرور اجرأ آزمون خطاهای عمومی را نادیده می‌گیرد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "To make the function return true on errors",
              "tr": "Fonksiyonun hatalarda true döndürmesi için",
              "fa": "تا تابع روی خطاها true برگرداند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-test-invalid-inputs",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "test-invalid-negative-and-wrong-type",
        "reasoning": {
          "en": "Matching the documented error code proves the intended guard clause fired.",
          "tr": "Belgelenmiş hata kodunu eşleştirmek doğru koruma koşulunun çalıştığını kanıtlar.",
          "fa": "تطبیق کد خطای مستند ثابت می‌کند دقیقاً شرط نگهبان مورد نظر فعال شده است."
        }
      }
    ]
  },
  "isolate-failing-branch-with-trace": {
    "id": "isolate-failing-branch-with-trace",
    "questions": [
      {
        "questionId": "rc-isolate-failing-branch",
        "guideIds": [
          "isolate-failing-branch-with-trace"
        ],
        "points": 1,
        "prompt": {
          "en": "When tracing a failing input through three branches, which line is the root cause to inspect first?",
          "tr": "Hatalı bir girdiyi üç dal boyunca izlerken önce hangi satır kök neden olarak incelenmelidir?",
          "fa": "هنگام ردگیری یک ورودی ناموفق در سه شاخه، کدام خط باید اول به‌عنوان ریشهٔ خطا بررسی شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "The first branch where the actual path diverges from the expected path",
              "tr": "Gerçek akışın beklenen akıştan ilk ayrıldığı dal",
              "fa": "نخستین شاخه‌ای که مسیر واقعی از مسیر مورد انتظار جدا می‌شود"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "The final return line at the bottom of the file",
              "tr": "Dosyanın en altındaki son return satırı",
              "fa": "آخرین خط return در پایان فایل"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The first import statement in the module",
              "tr": "Modülün en üstündeki ilk import satırı",
              "fa": "نخستین خط import در بالای فایل"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-isolate-failing-branch",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "isolate-failing-branch-with-trace",
        "reasoning": {
          "en": "Fixing the first divergence point stops the wrong path before downstream steps even run.",
          "tr": "İlk sapma noktasını düzeltmek yanlış dalın çalışmasını en baştan engeller.",
          "fa": "اصلاح نخستین نقطهٔ انحراف، جلوی ادامه یافتن مسیر نادرست را می‌گیرد."
        }
      }
    ]
  },
  "compare-expected-vs-actual-diff": {
    "id": "compare-expected-vs-actual-diff",
    "questions": [
      {
        "questionId": "rc-expected-actual-diff",
        "guideIds": [
          "compare-expected-vs-actual-diff"
        ],
        "points": 1,
        "prompt": {
          "en": "A test fails with `Expected: true (boolean), Actual: \"true\" (string)`. What is the bug?",
          "tr": "Test `Beklenen: true (boolean), Gerçek: \"true\" (string)` diyerek kalıyor. Hata nedir?",
          "fa": "آزمون با پیام `Expected: true (boolean), Actual: \"true\" (string)` شکست می‌خورد. علت چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "A return-type mismatch: the function returned a string instead of a boolean",
              "tr": "Dönüş türü uyuşmazlığı: fonksiyon boolean yerine metin döndürmüş",
              "fa": "ناسازگاری نوع خروجی: تابع به‌جای بولی، رشته برگردانده است"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "A boundary off-by-one bug in a comparison",
              "tr": "Karşılaştırmada bir eksik/fazla sınır hatası",
              "fa": "خطای یک‌واحدی در مقایسهٔ عددی"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "An infinite loop that never finished",
              "tr": "Hiç bitmeyen sonsuz döngü",
              "fa": "حلقهٔ بی‌نهایت که متوقف نشده است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-expected-actual-diff",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "compare-expected-vs-actual-diff",
        "reasoning": {
          "en": "Both show the word true, but the types differ (string vs boolean).",
          "tr": "İkisi de true görünür ancak biri boolean diğeri metin türündedir.",
          "fa": "هر دو واژهٔ true را نشان می‌دهند اما نوع دادهٔ آن‌ها با هم فرق دارد."
        }
      }
    ]
  },
  "diagnose-off-by-one-loop-error": {
    "id": "diagnose-off-by-one-loop-error",
    "questions": [
      {
        "questionId": "rc-off-by-one-loop",
        "guideIds": [
          "diagnose-off-by-one-loop-error"
        ],
        "points": 1,
        "prompt": {
          "en": "For a 4-item zero-indexed list, which loop bound visits indexes 0, 1, 2, and 3 exactly once?",
          "tr": "4 öğeli 0 tabanlı bir listede 0, 1, 2 ve 3 indekslerini tam bir kez gezen döngü sınırı hangisidir?",
          "fa": "برای فهرست ۴ عضوی ۰-مبنا، کدام مرز حلقه دقیقاً اندیس‌های ۰، ۱، ۲ و ۳ را یک بار پیمایش می‌کند؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Start at i = 0; continue while i < list.length",
              "tr": "i = 0 ile başla; i < list.length sürdükçe devam et",
              "fa": "شروع از i = 0 و ادامه تا وقتی i < list.length"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Start at i = 0; continue while i <= list.length",
              "tr": "i = 0 ile başla; i <= list.length sürdükçe devam et",
              "fa": "شروع از i = 0 و ادامه تا وقتی i <= list.length"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Start at i = 1; continue while i < list.length - 1",
              "tr": "i = 1 ile başla; i < list.length - 1 sürdükçe devam et",
              "fa": "شروع از i = 1 و ادامه تا وقتی i < list.length - 1"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-off-by-one-loop",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "diagnose-off-by-one-loop-error",
        "reasoning": {
          "en": "With length 4, `i = 0; i < 4` runs for 0, 1, 2, and 3 and stops cleanly at 4.",
          "tr": "Uzunluk 4 iken `i = 0; i < 4` koşulu 0, 1, 2, 3 için çalışır ve 4’te temizce durur.",
          "fa": "برای طول ۴، شرط `i = 0; i < 4` اندیس‌های ۰، ۱، ۲ و ۳ را می‌پیماید و در ۴ متوقف می‌شود."
        }
      }
    ]
  },
  "verify-bug-fix-does-not-break-neighbors": {
    "id": "verify-bug-fix-does-not-break-neighbors",
    "questions": [
      {
        "questionId": "rc-verify-neighbors",
        "guideIds": [
          "verify-bug-fix-does-not-break-neighbors"
        ],
        "points": 1,
        "prompt": {
          "en": "Why should you rerun the full fixture suite—not only the new regression test—after editing code?",
          "tr": "Kod düzenlemesinden sonra neden yalnızca yeni regresyon testini değil tüm test paketini çalıştırmalısın?",
          "fa": "چرا پس از اصلاح کد باید کل مجموعهٔ آزمون‌ها اجرا شود نه فقط آزمون بازگشت جدید؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "A fix can pass the new case while accidentally breaking an adjacent boundary or invalid case",
              "tr": "Düzeltme yeni testi geçerken bitişik bir sınır veya geçersiz durum testini bozabilir",
              "fa": "اصلاح می‌تواند مورد جدید را بگذراند اما یک مرز همسایه یا ورودی نامعتبر را خراب کند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because regression tests cannot run individually",
              "tr": "Gerileme testleri tek başına çalıştırılamadığı için",
              "fa": "چون آزمون‌های بازگشت به‌تنهایی اجرا نمی‌شوند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "To delete old boundary tests once a bug is fixed",
              "tr": "Hata düzeldikten sonra eski sınır testlerini silmek için",
              "fa": "برای حذف آزمون‌های مرزی قدیمی پس از رفع خطا"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-verify-neighbors",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "verify-bug-fix-does-not-break-neighbors",
        "reasoning": {
          "en": "Full-suite reruns verify there are no side-effect regressions on neighboring inputs.",
          "tr": "Tam paketi çalıştırmak komşu girdilerde yan etki gerilemesi olmadığını doğrular.",
          "fa": "اجرای کامل مجموعه نبودِ اثر جانبی روی ورودی‌های مجاور را تضمین می‌کند."
        }
      }
    ]
  },
  "run-multi-language-contract-suite": {
    "id": "run-multi-language-contract-suite",
    "questions": [
      {
        "questionId": "rc-multi-lang-ci",
        "guideIds": [
          "run-multi-language-contract-suite"
        ],
        "points": 1,
        "prompt": {
          "en": "If your CI pipeline ran Node.js and Python tests but Go was not installed, how should the report describe Go?",
          "tr": "CI hattın Node.js ve Python testlerini çalıştırdı ama Go kurulu değilse raporda Go nasıl yazılmalıdır?",
          "fa": "اگر CI آزمون‌های Node.js و پایتون را اجرا کرده ولی Go نصب نبوده است، گزارش دربارهٔ Go چه باید بگوید؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Report Node.js and Python as executed and explicitly mark Go as not executed",
              "tr": "Node.js ve Python’u çalıştırıldı olarak, Go’yu açıkça çalıştırılmadı olarak raporla",
              "fa": "Node.js و پایتون را اجراشده و Go را به‌صراحت اجرا‌نشده گزارش کند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Mark Go as passing because its syntax looks similar to JavaScript",
              "tr": "Sözdizimi benzediği için Go’yu geçti say",
              "fa": "چون کد Go شبیه جاوااسکریپت است، آن را قبول‌شده ثبت کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Hide Go from the report completely",
              "tr": "Go’yu rapordan tamamen gizle",
              "fa": "Go را کاملاً از گزارش حذف کند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-multi-lang-ci",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "run-multi-language-contract-suite",
        "reasoning": {
          "en": "Honest verification separates executed runtimes from unexecuted reference code.",
          "tr": "Dürüst doğrulama, gerçekten çalıştırılan ortamlarla çalıştırılmayan referans kodları ayrı tutar.",
          "fa": "راستی‌آزمایی صادقانه همیشه محیط‌های اجراشده را از کد مرجع اجرا‌نشده جدا گزارش می‌دهد."
        }
      }
    ]
  },
  "diagnose-ci-only-test-failure": {
    "id": "diagnose-ci-only-test-failure",
    "questions": [
      {
        "questionId": "rc-ci-only-failure",
        "guideIds": [
          "diagnose-ci-only-test-failure"
        ],
        "points": 1,
        "prompt": {
          "en": "Tests pass on your machine, but CI logs `ENOENT: fixtures/booking.json`. What should you check first?",
          "tr": "Testler yerelde geçiyor ama CI `ENOENT: fixtures/booking.json` hatası veriyor. İlk neyi kontrol etmelisin?",
          "fa": "آزمون روی دستگاه تو قبول می‌شود ولی CI خطای `ENOENT: fixtures/booking.json` می‌دهد. اول چه چیز را بررسی می‌کنی؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Whether fixtures/booking.json is committed in git and has matching path casing",
              "tr": "fixtures/booking.json dosyasının git’e commit edilip edilmediğini ve büyük/küçük harf yolunu",
              "fa": "اینکه fixtures/booking.json در گیت کامیت شده باشد و حروف کوچک و بزرگ مسیر دقیق باشد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Whether the CI server monitor is dark mode",
              "tr": "CI ekranının koyu temada olup olmadığını",
              "fa": "اینکه صفحهٔ CI تم تیره دارد یا روشن"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Delete the test so CI turns green",
              "tr": "CI yeşil olsun diye testi silmeyi",
              "fa": "حذف آزمون تا CI سبز شود"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-ci-only-failure",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "diagnose-ci-only-test-failure",
        "reasoning": {
          "en": "CI only sees committed files and uses case-sensitive Linux paths.",
          "tr": "CI yalnız commit edilen dosyaları görür ve Linux’ta büyük/küçük harf duyarlıdır.",
          "fa": "CI فقط فایل‌های کامیت‌شده را می‌بیند و مسیرها در لینوکس به بزرگی و کوچکی حروف حساسند."
        }
      }
    ]
  },
  "gate-merges-with-repeatable-checks": {
    "id": "gate-merges-with-repeatable-checks",
    "questions": [
      {
        "questionId": "rc-merge-gate",
        "guideIds": [
          "gate-merges-with-repeatable-checks"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is diff review still needed when every automated CI check passes?",
          "tr": "Tüm otomatik CI kontrolleri geçtiğinde neden hâlâ diff incelemesi gerekir?",
          "fa": "چرا حتی با سبز شدن همهٔ بررسی‌های CI هنوز بازبینی تغییرات کد (diff) لازم است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "CI cannot tell if someone made tests green by deleting assertions or drifting out of scope",
              "tr": "CI, birinin doğrulamaları silerek testi yeşile boyayıp boyamadığını tek başına anlayamaz",
              "fa": "CI نمی‌فهمد آیا کسی با حذف شرط‌های آزمون آن را سبز کرده یا خارج از محدوده رفته است"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because CI never runs tests on pull requests",
              "tr": "CI çekme isteklerinde hiç test çalıştırmadığı için",
              "fa": "چون CI روی درخواست‌های ادغام آزمون اجرا نمی‌کند"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Diff review replaces running tests",
              "tr": "Diff incelemesi test çalıştırmanın yerini aldığı için",
              "fa": "بازبینی تفاوت جای اجرای آزمون را می‌گیرد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-merge-gate",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "gate-merges-with-repeatable-checks",
        "reasoning": {
          "en": "Automated checks verify assertions; diff review verifies the assertions themselves are faithful and scoped.",
          "tr": "Otomasyon testlerin geçtiğini, diff incelemesi ise testlerin ve kapsamın dürüst olduğunu doğrular.",
          "fa": "بررسی خودکار آزمون‌ها را می‌سنجد و بازبینی تفاوت صداقت و محدودهٔ تغییرات را."
        }
      }
    ]
  },
  "extend-booking-checker-capacity-and-invalid-guard": {
    "id": "extend-booking-checker-capacity-and-invalid-guard",
    "questions": [
      {
        "questionId": "rc-extend-group-booking",
        "guideIds": [
          "extend-booking-checker-capacity-and-invalid-guard"
        ],
        "points": 1,
        "prompt": {
          "en": "Why must `requestedSeats = 0` be rejected with `INVALID_GROUP_BOOKING` instead of evaluating `0 <= freeSeats`?",
          "tr": "`requestedSeats = 0` neden `0 <= freeSeats` kontrolü yerine `INVALID_GROUP_BOOKING` ile reddedilmelidir?",
          "fa": "چرا `requestedSeats = 0` باید با `INVALID_GROUP_BOOKING` رد شود به‌جای آنکه در `0 <= freeSeats` بررسی شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Without the guard, `0 <= 4` would wrongly accept a zero-person booking",
              "tr": "Koruma olmazsa `0 <= 4` sıfır kişilik anlamsız bir rezervasyonu yanlışlıkla kabul eder",
              "fa": "بدون نگهبان، `0 <= 4` به‌اشتباه رزرو صفرنفره را می‌پذیرد"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because zero cannot be compared to positive integers",
              "tr": "Sıfır pozitif tam sayılarla karşılaştırılamadığı için",
              "fa": "چون صفر با عددهای مثبت قابل مقایسه نیست"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Because rooms only accept even group sizes",
              "tr": "Odalar yalnız çift sayılı grupları kabul ettiği için",
              "fa": "چون اتاق‌ها فقط گروه‌های زوج می‌پذیرند"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-extend-group-booking",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "extend-booking-checker-capacity-and-invalid-guard",
        "reasoning": {
          "en": "Validating `requestedSeats >= 1` first prevents meaningless bookings from slipping through `requestedSeats <= freeSeats`.",
          "tr": "Önce `requestedSeats >= 1` kontrolü yapmak sıfır kişilik hatalı istekleri durdurur.",
          "fa": "بررسی `requestedSeats >= 1` پیش از مقایسهٔ ظرفیت، درخواست‌های بی‌معنا را متوقف می‌کند."
        }
      }
    ]
  },
  "build-lab-equipment-loan-checker": {
    "id": "build-lab-equipment-loan-checker",
    "questions": [
      {
        "questionId": "rc-lab-equipment-loan",
        "guideIds": [
          "build-lab-equipment-loan-checker"
        ],
        "points": 1,
        "prompt": {
          "en": "What should `canLoanEquipment({ \"OSC-1\": 2 }, \"SCOPE-99\", true)` return under this contract?",
          "tr": "Bu ortak kurallara göre `canLoanEquipment({ \"OSC-1\": 2 }, \"SCOPE-99\", true)` ne döndürmelidir?",
          "fa": "طبق این قانون مشترک خروجی `canLoanEquipment({ \"OSC-1\": 2 }, \"SCOPE-99\", true)` چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "false (missing key defaults safely to 0 stock)",
              "tr": "false (eksik anahtar güvenli biçimde 0 stok kabul edilir)",
              "fa": "false (کلید ناموجود به‌صورت امن موجودی ۰ در نظر گرفته می‌شود)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "true (because the student has safety clearance)",
              "tr": "true (öğrencinin güvenlik izni olduğu için)",
              "fa": "true (چون دانشجو مجوز ایمنی دارد)"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "Uncaught KeyError crash",
              "tr": "Yakalanmayan KeyError çökmesi",
              "fa": "خطای کنترل‌نشدهٔ KeyError"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-lab-equipment-loan",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "build-lab-equipment-loan-checker",
        "reasoning": {
          "en": "Safe lookup defaults unknown item codes to 0 stock, so `0 > 0` evaluates to `false` without crashing.",
          "tr": "Güvenli arama bilinmeyen kodu 0 stok sayar ve `0 > 0` çökmeden `false` döndürür.",
          "fa": "جست‌وجوی امن کلید ناموجود را ۰ می‌گیرد و `0 > 0` بدون کرش `false` می‌دهد."
        }
      }
    ]
  },
  "build-event-waitlist-promoter": {
    "id": "build-event-waitlist-promoter",
    "questions": [
      {
        "questionId": "rc-waitlist-promoter",
        "guideIds": [
          "build-event-waitlist-promoter"
        ],
        "points": 1,
        "prompt": {
          "en": "Waitlist is `[Ana(eligible), Bo(ineligible), Cem(eligible)]` and `openSeats = 2`. What bug happens if you slice first and filter second?",
          "tr": "Liste `[Ana(uygun), Bo(uygun değil), Cem(uygun)]` ve `openSeats = 2`. Önce dilimleyip sonra filtrelersen ne hata olur?",
          "fa": "اگر فهرست `[Ana(واجد), Bo(غیرواجد), Cem(واجد)]` و `openSeats = 2` باشد و اول برش بزنی و بعد پالایش کنی چه خطایی رخ می‌دهد؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "You only inspect Ana and Bo, wrongly returning [\"Ana\"] and leaving Cem behind",
              "tr": "Yalnız Ana ve Bo’ya bakılır; yanlışlıkla [\"Ana\"] döner ve Cem dışarıda kalır",
              "fa": "فقط Ana و Bo بررسی می‌شوند و به‌اشتباه [\"Ana\"] برمی‌گردد و Cem جا می‌ماند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "It promotes Bo even though Bo is ineligible",
              "tr": "Uygun olmayan Bo da yükseltilir",
              "fa": "Bo با وجود نداشتن شرایط ارتقا می‌یابد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It always returns the same result as filtering first",
              "tr": "Önce filtrelemekle her zaman aynı sonucu verir",
              "fa": "همیشه نتیجه با پالایش اول یکسان است"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-waitlist-promoter",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "build-event-waitlist-promoter",
        "reasoning": {
          "en": "Slicing before filtering wastes a seat slot on an ineligible entry; you must filter first (or count only promoted entries).",
          "tr": "Önce dilimlemek kontenjanı uygun olmayan kişide harcar; önce uygunluk kontrolü yapılmalıdır.",
          "fa": "برش پیش از پالایش، سهمیهٔ صندلی را صرف فرد فاقد شرایط می‌کند."
        }
      }
    ]
  },
  "build-attendance-eligibility-checker": {
    "id": "build-attendance-eligibility-checker",
    "questions": [
      {
        "questionId": "rc-attendance-eligibility",
        "guideIds": [
          "build-attendance-eligibility-checker"
        ],
        "points": 1,
        "prompt": {
          "en": "Why is `attended * 100 >= 80 * totalSessions` safer than floating-point division in cross-language contracts?",
          "tr": "Diller arası ortak kurallerde `attended * 100 >= 80 * totalSessions` neden ondalık bölmeden daha güvenlidir?",
          "fa": "چرا `attended * 100 >= 80 * totalSessions` در قانون مشترکهای چندزبانه امن‌تر از تقسیم اعشاری است؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Exact integer math avoids rounding differences across Python, JavaScript, and Go",
              "tr": "Tam sayı aritmetiği Python, JavaScript ve Go arasında yuvarlama farklarını önler",
              "fa": "حساب عدد صحیح از تفاوت‌های گرد کردن اعشاری در پایتون، جاوااسکریپت و Go جلوگیری می‌کند"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Because JavaScript cannot divide numbers",
              "tr": "JavaScript sayıları bölemediği için",
              "fa": "چون جاوااسکریپت تقسیم عددی ندارد"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "It allows `totalSessions = 0` to return ELIGIBLE",
              "tr": "`totalSessions = 0` durumunda ELIGIBLE döndürmeyi sağladığı için",
              "fa": "اجازه می‌دهد `totalSessions = 0` مقدار ELIGIBLE بدهد"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-attendance-eligibility",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "build-attendance-eligibility-checker",
        "reasoning": {
          "en": "Integer cross-multiplication is exact across languages and avoids `0.7999999999999999` floating-point surprises.",
          "tr": "Tam sayı çarpımı kesindir ve `0.7999999999` gibi kayan nokta sürprizlerini ortadan kaldırır.",
          "fa": "ضرب صحیح دقیق است و شگفتی‌هایی مثل `0.7999999999` ایجاد نمی‌کند."
        }
      }
    ]
  },
  "port-capstone-project-to-second-language": {
    "id": "port-capstone-project-to-second-language",
    "questions": [
      {
        "questionId": "rc-port-capstone",
        "guideIds": [
          "port-capstone-project-to-second-language"
        ],
        "points": 1,
        "prompt": {
          "en": "What is the strongest proof that your second-language port matches the original implementation?",
          "tr": "İkinci dile taşıdığın kodun özgün uygulamayla eşleştiğinin en güçlü kanıtı nedir?",
          "fa": "قوی‌ترین مدرک اینکه نسخهٔ زبان دوم با پیاده‌سازی اصلی یکسان است چیست؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "Both language runners execute the exact same shared fixture suite (including invalid cases) and pass",
              "tr": "Her iki dil çalıştırıcısının da geçersiz durumlar dahil aynı ortak fixture paketini çalıştırıp geçmesi",
              "fa": "اجرا و قبولی هر دو سرور اجرا روی دقیقاً همان مجموعهٔ fixture مشترک (شامل موارد نامعتبر)"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Both files have the same number of lines of code",
              "tr": "İki dosyanın satır sayısının eşit olması",
              "fa": "برابر بودن تعداد خط‌های کد دو فایل"
            }
          },
          {
            "optionId": "c",
            "label": {
              "en": "The second language compiles without running any tests",
              "tr": "İkinci dilin hiç test çalıştırmadan derlenmesi",
              "fa": "کامپایل شدن زبان دوم بدون اجرای هیچ آزمونی"
            }
          }
        ]
      }
    ],
    "answers": [
      {
        "questionId": "rc-port-capstone",
        "acceptedOptionId": "a",
        "points": 1,
        "remediationGuideId": "port-capstone-project-to-second-language",
        "reasoning": {
          "en": "Executing identical shared fixtures across both runtimes proves behavioral parity.",
          "tr": "Aynı ortak fixture’ların iki ortamda birden geçmesi davranış eşitliğini kanıtlar.",
          "fa": "اجرای واقعی آزمون‌های یکسان در هر دو محیط، هم‌ارزی رفتاری را اثبات می‌کند."
        }
      }
    ]
  },
} satisfies Partial<Record<LessonId, Assessment>>;

export const retrievalChecks: Partial<Record<LessonId, Assessment>> = checks;
