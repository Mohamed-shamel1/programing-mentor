# scripts/build_lesson21_data.py
# -*- coding: utf-8 -*-
"""
Lesson 2-1 Ministry Assessments Data (Pages 30-35)
Cryptographic Technologies & Authentication
Total: 40 questions (20 Essay + 20 MCQ)
"""

lesson21_questions = [
    # =========================================================================
    # First Period — Performance Tasks (Page 30)
    # =========================================================================
    {
        "id": "u2_l21_pt_p1_essay_1",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "performance_tasks",
        "assessmentTypeLabelAr": "المهام الأدائية",
        "assessmentTypeLabelEn": "Performance Tasks",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 1,
        "type": "essay",
        "sourcePage": "Page 30",
        "sourcePageAr": "صفحة 30",
        "questionEn": "Explain how HTTPS communications secure the connection, and what role does the TLS protocol play in this process?",
        "questionAr": "اشرح كيف يؤمّن بروتوكول HTTPS الاتصال، وما الدور الذي يلعبه بروتوكول TLS في هذه العملية؟",
        "actionVerb": "Explain",
        "actionVerbAr": "اشرح ووضّح الآلية والوظيفة",
        "keywords": ["HTTPS", "TLS Protocol", "Encryption", "Handshake", "Integrity", "Confidentiality"],
        "keywordsAr": ["بروتوكول HTTPS", "بروتوكول TLS", "التشفير", "المصافحة الأمانية", "سلامة البيانات", "سرية البيانات"],
        "suggestedModelAnswerEn": "HTTPS secures web communication by running the standard HTTP protocol inside an encrypted TLS (Transport Layer Security) session. The TLS protocol performs an initial handshake to verify server identity using a digital certificate, agrees on encryption keys, and encrypts all transmitted data, ensuring confidentiality, integrity, and protection against eavesdropping.",
        "suggestedModelAnswerAr": "يقوم HTTPS بتأمين الاتصال عبر تشغيل بروتوكول HTTP داخل نفق مشفر بواسطة بروتوكول TLS (أمان طبقة النقل). ويتمثل دور TLS في إجراء المصافحة (TLS Handshake) للتحقق من هوية الخادم عبر الشهادة الرقمية، ثم الاتفاق على مفاتيح التشفير وتشفير البيانات المتبادلة لضمان السرية وسلامة المحتوى من التنصت والتلاعب.",
        "conceptRef": "tls-handshake"
    },
    {
        "id": "u2_l21_pt_p1_essay_2",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "performance_tasks",
        "assessmentTypeLabelAr": "المهام الأدائية",
        "assessmentTypeLabelEn": "Performance Tasks",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 2,
        "type": "essay",
        "sourcePage": "Page 30",
        "sourcePageAr": "صفحة 30",
        "questionEn": "Distinguish between the roles of Symmetric cryptography and public-key cryptography during an HTTPS connection.",
        "questionAr": "ميز بين دوري التشفير المتناظر (Symmetric) والتشفير بالمفتاح العام (Public-key) أثناء اتصال HTTPS.",
        "actionVerb": "Distinguish / Compare",
        "actionVerbAr": "ميّز وقارن بين الأدوار التقنية",
        "keywords": ["Symmetric Cryptography", "Public-Key Cryptography", "Session Key", "Key Exchange", "Bulk Data Encryption"],
        "keywordsAr": ["التشفير المتناظر", "التشفير بالمفتاح العام", "مفتاح الجلسة", "تبادل المفاتيح", "تشفير البيانات الضخمة"],
        "suggestedModelAnswerEn": "Public-key (asymmetric) cryptography is used at the beginning of the HTTPS connection during the TLS handshake to authenticate the server and securely exchange secrets without transmitting shared keys in the open. Symmetric cryptography is then used to encrypt the actual bulk session data quickly and efficiently using a shared temporary session key.",
        "suggestedModelAnswerAr": "يُستخدم التشفير بالمفتاح العام (غير المتناظر) في بداية الاتصال أثناء مصافحة TLS للتحقق من هوية الخادم وتبادل الأسرار بأمان عبر قناة عامة. بينما يُستخدم التشفير المتناظر بعد ذلك لتشفير البيانات الفعلية للجلسة بسرعة وكفاءة عالية باستخدام مفتاح جلسة سري مشترك (Session Key).",
        "conceptRef": "symmetric-vs-asymmetric"
    },
    {
        "id": "u2_l21_pt_p1_mcq_1",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "performance_tasks",
        "assessmentTypeLabelAr": "المهام الأدائية",
        "assessmentTypeLabelEn": "Performance Tasks",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 3,
        "type": "mcq",
        "sourcePage": "Page 30",
        "sourcePageAr": "صفحة 30",
        "questionEn": "Which of the following technologies is primarily used to encrypt session data quickly and efficiently after the handshake and security agreement have been completed?",
        "questionAr": "أي من التقنيات التالية تُستخدم أساسًا لتشفير بيانات الجلسة بسرعة وكفاءة بعد إتمام المصافحة والاتفاق الأمني؟",
        "options": [
            {"id": "A", "textEn": "Public-key cryptography", "textAr": "التشفير بالمفتاح العام"},
            {"id": "B", "textEn": "Symmetric cryptography", "textAr": "التشفير المتناظر"},
            {"id": "C", "textEn": "Digital signature", "textAr": "التوقيع الرقمي"},
            {"id": "D", "textEn": "Digital certificate", "textAr": "الشهادة الرقمية"}
        ],
        "correctAnswer": "B",
        "explanationEn": "Symmetric cryptography uses a single shared session key for both encryption and decryption, making it mathematically fast and ideal for encrypting bulk data during an active session.",
        "explanationAr": "التشفير المتناظر يعتمد على مفتاح سري واحد مشترك للتشفير وفك التشفير، مما يجعله سريعًا للغاية ومثاليًا لتشفير كميات البيانات الكبيرة أثناء الجلسة، بينما التشفير غير المتناظر بطيء حسابيًا.",
        "distractorExplanationsAr": {
            "A": "التشفير بالمفتاح العام بطيء حسابيًا ويقتصر دوره على مرحلة تبادل المفاتيح في البداية.",
            "C": "التوقيع الرقمي يُستخدم للتحقق من سلامة البيانات وعدم إنكارها وليس لتشفير محتوى الجلسة.",
            "D": "الشهادة الرقمية تُستخدم لإثبات هوية الخادم وربطه بالمفتاح العام."
        },
        "conceptRef": "symmetric-vs-asymmetric"
    },
    {
        "id": "u2_l21_pt_p1_mcq_2",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "performance_tasks",
        "assessmentTypeLabelAr": "المهام الأدائية",
        "assessmentTypeLabelEn": "Performance Tasks",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 4,
        "type": "mcq",
        "sourcePage": "Page 30",
        "sourcePageAr": "صفحة 30",
        "questionEn": "What are the steps for establishing a secure connection and verifying the identity of the server and domain name through HTTPS called?",
        "questionAr": "ماذا تُسمى خطوات إنشاء اتصال آمن والتحقق من هوية الخادم واسم النطاق عبر HTTPS؟",
        "options": [
            {"id": "A", "textEn": "TLS handshake", "textAr": "مصافحة TLS"},
            {"id": "B", "textEn": "Digital signature", "textAr": "التوقيع الرقمي"},
            {"id": "C", "textEn": "Two-factor authentication", "textAr": "المصادقة الثنائية"},
            {"id": "D", "textEn": "Symmetric cryptography", "textAr": "التشفير المتناظر"}
        ],
        "correctAnswer": "A",
        "explanationEn": "The TLS handshake is the initial negotiation phase where client and server exchange greetings, verify the digital certificate, and establish shared session keys.",
        "explanationAr": "مصافحة TLS (TLS Handshake) هي بروتوكول التفاوض الأولي الذي يتم فيه تبادل التحيات والتحقق من صحة الشهادة الرقمية للخادم والاتفاق على خوارزميات ومفاتيح التشفير.",
        "distractorExplanationsAr": {
            "B": "التوقيع الرقمي تقنية إثبات مصدر وسلامة الرسالة وليست عملية تأسيس الاتصال بالكامل.",
            "C": "المصادقة الثنائية تتعلق بالتحقق من هوية المستخدم وليس الخادم واسم النطاق.",
            "D": "التشفير المتناظر هو أسلوب التشفير النهائي ولا يدير خطوات التفاوض."
        },
        "conceptRef": "tls-handshake"
    },

    # =========================================================================
    # First Period — Homework (Pages 30-31)
    # =========================================================================
    {
        "id": "u2_l21_hw_p1_essay_1",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "homework",
        "assessmentTypeLabelAr": "الواجب المنزلي",
        "assessmentTypeLabelEn": "Homework",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 1,
        "type": "essay",
        "sourcePage": "Page 30",
        "sourcePageAr": "صفحة 30",
        "questionEn": "What is meant by the term “Two-Factor Authentication (2FA),” and how does using a second independent factor reduce the risk of unauthorized access?",
        "questionAr": "ما المقصود بمصطلح \"المصادقة الثنائية (2FA)\"، وكيف يقلل استخدام عامل ثانٍ مستقل من خطر الوصول غير المصرح به؟",
        "actionVerb": "Define / Explain",
        "actionVerbAr": "عرّف ووضّح دور العامل المستقل",
        "keywords": ["Two-Factor Authentication (2FA)", "Independent Factors", "Knowledge", "Possession", "Stolen Password", "Defense"],
        "keywordsAr": ["المصادقة الثنائية 2FA", "عوامل مستقلة", "المعرفة", "الملكية", "كلمة المرور المسروقة", "الدفاع"],
        "suggestedModelAnswerEn": "Two-Factor Authentication (2FA) is a security process that requires users to provide two independent authentication factors from different categories (e.g., something you know like a password, and something you have like a smartphone OTP). Using a second independent factor dramatically reduces unauthorized access because even if an attacker steals the password, they cannot breach the account without physical access to the second factor.",
        "suggestedModelAnswerAr": "المصادقة الثنائية (2FA) هي نظام أمني يتطلب تقديم عاملي مصادقة مستقلين من فئتين مختلفتين (مثل شيء تعرفه: كلمة المرور، وشيء تملكه: رمز OTP على الهاتف). واستخدام عامل ثانٍ يقلل خطر الاختراق لأنه حتى لو نجح المخترق في سرقة كلمة المرور، فلن يتمكن من الدخول دون امتلاك العامل الثاني المستقل.",
        "conceptRef": "2fa-factors"
    },
    {
        "id": "u2_l21_hw_p1_essay_2",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "homework",
        "assessmentTypeLabelAr": "الواجب المنزلي",
        "assessmentTypeLabelEn": "Homework",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 2,
        "type": "essay",
        "sourcePage": "Page 30–31",
        "sourcePageAr": "صفحة 30–31",
        "questionEn": "State the main differences between Two-Factor Authentication (2FA) and Multi-Factor Authentication (MFA) in terms of the number and categories of factors used.",
        "questionAr": "اذكر الفروق الرئيسية بين المصادقة الثنائية (2FA) والمصادقة متعددة العوامل (MFA) من حيث عدد وفئات العوامل المستخدمة.",
        "actionVerb": "State / Compare",
        "actionVerbAr": "اذكر وقارن الفروق من حيث العدد والفئات",
        "keywords": ["2FA", "MFA", "Exactly Two Factors", "Two or More Factors", "Knowledge", "Possession", "Inherence (Biometrics)"],
        "keywordsAr": ["المصادقة الثنائية", "المصادقة المتعددة", "عاملان بالضبط", "عاملان أو أكثر", "المعرفة", "الملكية", "الصفات الحيوية (البيومترية)"],
        "suggestedModelAnswerEn": "2FA specifically requires exactly two independent factors from two distinct categories (e.g., knowledge + possession). MFA is a broader concept that requires two or more factors (which can be two, three, or more) across different categories: knowledge (passwords), possession (tokens/phones), and inherence (biometrics like fingerprints). Thus, all 2FA is MFA, but MFA can include three or more factors.",
        "suggestedModelAnswerAr": "المصادقة الثنائية (2FA) تتطلب تحديدًا عاملي مصادقة مستقلين من فئتين مختلفتين (مثل المعرفة + الملكية). أما المصادقة متعددة العوامل (MFA) فهي المفهوم الأعم وتشمل استخدام عاملين أو أكثر (اثنين أو ثلاثة أو أكثر) من فئات: المعرفة، الملكية، والسمات الحيوية (البيومترية)؛ فكل 2FA هي MFA ولكن العكس غير صحيح.",
        "conceptRef": "2fa-factors"
    },
    {
        "id": "u2_l21_hw_p1_mcq_1",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "homework",
        "assessmentTypeLabelAr": "الواجب المنزلي",
        "assessmentTypeLabelEn": "Homework",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 3,
        "type": "mcq",
        "sourcePage": "Page 31",
        "sourcePageAr": "صفحة 31",
        "questionEn": "Which of the following options represents two factors from two completely different categories (knowledge and possession) used in two-factor authentication for banking services?",
        "questionAr": "أي من الخيارات التالية يمثل عاملين من فئتين مختلفتين تمامًا (المعرفة والملكية) يُستخدمان في المصادقة الثنائية للخدمات المصرفية؟",
        "options": [
            {"id": "A", "textEn": "Password + a second text password", "textAr": "كلمة مرور + كلمة مرور نصية ثانية"},
            {"id": "B", "textEn": "Password + One-Time Password (OTP)", "textAr": "كلمة مرور + رمز لمرة واحدة (OTP)"},
            {"id": "C", "textEn": "Fingerprint + facial recognition", "textAr": "بصمة الإصبع + التعرف على الوجه"},
            {"id": "D", "textEn": "Paper ID card + username only", "textAr": "بطاقة هوية ورقية + اسم المستخدم فقط"}
        ],
        "correctAnswer": "B",
        "explanationEn": "A password belongs to the 'knowledge' category (something you know), while an OTP received on a mobile device belongs to the 'possession' category (something you have), fulfilling true 2FA requirements.",
        "explanationAr": "كلمة المرور تمثل فئة المعرفة (شيء تعرفه)، ورمز OTP على الهاتف يمثل فئة الملكية (شيء تملكه)، وهما فئتان مختلفتان تمامًا وهو الشرط الجوهري لـ 2FA.",
        "distractorExplanationsAr": {
            "A": "كلاهما ينتميان لنفس الفئة (المعرفة)، لذا لا يعتبران 2FA.",
            "C": "كلاهما ينتميان لنفس الفئة (السمات الحيوية/البيومترية).",
            "D": "اسم المستخدم ليس سرًا، وبطاقة الهوية الورقية لا تمنح مصادقة إلكترونية."
        },
        "conceptRef": "2fa-factors"
    },
    {
        "id": "u2_l21_hw_p1_mcq_2",
        "lessonId": "lesson-2-1",
        "lessonCode": "2-1",
        "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
        "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
        "assessmentType": "homework",
        "assessmentTypeLabelAr": "الواجب المنزلي",
        "assessmentTypeLabelEn": "Homework",
        "periodOrModel": "period_1",
        "periodOrModelLabelAr": "الفترة الأولى",
        "periodOrModelLabelEn": "First Period",
        "questionOrder": 4,
        "type": "mcq",
        "sourcePage": "Page 31",
        "sourcePageAr": "صفحة 31",
        "questionEn": "What is meant by the term Multi-Factor Authentication (MFA)?",
        "questionAr": "ما المقصود بمصطلح المصادقة متعددة العوامل (MFA)؟",
        "options": [
            {"id": "A", "textEn": "Using one very strong and highly complex password.", "textAr": "استخدام كلمة مرور واحدة قوية ومعقدة جدًا."},
            {"id": "B", "textEn": "Using two or more factors from different categories (knowledge, possession, and biometrics).", "textAr": "استخدام عاملين أو أكثر من فئات مختلفة (المعرفة، الملكية، والسمات الحيوية)."},
            {"id": "C", "textEn": "Relying exclusively on a fingerprint for login.", "textAr": "الاعتماد حصرًا على بصمة الإصبع لتسجيل الدخول."},
            {"id": "D", "textEn": "Using an email address together with a traditional password.", "textAr": "استخدام عنوان البريد الإلكتروني مع كلمة مرور تقليدية."}
        ],
        "correctAnswer": "B",
        "explanationEn": "MFA is the defense-in-depth authentication framework requiring two or more independent credentials across knowledge, possession, and inherence categories.",
        "explanationAr": "المصادقة متعددة العوامل (MFA) تعني إلزام المستخدم بتقديم عاملين أو أكثر ينتميان لفئات مختلفة (شيء تعرفه، شيء تملكه، شيء أنت عليه).",
        "distractorExplanationsAr": {
            "A": "كلمة المرور الواحدة مهما بلغت قوتها تظل عاملاً فرديًا (Single-Factor).",
            "C": "البصمة وحدها عامل أحادي بيومتري.",
            "D": "البريد الإلكتروني هو اسم المعرّف (ID) وليس عاملاً مستقلاً."
        },
        "conceptRef": "2fa-factors"
    }
]

print(f"Loaded {len(lesson21_questions)} sample questions for Lesson 2-1")
