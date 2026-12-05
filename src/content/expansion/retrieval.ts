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
          "fa": "کدام مورد جملهٔ «اجازه بده خوانندگان تبلت رزرو کنند» را به قاعده‌ای قابل بررسی تبدیل می‌کند؟"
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
          "fa": "چرا قاعدهٔ قبولی آزمون (score >= 60) باید مستقل از طراحی صفحه نوشته شود؟"
        },
        "options": [
          {
            "optionId": "a",
            "label": {
              "en": "So the same rule and test cases work in any language or interface",
              "tr": "Aynı kural ve test durumları her dilde ve arayüzde çalışabilsin diye",
              "fa": "تا همان قاعده و آزمون‌ها در هر زبان و رابطی قابل استفاده باشند"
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
              "fa": "تا نیازی به نوشتن آزمون برای قاعده نباشد"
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
          "tr": "\"Puan 100’ü geçemez\" gibi gizli bir varsayım şartnamede yazılmazsa ne olur?",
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
          "tr": "Sözleşme açık geçersiz girdi hatası istediğinde freeSeats = 0 ile freeSeats = -1 neden farklı ele alınır?",
          "fa": "وقتی قرارداد برای دادهٔ نامعتبر خطای صریح می‌خواهد، چرا freeSeats = 0 و freeSeats = -1 متفاوتند؟"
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
              "fa": "ثابت می‌کند همان قاعدهٔ مشخص تصمیم را عوض می‌کند"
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
              "fa": "نیاز به آزمودن قاعدهٔ دیگر را از بین می‌برد"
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
              "fa": "اولویت دقیق قواعد را اعلام و نمونهٔ هم‌پوشانی را ثبت می‌کنی"
            }
          },
          {
            "optionId": "b",
            "label": {
              "en": "Let each programming language choose whichever rule is easier",
              "tr": "Her dilin kolay olan kuralı seçmesine izin vermekle",
              "fa": "اجازه می‌دهی هر زبان برنامه‌نویسی قاعدهٔ ساده‌تر را انتخاب کند"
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
          "tr": "Bir şartnamenin belirsizlikten arındığının en açık göstergesi nedir?",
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
              "tr": "Şartnamenin en az beş sayfa olması",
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
          "tr": "Normal, sınır ve geçersiz durumlarda bağımsız fikir birliği şartnamenin net olduğunu gösterir.",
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
          "fa": "یک بررسی‌کننده حضور و غیاب می‌گوید: «برای دریافت گواهی، حضور باید دست‌کم ۸۰٪ باشد.» کدام شرط با این قانون مطابقت دارد؟"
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
          "fa": "یک بررسی‌کننده حضور و غیاب در صورت علامت‌دار بودن کارت دانشجو خروج را مسدود می‌کند. اگر isSuspended = false باشد، مقدار NOT isSuspended چیست؟"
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
} satisfies Partial<Record<LessonId, Assessment>>;

export const retrievalChecks: Partial<Record<LessonId, Assessment>> = checks;
