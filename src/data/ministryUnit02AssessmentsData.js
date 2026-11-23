/**
 * Ministry Official Assessments Data — Unit 2: Cybersecurity (الوحدة الثانية: الأمن السيبراني)
 * Source of Truth: docs/ministry_official_assessments_unit1_unit2.md (Pages 30–47)
 * Total Questions: 120 (60 Essay + 60 MCQ) across 21 official ministry assessment sets.
 *
 * Designed exclusively for Teacher Classroom Presentation Mode (عرض تفاعلي للحصة).
 * Contains verbatim English prompts, accurate Arabic translations, suggested model answers,
 * key answer points, and pedagogical explanations.
 */

export const MINISTRY_ASSESSMENTS_DATA = [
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
    "keywords": [
      "HTTPS",
      "TLS Protocol",
      "Handshake",
      "Encryption",
      "Integrity",
      "Confidentiality"
    ],
    "keywordsAr": [
      "بروتوكول HTTPS",
      "بروتوكول TLS",
      "المصافحة الأمانية",
      "التشفير",
      "سلامة البيانات",
      "سرية البيانات"
    ],
    "suggestedModelAnswerEn": "HTTPS secures web communication by running standard HTTP over an encrypted TLS channel. The TLS protocol conducts a handshake that verifies the server's identity using a digital certificate, establishes shared encryption keys, and encrypts all transmitted data to ensure confidentiality and integrity.",
    "suggestedModelAnswerAr": "يقوم HTTPS بتأمين الاتصال عبر تشغيل بروتوكول HTTP داخل نفق مشفر ببروتوكول TLS. ويتمثل دور بروتوكول TLS في إجراء المصافحة الأمانية (TLS Handshake) للتحقق من هوية الخادم عبر الشهادة الرقمية، والاتفاق على مفاتيح تشفير مؤقتة وتشفير البيانات لمنع التنصت أو التلاعب.",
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
    "questionAr": "ميز بين دوري التشفير المتناظر والتشفير بالمفتاح العام أثناء اتصال HTTPS.",
    "actionVerb": "Distinguish / Compare",
    "actionVerbAr": "ميّز وقارن بين الأدوار التقنية",
    "keywords": [
      "Symmetric Cryptography",
      "Public-Key Cryptography",
      "Session Key",
      "Key Exchange",
      "Bulk Data"
    ],
    "keywordsAr": [
      "التشفير المتناظر",
      "التشفير بالمفتاح العام",
      "مفتاح الجلسة",
      "تبادل المفاتيح",
      "البيانات الضخمة"
    ],
    "suggestedModelAnswerEn": "Public-key (asymmetric) cryptography is used during the initial TLS handshake to verify the server's identity and securely exchange shared secrets. Symmetric cryptography is then used to encrypt the actual bulk data during the session using a fast, shared session key.",
    "suggestedModelAnswerAr": "يُستخدم التشفير بالمفتاح العام (غير المتناظر) في البداية أثناء مصافحة TLS للتحقق من هوية الخادم وتبادل الأسرار بأمان. ثم يُستخدم التشفير المتناظر لتشفير البيانات الفعلية للجلسة بسرعة وكفاءة عالية باستخدام مفتاح جلسة سري مشترك.",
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
      {
        "id": "A",
        "textEn": "Public-key cryptography",
        "textAr": "التشفير بالمفتاح العام"
      },
      {
        "id": "B",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "C",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "D",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Symmetric cryptography uses a single shared secret key, making it computationally fast and ideal for encrypting high volumes of session data.",
    "explanationAr": "التشفير المتناظر يعتمد على مفتاح سري واحد مشترك للتشفير وفك التشفير، مما يجعله سريعًا ومثاليًا لنقل كميات البيانات الكبيرة أثناء الجلسة.",
    "distractorExplanationsAr": {
      "A": "التشفير بالمفتاح العام بطيء حسابيًا ويقتصر دوره على مرحلة تبادل المفاتيح في البداية.",
      "C": "التوقيع الرقمي يُستخدم لإثبات صحة ومصدر الرسالة وليس لتشفير الجلسة.",
      "D": "الشهادة الرقمية تثبت هوية الموقع وتربطه بمفتاحه العام."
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
      {
        "id": "A",
        "textEn": "TLS handshake",
        "textAr": "مصافحة TLS"
      },
      {
        "id": "B",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "C",
        "textEn": "Two-factor authentication",
        "textAr": "المصادقة الثنائية"
      },
      {
        "id": "D",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "The TLS handshake is the sequence of messages exchanged between browser and server to authenticate each other and negotiate encryption keys.",
    "explanationAr": "مصافحة TLS هي عملية التفاوض الأولية التي يتم من خلالها التحقق من الشهادة الرقمية للخادم والاتفاق على خوارزميات التشفير ومفتاح الجلسة.",
    "distractorExplanationsAr": {
      "B": "التوقيع الرقمي هو جزء من عملية المصادقة وليس خطوات التفاوض كاملة.",
      "C": "المصادقة الثنائية تتعلق بالمستخدم البشري وليس التحقق من الخادم واسم النطاق.",
      "D": "التشفير المتناظر هو نوع الخوارزمية المستخدمة لاحقًا."
    },
    "conceptRef": "tls-handshake"
  },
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
    "keywords": [
      "Two-Factor Authentication",
      "Independent Factors",
      "Knowledge",
      "Possession",
      "Password Theft"
    ],
    "keywordsAr": [
      "المصادقة الثنائية",
      "عوامل مستقلة",
      "المعرفة",
      "الملكية",
      "سرقة كلمة المرور"
    ],
    "suggestedModelAnswerEn": "Two-Factor Authentication (2FA) is a security mechanism requiring users to present two independent factors from different categories before gaining access. It reduces the risk of unauthorized access because a compromised password alone is insufficient; the attacker still needs the physical second factor (e.g., phone or security key).",
    "suggestedModelAnswerAr": "المصادقة الثنائية هي آلية أمنية تلزم المستخدم بتقديم عاملين مستقلين من فئتين مختلفتين لتأكيد هويته. وتقلل خطر الاختراق لأن سرقة كلمة المرور وحدها لا تتيح للمخترق الدخول دون حيازة العامل الثاني المادي (مثل هاتف الضحية).",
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
    "keywords": [
      "2FA",
      "MFA",
      "Exactly Two Factors",
      "Two or More Factors",
      "Knowledge",
      "Possession",
      "Biometrics"
    ],
    "keywordsAr": [
      "المصادقة الثنائية",
      "المصادقة المتعددة",
      "عاملان فقط",
      "عاملان أو أكثر",
      "المعرفة",
      "الملكية",
      "السمات الحيوية"
    ],
    "suggestedModelAnswerEn": "2FA strictly requires exactly two independent factors from two different categories (such as something you know and something you have). MFA is the broader umbrella that requires two or more factors (which can be three or more) across knowledge, possession, and biometric/inherence categories.",
    "suggestedModelAnswerAr": "المصادقة الثنائية (2FA) تتطلب تحديدًا عاملي مصادقة من فئتين مختلفتين (كالمعرفة والملكية). بينما المصادقة متعددة العوامل (MFA) تشمل استخدام عاملين أو أكثر (اثنين أو ثلاثة أو أكثر) عبر فئات المعرفة والملكية والسمات الحيوية.",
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
      {
        "id": "A",
        "textEn": "Password + a second text password",
        "textAr": "كلمة مرور + كلمة مرور نصية ثانية"
      },
      {
        "id": "B",
        "textEn": "Password + One-Time Password (OTP)",
        "textAr": "كلمة مرور + رمز لمرة واحدة (OTP)"
      },
      {
        "id": "C",
        "textEn": "Fingerprint + facial recognition",
        "textAr": "بصمة الإصبع + التعرف على الوجه"
      },
      {
        "id": "D",
        "textEn": "Paper ID card + username only",
        "textAr": "بطاقة هوية ورقية + اسم المستخدم فقط"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Password is a knowledge factor (something you know), and an OTP sent to a personal phone is a possession factor (something you have).",
    "explanationAr": "كلمة المرور من فئة المعرفة (شيء تعرفه)، ورمز OTP على الهاتف من فئة الملكية (شيء تملكه)، وبذلك يتحقق شرط الفئتين المستقلتين لـ 2FA.",
    "distractorExplanationsAr": {
      "A": "كلاهما ينتميان لنفس فئة المعرفة.",
      "C": "كلاهما ينتميان لنفس فئة السمات البيومترية.",
      "D": "اسم المستخدم ليس سرًا وبطاقة الهوية الورقية لا تقدم مصادقة رقمية مستقلة."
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
      {
        "id": "A",
        "textEn": "Using one very strong and highly complex password.",
        "textAr": "استخدام كلمة مرور واحدة قوية ومعقدة جدًا."
      },
      {
        "id": "B",
        "textEn": "Using two or more factors from different categories (knowledge, possession, and biometrics).",
        "textAr": "استخدام عاملين أو أكثر من فئات مختلفة (المعرفة، الملكية، والسمات الحيوية)."
      },
      {
        "id": "C",
        "textEn": "Relying exclusively on a fingerprint for login.",
        "textAr": "الاعتماد حصرًا على بصمة الإصبع لتسجيل الدخول."
      },
      {
        "id": "D",
        "textEn": "Using an email address together with a traditional password.",
        "textAr": "استخدام عنوان البريد الإلكتروني مع كلمة مرور تقليدية."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "MFA requires verification through two or more independent factor categories: knowledge, possession, and inherence.",
    "explanationAr": "المصادقة متعددة العوامل هي استخدام عاملين أو أكثر من فئات متنوعة (معرفة، ملكية، سمات بيومترية) للتحقق القاطع من هوية المستخدم.",
    "distractorExplanationsAr": {
      "A": "كلمة المرور الواحدة مهما بلغت صعوبتها هي مصادقة أحادية العامل.",
      "C": "البصمة وحدها عامل بيومتري مفرد.",
      "D": "اسم المستخدم أو البريد ليس عاملاً سرياً مستقلاً."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_pt_p2_essay_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 31",
    "sourcePageAr": "صفحة 31",
    "questionEn": "What is the primary role of a digital certificate and public-key mechanisms when establishing a secure TLS connection?",
    "questionAr": "ما هو الدور الأساسي للشهادة الرقمية وآليات المفتاح العام عند إنشاء اتصال TLS آمن؟",
    "actionVerb": "Explain / Describe",
    "actionVerbAr": "وضّح الدور الأساسي للشهادة والمفتاح العام",
    "keywords": [
      "Digital Certificate",
      "Public Key",
      "Certificate Authority (CA)",
      "Domain Verification",
      "Authentication"
    ],
    "keywordsAr": [
      "الشهادة الرقمية",
      "المفتاح العام",
      "هيئة الشهادات CA",
      "التحقق من النطاق",
      "المصادقة"
    ],
    "suggestedModelAnswerEn": "The digital certificate binds the server's public key to its verified domain name, issued by a trusted Certificate Authority (CA). When establishing TLS, the browser uses this certificate and public key to verify server authenticity and prevent man-in-the-middle attacks before agreeing on session keys.",
    "suggestedModelAnswerAr": "الدور الأساسي للشهادة الرقمية هو ربط المفتاح العام للخادم باسم نطاقه المعتمد، وتكون موقعة من هيئة شهادات موثوقة (CA). ويستخدمها المتصفح في بداية اتصال TLS للتأكد من هوية الخادم ومنع هجمات الوسيط (Man-in-the-Middle) قبل تبادل المفاتيح.",
    "conceptRef": "digital-certificate"
  },
  {
    "id": "u2_l21_pt_p2_essay_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 31",
    "sourcePageAr": "صفحة 31",
    "questionEn": "Briefly compare the function of a digital signature with the function of a digital certificate in security systems.",
    "questionAr": "قارن باختصار بين وظيفة التوقيع الرقمي ووظيفة الشهادة الرقمية في الأنظمة الأمنية.",
    "actionVerb": "Compare",
    "actionVerbAr": "قارن بين وظيفة التوقيع ووظيفة الشهادة",
    "keywords": [
      "Digital Signature",
      "Digital Certificate",
      "Identity Binding",
      "Integrity",
      "Authenticity",
      "Non-Repudiation"
    ],
    "keywordsAr": [
      "التوقيع الرقمي",
      "الشهادة الرقمية",
      "ربط الهوية",
      "سلامة المحتوى",
      "الموثوقية",
      "عدم الإنكار"
    ],
    "suggestedModelAnswerEn": "A digital certificate acts like an electronic passport that binds an entity's identity to its public key, verified by a CA. In contrast, a digital signature is a cryptographic proof applied to a specific document or transaction to verify its authenticity, detect tampering (integrity), and ensure non-repudiation.",
    "suggestedModelAnswerAr": "الشهادة الرقمية تشبه بطاقة الهوية الإلكترونية التي تربط هوية الجهة بمفتاحها العام وموقعة من جهة موثوقة. أما التوقيع الرقمي فهو بصمة تشفيرية تُطبق على رسالة أو مستند بعينه لإثبات مصدره وضمان عدم التلاعب به (Integrity) وعدم إنكار توقيعه (Non-Repudiation).",
    "conceptRef": "digital-signature"
  },
  {
    "id": "u2_l21_pt_p2_mcq_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 31",
    "sourcePageAr": "صفحة 31",
    "questionEn": "Which technology helps the browser verify the identity of the server and the certificate’s association with the domain name it is connecting to?",
    "questionAr": "أي تقنية تساعد المتصفح على التحقق من هوية الخادم وارتباط الشهادة باسم النطاق الذي يتصل به؟",
    "options": [
      {
        "id": "A",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "B",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "C",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      },
      {
        "id": "D",
        "textEn": "Two-factor authentication",
        "textAr": "المصادقة الثنائية"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "A digital certificate explicitly binds a website's domain name to the server's public key through a trusted Certificate Authority.",
    "explanationAr": "الشهادة الرقمية هي الوثيقة الرقمية الصادرة عن جهة موثوقة والتي تثبت للمتصفح أن الخادم يملك اسم النطاق والمفتاح العام المعلن عنه.",
    "distractorExplanationsAr": {
      "A": "التشفير المتناظر يُستخدم لحماية البيانات وليس للتحقق من هوية النطاق.",
      "B": "التوقيع الرقمي آلية رياضية تُستخدم داخل الشهادة ولكنه ليس الوثيقة الجامعة للبيانات والنطاق.",
      "D": "المصادقة الثنائية تخص المستخدم وليس هوية خادم الويب."
    },
    "conceptRef": "digital-certificate"
  },
  {
    "id": "u2_l21_pt_p2_mcq_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 31",
    "sourcePageAr": "صفحة 31",
    "questionEn": "Which of the following technologies detects tampering and impersonation and provides evidence supporting non-repudiation?",
    "questionAr": "أي من التقنيات التالية تكتشف التلاعب وانتحال الشخصية وتقدم دليلاً يدعم عدم الإنكار؟",
    "options": [
      {
        "id": "A",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "B",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "C",
        "textEn": "TLS handshake",
        "textAr": "مصافحة TLS"
      },
      {
        "id": "D",
        "textEn": "Two-factor authentication",
        "textAr": "المصادقة الثنائية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Digital signatures uniquely combine cryptographic hash functions with private-key signing to prove authenticity, detect tampering, and ensure non-repudiation.",
    "explanationAr": "التوقيع الرقمي هو التقنية الأمنية المتخصصة في كشف أي تعديل على الرسالة (سلامة البيانات)، وتأكيد هوية المرسل، ومنعه من إنكار إرسالها (Non-Repudiation).",
    "distractorExplanationsAr": {
      "A": "التشفير المتناظر يشارك نفس المفتاح مع الطرفين فلا يقدم دليلاً قاطعاً على من قام بإنشاء الرسالة (لا يدعم عدم الإنكار).",
      "C": "مصافحة TLS هي بروتوكول تأسيس الاتصال.",
      "D": "المصادقة الثنائية تثبت هوية المستخدم عند الدخول فقط."
    },
    "conceptRef": "digital-signature"
  },
  {
    "id": "u2_l21_hw_p2_essay_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Briefly explain how different security technologies (cryptography, certificates, and two-factor authentication) are combined when completing a purchase through an online shopping platform.",
    "questionAr": "اشرح باختصار كيف تتكامل التقنيات الأمنية المختلفة (التشفير، الشهادات، والمصادقة الثنائية) عند إتمام عملية شراء عبر منصة تسوق إلكتروني.",
    "actionVerb": "Explain / Synthesize",
    "actionVerbAr": "اشرح تكامل التقنيات في سيناريو عملي",
    "keywords": [
      "Online Shopping",
      "Digital Certificates",
      "TLS Encryption",
      "2FA",
      "Payment Verification"
    ],
    "keywordsAr": [
      "التسوق الإلكتروني",
      "الشهادة الرقمية",
      "تشفير TLS",
      "المصادقة الثنائية 2FA",
      "تأكيد الدفع"
    ],
    "suggestedModelAnswerEn": "During online shopping: 1) Digital certificates verify the real identity of the store's website. 2) TLS cryptography encrypts sensitive payment and credit card details in transit. 3) Two-factor authentication (such as an SMS or bank OTP) confirms the cardholder's authorization before completing the transaction.",
    "suggestedModelAnswerAr": "في التسوق الإلكتروني تتكامل التقنيات كالتالي: 1) الشهادة الرقمية تثبت للمشتري هوية المتجر الحقيقي وأمانه. 2) تشفير TLS يؤمن بيانات بطاقة الدفع والبيانات الشخصية أثناء إرسالها عبر الإنترنت. 3) المصادقة الثنائية (مثل رمز OTP البنكي) تؤكد أن صاحب البطاقة هو من يجري العملية شخصيًا.",
    "conceptRef": "combined-security"
  },
  {
    "id": "u2_l21_hw_p2_essay_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Why is relying on only one security technology not enough to protect online services and communications, and what is the practical benefit of using multiple layers of security?",
    "questionAr": "لماذا لا يكفي الاعتماد على تقنية أمنية واحدة لحماية الخدمات والاتصالات الإلكترونية، وما هي الفائدة العملية لاستخدام طبقات متعددة من الأمان؟",
    "actionVerb": "Explain / Analyze",
    "actionVerbAr": "علل قصور التقنية الواحدة ووضّح فائدة الطبقات",
    "keywords": [
      "Single Technology Limitation",
      "Layered Defense",
      "Vulnerability",
      "Defense in Depth",
      "Compensating Controls"
    ],
    "keywordsAr": [
      "قصور التقنية المفردة",
      "الدفاع بالطبقات",
      "الثغرات",
      "الدفاع في العمق",
      "الضوابط التعويضية"
    ],
    "suggestedModelAnswerEn": "No single technology covers all attack vectors. For example, TLS encrypts communication but cannot stop credential theft, while a strong password cannot protect unencrypted data in transit. Using multiple security layers (defense in depth) ensures that if one layer fails or is bypassed, subsequent layers continue to protect the system.",
    "suggestedModelAnswerAr": "لأنه لا توجد تقنية واحدة تحمي من كل أنواع الهجمات؛ فالتشفير مثلاً يحمي البيانات أثناء النقل لكنه لا يمنع سرقة حساب المستخدم إذا سُرق حسابه، والعكس صحيح. وتطبيق طبقات أمنية متعددة يضمن أنه إذا فشلت أو اختُرقت إحدى الطبقات، فإن الطبقات التالية تستمر في حماية المنظومة.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l21_hw_p2_mcq_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Which of the following technologies prevents third parties from reading the content of communication while data is being transmitted over the network?",
    "questionAr": "أي من التقنيات التالية تمنع أطرافًا خارجية من قراءة محتوى الاتصال أثناء انتقال البيانات عبر الشبكة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Encryption (using symmetric-key and public-key encryption)",
        "textAr": "التشفير (باستخدام المفتاح المتناظر والمفتاح العام)"
      },
      {
        "id": "B",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "C",
        "textEn": "Two-factor authentication (2FA)",
        "textAr": "المصادقة الثنائية (2FA)"
      },
      {
        "id": "D",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Encryption transforms plaintext into unreadable ciphertext, preventing eavesdroppers from understanding intercepted data during transmission.",
    "explanationAr": "التشفير هو التقنية التي تحول البيانات إلى نص مشفر غير مفهوم، مما يمنع أي طرف ثالث يتنصت على الشبكة من قراءة المحتوى الأصلي.",
    "distractorExplanationsAr": {
      "B": "التوقيع الرقمي يتحقق من السلامة والمصدر ولكنه لا يخفي محتوى الرسالة في حد ذاته.",
      "C": "المصادقة الثنائية تتحقق من هوية المستخدم فقط.",
      "D": "الشهادة الرقمية توثق هوية الخادم."
    },
    "conceptRef": "symmetric-vs-asymmetric"
  },
  {
    "id": "u2_l21_hw_p2_mcq_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Which of the following is an incorrect example of two-factor authentication because it relies on the same category of factor (knowledge)?",
    "questionAr": "أي مما يلي يُعد مثالاً خاطئاً على المصادقة الثنائية لأنه يعتمد على نفس فئة العامل (المعرفة)؟",
    "options": [
      {
        "id": "A",
        "textEn": "Password + a one-time password (OTP) sent to the phone",
        "textAr": "كلمة مرور + رمز لمرة واحدة (OTP) يُرسل إلى الهاتف"
      },
      {
        "id": "B",
        "textEn": "Password + fingerprint",
        "textAr": "كلمة مرور + بصمة الإصبع"
      },
      {
        "id": "C",
        "textEn": "Password + a second secret password",
        "textAr": "كلمة مرور + كلمة مرور سرية ثانية"
      },
      {
        "id": "D",
        "textEn": "Password + code from an authentication app",
        "textAr": "كلمة مرور + رمز من تطبيق مصادقة"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "Using two passwords represents two items from the exact same category (something you know), failing the definition of 2FA.",
    "explanationAr": "استخدام كلمتي مرور هو اعتماد على عاملين من نفس فئة 'المعرفة' (شيء تعرفه)، وهذا لا يحقق المصادقة الثنائية التي تشترط فئتين مختلفتين.",
    "distractorExplanationsAr": {
      "A": "مثال صحيح على 2FA (معرفة + ملكية الهاتف).",
      "B": "مثال صحيح على 2FA (معرفة + صفة بيومترية).",
      "D": "مثال صحيح على 2FA (معرفة + ملكية جهاز المصادقة)."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_ma_essay_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "A detailed explanation of how HTTPS connections utilize various techniques to secure the connection, from the initial handshake to the data exchange.",
    "questionAr": "شرح تفصيلي لكيفية استخدام اتصالات HTTPS لتقنيات متعددة لتأمين الاتصال، بدءًا من المصافحة الأولية وحتى تبادل البيانات.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح بالتفصيل مراحل التأمين والمصافحة",
    "keywords": [
      "HTTPS",
      "TLS Handshake",
      "Digital Certificate",
      "Public-Key Exchange",
      "Symmetric Session Key",
      "Data Transmission"
    ],
    "keywordsAr": [
      "بروتوكول HTTPS",
      "مصافحة TLS",
      "الشهادة الرقمية",
      "تبادل المفاتيح العامة",
      "مفتاح الجلسة المتناظر",
      "نقل البيانات"
    ],
    "suggestedModelAnswerEn": "An HTTPS connection secures communication in two main phases: 1) Initial TLS Handshake: The browser contacts the server, verifies its identity via its digital certificate and trusted CA, and uses asymmetric (public-key) cryptography to agree on a secret session key. 2) Data Exchange: Once agreed, both parties switch to symmetric cryptography using that shared session key to encrypt all transmitted HTTP data with maximum speed and confidentiality.",
    "suggestedModelAnswerAr": "يؤمن HTTPS الاتصال عبر مرحلتين: 1) مرحلة مصافحة TLS: يبدأ المتصفح بالاتصال بالخادم، ويتحقق من صحة شهادته الرقمية عبر هيئة الشهادات (CA)، ثم يستخدم التشفير غير المتناظر (بالمفتاح العام) للاتفاق على مفتاح سري مشترك. 2) مرحلة تبادل البيانات: يتم الانتقال للتشفير المتناظر باستخدام مفتاح الجلسة السري لتشفير كافة البيانات المنقولة بسرعة وأمان.",
    "conceptRef": "tls-handshake"
  },
  {
    "id": "u2_l21_wa_ma_essay_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Clearly distinguish between the roles of symmetric encryption and public-key encryption, explaining the reason each is used during the stages of an HTTPS connection.",
    "questionAr": "ميز بوضوح بين دوري التشفير المتناظر والتشفير بالمفتاح العام، مع توضيح سبب استخدام كل منهما خلال مراحل اتصال HTTPS.",
    "actionVerb": "Distinguish / Explain",
    "actionVerbAr": "ميّز مع التعليل لسبب استخدام كل منهما",
    "keywords": [
      "Symmetric Encryption",
      "Public-Key Encryption",
      "Computational Speed",
      "Key Distribution Problem",
      "Hybrid Architecture"
    ],
    "keywordsAr": [
      "التشفير المتناظر",
      "التشفير بالمفتاح العام",
      "السرعة الحسابية",
      "معضلة توزيع المفاتيح",
      "البنية الهجينة"
    ],
    "suggestedModelAnswerEn": "Public-key encryption solves the key exchange problem over open networks; it is used during the handshake to establish trust and transfer secrets without prior shared knowledge, but it is too slow for large data. Symmetric encryption is computationally very fast and is used to encrypt the actual payload data during the session using the agreed session key.",
    "suggestedModelAnswerAr": "التشفير بالمفتاح العام يحل معضلة تبادل المفاتيح عبر شبكة مفتوحة؛ لذا يُستخدم في بداية المصافحة لتأمين تبادل الأسرار وإثبات الهوية، لكنه بطيء حسابيًا. بينما التشفير المتناظر يتميز بسرعته الفائقة، ولذلك يُستخدم لتشفير البيانات الفعلية الضخمة أثناء الجلسة عبر مفتاح الجلسة المتفق عليه.",
    "conceptRef": "symmetric-vs-asymmetric"
  },
  {
    "id": "u2_l21_wa_ma_essay_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 32",
    "sourcePageAr": "صفحة 32",
    "questionEn": "Illustrate with a practical example how to use two-factor authentication when logging into social media accounts or banking services.",
    "questionAr": "وضّح بمثال عملي كيفية استخدام المصادقة الثنائية عند تسجيل الدخول إلى حسابات وسائل التواصل الاجتماعي أو الخدمات المصرفية.",
    "actionVerb": "Illustrate / Give Example",
    "actionVerbAr": "وضّح بمثال عملي تفصيلي",
    "keywords": [
      "Practical Example",
      "Banking Login",
      "Password (Knowledge)",
      "OTP Token (Possession)",
      "Unauthorized Access"
    ],
    "keywordsAr": [
      "مثال عملي",
      "تسجيل الدخول البنكي",
      "كلمة المرور (المعرفة)",
      "رمز OTP (الملكية)",
      "الوصول غير المصرح"
    ],
    "suggestedModelAnswerEn": "In online banking: 1) The user enters their username and secret password (Factor 1: Knowledge). 2) The bank server instantly sends a 6-digit One-Time Password (OTP) via SMS or authenticator app to the user's smartphone (Factor 2: Possession). 3) Access is granted only after correctly providing both factors, protecting the account even if the password was leaked.",
    "suggestedModelAnswerAr": "في الخدمات المصرفية مثلاً: 1) يُدخل المستخدم اسم حسابه وكلمة المرور السرية (العامل الأول: شيء يعرفه). 2) يرسل النظام فورًا رمز تحقق مؤقت (OTP) إلى هاتفه المحمول المسجل (العامل الثاني: شيء يملكه). 3) لا يُسمح بالدخول إلا بعد إدخال الرمزين معًا، مما يحمي الحساب حتى لو كُشفت كلمة المرور للمخترقين.",
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_ma_essay_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "Discuss the following statement: \"Secure online communication and services rely on a combination of encryption and authentication, rather than a single technology,\" explaining the role of each technology within this combination.",
    "questionAr": "ناقش العبارة التالية: \"تعتمد الاتصالات والخدمات الآمنة عبر الإنترنت على مزيج من التشفير والمصادقة بدلاً من تقنية واحدة\"، موضحًا دور كل تقنية ضمن هذا المزيج.",
    "actionVerb": "Discuss / Synthesize",
    "actionVerbAr": "ناقش العبارة مبيناً أدوار التقنيات المتكاملة",
    "keywords": [
      "Combination of Technologies",
      "Encryption (Confidentiality)",
      "Authentication (Identity)",
      "Digital Certificates",
      "2FA"
    ],
    "keywordsAr": [
      "تكامل التقنيات",
      "التشفير (السرية)",
      "المصادقة (إثبات الهوية)",
      "الشهادات الرقمية",
      "المصادقة الثنائية"
    ],
    "suggestedModelAnswerEn": "The statement is accurate because encryption and authentication address different security dimensions: Encryption (TLS) protects the confidentiality and integrity of data in transit so eavesdroppers cannot read it. Authentication (2FA and Digital Certificates) verifies that the user and server are genuinely who they claim to be. Neither alone is sufficient: encrypting communication to a fraudulent server is useless, and authenticating a user over an unencrypted channel exposes their data.",
    "suggestedModelAnswerAr": "العبارة صحيحة تمامًا؛ فالتشفير والمصادقة يكملان بعضهما: التشفير (بواسطة TLS) يحمي سرية البيانات وسلامتها أثناء مرورها في الشبكة، بينما المصادقة (عبر الشهادات الرقمية للمواقع و2FA للمستخدمين) تضمن التحقق القاطع من هوية الطرفين. وجود التشفير دون مصادقة قد يجعلك تتصل بمخترق بأمان، ووجود المصادقة دون تشفير يجعل بياناتك مكشوفة للتنصت.",
    "conceptRef": "combined-security"
  },
  {
    "id": "u2_l21_wa_ma_mcq_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "The HTTP protocol transmitted over a secure TLS connection, providing data confidentiality and integrity during transit, is known as:",
    "questionAr": "بروتوكول HTTP المنقول عبر اتصال TLS آمن، مما يوفر سرية البيانات وسلامتها أثناء النقل، يُعرف بـ:",
    "options": [
      {
        "id": "A",
        "textEn": "HTTPS",
        "textAr": "HTTPS"
      },
      {
        "id": "B",
        "textEn": "FTP",
        "textAr": "FTP"
      },
      {
        "id": "C",
        "textEn": "SMTP",
        "textAr": "SMTP"
      },
      {
        "id": "D",
        "textEn": "DNS",
        "textAr": "DNS"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "HTTPS (Hypertext Transfer Protocol Secure) is HTTP encapsulated in TLS encryption.",
    "explanationAr": "HTTPS هو النسخة الآمنة من بروتوكول HTTP التي تعمل فوق بروتوكول التشفير TLS لتوفير السرية والسلامة للبيانات.",
    "distractorExplanationsAr": {
      "B": "FTP بروتوكول نقل ملفات غير مشفر افتراضيًا.",
      "C": "SMTP بروتوكول إرسال البريد الإلكتروني.",
      "D": "DNS بروتوكول ترجمة أسماء النطاقات إلى عناوين IP."
    },
    "conceptRef": "tls-handshake"
  },
  {
    "id": "u2_l21_wa_ma_mcq_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "Using two independent factors from different categories to verify identity is known as:",
    "questionAr": "استخدام عاملين مستقلين من فئات مختلفة للتحقق من الهوية يُعرف بـ:",
    "options": [
      {
        "id": "A",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "B",
        "textEn": "Two-factor authentication",
        "textAr": "المصادقة الثنائية"
      },
      {
        "id": "C",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "D",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Two-factor authentication (2FA) is specifically the use of two independent credentials from distinct categories.",
    "explanationAr": "المصادقة الثنائية (2FA) هي المفهوم العلمي الدقيق للتحقق من هوية المستخدم باستخدام عاملين مستقلين من فئتين مختلفتين.",
    "distractorExplanationsAr": {
      "A": "التشفير المتناظر خوارزمية تشفير بيانات وليس آلية مصادقة مستخدم.",
      "C": "التوقيع الرقمي يثبت صحة الرسالة وعدم إنكارها.",
      "D": "الشهادة الرقمية تثبت هوية الخادم."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_ma_mcq_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "A technology that detects tampering and impersonation, and provides evidence supporting non-repudiation is:",
    "questionAr": "تقنية تكتشف التلاعب وانتحال الشخصية، وتوفر أدلة تدعم عدم الإنكار هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "B",
        "textEn": "public-key cryptography",
        "textAr": "التشفير بالمفتاح العام"
      },
      {
        "id": "C",
        "textEn": "TLS handshake",
        "textAr": "مصافحة TLS"
      },
      {
        "id": "D",
        "textEn": "cloud computing",
        "textAr": "الحوسبة السحابية"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Digital signatures provide non-repudiation and integrity verification by binding hash values to private keys.",
    "explanationAr": "التوقيع الرقمي هو التقنية التي تمنح ميزة 'عدم الإنكار' (Non-repudiation) وتكشف أي تلاعب بالرسالة.",
    "distractorExplanationsAr": {
      "B": "التشفير بالمفتاح العام هو الأساس الرياضي ولكن التطبيق الأمني المسؤول عن عدم الإنكار هو التوقيع الرقمي.",
      "C": "مصافحة TLS تفاوض أمني.",
      "D": "الحوسبة السحابية بيئة استضافة."
    },
    "conceptRef": "digital-signature"
  },
  {
    "id": "u2_l21_wa_ma_mcq_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "Which of the following options accurately represents the categories of multi-factor authentication (MFA)?",
    "questionAr": "أي من الخيارات التالية يمثل بدقة فئات المصادقة متعددة العوامل (MFA)؟",
    "options": [
      {
        "id": "A",
        "textEn": "Knowledge, possession, and biometric factors (something you know, something you have, something you are)",
        "textAr": "عوامل المعرفة والملكية والسمات الحيوية (شيء تعرفه، شيء تملكه، شيء أنت عليه)"
      },
      {
        "id": "B",
        "textEn": "Password, PIN code, and secret security questions",
        "textAr": "كلمة المرور، رمز PIN، والأسئلة الأمنية السرية"
      },
      {
        "id": "C",
        "textEn": "Symmetric encryption, public keys, and digital certificates",
        "textAr": "التشفير المتناظر، المفاتيح العامة، والشهادات الرقمية"
      },
      {
        "id": "D",
        "textEn": "Firewall, VPN, and antivirus programs",
        "textAr": "جدار الحماية، الشبكة الافتراضية، وبرامج مكافحة الفيروسات"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "The three standard authentication factor categories are: Knowledge (something you know), Possession (something you have), and Inherence (something you are).",
    "explanationAr": "فئات المصادقة الثلاث الرسمية والمعتمدة في المنهج هي: المعرفة (شيء تعرفه)، الملكية (شيء تملكه)، والصفات البيومترية (شيء أنت عليه).",
    "distractorExplanationsAr": {
      "B": "جميعها تندرج تحت فئة واحدة فقط وهي المعرفة.",
      "C": "هذه تقنيات تشفير ومصادقة بيانات وليست فئات مصادقة مستخدمين.",
      "D": "هذه أدوات أمن شبكات ودفاع في العمق."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_mb_essay_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "Explain the main steps that occur during the \"TLS handshake\" and how the browser verifies the digital certificate through the chain of trust with the Certificate Authority (CA).",
    "questionAr": "اشرح الخطوات الرئيسية التي تحدث أثناء \"مصافحة TLS\" وكيف يتحقق المتصفح من الشهادة الرقمية عبر سلسلة الثقة مع هيئة الشهادات (CA).",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح خطوات المصافحة وسلسلة الثقة بالتفصيل",
    "keywords": [
      "TLS Handshake",
      "Certificate Authority (CA)",
      "Chain of Trust",
      "Root Certificate",
      "Public Key",
      "Session Key"
    ],
    "keywordsAr": [
      "مصافحة TLS",
      "هيئة الشهادات CA",
      "سلسلة الثقة",
      "الشهادة الجذرية",
      "المفتاح العام",
      "مفتاح الجلسة"
    ],
    "suggestedModelAnswerEn": "During the TLS handshake: 1) Client Hello: Browser sends supported cipher suites. 2) Server Hello & Certificate: Server presents its digital certificate containing its public key. 3) Chain of Trust Verification: The browser checks the certificate's digital signature against pre-installed, trusted Root CAs; if the cryptographic chain is unbroken and domain matches, trust is confirmed. 4) Key Exchange: Client and server derive a temporary symmetric session key to encrypt all subsequent communication.",
    "suggestedModelAnswerAr": "أثناء مصافحة TLS: 1) يرسل المتصفح تحية Client Hello بالخوارزميات المدعومة. 2) يرد الخادم بـ Server Hello ويرسل شهادته الرقمية متضمنة مفتاحه العام. 3) يتحقق المتصفح من الشهادة عبر سلسلة الثقة بمطابقة توقيعها مع هيئات الشهادات الجذرية (Root CAs) الموثوقة والمثبتة مسبقًا في المتصفح. 4) بعد التحقق، يتفق الطرفان على مفتاح جلسة سري متناظر لتشفير البيانات.",
    "conceptRef": "tls-handshake"
  },
  {
    "id": "u2_l21_wa_mb_essay_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 33",
    "sourcePageAr": "صفحة 33",
    "questionEn": "Illustrate why using public-key encryption for all exchanged data is slow, and how the TLS protocol solves this by using a symmetric \"session key.\"",
    "questionAr": "وضّح لماذا يُعتبر استخدام التشفير بالمفتاح العام لجميع البيانات المتبادلة بطيئًا، وكيف يحل بروتوكول TLS ذلك باستخدام \"مفتاح جلسة\" متناظر.",
    "actionVerb": "Illustrate / Explain",
    "actionVerbAr": "وضّح البطء الحسابي وحل مفتاح الجلسة",
    "keywords": [
      "Computational Overhead",
      "Public-Key Slowness",
      "Complex Math",
      "Symmetric Session Key",
      "Performance Optimization"
    ],
    "keywordsAr": [
      "العبء الحسابي",
      "بطء المفتاح العام",
      "معادلات معقدة",
      "مفتاح الجلسة المتناظر",
      "تحسين الأداء"
    ],
    "suggestedModelAnswerEn": "Public-key cryptography involves heavy mathematical calculations (such as prime factorization and modular exponentiation with very large numbers), making it too computationally intensive and slow for encrypting large volumes of traffic. TLS solves this by using public-key cryptography only briefly during the handshake to exchange secrets, and then switching to a lightweight, fast symmetric 'session key' to encrypt the actual stream of data.",
    "suggestedModelAnswerAr": "التشفير بالمفتاح العام يعتمد على عمليات رياضية معقدة جدًا (مثل الأعداد الأولية الضخمة)، مما يستهلك طاقة معالجة هائلة ويجعل نقل البيانات بطيئًا جدًا. ويحل بروتوكول TLS هذه المشكلة بحل هجين؛ حيث يستخدم المفتاح العام لفترة وجيزة جدًا في المصافحة للاتفاق على 'مفتاح جلسة' سري، ثم يُستخدم هذا المفتاح في التشفير المتناظر السريع لتشفير تدفق البيانات بالكامل.",
    "conceptRef": "symmetric-vs-asymmetric"
  },
  {
    "id": "u2_l21_wa_mb_essay_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Compare the different categories of authentication factors (knowledge, possession, and inherence), providing one example for each category.",
    "questionAr": "قارن بين فئات عوامل المصادقة المختلفة (المعرفة، الملكية، والسمات الحيوية)، مع تقديم مثال واحد لكل فئة.",
    "actionVerb": "Compare / Exemplify",
    "actionVerbAr": "قارن بين الفئات الثلاث مع ذكر مثال لكل منها",
    "keywords": [
      "Knowledge (Password)",
      "Possession (Smartphone / OTP)",
      "Inherence (Fingerprint / Face)",
      "MFA Categories"
    ],
    "keywordsAr": [
      "المعرفة (كلمة المرور)",
      "الملكية (الهاتف / رمز OTP)",
      "السمات الحيوية (البصمة / الوجه)",
      "فئات المصادقة"
    ],
    "suggestedModelAnswerEn": "The three authentication factor categories are: 1) Knowledge (something you know): information only the user remembers; Example: Secret Password or PIN. 2) Possession (something you have): a physical object the user owns; Example: Smartphone receiving OTP codes or Smart Card. 3) Inherence (something you are): unique biological or behavioral traits; Example: Fingerprint or Facial recognition.",
    "suggestedModelAnswerAr": "المقارنة بين فئات عوامل المصادقة: 1) المعرفة (شيء تعرفه): معلومات يختزنها عقل المستخدم؛ مثال: كلمة المرور السرية أو رقم PIN. 2) الملكية (شيء تملكه): غرض مادي يحوزه المستخدم؛ مثال: الهاتف الذكي لتلقي رمز OTP أو البطاقة الذكية. 3) السمات الحيوية/البيومترية (شيء أنت عليه): خصائص جسدية فريدة للشخص؛ مثال: بصمة الإصبع أو مسح الوجه.",
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_mb_essay_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Explain how using a second, independent factor (such as an authentication app or an SMS code) helps prevent unauthorized access even if the user's password is stolen.",
    "questionAr": "اشرح كيف يساعد استخدام عامل ثانٍ مستقل (مثل تطبيق المصادقة أو رمز SMS) في منع الوصول غير المصرح به حتى لو سُرقت كلمة مرور المستخدم.",
    "actionVerb": "Explain",
    "actionVerbAr": "اشرح آلية الحماية عند سرقة كلمة المرور",
    "keywords": [
      "Stolen Password",
      "Independent Factor",
      "Physical Device",
      "Phishing Resilience",
      "Barrier"
    ],
    "keywordsAr": [
      "كلمة المرور المسروقة",
      "العامل المستقل",
      "الجهاز المادي",
      "مقاومة التصيد",
      "حاجز الحماية"
    ],
    "suggestedModelAnswerEn": "When an attacker steals a password (through phishing, data breaches, or guessing), they only possess the 'knowledge' factor. Because the authentication policy mandates a second, independent factor (possession of the user's physical phone generating a dynamic OTP), the attacker cannot log in. Without physical access to the device or real-time code, the breach attempt is successfully blocked.",
    "suggestedModelAnswerAr": "عندما يسرق المخترق كلمة المرور (عبر التصيد الاحتيالي أو تسريب قواعد البيانات)، فإنه يمتلك فقط عامل 'المعرفة'. وبما أن النظام يشترط عاملاً ثانيًا مستقلاً وهو 'ملكية' الهاتف المادي الذي يولد رمز OTP مؤقتًا، فإن المخترق يعجز عن الدخول؛ فامتلاك كلمة المرور بمفردها لم يعد كافيًا لاختراق الحساب دون حيازة الهاتف الفعلي للمستخدم.",
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_mb_mcq_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "A pair of linked keys consisting of a public key and a private key used in encryption is:",
    "questionAr": "زوج من المفاتيح المترابطة يتكون من مفتاح عام ومفتاح خاص يُستخدم في التشفير هو:",
    "options": [
      {
        "id": "A",
        "textEn": "Public-key encryption (Asymmetric cryptography)",
        "textAr": "التشفير بالمفتاح العام (التشفير غير المتناظر)"
      },
      {
        "id": "B",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "C",
        "textEn": "Quantum Qubit",
        "textAr": "الكيوبت الكمي"
      },
      {
        "id": "D",
        "textEn": "Classical Bit",
        "textAr": "البت التقليدي"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Asymmetric cryptography fundamentally relies on a mathematically linked key pair: a public key for encryption and a private key for decryption.",
    "explanationAr": "التشفير غير المتناظر (بالمفتاح العام) يعتمد رياضيًا على زوج من المفاتيح المترابطة: مفتاح عام متاح للجميع للتشفير، ومفتاح خاص سري بحوزة المالك فقط لفك التشفير.",
    "distractorExplanationsAr": {
      "B": "التشفير المتناظر يستخدم مفتاحاً وحيداً مشتركاً للعمليتين.",
      "C": "الكيوبت وحدة معلومات في الحوسبة الكمية.",
      "D": "البت وحدة معلومات تقليدية (0 أو 1)."
    },
    "conceptRef": "symmetric-vs-asymmetric"
  },
  {
    "id": "u2_l21_wa_mb_mcq_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "A service or system that helps the browser verify the server's identity and the certificate's association with the domain name is:",
    "questionAr": "خدمة أو نظام يساعد المتصفح على التحقق من هوية الخادم وارتباط الشهادة باسم النطاق هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "B",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      },
      {
        "id": "C",
        "textEn": "Symmetric cryptography",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "D",
        "textEn": "Two-factor authentication",
        "textAr": "المصادقة الثنائية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "A digital certificate issues identity attestation binding domain names to verified server public keys.",
    "explanationAr": "الشهادة الرقمية هي الوثيقة الصادرة عن جهات موثوقة للتحقق من هوية الخادم والتأكد من تطابق اسم النطاق مع صاحب الموقع.",
    "distractorExplanationsAr": {
      "A": "التوقيع الرقمي آلية توقيع مستندات.",
      "C": "التشفير المتناظر تشفير بيانات.",
      "D": "المصادقة الثنائية لمصادقة المستخدم."
    },
    "conceptRef": "digital-certificate"
  },
  {
    "id": "u2_l21_wa_mb_mcq_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Which of the following options is a valid example of the 'possession' factor in two-factor authentication?",
    "questionAr": "أي من الخيارات التالية يُعد مثالاً صحيحاً على عامل 'الملكية' في المصادقة الثنائية؟",
    "options": [
      {
        "id": "A",
        "textEn": "Knowing a secret security question",
        "textAr": "معرفة إجابة سؤال أمني سري"
      },
      {
        "id": "B",
        "textEn": "A one-time password (OTP) sent to the phone or smart card",
        "textAr": "رمز لمرة واحدة (OTP) يُرسل إلى الهاتف أو بطاقة ذكية"
      },
      {
        "id": "C",
        "textEn": "User fingerprint",
        "textAr": "بصمة إصبع المستخدم"
      },
      {
        "id": "D",
        "textEn": "Facial recognition scan",
        "textAr": "مسح التعرف على الوجه"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "An OTP received on a mobile device or a physical smart card demonstrates possession of a physical asset.",
    "explanationAr": "تلقي رمز OTP على الهاتف الذكي أو حيازة بطاقة ذكية يمثل امتلاك شيء مادي (الملكية)، بينما السؤال معرفة، والبصمة والوجه سمات بيومترية.",
    "distractorExplanationsAr": {
      "A": "المعرفة (شيء تعرفه).",
      "C": "السمات الحيوية (شيء أنت عليه).",
      "D": "السمات الحيوية (شيء أنت عليه)."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l21_wa_mb_mcq_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Security technology configurations in online stores ensure the protection of customer data through:",
    "questionAr": "تضمن تكوينات التقنيات الأمنية في المتاجر الإلكترونية حماية بيانات العملاء من خلال:",
    "options": [
      {
        "id": "A",
        "textEn": "Relying exclusively on a single strong password without encryption",
        "textAr": "الاعتماد حصرًا على كلمة مرور قوية واحدة بدون تشفير"
      },
      {
        "id": "B",
        "textEn": "Combining encryption, digital certificates, and two-factor authentication",
        "textAr": "الدمج بين التشفير، والشهادات الرقمية، والمصادقة الثنائية"
      },
      {
        "id": "C",
        "textEn": "Disabling TLS protocols to maximize data transmission speed",
        "textAr": "تعطيل بروتوكولات TLS لتسريع نقل البيانات"
      },
      {
        "id": "D",
        "textEn": "Using unencrypted HTTP for transmitting credit card information",
        "textAr": "استخدام بروتوكول HTTP غير المشفر لنقل بيانات بطاقات الائتمان"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Comprehensive e-commerce security requires layered defense: certificates verify store legitimacy, TLS encrypts card numbers, and 2FA protects user accounts.",
    "explanationAr": "تأمين المتاجر الإلكترونية يتطلب حتمًا تكامل التشفير (لحماية البيانات أثناء النقل)، والشهادات الرقمية (لإثبات هوية المتجر)، والمصادقة الثنائية (لتأكيد هوية المشتري).",
    "distractorExplanationsAr": {
      "A": "كلمة المرور وحدها دون تشفير تترك البيانات عرضة للتنصت.",
      "C": "تعطيل TLS يدمر سرية الاتصال تمامًا.",
      "D": "استخدام HTTP غير المشفر كارثة أمنية خطيرة تعرض البطاقات للسرقة."
    },
    "conceptRef": "combined-security"
  },
  {
    "id": "u2_l21_wa_mc_essay_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Explain in detail how digital certificates and the chain of trust enable the browser to verify the identity of the server and the domain name when connecting to a website.",
    "questionAr": "اشرح بالتفصيل كيف تمكّن الشهادات الرقمية وسلسلة الثقة المتصفح من التحقق من هوية الخادم واسم النطاق عند الاتصال بموقع ويب.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح بالتفصيل دور الشهادات وسلسلة الثقة",
    "keywords": [
      "Digital Certificate",
      "Chain of Trust",
      "Certificate Authority (CA)",
      "Root CA",
      "Domain Matching",
      "Signature Verification"
    ],
    "keywordsAr": [
      "الشهادة الرقمية",
      "سلسلة الثقة",
      "هيئة الشهادات CA",
      "هيئة الشهادات الجذرية",
      "مطابقة النطاق",
      "التحقق من التوقيع"
    ],
    "suggestedModelAnswerEn": "When connecting, the server sends its digital certificate containing its domain name, public key, and CA signature. The browser verifies that: 1) The certificate domain matches the requested URL. 2) The certificate was signed by an intermediate CA, which in turn leads up to a trusted Root CA pre-installed in the browser. If all cryptographic signatures in this 'chain of trust' are valid and unexpired, the server's identity is authenticated.",
    "suggestedModelAnswerAr": "عند الاتصال، يرسل الخادم شهادته الرقمية التي تضم اسم نطاقه ومفتاحه العام وتوقيع هيئة الشهادات (CA). يتحقق المتصفح من: 1) تطابق اسم النطاق في الشهادة مع الموقع المطلوب. 2) صحة التوقيع الرقمي للهيئة المصدرة، ويتتبع التوقيعات تصاعديًا عبر 'سلسلة الثقة' حتى يصل إلى شهادة جذرية (Root CA) موثوقة ومخزنة مسبقًا في المتصفح. فإذا كانت السلسلة سليمة وغير منتهية، تُعتمد هوية الخادم.",
    "conceptRef": "digital-certificate"
  },
  {
    "id": "u2_l21_wa_mc_essay_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 34",
    "sourcePageAr": "صفحة 34",
    "questionEn": "Briefly discuss the digital signature, outlining its characteristics and explaining how it achieves integrity, authenticity, and non-repudiation.",
    "questionAr": "ناقش باختصار التوقيع الرقمي، موضحًا خصائصه وكيف يحقق سلامة البيانات، والموثوقية، وعدم الإنكار.",
    "actionVerb": "Discuss / Explain",
    "actionVerbAr": "ناقش خصائص التوقيع الرقمي ومبادئه الأمنية الثلاثة",
    "keywords": [
      "Digital Signature",
      "Integrity",
      "Authenticity",
      "Non-Repudiation",
      "Private Key",
      "Hash Function"
    ],
    "keywordsAr": [
      "التوقيع الرقمي",
      "سلامة البيانات",
      "الموثوقية",
      "عدم الإنكار",
      "المفتاح الخاص",
      "دالة التجزئة (الهاش)"
    ],
    "suggestedModelAnswerEn": "A digital signature is created by hashing document data and encrypting the hash with the sender's private key. It achieves three core goals: 1) Authenticity: proving the document genuinely originated from the private key owner. 2) Integrity: any modification of the document alters the hash, immediately exposing tampering. 3) Non-repudiation: because only the sender holds the private key, they cannot legitimately deny signing the transaction.",
    "suggestedModelAnswerAr": "يتم إنشاء التوقيع الرقمي بحساب قيمة الهاش (Hash) للمستند ثم تشفيرها بالمفتاح الخاص للمرسل. ويحقق ثلاثة أهداف أمنية جوهرية: 1) الموثوقية (Authenticity): إثبات أن الرسالة صادرة حقيقةً من صاحب المفتاح الخاص. 2) سلامة البيانات (Integrity): أي تعديل في محتوى الرسالة يغير قيمة الهاش فورًا ويكشف التلاعب. 3) عدم الإنكار (Non-repudiation): لا يمكن للمرسل إنكار توقيع الرسالة لأن المفتاح الخاص لا يملكه غيره.",
    "conceptRef": "digital-signature"
  },
  {
    "id": "u2_l21_wa_mc_essay_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "What are the security benefits of combining multiple security technologies such as encryption, digital certificates, and two-factor authentication when performing banking transactions?",
    "questionAr": "ما هي الفوائد الأمنية للجمع بين تقنيات أمنية متعددة مثل التشفير والشهادات الرقمية والمصادقة الثنائية عند إجراء المعاملات المصرفية؟",
    "actionVerb": "Explain / Analyze",
    "actionVerbAr": "بيّن الفوائد الأمنية لتكامل التقنيات في البنوك",
    "keywords": [
      "Banking Transactions",
      "End-to-End Security",
      "Defense in Depth",
      "Spoofing Prevention",
      "Session Secrecy",
      "Identity Proof"
    ],
    "keywordsAr": [
      "المعاملات المصرفية",
      "الأمان الشامل",
      "الدفاع في العمق",
      "منع التزييف",
      "سرية الجلسة",
      "إثبات الهوية"
    ],
    "suggestedModelAnswerEn": "Combining these technologies creates multi-layered protection for banking: 1) Digital certificates prevent DNS spoofing and phishing by confirming the bank's true server identity. 2) Strong TLS encryption prevents financial espionage and packet sniffing of account numbers. 3) Two-factor authentication (2FA) stops account takeovers from compromised passwords by requiring physical token confirmation. Together, they eliminate single points of security failure.",
    "suggestedModelAnswerAr": "الدمج بين هذه التقنيات يحقق دفاعًا متكاملاً في العمليات البنكية: 1) الشهادات الرقمية تحمي العميل من المواقع المزيفة والاحتيال بإثبات هوية البنك الحقيقي. 2) التشفير القوي يمنع التنصت وسرقة أرقام الحسابات والبطاقات أثناء انتقالها. 3) المصادقة الثنائية تمنع اختراق الحساب في حال تسربت كلمة المرور بإلزام إدخال رمز مؤقت من هاتف العميل؛ مما يقضي على نقاط الضعف الفردية.",
    "conceptRef": "combined-security"
  },
  {
    "id": "u2_l21_wa_mc_essay_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "Feel free to discuss why advanced security measures such as TLS and two-factor authentication alone cannot guarantee that the content sent or website is 100% trustworthy, and give an example.",
    "questionAr": "ناقش بحرية لماذا لا تضمن التدابير الأمنية المتقدمة مثل TLS والمصادقة الثنائية وحدها أن المحتوى المرسل أو موقع الويب موثوق بنسبة 100%، واذكر مثالاً.",
    "actionVerb": "Discuss / Critical Thinking",
    "actionVerbAr": "ناقش فخ الأمان المطلق واذكر مثالاً واقعياً",
    "keywords": [
      "100% Security Myth",
      "Phishing with Valid SSL",
      "Social Engineering",
      "Malicious Content",
      "TLS Encrypts Transport Not Intent"
    ],
    "keywordsAr": [
      "وهم الأمان المطلق 100%",
      "التصيد بشهادة SSL صالحة",
      "الهندسة الاجتماعية",
      "محتوى خبيث",
      "TLS يشفر المسار لا النوايا"
    ],
    "suggestedModelAnswerEn": "TLS and 2FA secure the transmission channel and user login, but they cannot evaluate the truthfulness or intent of the website content. An attacker can legally purchase a valid domain and obtain a genuine free TLS certificate (showing the green padlock) to host a fraudulent phishing site or distribute malware. Thus, transport encryption guarantees safe delivery to the destination, but not that the destination itself is safe.",
    "suggestedModelAnswerAr": "بروتوكول TLS والمصادقة الثنائية يؤمنان قناة الاتصال وعملية الدخول، لكنهما لا يحكمان على صدق أو نزاهة محتوى الموقع نفسه. فالمخترق يمكنه بسهولة حجز نطاق مشابه والحصول على شهادة TLS رقمية مجانية وصالحة (فيظهر قفل الأمان الأخضر)، ومع ذلك يكون الموقع موقع تصيد احتيالي لسرقة أموال الضحايا. فالقفل الآمن يعني أن الاتصال مشفر، ولكنه لا يعني أبدًا أن صاحب الموقع أمين بنسبة 100%.",
    "conceptRef": "security-traps"
  },
  {
    "id": "u2_l21_wa_mc_mcq_1",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "The steps for establishing a secure connection and agreeing on shared secrets between the browser and the server are called:",
    "questionAr": "خطوات إنشاء اتصال آمن والاتفاق على الأسرار المشتركة بين المتصفح والخادم تُسمى:",
    "options": [
      {
        "id": "A",
        "textEn": "TLS handshake",
        "textAr": "مصافحة TLS"
      },
      {
        "id": "B",
        "textEn": "Digital signature",
        "textAr": "التوقيع الرقمي"
      },
      {
        "id": "C",
        "textEn": "Firewall filtering",
        "textAr": "تصفية جدار الحماية"
      },
      {
        "id": "D",
        "textEn": "Zero Trust Access",
        "textAr": "وصول انعدام الثقة"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "The TLS handshake is specifically the negotiation protocol through which keys and parameters are established.",
    "explanationAr": "مصافحة TLS هي البروتوكول المسؤول عن بدء الاتصال الآمن والاتفاق على المفاتيح السرية المشتركة.",
    "distractorExplanationsAr": {
      "B": "التوقيع الرقمي جزء تشفيري وليس عملية التفاوض.",
      "C": "تصفية جدار الحماية فحص حزم على الشبكة.",
      "D": "وصول انعدام الثقة مبدأ أمني معماري."
    },
    "conceptRef": "tls-handshake"
  },
  {
    "id": "u2_l21_wa_mc_mcq_2",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "A technology that binds the public key to the entity that owns it and is verified through a Certificate Authority (CA) is:",
    "questionAr": "تقنية تربط المفتاح العام بالجهة المالكة له ويتم التحقق منها عبر هيئة الشهادات (CA) هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Symmetric encryption",
        "textAr": "التشفير المتناظر"
      },
      {
        "id": "B",
        "textEn": "Digital certificate",
        "textAr": "الشهادة الرقمية"
      },
      {
        "id": "C",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية"
      },
      {
        "id": "D",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Digital certificates bind identities to public keys under CA digital signatures.",
    "explanationAr": "الشهادة الرقمية هي التقنية التي تربط المفتاح العام بهوية مالكه وتصدرها وتوقعها هيئة شهادات معتمدة (CA).",
    "distractorExplanationsAr": {
      "A": "التشفير المتناظر لا يستخدم مفتاحاً عاماً.",
      "C": "الـ VPN نفق اتصال آمن.",
      "D": "الـ DMZ بنية تقسيم شبكات."
    },
    "conceptRef": "digital-certificate"
  },
  {
    "id": "u2_l21_wa_mc_mcq_3",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "Why is relying on only one security technology insufficient to protect services?",
    "questionAr": "لماذا يُعد الاعتماد على تقنية أمنية واحدة فقط غير كافٍ لحماية الخدمات؟",
    "options": [
      {
        "id": "A",
        "textEn": "Because using multiple technologies is cheaper to deploy",
        "textAr": "لأن استخدام تقنيات متعددة أقل تكلفة في التطبيق"
      },
      {
        "id": "B",
        "textEn": "Because single technologies have specific limitations and attackers exploit any unprotected gap",
        "textAr": "لأن التقنيات المفردة لها ثغرات وقصور محدد، والمهاجمون يستغلون أي فجوة غير محمية"
      },
      {
        "id": "C",
        "textEn": "Because security technologies cannot function independently without errors",
        "textAr": "لأن التقنيات الأمنية لا يمكنها العمل بشكل منفرد دون أخطاء"
      },
      {
        "id": "D",
        "textEn": "Because international regulations prohibit using single technologies",
        "textAr": "لأن اللوائح الدولية تحظر استخدام تقنية واحدة"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Each security tool covers a specific layer; relying on one leaves other attack surfaces completely exposed to threats.",
    "explanationAr": "كل تقنية أمنية تعالج جانبًا محددًا (مثل التشفير لنقل البيانات، و2FA لمنع سرقة الحسابات)؛ والاعتماد على تقنية واحدة يترك فجوات أمنية يسهل على المهاجمين النفاذ منها.",
    "distractorExplanationsAr": {
      "A": "الطبقات المتعددة تتطلب عادة تكلفة وجهدًا أكبر ولكنها ضرورية للأمان.",
      "C": "التقنيات تعمل منفردة بكفاءة في مجالها لكنها لا تغطي كل التهديدات.",
      "D": "ليست المسألة حظرًا قانونيًا بل منطقًا علميًا هندسيًا لحماية الأنظمة."
    },
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l21_wa_mc_mcq_4",
    "lessonId": "lesson-2-1",
    "lessonCode": "2-1",
    "lessonTitleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
    "lessonTitleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 35",
    "sourcePageAr": "صفحة 35",
    "questionEn": "Which of the following is considered a valid combination for two-factor authentication (2FA)?",
    "questionAr": "أي مما يلي يُعتبر مزيجًا صالحًا للمصادقة الثنائية (2FA)؟",
    "options": [
      {
        "id": "A",
        "textEn": "Password + PIN code",
        "textAr": "كلمة مرور + رمز PIN"
      },
      {
        "id": "B",
        "textEn": "Password + OTP code sent to smartphone",
        "textAr": "كلمة مرور + رمز OTP يُرسل للهاتف الذكي"
      },
      {
        "id": "C",
        "textEn": "Fingerprint scan + facial recognition",
        "textAr": "مسح بصمة الإصبع + التعرف على الوجه"
      },
      {
        "id": "D",
        "textEn": "Username + email address",
        "textAr": "اسم المستخدم + عنوان البريد الإلكتروني"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Password (knowledge) combined with a mobile OTP (possession) constitutes two distinct, independent factor categories.",
    "explanationAr": "كلمة المرور (فئة المعرفة) ورمز OTP على الهاتف (فئة الملكية) يمثلان فئتين مستقلتين تمامًا، وهو ما يحقق شروط المصادقة الثنائية 2FA بنجاح.",
    "distractorExplanationsAr": {
      "A": "كلاهما فئة معرفة.",
      "C": "كلاهما فئة سمات بيومترية.",
      "D": "كلاهما معرّفات عامة وليسا عاملي أمان سريين."
    },
    "conceptRef": "2fa-factors"
  },
  {
    "id": "u2_l22_pt_p1_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 36",
    "sourcePageAr": "صفحة 36",
    "questionEn": "Explain what is meant by the concept of “defense in depth” in network security, and why it is considered one of the best strategies for protecting internal networks?",
    "questionAr": "اشرح ما المقصود بمفهوم \"الدفاع في العمق\" في أمان الشبكة، ولماذا يُعتبر من أفضل الاستراتيجيات لحماية الشبكات الداخلية؟",
    "actionVerb": "Explain",
    "actionVerbAr": "اشرح المفهوم وعلل أهميته الاستراتيجية",
    "keywords": [
      "Defense in Depth",
      "Multiple Layers",
      "Redundancy",
      "Single Point of Failure",
      "Resilience"
    ],
    "keywordsAr": [
      "الدفاع في العمق",
      "طبقات متعددة",
      "الحماية المتكررة",
      "نقطة الفشل الفردية",
      "المرونة الأمنية"
    ],
    "suggestedModelAnswerEn": "Defense in depth is a security strategy that employs multiple layers of defensive controls throughout an IT infrastructure. It is considered one of the best strategies because it eliminates single points of failure: if an attacker breaches the outer layer (such as the firewall), subsequent layers (like VPNs, DMZ segmentation, and endpoint protection) continue to halt or delay the intrusion and protect core assets.",
    "suggestedModelAnswerAr": "الدفاع في العمق (Defense in Depth) هو استراتيجية أمنية تقوم على تطبيق طبقات دفاعية متعددة ومتتالية لحماية الشبكة. وتُعد الأفضل لأنها تلغي الاعتماد على نقطة حماية واحدة؛ فإذا نجح المهاجم في اختراق الطبقة الخارجية (كجدار الحماية)، تصدت له الطبقات التالية (كالـ VPN، والمنطقة المعزولة DMZ، وحماية الأجهزة الطرفية)، مما يمنعه من الوصول للبيانات الحساسة.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_pt_p1_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 36",
    "sourcePageAr": "صفحة 36",
    "questionEn": "Explain the primary role of a (firewall) in network security, and give an example of how it can be used to protect a company’s network.",
    "questionAr": "اشرح الدور الأساسي لجدار الحماية (Firewall) في أمان الشبكة، واذكر مثالاً على كيفية استخدامه لحماية شبكة شركة.",
    "actionVerb": "Explain / Give Example",
    "actionVerbAr": "اشرح الدور التقني واذكر مثالاً واقعياً",
    "keywords": [
      "Firewall",
      "Traffic Monitoring",
      "Security Rules",
      "Allow / Block",
      "Port Blocking Example"
    ],
    "keywordsAr": [
      "جدار الحماية",
      "مراقبة حركة المرور",
      "القواعد الأمنية",
      "السماح / الحظر",
      "مثال حظر المنافذ"
    ],
    "suggestedModelAnswerEn": "A firewall acts as a protective barrier at network entry points that inspects incoming and outgoing network traffic, allowing or blocking data packets according to predefined security rules. Example: A company firewall can be configured to allow web traffic on port 443 (HTTPS) while blocking all incoming unauthorized remote desktop requests (port 3389) or database queries from the Internet.",
    "suggestedModelAnswerAr": "جدار الحماية (Firewall) هو نظام أمني يوضع عند مدخل الشبكة لمراقبة وتصفية حركة البيانات الصادرة والواردة، والسماح لها أو حظرها بناءً على قواعد أمنية مسبقة. مثال: يمكن ضبط جدار الحماية للشركة ليسمح فقط بمرور تصفح الويب الآمن (عبر المنفذ 443)، بينما يحظر تمامًا أي محاولات خارجية للاتصال المباشر بقواعد البيانات أو منافذ التحكم عن بُعد.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_pt_p1_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 36",
    "sourcePageAr": "صفحة 36",
    "questionEn": "Which of the following is the most accurate definition of “defense in depth” in network security?",
    "questionAr": "أي من الخيارات التالية يُعد التعريف الأدق لـ \"الدفاع في العمق\" في أمان الشبكة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Using multiple layers of security defenses to protect networks and assets.",
        "textAr": "استخدام طبقات متعددة من الدفاعات الأمنية لحماية الشبكات والأصول."
      },
      {
        "id": "B",
        "textEn": "Relying entirely on a single super-fast firewall.",
        "textAr": "الاعتماد كليًا على جدار حماية واحد فائق السرعة."
      },
      {
        "id": "C",
        "textEn": "Isolating all computers completely from the Internet without connections.",
        "textAr": "عزل جميع أجهزة الكمبيوتر تمامًا عن الإنترنت بدون اتصالات."
      },
      {
        "id": "D",
        "textEn": "Using only antivirus software on user devices.",
        "textAr": "استخدام برنامج مكافحة فيروسات فقط على أجهزة المستخدمين."
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Defense in depth coordinates defenses across multiple layers (entry points, transit, segmentation, endpoints).",
    "explanationAr": "الدفاع في العمق هو استراتيجية توظيف طبقات حماية متتابعة ومنسقة لحماية الأصول والشبكة من مختلف الجهات.",
    "distractorExplanationsAr": {
      "B": "الاعتماد على جهاز واحد يناقض مفهوم الدفاع في العمق.",
      "C": "قطع الاتصال ليس حلاً تقنياً للشبكات العاملة.",
      "D": "مضاد الفيروسات يمثل طبقة واحدة فقط (الأجهزة الطرفية)."
    },
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_pt_p1_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 36",
    "sourcePageAr": "صفحة 36",
    "questionEn": "What is the term used for a system or program that monitors network traffic and allows or blocks it according to specific security rules?",
    "questionAr": "ما هو المصطلح المستخدم لنظام أو برنامج يراقب حركة مرور الشبكة ويسمح بها أو يحظرها وفقًا لقواعد أمنية محددة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية (Firewall)"
      },
      {
        "id": "B",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "C",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "D",
        "textEn": "Zero Trust Architecture",
        "textAr": "بنية انعدام الثقة (Zero Trust)"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "A firewall filters packets based on configured policy rules to allow or block traffic.",
    "explanationAr": "جدار الحماية (Firewall) هو الأداة التقنية المخصصة لمراقبة تدفق الحزم الشبكية وتطبيق قواعد الحظر والسماح.",
    "distractorExplanationsAr": {
      "B": "الـ DMZ منطقة شبكية عازلة للخوادم.",
      "C": "الـ VPN نفق مشفر للاتصال عن بعد.",
      "D": "Zero Trust هو نموذج أمني ومنهجية فكرية."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_hw_p1_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 36–37",
    "sourcePageAr": "صفحة 36–37",
    "questionEn": "What is meant by the term “Virtual Private Network (VPN)”? Mention two of its main uses.",
    "questionAr": "ما المقصود بمصطلح \"الشبكة الخاصة الافتراضية (VPN)\"؟ اذكر اثنين من استخداماتها الرئيسية.",
    "actionVerb": "Define / Mention",
    "actionVerbAr": "عرّف واذكر استخدامين رئيسيين",
    "keywords": [
      "Virtual Private Network (VPN)",
      "Encrypted Logical Tunnel",
      "Public Network",
      "Remote Work",
      "Public Wi-Fi Protection"
    ],
    "keywordsAr": [
      "الشبكة الخاصة الافتراضية VPN",
      "نفق منطقي مشفر",
      "شبكة عامة",
      "العمل عن بُعد",
      "حماية الواي فاي العام"
    ],
    "suggestedModelAnswerEn": "A Virtual Private Network (VPN) is an encrypted logical connection created over a public network (like the Internet) to securely transmit data as if devices were on a private network. Two main uses: 1) Secure remote work: allowing employees to securely access company internal files from home. 2) Public Wi-Fi protection: encrypting traffic over untrusted public networks to prevent eavesdropping.",
    "suggestedModelAnswerAr": "الشبكة الخاصة الافتراضية (VPN) هي اتصال منطقي مشفر يتم إنشاؤه عبر شبكة عامة (كالإنترنت) لنقل البيانات بأمان كما لو كانت الأجهزة متصلة بشبكة خاصة مغلقة. واستخدامان رئيسيان لها: 1) تمكين الموظفين من العمل عن بُعد والوصول لخوادم الشركة الداخلية بأمان. 2) حماية الاتصال وتشفيره عند استخدام شبكات Wi-Fi العامة غير الموثوقة لمنع التجسس.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_hw_p1_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 37",
    "sourcePageAr": "صفحة 37",
    "questionEn": "Why is placing a public web server in a “Demilitarized Zone (DMZ)” more secure than placing it directly within an organization’s internal network?",
    "questionAr": "لماذا يُعتبر وضع خادم ويب عام في \"منطقة منزوعة السلاح (DMZ)\" أكثر أمانًا من وضعه مباشرة داخل الشبكة الداخلية للمؤسسة؟",
    "actionVerb": "Explain / Analyze",
    "actionVerbAr": "علل أفضلية وضع خادم الويب في DMZ",
    "keywords": [
      "DMZ",
      "Isolation",
      "Buffer Zone",
      "Lateral Movement",
      "Database Protection"
    ],
    "keywordsAr": [
      "المنطقة المعزولة DMZ",
      "العزل",
      "منطقة عازلة",
      "الحركة الجانبية للاختراق",
      "حماية قواعد البيانات"
    ],
    "suggestedModelAnswerEn": "Public web servers are constantly exposed to external Internet threats. Placing the server in a DMZ isolates it from the internal network; if the web server is hacked, the internal firewall prevents the attacker from directly accessing internal databases, workstations, and sensitive infrastructure.",
    "suggestedModelAnswerAr": "خوادم الويب العامة معرضة باستمرار لهجمات واختراقات خارجية من الإنترنت. ووضعها في منطقة DMZ يعزلها في شبكة فرعية منفصلة؛ فإذا تعرض خادم الويب للاختراق، يمنع جدار الحماية الداخلي المهاجم من الانتقال للشبكة الداخلية أو الوصول المباشر لقواعد البيانات والأنظمة الحساسة.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_hw_p1_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 37",
    "sourcePageAr": "صفحة 37",
    "questionEn": "What is the term that refers to a private connection or logical private network created over a public network such as the Internet?",
    "questionAr": "ما هو المصطلح الذي يشير إلى اتصال خاص أو شبكة خاصة منطقية يتم إنشاؤها عبر شبكة عامة مثل الإنترنت؟",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      },
      {
        "id": "B",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "C",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "D",
        "textEn": "Digital Certificate",
        "textAr": "الشهادة الرقمية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "A VPN provides a logical encrypted tunnel across untrusted public media like the Internet.",
    "explanationAr": "الشبكة الخاصة الافتراضية (VPN) هي القناة المنطقية المشفرة التي تنشأ فوق شبكة عامة كالإنترنت لتأمين الاتصال.",
    "distractorExplanationsAr": {
      "A": "جدار الحماية يراقب ويصفي الحزم.",
      "C": "الـ DMZ منطقة خوادم معزولة.",
      "D": "الشهادة الرقمية إثبات هوية إلكتروني."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_hw_p1_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 37",
    "sourcePageAr": "صفحة 37",
    "questionEn": "Which of the following represents the most appropriate and common use of a Virtual Private Network (VPN)?",
    "questionAr": "أي مما يلي يمثل الاستخدام الأنسب والأكثر شيوعًا للشبكة الخاصة الافتراضية (VPN)؟",
    "options": [
      {
        "id": "A",
        "textEn": "Eliminating viruses from computer hard drives permanently.",
        "textAr": "إزالة الفيروسات من الأقراص الصلبة بشكل دائم."
      },
      {
        "id": "B",
        "textEn": "Connecting employees remotely to the company network or connecting branch offices securely.",
        "textAr": "ربط الموظفين عن بُعد بشبكة الشركة أو ربط الفروع بأمان."
      },
      {
        "id": "C",
        "textEn": "Accelerating public Internet download speeds without encryption.",
        "textAr": "تسريع التنزيل من الإنترنت بدون تشفير."
      },
      {
        "id": "D",
        "textEn": "Translating domain names into IP addresses.",
        "textAr": "ترجمة أسماء النطاقات إلى عناوين IP."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "VPNs are primarily used by enterprises to provide remote access for off-site workers and securely link distributed corporate sites.",
    "explanationAr": "الاستخدام الأبرز والأكثر شيوعًا للـ VPN هو تمكين الموظفين البعيدين من الدخول الآمن لشبكة العمل وربط فروع الشركة المشتركة بأمان.",
    "distractorExplanationsAr": {
      "A": "وظيفة برامج مكافحة الفيروسات (Antivirus).",
      "C": "الـ VPN يشفر البيانات ولا يهدف لتسريع التحميل.",
      "D": "وظيفة خوادم الـ DNS."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_pt_p2_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 37–38",
    "sourcePageAr": "صفحة 37–38",
    "questionEn": "Explain what is meant by a “Demilitarized Zone (DMZ)” in network designs, and how it protects internal infrastructure components.",
    "questionAr": "اشرح ما المقصود بـ \"المنطقة منزوعة السلاح (DMZ)\" في تصميمات الشبكات، وكيف تحمي مكونات البنية التحتية الداخلية.",
    "actionVerb": "Explain",
    "actionVerbAr": "اشرح مفهوم المنطقة المعزولة ودورها الحمائي",
    "keywords": [
      "Demilitarized Zone (DMZ)",
      "Network Subnet",
      "Buffer Zone",
      "Internal Infrastructure",
      "Compromise Containment"
    ],
    "keywordsAr": [
      "المنطقة المعزولة DMZ",
      "شبكة فرعية",
      "منطقة عازلة",
      "البنية التحتية الداخلية",
      "احتواء الاختراق"
    ],
    "suggestedModelAnswerEn": "A Demilitarized Zone (DMZ) is a separate network subnet acting as a buffer between the untrusted external Internet and the private internal network. It houses public-facing servers (web, mail). It protects internal infrastructure by enforcing strict firewall rules between the DMZ and the internal LAN, preventing any breached public server from directly attacking internal databases or servers.",
    "suggestedModelAnswerAr": "المنطقة منزوعة السلاح (DMZ) هي شبكة فرعية معزولة تعمل كمنطقة عازلة بين الإنترنت الخارجي والشبكة الداخلية الخاصة. يُوضع فيها الخوادم المتاحة للجمهور (كالويب والبريد). وتحمي البنية التحتية بفضل جدار حماية داخلي يمنع الخادم في الـ DMZ من فتح اتصالات غير مصرح بها نحو الشبكة الداخلية وقواعد بياناتها الحساسة في حال اختراقه.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_pt_p2_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 38",
    "sourcePageAr": "صفحة 38",
    "questionEn": "Briefly compare traditional security and the “Zero Trust Approach” in terms of how they treat users within the internal network.",
    "questionAr": "قارن باختصار بين الأمان التقليدي و\"نهج انعدام الثقة (Zero Trust)\" من حيث كيفية التعامل مع المستخدمين داخل الشبكة الداخلية.",
    "actionVerb": "Compare",
    "actionVerbAr": "قارن بين معاملة المستخدمين في النموذجين",
    "keywords": [
      "Traditional Security Perimeter",
      "Implicit Trust",
      "Zero Trust Approach",
      "Never Trust Always Verify",
      "Continuous Authentication"
    ],
    "keywordsAr": [
      "المحيط الأمني التقليدي",
      "الثقة الضمنية",
      "نهج انعدام الثقة",
      "لا تثق أبدًا وتحقق دائمًا",
      "المصادقة المستمرة"
    ],
    "suggestedModelAnswerEn": "Traditional security assumes implicit trust for anyone inside the network perimeter ('trust everything inside, threat is outside'). In contrast, the Zero Trust Approach operates on the principle of 'never trust, always verify': it grants no automatic trust simply because a user is inside the physical or logical network; every access request is continuously authenticated, authorized, and validated.",
    "suggestedModelAnswerAr": "الأمان التقليدي يمنح ثقة ضمنية وتلقائية لأي مستخدم أو جهاز بمجرد تواجده داخل محيط الشبكة الداخلية ('الداخل آمن والخارج خطر'). أما نهج انعدام الثقة (Zero Trust) فيقوم على مبدأ 'لا تثق أبدًا، وتحقق دائمًا'؛ فلا يمنح أي ثقة تلقائية للمتواجدين بالداخل، بل يخضع كل طلب وصول للتحقق المستمر وتدقيق الهوية والصلاحيات وسياق الجهاز.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_pt_p2_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 38",
    "sourcePageAr": "صفحة 38",
    "questionEn": "What is meant by the term “Demilitarized Zone (DMZ)” in a network security architecture?",
    "questionAr": "ما المقصود بمصطلح \"المنطقة منزوعة السلاح (DMZ)\" في بنية أمان الشبكة؟",
    "options": [
      {
        "id": "A",
        "textEn": "A fully open public network that allows attackers to access sensitive databases.",
        "textAr": "شبكة عامة مفتوحة بالكامل تتيح للمهاجمين الوصول لقواعد البيانات الحساسة."
      },
      {
        "id": "B",
        "textEn": "A zone where servers exposed to the external network are placed separately from the organization’s internal network.",
        "textAr": "منطقة تُوضع فيها الخوادم المعرضة للشبكة الخارجية بشكل منفصل عن الشبكة الداخلية."
      },
      {
        "id": "C",
        "textEn": "Malicious software that monitors network traffic and automatically modifies firewall rules.",
        "textAr": "برمجية خبيثة تراقب الشبكة وتعدل قواعد جدار الحماية تلقائيًا."
      },
      {
        "id": "D",
        "textEn": "An encrypted virtual private link that connects different branches over the public Internet.",
        "textAr": "رابط خاص افتراضي مشفر يربط الفروع عبر الإنترنت العام."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "A DMZ buffers and segments public-facing servers from protected internal corporate networks.",
    "explanationAr": "المنطقة المعزولة (DMZ) هي المنطقة التي تعزل خوادم الويب العامة عن الأجهزة وقواعد البيانات الداخلية الحساسة للمؤسسة.",
    "distractorExplanationsAr": {
      "A": "الـ DMZ هدفها الأمان وليس فتح الشبكة للمهاجمين.",
      "C": "هذا تعريف للبرمجيات الخبيثة التخريبية.",
      "D": "هذا تعريف الشبكة الخاصة الافتراضية VPN."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_pt_p2_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 38",
    "sourcePageAr": "صفحة 38",
    "questionEn": "What is the fundamental assumption of the “Zero Trust Approach” when securing an organization’s resources?",
    "questionAr": "ما هو الافتراض الأساسي لـ \"نهج انعدام الثقة (Zero Trust)\" عند تأمين موارد المؤسسة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Automatically considering every device or user inside the organization’s network to be completely trusted.",
        "textAr": "اعتبار كل جهاز أو مستخدم داخل شبكة المؤسسة موثوقًا به تلقائيًا وبشكل كامل."
      },
      {
        "id": "B",
        "textEn": "Never automatically trust any user or device, whether inside or outside the network, and continuously verify every request.",
        "textAr": "عدم الوثوق تلقائيًا بأي مستخدم أو جهاز سواء كان داخل الشبكة أو خارجها، والتحقق المستمر من كل طلب."
      },
      {
        "id": "C",
        "textEn": "Disabling firewalls and relying solely on employee honesty.",
        "textAr": "تعطيل جدران الحماية والاعتماد فقط على أمانة الموظفين."
      },
      {
        "id": "D",
        "textEn": "Allowing all remote devices to access internal databases without passwords.",
        "textAr": "السماح لجميع الأجهزة البعيدة بالوصول لقواعد البيانات بدون كلمات مرور."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Zero Trust fundamentally rejects perimeter-based trust, enforcing strict, continuous identity and context verification.",
    "explanationAr": "المبدأ الجوهري لـ Zero Trust هو رفض الثقة التلقائية العمياء والتحقق الصارم والمستمر من كل معاملة ومستخدم وجهاز.",
    "distractorExplanationsAr": {
      "A": "هذا فرض نموذج المحيط الأمني القديم المعيب.",
      "C": "تعطيل الجدران يتنافى مع مبادئ الأمن السيبراني.",
      "D": "السماح بالوصول دون مصادقة ثغرة مدمرة."
    },
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_hw_p2_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 38–39",
    "sourcePageAr": "صفحة 38–39",
    "questionEn": "Explain how security assumptions about the traditional “security perimeter” have changed in modern work environments that rely on cloud computing and remote work.",
    "questionAr": "اشرح كيف تغيرت الافتراضات الأمنية حول \"المحيط الأمني\" التقليدي في بيئات العمل الحديثة التي تعتمد على الحوسبة السحابية والعمل عن بُعد.",
    "actionVerb": "Explain / Analyze",
    "actionVerbAr": "اشرح تراجع فرضيات المحيط الأمني التقليدي",
    "keywords": [
      "Security Perimeter Decline",
      "Cloud Computing",
      "Remote Work",
      "Dispersed Assets",
      "Dissolved Boundary"
    ],
    "keywordsAr": [
      "تراجع المحيط الأمني",
      "الحوسبة السحابية",
      "العمل عن بُعد",
      "تشتت الأصول",
      "تلاشي الحدود التقليدية"
    ],
    "suggestedModelAnswerEn": "Traditionally, the security perimeter assumed all enterprise assets and employees resided inside a well-defined physical office boundary protected by an outer firewall. In modern environments with cloud services and remote workers accessing systems from anywhere, data and devices no longer sit behind a single physical wall. This borderless environment made the traditional perimeter obsolete, driving the shift toward Zero Trust.",
    "suggestedModelAnswerAr": "كان المحيط الأمني التقليدي يفترض أن جميع أجهزة الموظفين وبيانات الشركة موجودة داخل مقر مادي محدد تحميه جدران نارية خارجية. ولكن مع انتشار السحابة والعمل عن بُعد من المنازل، أصبحت البيانات والمستخدمون خارج مقر الشركة؛ فتلاشت تلك الحدود المادية، ولم يعد مجرد التواجد على الشبكة دليلاً على الأمان، مما فرض الانتقال لنموذج انعدام الثقة.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_hw_p2_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 39",
    "sourcePageAr": "صفحة 39",
    "questionEn": "Give examples of the four security measures associated with the layers of defense in depth, starting from the network entry point down to the endpoints.",
    "questionAr": "اذكر أمثلة على التدابير الأمنية الأربعة المرتبطة بطبقات الدفاع في العمق، بدءًا من نقطة دخول الشبكة وحتى الأجهزة الطرفية.",
    "actionVerb": "Give Examples / List",
    "actionVerbAr": "اذكر أمثلة التدابير المرتبطة بالطبقات الأربع بالترتيب",
    "keywords": [
      "Layer 1: Entry Point (Firewall)",
      "Layer 2: Communication Path (VPN)",
      "Layer 3: Server Placement (DMZ)",
      "Layer 4: Endpoints (Antivirus & Updates)"
    ],
    "keywordsAr": [
      "الطبقة 1: نقطة الدخول (جدار الحماية)",
      "الطبقة 2: مسار الاتصال (VPN)",
      "الطبقة 3: موقع الخوادم (DMZ)",
      "الطبقة 4: الأجهزة الطرفية (مضاد الفيروسات والتحديثات)"
    ],
    "suggestedModelAnswerEn": "The four defense-in-depth measures in sequential order: 1) Network Entry Point: Deploying Firewalls to filter traffic. 2) Communication Path: Implementing VPNs to encrypt data in transit over public networks. 3) Server Placement: Configuring a Demilitarized Zone (DMZ) to isolate public web servers. 4) Endpoints / Peripheral Devices: Installing Antivirus software and keeping operating system security patches updated.",
    "suggestedModelAnswerAr": "التدابير الأمنية الأربعة لطبقات الدفاع في العمق بالترتيب: 1) نقطة دخول الشبكة: تثبيت جدار الحماية (Firewall) لتصفية الحزم. 2) مسار الاتصال: استخدام الشبكة الخاصة الافتراضية (VPN) لتشفير قنوات الاتصال. 3) موقع الخوادم: إنشاء المنطقة منزوعة السلاح (DMZ) لعزل الخوادم العامة. 4) الأجهزة الطرفية: تثبيت برامج مكافحة الفيروسات وتحديث أنظمة التشغيل دوريًا.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_hw_p2_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 39",
    "sourcePageAr": "صفحة 39",
    "questionEn": "What concept describes the traditional boundary that assumes everything inside an organization’s network is secure and everything outside it is a threat?",
    "questionAr": "ما المفهوم الذي يصف الحد التقليدي الذي يفترض أن كل شيء داخل شبكة المؤسسة آمن وكل شيء خارجها يمثل تهديدًا؟",
    "options": [
      {
        "id": "A",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني (Security Perimeter)"
      },
      {
        "id": "B",
        "textEn": "Zero Trust Architecture",
        "textAr": "بنية انعدام الثقة (Zero Trust)"
      },
      {
        "id": "C",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "D",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "The 'Security Perimeter' refers to the legacy castle-and-moat concept assuming internal trust.",
    "explanationAr": "المحيط الأمني التقليدي (Security Perimeter) هو المفهوم الذي كان يقسم الشبكة لداخل موثوق وخارج مشبوه.",
    "distractorExplanationsAr": {
      "B": "Zero Trust يرفض هذا الافتراض كليًا.",
      "C": "الـ VPN وسيلة تشفير اتصالات.",
      "D": "الـ DMZ تقسيم شبكي عازل."
    },
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_hw_p2_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 39",
    "sourcePageAr": "صفحة 39",
    "questionEn": "Which of the following “defense in depth” layers is directly associated with installing antivirus software and keeping the operating system up to date?",
    "questionAr": "أي من طبقات \"الدفاع في العمق\" التالية ترتبط مباشرة بتثبيت برامج مكافحة الفيروسات وتحديث نظام التشغيل بانتظام؟",
    "options": [
      {
        "id": "A",
        "textEn": "Network Entry Point",
        "textAr": "نقطة دخول الشبكة"
      },
      {
        "id": "B",
        "textEn": "Communication Path",
        "textAr": "مسار الاتصال"
      },
      {
        "id": "C",
        "textEn": "Server Placement",
        "textAr": "موقع الخوادم"
      },
      {
        "id": "D",
        "textEn": "Peripheral devices (Endpoints)",
        "textAr": "الأجهزة الطرفية (Endpoints)"
      }
    ],
    "correctAnswer": "D",
    "explanationEn": "Endpoint security controls reside on user workstations and mobile peripheral devices.",
    "explanationAr": "طبقة الأجهزة الطرفية (Endpoints) هي الطبقة الرابعة في الدفاع في العمق المعنية بحماية أجهزة المستخدمين بمضادات الفيروسات والتحديثات.",
    "distractorExplanationsAr": {
      "A": "نقطة الدخول مسؤولة عنها جدران الحماية (Firewall).",
      "B": "مسار الاتصال مسؤولة عنه قنوات الـ VPN والتشفير.",
      "C": "موقع الخوادم مسؤولة عنه الـ DMZ."
    },
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_ma_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 39",
    "sourcePageAr": "صفحة 39",
    "questionEn": "Explain in detail how “defense in depth” provides better protection for an organization when a security breach occurs at one of the defensive layers.",
    "questionAr": "اشرح بالتفصيل كيف يوفر \"الدفاع في العمق\" حماية أفضل للمؤسسة عند حدوث اختراق أمني في إحدى الطبقات الدفاعية.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح بالتفصيل مقاومة الاختراق عبر الطبقات",
    "keywords": [
      "Defense in Depth",
      "Breach Resilience",
      "Layer Failure",
      "Compensating Controls",
      "Damage Limitation"
    ],
    "keywordsAr": [
      "الدفاع في العمق",
      "الصمود أمام الاختراق",
      "فشل الطبقة",
      "الضوابط التعويضية",
      "تحجيم الأضرار"
    ],
    "suggestedModelAnswerEn": "Defense in depth ensures resilience by avoiding dependence on any single control. If an attacker exploits a vulnerability in the outer perimeter (e.g., misconfigured firewall), they do not gain immediate access to core assets. Instead, subsequent layers—such as DMZ isolation, internal network segmentation, access credentials, and endpoint monitoring—contain the attacker, delay their progress, and give administrators time to detect and eradicate the threat.",
    "suggestedModelAnswerAr": "يوفر الدفاع في العمق حماية فائقة لأنه يمنع سقوط الشبكة بالكامل عند فشل عنصر واحد. فإذا نجح المهاجم في اختراق الطبقة الخارجية (كجدار الحماية مثلاً)، فإنه يواجه فورًا حواجز دفاعية أخرى مثل عزل خوادم الـ DMZ، والتشفير الداخلي، وإجراءات حماية الأجهزة الطرفية؛ مما يحاصر الهجوم في نطاق ضيق ويمنحه وقتًا لفرق الأمن لاكتشافه والقضاء عليه قبل الوصول لقواعد البيانات.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_ma_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 39",
    "sourcePageAr": "صفحة 39",
    "questionEn": "Explain the technical role of a “firewall” in monitoring network traffic, and give an example of a situation where it prevents unauthorized access to internal databases.",
    "questionAr": "اشرح الدور الفني لـ \"جدار الحماية\" في مراقبة حركة مرور الشبكة، واذكر مثالاً على موقف يمنع فيه الوصول غير المصرح به لقواعد البيانات الداخلية.",
    "actionVerb": "Explain / Give Example",
    "actionVerbAr": "اشرح الدور الفني واذكر مثالاً لمنع اختراق قواعد البيانات",
    "keywords": [
      "Firewall Inspection",
      "Packet Filtering",
      "Access Control Rules",
      "Database Isolation",
      "Port Blocking"
    ],
    "keywordsAr": [
      "فحص جدار الحماية",
      "تصفية الحزم",
      "قواعد التحكم بالوصول",
      "عزل قواعد البيانات",
      "حظر المنافذ"
    ],
    "suggestedModelAnswerEn": "A firewall continuously inspects incoming and outgoing packet headers (IP addresses, ports, and protocols) against defined access control lists. Example: If an external hacker attempts to send direct SQL queries from the public Internet to the company's internal SQL database (e.g., port 1433), the firewall identifies that this port is strictly forbidden from external sources and immediately drops the connection, shielding the database.",
    "suggestedModelAnswerAr": "الدور الفني لجدار الحماية هو الفحص الدائم لترويسات حزم البيانات (عناوين IP، المنافذ، والبروتوكولات) ومقارنتها بقواعد أمنية صارمة. مثال: إذا حاول مهاجم من خارج الشبكة إرسال اتصالات مباشرة إلى خادم قواعد البيانات الداخلية (عبر المنفذ 1433 مثلاً)، يتعرف جدار الحماية على أن هذا المنفذ مخصص للشبكة الداخلية فقط ويقوم فورًا بإسقاط الاتصال وحظر المهاجم.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_ma_essay_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Explain the concept of a “Virtual Private Network (VPN)” in detail and how it protects data confidentiality when using public Wi-Fi networks.",
    "questionAr": "اشرح مفهوم \"الشبكة الخاصة الافتراضية (VPN)\" بالتفصيل وكيف تحمي سرية البيانات عند استخدام شبكات Wi-Fi العامة.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح الـ VPN بالتفصيل ودورها في حماية الواي فاي العام",
    "keywords": [
      "VPN",
      "Encrypted Tunnel",
      "Public Wi-Fi",
      "Eavesdropping / Packet Sniffing",
      "Confidentiality"
    ],
    "keywordsAr": [
      "الشبكة الخاصة الافتراضية VPN",
      "نفق مشفر",
      "الواي فاي العام",
      "التنصت وسرقة الحزم",
      "سرية البيانات"
    ],
    "suggestedModelAnswerEn": "A VPN creates an encrypted logical tunnel between the user's device and a secure remote server. When connected to an insecure public Wi-Fi network (such as at a cafe or airport), any attacker sniffing wireless packets can only see undecipherable scrambled ciphertext. The VPN ensures data confidentiality, protects passwords, and hides browsing activity from network eavesdroppers.",
    "suggestedModelAnswerAr": "الـ VPN هي تقنية تنشئ نفقًا منطقيًا مشفرًا بين جهاز المستخدم وخادم بعيد آمن. وعند الاتصال بشبكة Wi-Fi عامة غير محمية (كالمقاهي والمطارات)، فإن أي مهاجم يحاول التنصت على موجات الراديو واعتراض الحزم لن يرى سوى بيانات مشفرة يستحيل قراءتها؛ مما يضمن سرية كلمات المرور والبيانات الشخصية بالكامل.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_ma_essay_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Compare traditional security and the “Zero Trust Approach” in detail, explaining why the effectiveness of the traditional security perimeter has declined in modern environments.",
    "questionAr": "قارن بين الأمان التقليدي و\"نهج انعدام الثقة (Zero Trust)\" بالتفصيل، موضحًا سبب تراجع فعالية المحيط الأمني التقليدي في البيئات الحديثة.",
    "actionVerb": "Compare / Explain",
    "actionVerbAr": "قارن بالتفصيل وعلل تراجع المحيط الأمني",
    "keywords": [
      "Traditional Perimeter",
      "Zero Trust",
      "Cloud Era",
      "Insider Threats",
      "Continuous Verification"
    ],
    "keywordsAr": [
      "المحيط التقليدي",
      "انعدام الثقة",
      "عصر السحابة",
      "التهديدات الداخلية",
      "التحقق المستمر"
    ],
    "suggestedModelAnswerEn": "Comparison: Traditional security trusts anyone inside the boundary ('castle-and-moat'). Zero Trust enforces 'never trust, always verify' regardless of user location. Reason for decline: With cloud services, remote work, personal mobile devices (BYOD), and insider threats, network assets are no longer consolidated inside a physical office perimeter. An attacker who breaches the perimeter could freely compromise the entire network, making strict Zero Trust verification essential.",
    "suggestedModelAnswerAr": "المقارنة: الأمان التقليدي يعتمد على نموذج 'القلعة والخندق' فيثق تلقائيًا بكل من بداخل الشبكة، بينما Zero Trust يطبق 'لا تثق أبدًا وتحقق دائمًا' مهما كان موقع المستخدم. سبب التراجع: أدى انتشار الحوسبة السحابية والعمل عن بُعد والأجهزة الشخصية إلى خروج البيانات خارج أسوار الشركة؛ فإذا اخترق مهاجم المحيط التقليدي تحرك بحرية في الشبكة، مما جعل فكرة المحيط المادي عديمة الجدوى وفرض التحقق الصارم في Zero Trust.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_ma_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Which of the following devices or systems monitors network traffic and allows or blocks it according to specific security rules?",
    "questionAr": "أي من الأجهزة أو الأنظمة التالية يراقب حركة مرور الشبكة ويسمح بها أو يحظرها وفقًا لقواعد أمنية محددة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية (Firewall)"
      },
      {
        "id": "B",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "C",
        "textEn": "Zero Trust Architecture",
        "textAr": "بنية انعدام الثقة (Zero Trust)"
      },
      {
        "id": "D",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "A firewall filters packets based on configured policy rules to allow or block traffic.",
    "explanationAr": "جدار الحماية هو النظام المتخصص في مراقبة الحزم وتطبيق قواعد السماح والحظر.",
    "distractorExplanationsAr": {
      "B": "الـ DMZ تقسيم شبكي.",
      "C": "Zero Trust نموذج فكري ومعماري.",
      "D": "الـ VPN تشفير اتصالات."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_ma_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "What is the zone in which public-facing servers are isolated from the internal network to protect sensitive systems?",
    "questionAr": "ما هي المنطقة التي تُعزل فيها الخوادم الموجهة للجمهور عن الشبكة الداخلية لحماية الأنظمة الحساسة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني"
      },
      {
        "id": "B",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "C",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "D",
        "textEn": "Digital Signature",
        "textAr": "التوقيع الرقمي"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "The Demilitarized Zone (DMZ) houses external-facing services in isolation from the private LAN.",
    "explanationAr": "المنطقة منزوعة السلاح (DMZ) هي المنطقة العازلة التي تفصل الخوادم العامة عن الشبكة الداخلية.",
    "distractorExplanationsAr": {
      "A": "المحيط الأمني هو الحدود الخارجية للشبكة.",
      "C": "الـ VPN قناة اتصال مشفرة.",
      "D": "التوقيع الرقمي آلية توثيق مستندات."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_ma_mcq_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "What is the term for a security approach that does not automatically trust a user or device simply because they are inside the network?",
    "questionAr": "ما هو المصطلح الذي يُطلق على نهج أمني لا يثق تلقائيًا بالمستخدم أو الجهاز لمجرد تواجده داخل الشبكة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Defense in Depth",
        "textAr": "الدفاع في العمق"
      },
      {
        "id": "B",
        "textEn": "Zero Trust Approach",
        "textAr": "نهج انعدام الثقة (Zero Trust)"
      },
      {
        "id": "C",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني"
      },
      {
        "id": "D",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Zero Trust operates strictly on the rule of never trusting any entity by default, regardless of network location.",
    "explanationAr": "نهج انعدام الثقة (Zero Trust) هو النموذج الأمني القائم على عدم منح ثقة تلقائية لأي جهاز أو مستخدم داخل الشبكة.",
    "distractorExplanationsAr": {
      "A": "الدفاع في العمق استراتيجية تعدد الطبقات.",
      "C": "المحيط الأمني التقليدي هو الذي كان يمنح الثقة التلقائية.",
      "D": "جدار الحماية أداة تصفية حزم."
    },
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_ma_mcq_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Which of the following represents the main use of a Virtual Private Network (VPN) for connecting offices or employees?",
    "questionAr": "أي مما يلي يمثل الاستخدام الرئيسي للشبكة الخاصة الافتراضية (VPN) لربط المكاتب أو الموظفين؟",
    "options": [
      {
        "id": "A",
        "textEn": "Encrypting communication and protecting data over untrusted networks or when working remotely.",
        "textAr": "تشفير الاتصال وحماية البيانات عبر الشبكات غير الموثوقة أو عند العمل عن بُعد."
      },
      {
        "id": "B",
        "textEn": "Automatically removing viruses from the hard drive.",
        "textAr": "إزالة الفيروسات تلقائيًا من القرص الصلب."
      },
      {
        "id": "C",
        "textEn": "Speeding up public Internet connections without the need for passwords.",
        "textAr": "تسريع الاتصال بالإنترنت بدون الحاجة لكلمات مرور."
      },
      {
        "id": "D",
        "textEn": "Providing a graphical interface for managing large databases.",
        "textAr": "توفير واجهة رسومية لإدارة قواعد البيانات الضخمة."
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "VPNs secure communications over untrusted networks via end-to-end encryption tunnels.",
    "explanationAr": "الهدف الأساسي للـ VPN هو تشفير البيانات المنقولة وحمايتها من التنصت عبر الشبكات العامة وغير الموثوقة أثناء العمل عن بعد.",
    "distractorExplanationsAr": {
      "B": "وظيفة برامج مضادات الفيروسات.",
      "C": "الـ VPN لا يهدف لتسريع الإنترنت بدون كلمات مرور.",
      "D": "وظيفة برامج إدارة قواعد البيانات (DBMS)."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mb_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Explain how a “Demilitarized Zone (DMZ)” protects an organization’s internal network when one of its public web servers is compromised by an external attack.",
    "questionAr": "اشرح كيف تحمي \"المنطقة منزوعة السلاح (DMZ)\" الشبكة الداخلية للمؤسسة عند اختراق أحد خوادم الويب العامة الخاصة بها بواسطة هجوم خارجي.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح آلية الحماية واحتواء الهجوم عند اختراق خادم الويب",
    "keywords": [
      "DMZ Compromise",
      "Internal Firewall",
      "Prevent Lateral Movement",
      "Internal LAN Isolation",
      "Containment"
    ],
    "keywordsAr": [
      "اختراق خادم الـ DMZ",
      "جدار الحماية الداخلي",
      "منع الحركة الجانبية",
      "عزل الشبكة الداخلية",
      "الاحتواء"
    ],
    "suggestedModelAnswerEn": "Because public web servers sit in the isolated DMZ subnet, they are segregated from internal corporate systems by an internal firewall. If an attacker breaches the web server, the firewall blocks any inbound connection from the DMZ to the internal network. The attacker is contained within the DMZ and cannot access internal workstations, sensitive files, or core databases.",
    "suggestedModelAnswerAr": "بما أن خوادم الويب العامة موجودة داخل شبكة الـ DMZ المعزولة، فإنها مفصولة عن الشبكة الداخلية بجدار حماية داخلي صارم. وإذا تمكن المهاجم من اختراق خادم الويب، يمنعه جدار الحماية الداخلي من فتح أي اتصال من منطقة DMZ نحو الشبكة الداخلية؛ وبذلك يُحاصر الهجوم تمامًا داخل منطقة DMZ ولا يستطيع المهاجم الوصول لقواعد البيانات أو أجهزة الموظفين الحساسة.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mb_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Discuss the four layers of “defense in depth,” identifying the security measure associated with each layer, from the network entry point to the endpoints.",
    "questionAr": "ناقش الطبقات الأربع لـ \"الدفاع في العمق\"، محددًا التدبير الأمني المرتبط بكل طبقة، بدءًا من نقطة دخول الشبكة وحتى الأجهزة الطرفية.",
    "actionVerb": "Discuss / List",
    "actionVerbAr": "ناقش الطبقات الأربع وحدد الإجراء الأمني لكل منها",
    "keywords": [
      "Layer 1: Entry Point (Firewall)",
      "Layer 2: Communication Path (VPN)",
      "Layer 3: Server Placement (DMZ)",
      "Layer 4: Endpoints (Antivirus & OS Patches)"
    ],
    "keywordsAr": [
      "الطبقة 1: نقطة الدخول (جدار الحماية)",
      "الطبقة 2: مسار الاتصال (VPN)",
      "الطبقة 3: موقع الخوادم (DMZ)",
      "الطبقة 4: الأجهزة الطرفية (مضاد الفيروسات والتحديثات)"
    ],
    "suggestedModelAnswerEn": "The four defense-in-depth layers and their measures: 1) Network Entry Point: Deploying Firewalls to inspect and filter all incoming/outgoing traffic. 2) Communication Path: Implementing Virtual Private Networks (VPNs) to create encrypted tunnels over public networks. 3) Server Placement: Designing Demilitarized Zones (DMZ) to isolate public servers from the internal LAN. 4) Endpoints / Peripheral Devices: Installing Antivirus programs and applying continuous operating system updates on user machines.",
    "suggestedModelAnswerAr": "الطبقات الأربع وتدابيرها: 1) نقطة دخول الشبكة: وضع جدار الحماية (Firewall) كبوابة أولى لتصفية الحزم ومنع الاتصالات غير المصرح بها. 2) مسار الاتصال: استخدام شبكة VPN لإنشاء نفق مشفر يحمي البيانات أثناء انتقالها. 3) موقع الخوادم: إنشاء منطقة DMZ معزولة للخوادم العامة لحماية الأنظمة الداخلية. 4) الأجهزة الطرفية: تزويد حواسيب وهواتف المستخدمين ببرامج مكافحة الفيروسات والتحديثات الأمنية الدورية.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_mb_essay_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Explain how applying the “Zero Trust Approach” contributes to verifying every access request based on identity, permissions, and context.",
    "questionAr": "اشرح كيف يساهم تطبيق \"نهج انعدام الثقة (Zero Trust)\" في التحقق من كل طلب وصول بناءً على الهوية والصلاحيات والسياق.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح ركائز التحقق الثلاث في Zero Trust",
    "keywords": [
      "Zero Trust",
      "Identity Verification",
      "Least Privilege Permissions",
      "Contextual Awareness",
      "Continuous Validation"
    ],
    "keywordsAr": [
      "انعدام الثقة",
      "التحقق من الهوية",
      "صلاحيات الحد الأدنى",
      "السياق الأمني",
      "التدقيق المستمر"
    ],
    "suggestedModelAnswerEn": "Zero Trust ensures comprehensive security by evaluating every request against three pillars: 1) Identity: strictly verifying who is requesting access using multi-factor authentication (MFA). 2) Permissions: applying least-privilege access so users only access resources strictly needed for their job. 3) Context: inspecting request parameters such as device security posture, geographic location, time of day, and IP address before granting temporary access.",
    "suggestedModelAnswerAr": "يساهم نهج Zero Trust في تأمين كل طلب وصول عبر ثلاثة محاور: 1) الهوية (Identity): التحقق الصارم من شخصية المستخدم عبر المصادقة متعددة العوامل MFA. 2) الصلاحيات (Permissions): تطبيق مبدأ الصلاحيات الأدنى (Least Privilege) بحيث لا يملك المستخدم وصولاً إلا لما يحتاجه لعمله فقط. 3) السياق (Context): تقييم حالة الجهاز الأمني وموقعه الجغرافي وتوقيت الدخول للتأكد من عدم وجود نشاط مريب.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_mb_essay_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "Discuss why the effectiveness of the traditional “security perimeter” has declined in modern work environments that rely on cloud computing and remote work.",
    "questionAr": "ناقش سبب تراجع فعالية \"المحيط الأمني\" التقليدي في بيئات العمل الحديثة التي تعتمد على الحوسبة السحابية والعمل عن بُعد.",
    "actionVerb": "Discuss / Analyze",
    "actionVerbAr": "ناقش تراجع المحيط الأمني في عصر السحابة والعمل عن بعد",
    "keywords": [
      "Traditional Perimeter",
      "Cloud Migration",
      "Remote Workers",
      "Perimeterless Organization",
      "Insider Risks"
    ],
    "keywordsAr": [
      "المحيط التقليدي",
      "التحول للسحابة",
      "العمل عن بُعد",
      "المؤسسة بلا حدود",
      "المخاطر الداخلية"
    ],
    "suggestedModelAnswerEn": "The traditional perimeter relied on a strong outer boundary assuming everything inside the building was trustworthy. In modern business, servers are hosted in third-party clouds, and employees access corporate tools remotely from home and personal mobile devices. There is no longer a single physical wall to protect. If an attacker steals remote credentials, they appear 'inside' the network, rendering perimeter-only defenses powerless.",
    "suggestedModelAnswerAr": "كان المحيط التقليدي يعتمد على بناء أسوار حول مقر الشركة وافتراض أن كل من بالداخل موثوق به. وفي بيئات العمل الحديثة، انتقلت الخوادم والبيانات إلى منصات سحابية خارجية (Cloud)، ويعمل الموظفون من منازلهم بهواتف وحواسيب متنوعة؛ فلم يعد هناك مبنى واحد يمكن وضع جدار حوله. ولو سرق مهاجم بيانات دخول موظف عن بُعد، سيصبح كأنه داخل الشركة، مما جعل فكرة المحيط التقليدي غير كافية تمامًا.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_mb_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "The technology that creates a private, encrypted virtual tunnel over the Internet for secure communication from a remote location is:",
    "questionAr": "التقنية التي تنشئ نفقًا افتراضيًا خاصًا ومشفرًا عبر الإنترنت للاتصال الآمن من موقع بعيد هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      },
      {
        "id": "B",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "C",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "D",
        "textEn": "Zero Trust Approach",
        "textAr": "نهج انعدام الثقة"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "A VPN specifically establishes an encrypted virtual tunnel over untrusted networks.",
    "explanationAr": "الشبكة الخاصة الافتراضية (VPN) هي التقنية التي تبني نفقًا افتراضيًا مشفرًا لنقل البيانات عبر الإنترنت بأمان.",
    "distractorExplanationsAr": {
      "A": "جدار الحماية يراقب ويصفي الحزم.",
      "C": "الـ DMZ عزل للخوادم العامة.",
      "D": "نهج انعدام الثقة نموذج أمني شامل."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mb_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 40",
    "sourcePageAr": "صفحة 40",
    "questionEn": "The “defense in depth” layer that focuses on installing antivirus software and keeping the operating system up to date is:",
    "questionAr": "طبقة \"الدفاع في العمق\" التي تركز على تثبيت برامج مكافحة الفيروسات وتحديث نظام التشغيل باستمرار هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Network Entry Point",
        "textAr": "نقطة دخول الشبكة"
      },
      {
        "id": "B",
        "textEn": "Communication Path",
        "textAr": "مسار الاتصال"
      },
      {
        "id": "C",
        "textEn": "Server Placement",
        "textAr": "موقع الخوادم"
      },
      {
        "id": "D",
        "textEn": "Peripheral devices (Endpoints)",
        "textAr": "الأجهزة الطرفية"
      }
    ],
    "correctAnswer": "D",
    "explanationEn": "Antivirus programs and operating system updates directly protect endpoint devices.",
    "explanationAr": "الأجهزة الطرفية (Endpoints) هي الطبقة الرابعة التي تشمل الحواسيب والأجهزة الفردية وحمايتها بمضادات الفيروسات والتحديثات.",
    "distractorExplanationsAr": {
      "A": "نقطة الدخول مسؤولة عنها جدران الحماية.",
      "B": "مسار الاتصال مسؤولة عنه قنوات الـ VPN.",
      "C": "موقع الخوادم مسؤولة عنه الـ DMZ."
    },
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_mb_mcq_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 40–41",
    "sourcePageAr": "صفحة 40–41",
    "questionEn": "The traditional boundary that assumes that everything inside an organization’s network is completely secure and everything outside it is a threat is known as:",
    "questionAr": "الحد التقليدي الذي يفترض أن كل شيء داخل شبكة المؤسسة آمن تمامًا وكل شيء خارجها يمثل تهديدًا يُعرف بـ:",
    "options": [
      {
        "id": "A",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني (Security Perimeter)"
      },
      {
        "id": "B",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "C",
        "textEn": "Quantum Superposition",
        "textAr": "التراكب الكمي"
      },
      {
        "id": "D",
        "textEn": "Edge Computing",
        "textAr": "حوسبة الحافة"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "The Security Perimeter embodies the traditional implicit trust model.",
    "explanationAr": "المحيط الأمني (Security Perimeter) هو المفهوم التقليدي القائم على الثقة بالداخل والحذر من الخارج.",
    "distractorExplanationsAr": {
      "B": "الـ DMZ عزل للخوادم.",
      "C": "مفهوم في فيزياء الكم والحوسبة الكمية.",
      "D": "نمط معالجة بيانات قريب من المصدر."
    },
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_mb_mcq_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 41",
    "sourcePageAr": "صفحة 41",
    "questionEn": "A system or program that monitors network traffic and allows or blocks it according to specific security rules is:",
    "questionAr": "نظام أو برنامج يراقب حركة مرور الشبكة ويسمح بها أو يحظرها وفقًا لقواعد أمنية محددة هو:",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية (Firewall)"
      },
      {
        "id": "B",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "C",
        "textEn": "Qubit",
        "textAr": "الكيوبت"
      },
      {
        "id": "D",
        "textEn": "Edge Computing",
        "textAr": "حوسبة الحافة"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "A firewall filters packets based on configured policy rules to allow or block traffic.",
    "explanationAr": "جدار الحماية (Firewall) هو الأداة المخصصة لمراقبة وتصفية حركة البيانات طبقًا للقواعد الأمنية.",
    "distractorExplanationsAr": {
      "B": "الـ VPN تشفير اتصالات.",
      "C": "الكيوبت وحدة حوسبة كمية.",
      "D": "حوسبة الحافة معالجة بيانات محلية."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mc_essay_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 41",
    "sourcePageAr": "صفحة 41",
    "questionEn": "Discuss the security importance of using a “Virtual Private Network (VPN)” when connecting to untrusted networks and how it protects the content of the communication from eavesdropping.",
    "questionAr": "ناقش الأهمية الأمنية لاستخدام \"الشبكة الخاصة الافتراضية (VPN)\" عند الاتصال بشبكات غير موثوقة وكيف تحمي محتوى الاتصال من التنصت.",
    "actionVerb": "Discuss in Detail",
    "actionVerbAr": "ناقش أهمية VPN وحمايتها للمحتوى من التنصت",
    "keywords": [
      "VPN Security Importance",
      "Untrusted Networks",
      "Packet Sniffing / Eavesdropping",
      "End-to-End Encryption",
      "Ciphertext"
    ],
    "keywordsAr": [
      "أهمية أمان VPN",
      "الشبكات غير الموثوقة",
      "التنصت وسرقة الحزم",
      "التشفير التام",
      "النص المشفر"
    ],
    "suggestedModelAnswerEn": "Connecting to untrusted networks (like public Wi-Fi or third-party networks) exposes transmitted data to packet sniffing and man-in-the-middle attacks. A VPN is critically important because it encapsulates all outbound traffic inside an encrypted tunnel before it touches the physical network. Even if an attacker intercepts packets on the untrusted network, the data appears as completely indecipherable ciphertext, preserving confidentiality.",
    "suggestedModelAnswerAr": "الاتصال بالشبكات غير الموثوقة (مثل شبكات الأماكن العامة) يعرض البيانات المتبادلة للتنصت والاعتراض بواسطة أدوات تحليل الحزم. وتكمن الأهمية القصوى للـ VPN في أنها تغلف كافة البيانات الخارجة داخل نفق مشفر قبل إرسالها للشبكة؛ فإذا حاول أي طرف التنصت أو سرقة الحزم، لن يجد سوى نصوص مشفرة يستحيل فكها دون المفاتيح السرية، مما يضمن سرية البيانات والمراسلات بنسبة كاملة.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mc_essay_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 41",
    "sourcePageAr": "صفحة 41",
    "questionEn": "Explain how a firewall, a Virtual Private Network (VPN), a Demilitarized Zone (DMZ), and endpoint control work together to form an integrated “defense in depth” strategy.",
    "questionAr": "اشرح كيف يعمل جدار الحماية، والشبكة الخاصة الافتراضية (VPN)، والمنطقة منزوعة السلاح (DMZ)، والتحكم في الأجهزة الطرفية معًا لتشكيل استراتيجية \"دفاع في العمق\" متكاملة.",
    "actionVerb": "Explain / Integrate",
    "actionVerbAr": "اشرح التكامل الهندسي للتقنيات الأربع في الدفاع في العمق",
    "keywords": [
      "Integrated Defense in Depth",
      "Firewall (Entry)",
      "VPN (Transit)",
      "DMZ (Server Isolation)",
      "Endpoints (Device Security)"
    ],
    "keywordsAr": [
      "الدفاع في العمق المتكامل",
      "جدار الحماية (المدخل)",
      "الـ VPN (المسار)",
      "الـ DMZ (عزل الخوادم)",
      "الأجهزة الطرفية (أمان الأجهزة)"
    ],
    "suggestedModelAnswerEn": "These technologies protect the four layers of the network infrastructure: 1) The Firewall filters traffic at the network entry point, dropping unapproved packets. 2) The VPN encrypts the communication path over open networks, protecting data in transit. 3) The DMZ isolates public-facing servers, preventing a compromised web server from reaching the internal network. 4) Endpoint control (antivirus and patching) secures user devices if threats bypass outer boundaries. Together, they form an impenetrable, coordinated defense.",
    "suggestedModelAnswerAr": "تتكامل التقنيات لحماية طبقات البنية التحتية الأربع: 1) جدار الحماية يعمل كحارس بوابة عند مدخل الشبكة يمنع أي حركة غير مصرح بها. 2) الـ VPN تؤمن مسار الاتصال بتشفير البيانات المنقولة عبر الإنترنت. 3) الـ DMZ تعزل الخوادم العامة وتمنع المهاجم من التوغل للشبكة الداخلية. 4) أمان الأجهزة الطرفية يحمي حواسيب الموظفين بمضادات الفيروسات إذا تسلل أي ملف خبيث؛ فيتشكل دفاع منسق وشامل لا يترك أي ثغرة منفردة.",
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_mc_essay_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 41",
    "sourcePageAr": "صفحة 41",
    "questionEn": "Explain how the “Zero Trust Approach” handles identity, context, and permissions compared with traditional security, which trusts everything inside the perimeter.",
    "questionAr": "اشرح كيف يتعامل \"نهج انعدام الثقة (Zero Trust)\" مع الهوية والسياق والصلاحيات مقارنة بالأمان التقليدي الذي يثق في كل شيء داخل المحيط.",
    "actionVerb": "Explain / Compare",
    "actionVerbAr": "اشرح معالجة الهوية والسياق والصلاحيات في Zero Trust",
    "keywords": [
      "Zero Trust Verification",
      "Identity (MFA)",
      "Context (Device / Location)",
      "Permissions (Least Privilege)",
      "Implicit Perimeter Trust"
    ],
    "keywordsAr": [
      "التحقق في Zero Trust",
      "الهوية (MFA)",
      "السياق (الجهاز والموقع)",
      "الصلاحيات (الحد الأدنى)",
      "ثقة المحيط الضمنية"
    ],
    "suggestedModelAnswerEn": "Traditional security only checks credentials at the outer gate and grants broad internal trust. In contrast, Zero Trust continuously evaluates: 1) Identity: requiring strict multi-factor authentication for every single transaction. 2) Context: analyzing device health, geographical location, network type, and anomalies before granting access. 3) Permissions: restricting users to the minimum necessary privileges (Least Privilege) and micro-segmenting resources so users cannot see unauthorized data.",
    "suggestedModelAnswerAr": "الأمان التقليدي يكتفي بفحص المستخدم عند بوابة المحيط ثم يمنحه ثقة واسعة بالداخل. بينما في Zero Trust يتم التدقيق المستمر في: 1) الهوية: إلزام المستخدم بالمصادقة متعددة العوامل MFA لكل عملية. 2) السياق: فحص سلامة الجهاز وموقعه الجغرافي وخلوه من الفيروسات قبل السماح بالاتصال. 3) الصلاحيات: منح الموظف صلاحيات الحد الأدنى فقط وتقسيم الشبكة لقطاعات دقيقة تمنع الوصول لأي بيانات غير لازمة لوظيفته.",
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_mc_essay_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 41–42",
    "sourcePageAr": "صفحة 41–42",
    "questionEn": "Explain why placing an email server or web server in a “Demilitarized Zone (DMZ)” is a fundamental protective measure for the security of sensitive internal networks.",
    "questionAr": "اشرح لماذا يُعتبر وضع خادم البريد الإلكتروني أو خادم الويب في \"منطقة منزوعة السلاح (DMZ)\" تدبيرًا وقائيًا أساسيًا لأمان الشبكات الداخلية الحساسة.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "علل وضع خوادم البريد والويب في DMZ لحماية الشبكة الداخلية",
    "keywords": [
      "DMZ Placement",
      "Public Servers Vulnerability",
      "Internal Network Isolation",
      "Two Firewalls Architecture",
      "Containment"
    ],
    "keywordsAr": [
      "موضع خوادم الـ DMZ",
      "تعرض الخوادم العامة",
      "عزل الشبكة الداخلية",
      "بنية الجدارين الناريين",
      "الاحتواء"
    ],
    "suggestedModelAnswerEn": "Mail and web servers must accept incoming traffic from untrusted public Internet users, making them primary targets for exploits and malware. Placing them in a DMZ creates a secure buffer between the Internet and the private LAN. If a vulnerability in the mail or web server is exploited, the internal firewall isolates the breach within the DMZ, completely preventing direct access to sensitive core systems like financial databases and user active directories.",
    "suggestedModelAnswerAr": "خوادم الويب والبريد ملزمة بطبيعتها باستقبال رسائل واتصالات من ملايين المستخدمين المجهولين عبر الإنترنت، مما يجعلها الهدف الأول والأسهل للهجمات الإلكترونية. ووضعها في الـ DMZ ينشئ حاجزًا فاصلاً بينها وبين أجهزة المؤسسة الداخلية؛ فإذا نجح المهاجم في استغلال ثغرة في خادم البريد وسيطر عليه، تمنعه جدران الحماية المحيطة بالـ DMZ من النفاذ للشبكة الداخلية وقواعد بيانات الموظفين والعملاء الحساسة.",
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mc_mcq_1",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 42",
    "sourcePageAr": "صفحة 42",
    "questionEn": "The zone where servers exposed to the external network are placed separately from the internal network is:",
    "questionAr": "المنطقة التي تُوضع فيها الخوادم المعرضة للشبكة الخارجية بشكل منفصل عن الشبكة الداخلية هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني"
      },
      {
        "id": "B",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "C",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "D",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "The Demilitarized Zone (DMZ) segments public-facing hosts away from private subnets.",
    "explanationAr": "المنطقة منزوعة السلاح (DMZ) هي المنطقة الشبكية المخصصة لوضع الخوادم العامة بمعزل عن الشبكة الداخلية.",
    "distractorExplanationsAr": {
      "A": "المحيط الأمني هو كامل حدود الشبكة.",
      "C": "الـ VPN قناة اتصال مشفرة.",
      "D": "جدار الحماية هو جهاز الفحص والفلترة."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l22_wa_mc_mcq_2",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 42",
    "sourcePageAr": "صفحة 42",
    "questionEn": "A security approach that does not automatically trust a user or device simply because they are inside the internal network is:",
    "questionAr": "نهج أمني لا يثق تلقائيًا بالمستخدم أو الجهاز لمجرد تواجده داخل الشبكة الداخلية هو:",
    "options": [
      {
        "id": "A",
        "textEn": "Defense in Depth",
        "textAr": "الدفاع في العمق"
      },
      {
        "id": "B",
        "textEn": "Zero Trust Approach",
        "textAr": "نهج انعدام الثقة (Zero Trust)"
      },
      {
        "id": "C",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني"
      },
      {
        "id": "D",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Zero Trust rejects implicit internal trust, verifying every request continually.",
    "explanationAr": "نهج انعدام الثقة (Zero Trust) هو النموذج الذي يرفض الثقة التلقائية العمياء بمستخدمي الشبكة الداخلية.",
    "distractorExplanationsAr": {
      "A": "الدفاع في العمق استراتيجية تعدد الطبقات.",
      "C": "المحيط الأمني هو النهج القديم القائم على الثقة بالداخل.",
      "D": "جدار الحماية أداة تصفية حزم."
    },
    "conceptRef": "zero-trust"
  },
  {
    "id": "u2_l22_wa_mc_mcq_3",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 42",
    "sourcePageAr": "صفحة 42",
    "questionEn": "Which of the following represents the first layer (Network Entry Point) in a defense in depth strategy?",
    "questionAr": "أي مما يلي يمثل الطبقة الأولى (نقطة دخول الشبكة) في استراتيجية الدفاع في العمق؟",
    "options": [
      {
        "id": "A",
        "textEn": "Defense in Depth",
        "textAr": "الدفاع في العمق"
      },
      {
        "id": "B",
        "textEn": "Zero Trust Approach",
        "textAr": "نهج انعدام الثقة"
      },
      {
        "id": "C",
        "textEn": "Security Perimeter",
        "textAr": "المحيط الأمني"
      },
      {
        "id": "D",
        "textEn": "Firewall",
        "textAr": "جدار الحماية (Firewall)"
      }
    ],
    "correctAnswer": "D",
    "explanationEn": "The Firewall serves as the primary defensive barrier at the Network Entry Point layer.",
    "explanationAr": "جدار الحماية (Firewall) هو التدبير الأمني الأساسي المسؤول عن الطبقة الأولى: نقطة دخول الشبكة (Network Entry Point).",
    "distractorExplanationsAr": {
      "A": "اسم الاستراتيجية الشاملة.",
      "B": "نهج أمني ومعماري.",
      "C": "المحيط الأمني مفهوم الحدود."
    },
    "conceptRef": "defense-in-depth"
  },
  {
    "id": "u2_l22_wa_mc_mcq_4",
    "lessonId": "lesson-2-2",
    "lessonCode": "2-2",
    "lessonTitleAr": "الدرس 2-2: تصميم أمان الشبكة",
    "lessonTitleEn": "Lesson 2-2: Network Security Design",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 42",
    "sourcePageAr": "صفحة 42",
    "questionEn": "A private connection or logical private network over a public network such as the Internet is known as:",
    "questionAr": "الاتصال الخاص أو الشبكة الخاصة المنطقية عبر شبكة عامة مثل الإنترنت تُعرف بـ:",
    "options": [
      {
        "id": "A",
        "textEn": "Firewall",
        "textAr": "جدار الحماية"
      },
      {
        "id": "B",
        "textEn": "Virtual Private Network (VPN)",
        "textAr": "الشبكة الخاصة الافتراضية (VPN)"
      },
      {
        "id": "C",
        "textEn": "Demilitarized Zone (DMZ)",
        "textAr": "المنطقة منزوعة السلاح (DMZ)"
      },
      {
        "id": "D",
        "textEn": "Digital Certificate",
        "textAr": "الشهادة الرقمية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "A Virtual Private Network creates a logical encrypted tunnel across public networks.",
    "explanationAr": "الشبكة الخاصة الافتراضية (VPN) هي القناة المنطقية المشفرة عبر شبكة عامة مثل الإنترنت.",
    "distractorExplanationsAr": {
      "A": "جدار الحماية يراقب ويصفي الحزم.",
      "C": "الـ DMZ عزل للخوادم.",
      "D": "الشهادة الرقمية إثبات هوية إلكتروني."
    },
    "conceptRef": "core-defenses"
  },
  {
    "id": "u2_l23_pt_p1_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "What is meant by the term “security incident,” and what are the main typical examples of it?",
    "questionAr": "ما المقصود بمصطلح \"الحادث الأمني\"، وما هي الأمثلة النمطية الرئيسية عليه؟",
    "actionVerb": "Define / Mention Examples",
    "actionVerbAr": "عرّف الحادث الأمني واذكر أمثلته النمطية الثلاثة",
    "keywords": [
      "Security Incident",
      "CIA Triad",
      "Information Leak",
      "Data Tampering",
      "Service Outage (DoS)"
    ],
    "keywordsAr": [
      "الحادث الأمني",
      "مثلث الأمان CIA",
      "تسريب المعلومات",
      "التلاعب بالبيانات",
      "تعطل الخدمة"
    ],
    "suggestedModelAnswerEn": "A security incident is an adverse event that causes actual damage or threatens the confidentiality, integrity, or availability (CIA) of an organization's systems or violates its security policies. The three main typical examples are: 1) Information Leak: unauthorized disclosure of confidential data. 2) Data Tampering: unauthorized alteration or corruption of system records. 3) Service Outage: disruption of system availability caused by cyberattacks like Denial-of-Service (DoS).",
    "suggestedModelAnswerAr": "الحادث الأمني هو أي واقعة غير مرغوبة تلحق ضررًا فعليًا أو تهدد سرية المعلومات أو سلامتها أو توافرها (ثالوث أمن المعلومات CIA) أو تنتهك السياسات الأمنية للمؤسسة. والأمثلة النمطية الرئيسية الثلاثة هي: 1) تسريب المعلومات: تسرب بيانات شخصية أو سرية لأطراف خارجية غير مصرح لها. 2) التلاعب بالبيانات: تعديل بيانات النظام أو حذفها دون إذن. 3) تعطل الخدمة: توقف نظام أو خدمة عن العمل نتيجة هجمات حجب الخدمة (DoS).",
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_pt_p1_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "Explain the six stages of incident response, indicating the main purpose of the “Preparation” and “Detection” stages.",
    "questionAr": "اشرح المراحل الست للاستجابة للحوادث، موضحًا الهدف الأساسي لمرحلتي \"التحضير\" و\"الاكتشاف\".",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح المراحل الست مع التركيز على التحضير والاكتشاف",
    "keywords": [
      "6 Stages of Incident Response",
      "Preparation Purpose",
      "Detection Purpose",
      "Sequential Order",
      "Proactive Readiness"
    ],
    "keywordsAr": [
      "المراحل الست للاستجابة",
      "هدف التحضير",
      "هدف الاكتشاف",
      "الترتيب التتابعي",
      "الجاهزية الاستباقية"
    ],
    "suggestedModelAnswerEn": "The six incident response stages are: 1) Preparation, 2) Detection, 3) Containment, 4) Eradication, 5) Recovery, and 6) Lessons Learned. The main purpose of Preparation is establishing incident response plans, training teams, and deploying monitoring tools in advance before any attack occurs. The main purpose of Detection is identifying anomalies, analyzing alerts, and confirming whether a genuine security incident has taken place.",
    "suggestedModelAnswerAr": "المراحل الست بالترتيب هي: 1) التحضير، 2) الاكتشاف، 3) الاحتواء، 4) الاستئصال، 5) الاستعادة، 6) الدروس المستفادة. الهدف الأساسي لمرحلة التحضير هو وضع خطط الطوارئ وتجهيز الأدوات وتدريب فريق الاستجابة مسبقًا قبل وقوع الحوادث. والهدف الأساسي لمرحلة الاكتشاف هو مراقبة الأنظمة وتحليل الإنذارات واكتشاف الهجوم وتأكيد وقوع الحادث الأمني بدقة.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_pt_p1_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "Which of the following is a typical example of a security incident that affects service availability?",
    "questionAr": "أي مما يلي يُعد مثالاً نمطيًا على حادث أمني يؤثر على توافر الخدمة (Availability)؟",
    "options": [
      {
        "id": "A",
        "textEn": "Leakage of personal or confidential information to external parties.",
        "textAr": "تسريب معلومات شخصية أو سرية لأطراف خارجية."
      },
      {
        "id": "B",
        "textEn": "Unauthorized modification of data within a system.",
        "textAr": "تعديل غير مصرح به للبيانات داخل النظام."
      },
      {
        "id": "C",
        "textEn": "Service disruption caused by attacks on a server.",
        "textAr": "تعطل الخدمة الناتج عن هجمات على الخادم."
      },
      {
        "id": "D",
        "textEn": "Establishing response procedures and structures in advance.",
        "textAr": "وضع إجراءات وهياكل الاستجابة مسبقًا."
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "Attacks such as Denial-of-Service take servers offline, directly crippling service availability.",
    "explanationAr": "تعطل الخدمة وتوقف الخوادم عن العمل نتيجة الهجمات (مثل هجمات DoS) هو المثال النمطي المباشر لتهديد ركن التوافر (Availability).",
    "distractorExplanationsAr": {
      "A": "يؤثر على ركن السرية (Confidentiality).",
      "B": "يؤثر على ركن سلامة البيانات (Integrity).",
      "D": "هذا إجراء وقائي يتبع مرحلة التحضير وليس حادثًا أمنيًا."
    },
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_pt_p1_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "What is the first stage of the incident response model that aims to establish response procedures and structures in advance in preparation for incidents?",
    "questionAr": "ما هي المرحلة الأولى في نموذج الاستجابة للحوادث التي تهدف إلى وضع إجراءات وهياكل الاستجابة مسبقًا استعدادًا للحوادث؟",
    "options": [
      {
        "id": "A",
        "textEn": "Detection",
        "textAr": "الاكتشاف"
      },
      {
        "id": "B",
        "textEn": "Preparation",
        "textAr": "التحضير"
      },
      {
        "id": "C",
        "textEn": "Containment",
        "textAr": "الاحتواء"
      },
      {
        "id": "D",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Preparation is the proactive stage 1 where incident plans, teams, and tools are established before incidents happen.",
    "explanationAr": "التحضير (Preparation) هي المرحلة رقم 1 التي تسبق وقوع أي هجوم، وتهدف لإعداد خطط العمل وتجهيز فرق الطوارئ والأدوات.",
    "distractorExplanationsAr": {
      "A": "الاكتشاف هي المرحلة الثانية (رصد الهجوم وتأكيده).",
      "C": "الاحتواء هي المرحلة الثالثة (عزل الأجهزة المصابة).",
      "D": "الاستعادة هي المرحلة الخامسة (إعادة تشغيل الأنظمة)."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_hw_p1_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "Explain the purpose of the “Containment” and “Eradication” stages in the incident response model.",
    "questionAr": "اشرح الهدف من مرحلتي \"الاحتواء\" و\"الاستئصال\" في نموذج الاستجابة للحوادث.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح وظيفة الاحتواء ووظيفة الاستئصال",
    "keywords": [
      "Containment Purpose",
      "Eradication Purpose",
      "Isolate Damage",
      "Remove Malware",
      "Vulnerability Patching"
    ],
    "keywordsAr": [
      "هدف الاحتواء",
      "هدف الاستئصال",
      "عزل الضرر",
      "إزالة البرمجيات الخبيثة",
      "سد الثغرات"
    ],
    "suggestedModelAnswerEn": "The purpose of Containment (Stage 3) is to immediately isolate affected systems, disconnect infected networks, and limit the blast radius to prevent malware from spreading to other healthy devices. The purpose of Eradication (Stage 4) is to thoroughly eliminate the root cause of the incident by removing all malware, deleting unauthorized backdoors, and patching exploited security vulnerabilities.",
    "suggestedModelAnswerAr": "الهدف من مرحلة الاحتواء (المرحلة 3) هو حظر انتشار الضرر وعزل الأجهزة أو قطاعات الشبكة المصابة فورًا لمنع البرمجيات الخبيثة من الانتقال للأنظمة السليمة. أما الهدف من مرحلة الاستئصال (المرحلة 4) فهو القضاء التام على أسباب الهجوم عبر حذف الفيروسات والبرمجيات الخبيثة وسد الثغرات الأمنية التي استغلها المهاجم.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_hw_p1_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 43–44",
    "sourcePageAr": "صفحة 43–44",
    "questionEn": "How is the level of risk estimated in the simplified model presented in the lesson? State its formula and the two main factors that make it up.",
    "questionAr": "كيف يتم تقدير مستوى الخطر في النموذج المبسط المعروض في الدرس؟ اذكر صيغته والعاملين الرئيسيين اللذين يتكون منهما.",
    "actionVerb": "State / Explain Formula",
    "actionVerbAr": "اذكر معادلة حساب الخطر واشرح عامليها",
    "keywords": [
      "Risk Level Formula",
      "Risk = Impact × Likelihood",
      "Impact Definition",
      "Likelihood Definition",
      "Risk Matrix"
    ],
    "keywordsAr": [
      "معادلة مستوى الخطر",
      "الخطر = الأثر × الاحتمالية",
      "تعريف الأثر",
      "تعريف الاحتمالية",
      "مصفوفة المخاطر"
    ],
    "suggestedModelAnswerEn": "In the simplified risk model, the level of risk is calculated using the formula: Risk Level = Impact × Likelihood. The two main factors are: 1) Impact: the magnitude of damage, operational downtime, or financial loss that would occur if the threat materializes. 2) Likelihood: the probability or frequency with which the security threat or vulnerability is expected to occur.",
    "suggestedModelAnswerAr": "يتم تقدير مستوى الخطر في النموذج المبسط بالمعادلة الرياضية التالية: مستوى الخطر = الأثر × الاحتمالية (Risk = Impact × Likelihood). والعاملان الرئيسيان هما: 1) الأثر (Impact): حجم الضرر أو الخسارة المادية والمعنوية التي تلحق بالمؤسسة في حال وقوع التهديد. 2) الاحتمالية (Likelihood): نسبة وفرصة تكرار أو حدوث هذا الخطر فعليًا.",
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_hw_p1_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 43",
    "sourcePageAr": "صفحة 43",
    "questionEn": "What term refers to the process of isolating the affected part or appropriately limiting its impact to prevent the problem from spreading?",
    "questionAr": "ما هو المصطلح الذي يشير إلى عملية عزل الجزء المتضرر أو تحجيم أثره بالشكل المناسب لمنع تفاقم المشكلة وانتشارها؟",
    "options": [
      {
        "id": "A",
        "textEn": "Preparation",
        "textAr": "التحضير"
      },
      {
        "id": "B",
        "textEn": "Detection",
        "textAr": "الاكتشاف"
      },
      {
        "id": "C",
        "textEn": "Containment",
        "textAr": "الاحتواء"
      },
      {
        "id": "D",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "Containment isolates affected segments or endpoints to stop malware from spreading laterally.",
    "explanationAr": "الاحتواء (Containment) هي المرحلة التي تركز على عزل وحصار الأجهزة أو أجزاء الشبكة المتضررة لمنع انتشار الهجوم.",
    "distractorExplanationsAr": {
      "A": "التحضير بناء الخطط مسبقًا.",
      "B": "الاكتشاف رصد وقوع الحادث.",
      "D": "الاستعادة إعادة الأنظمة للعمل."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_hw_p1_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_1",
    "periodOrModelLabelAr": "الفترة الأولى",
    "periodOrModelLabelEn": "First Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "How is the level of risk calculated in the simplified matrix?",
    "questionAr": "كيف يتم حساب مستوى الخطر في المصفوفة المبسطة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Impact + Likelihood",
        "textAr": "الأثر + الاحتمالية"
      },
      {
        "id": "B",
        "textEn": "Impact × Likelihood",
        "textAr": "الأثر × الاحتمالية"
      },
      {
        "id": "C",
        "textEn": "Impact − Likelihood",
        "textAr": "الأثر − الاحتمالية"
      },
      {
        "id": "D",
        "textEn": "Impact ÷ Likelihood",
        "textAr": "الأثر ÷ الاحتمالية"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Risk Level is defined in the curriculum formula as: Impact × Likelihood.",
    "explanationAr": "المعادلة العلمية الرسمية في المنهج لحساب مستوى الخطر هي حاصل ضرب الأثر في الاحتمالية (الأثر × الاحتمالية).",
    "distractorExplanationsAr": {
      "A": "الجمع صيغة رياضية غير صحيحة.",
      "C": "الطرح صيغة خاطئة.",
      "D": "القسمة صيغة خاطئة."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_pt_p2_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Explain what is meant by the “Recovery” and “Lessons Learned and Improvement” stages in the incident response model.",
    "questionAr": "اشرح ما المقصود بمرحلتي \"الاستعادة\" و\"الدروس المستفادة والتحسين\" في نموذج الاستجابة للحوادث.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح مرحلة الاستعادة ومرحلة الدروس المستفادة",
    "keywords": [
      "Recovery Stage",
      "Clean Backups",
      "Lessons Learned Stage",
      "Prevent Recurrence",
      "Security Posture Improvement"
    ],
    "keywordsAr": [
      "مرحلة الاستعادة",
      "نسخ احتياطية نظيفة",
      "مرحلة الدروس المستفادة",
      "منع تكرار الحادث",
      "تحسين المنظومة الأمنية"
    ],
    "suggestedModelAnswerEn": "Recovery (Stage 5) is the process of safely restoring affected systems, services, and data back to normal operation (e.g., from clean, verified backups) while monitoring for residual threats. Lessons Learned and Improvement (Stage 6) is the post-incident review where the team analyzes the attack, documents what succeeded and what failed, and updates security policies and controls to prevent recurrence.",
    "suggestedModelAnswerAr": "الاستعادة (المرحلة 5) هي إعادة تشغيل الأنظمة والخدمات المتضررة واسترجاع البيانات بأمان (من نسخ احتياطية سليمة وغير ملوثة) والتحقق من عملها الطبيعي. أما الدروس المستفادة والتحسين (المرحلة 6) فهي الاجتماع التحليلي الذي يعقب الحادث لتوثيق نقاط القوة والضعف في الاستجابة وتعديل السياسات الدفاعية وتطوير الأنظمة لمنع تكرار الهجوم مستقبلاً.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_pt_p2_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Why should the “Containment” stage be carried out before the “Eradication” stage? What might happen if this order is reversed?",
    "questionAr": "لماذا يجب تنفيذ مرحلة \"الاحتواء\" قبل مرحلة \"الاستئصال\"؟ وماذا قد يحدث إذا تم عكس هذا الترتيب؟",
    "actionVerb": "Explain / Analyze Reversal Risk",
    "actionVerbAr": "علل أسبقية الاحتواء وحذر من مخاطر عكس الترتيب",
    "keywords": [
      "Containment Before Eradication",
      "Order Matters",
      "Premature Eradication",
      "Malware Spreading",
      "Attacker Awareness"
    ],
    "keywordsAr": [
      "الاحتواء قبل الاستئصال",
      "أهمية الترتيب",
      "الاستئصال المبكر",
      "انتشار البرمجيات الخبيثة",
      "تنبيه المهاجم"
    ],
    "suggestedModelAnswerEn": "Containment must strictly precede Eradication because attempting to remove malware while systems are still interconnected allows the malware to actively spread to new machines, alter data, or trigger wiper scripts. If reversed, the attacker becomes aware of detection and may retaliate by accelerating data exfiltration, encrypting entire servers, or deploying secondary backdoors before containment is achieved.",
    "suggestedModelAnswerAr": "يجب تنفيذ الاحتواء قبل الاستئصال لأن محاولة حذف البرمجيات الخبيثة والأجهزة لا تزال متصلة بالشبكة يتيح للمالوير الهرب والانتشار لأجهزة سليمة أخرى وتدمير البيانات. وإذا عُكس الترتيب، قد يتنبه المخترق لمحاولة حذفه فيقوم بتسريع سرقة البيانات أو تفعيل برمجيات فدية ماسحة تشفر بقية الشبكة قبل التمكن من محاصرته.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_pt_p2_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Which stage involves restoring systems and services to a safe and normal operating state and may include restoring them from a clean backup?",
    "questionAr": "أي مرحلة تتضمن إعادة الأنظمة والخدمات إلى حالة تشغيل آمنة وطبيعية وقد تشمل استعادتها من نسخة احتياطية نظيفة؟",
    "options": [
      {
        "id": "A",
        "textEn": "Preparation",
        "textAr": "التحضير"
      },
      {
        "id": "B",
        "textEn": "Containment",
        "textAr": "الاحتواء"
      },
      {
        "id": "C",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      },
      {
        "id": "D",
        "textEn": "Lessons Learned and Improvement",
        "textAr": "الدروس المستفادة والتحسين"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "Recovery focuses on system restoration, validation of safe operations, and restoring clean backups.",
    "explanationAr": "الاستعادة (Recovery) هي المرحلة الخامسة المخصصة لإعادة الخوادم والخدمات لحالتها الطبيعية واسترجاع النسخ الاحتياطية النظيفة.",
    "distractorExplanationsAr": {
      "A": "التحضير قبل وقوع الحادث.",
      "B": "الاحتواء عزل الأجهزة.",
      "D": "الدروس المستفادة توثيق وتحليل بعد انتهاء الحادث."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_pt_p2_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "performance_tasks",
    "assessmentTypeLabelAr": "المهام الأدائية",
    "assessmentTypeLabelEn": "Performance Tasks",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Which stage concludes the six stages of incident response and involves analyzing what happened and documenting lessons to improve controls?",
    "questionAr": "أي مرحلة تختتم المراحل الست للاستجابة للحوادث وتتضمن تحليل ما حدث وتوثيق الدروس لتحسين الضوابط؟",
    "options": [
      {
        "id": "A",
        "textEn": "Detection",
        "textAr": "الاكتشاف"
      },
      {
        "id": "B",
        "textEn": "Eradication",
        "textAr": "الاستئصال"
      },
      {
        "id": "C",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      },
      {
        "id": "D",
        "textEn": "Lessons Learned and Improvement",
        "textAr": "الدروس المستفادة والتحسين"
      }
    ],
    "correctAnswer": "D",
    "explanationEn": "Lessons Learned and Improvement concludes the incident lifecycle by incorporating feedback into organizational defenses.",
    "explanationAr": "الدروس المستفادة والتحسين (Lessons Learned) هي المرحلة السادسة والأخيرة في دورة الاستجابة لتحليل الهجوم وتطوير سبل الوقاية.",
    "distractorExplanationsAr": {
      "A": "الاكتشاف هي المرحلة الثانية.",
      "B": "الاستئصال هي المرحلة الرابعة.",
      "C": "الاستعادة هي المرحلة الخامسة."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_hw_p2_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Explain how risks are handled according to the “Risk Assessment Matrix,” and which category represents the highest priority for treatment.",
    "questionAr": "اشرح كيف يتم التعامل مع المخاطر وفقًا لـ \"مصفوفة تقييم المخاطر\"، وأي فئة تمثل الأولوية القصوى للعلاج.",
    "actionVerb": "Explain / Prioritize",
    "actionVerbAr": "اشرح التعامل مع المخاطر وحدد الفئة ذات الأولوية القصوى",
    "keywords": [
      "Risk Assessment Matrix",
      "High Impact × High Likelihood",
      "Critical Priority",
      "Resource Allocation",
      "Treatment Order"
    ],
    "keywordsAr": [
      "مصفوفة تقييم المخاطر",
      "أثر مرتفع × احتمالية مرتفعة",
      "الأولوية القصوى (حرجة)",
      "توزيع الموارد",
      "أولوية المعالجة"
    ],
    "suggestedModelAnswerEn": "The Risk Assessment Matrix plots potential threats across Impact and Likelihood axes to categorize risk levels (Low, Medium, High, Critical) and allocate security resources efficiently. The category that represents the highest priority for immediate treatment is 'Critical' (High Impact × High Likelihood), as these threats pose catastrophic damage and have a high probability of occurring.",
    "suggestedModelAnswerAr": "تُصنف مصفوفة تقييم المخاطر التهديدات على محورين (الأثر والاحتمالية) لتحديد مستويات الخطر وتوجيه ميزانيات وجهود الحماية نحو الأهم. والفئة التي تمثل الأولوية القصوى للعلاج الفوري هي فئة المخاطر الحرجة (Critical) التي تجمع بين (أثر مرتفع + احتمالية مرتفعة)، لأن وقوعها محتمل جدًا ويسبب أضرارًا مدمرة للمؤسسة.",
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_hw_p2_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "Give examples of overlap or repetition that may occur between the incident response stages in real-world practice.",
    "questionAr": "اذكر أمثلة على التداخل أو التكرار الذي قد يحدث بين مراحل الاستجابة للحوادث في الواقع العملي.",
    "actionVerb": "Give Examples / Explain Overlap",
    "actionVerbAr": "اذكر أمثلة واقعية على التداخل والعودة لمراحل سابقة",
    "keywords": [
      "Stage Overlap",
      "Returning to Previous Stages",
      "Secondary Malware Discovery",
      "Iterative Response",
      "Continuous Detection"
    ],
    "keywordsAr": [
      "تداخل المراحل",
      "العودة للمراحل السابقة",
      "اكتشاف برمجيات خبيثة إضافية",
      "استجابة تكرارية",
      "اكتشاف مستمر"
    ],
    "suggestedModelAnswerEn": "In real-world incidents, stages are not strictly linear: 1) Overlap between Containment and Eradication: security teams often begin eradicating malware on isolated hosts while containment procedures are still ongoing for other network segments. 2) Return from Recovery to Eradication/Containment: during the recovery phase, administrators may discover residual rootkits or undetected dormant malware, requiring them to immediately re-isolate systems and return to containment and eradication.",
    "suggestedModelAnswerAr": "في الواقع العملي، لا تسير المراحل في خط مستقيم منفصل دائمًا: 1) تداخل بين الاحتواء والاستئصال: قد يبدأ الفريق في حذف البرمجيات الخبيثة من أجهزة تم عزلها بالفعل بينما لا تزال عمليات عزل بقية الشبكة مستمرة. 2) العودة من الاستعادة إلى الاحتواء والاستئصال: أثناء استعادة الخوادم وتشغيلها، قد يكتشف الفريق برمجية خبيثة نائمة لم تُكتشف سابقًا، فيضطر فورًا لإعادة عزل الخادم والعودة لمرحلتي الاحتواء والاستئصال لتنظيفه مجددًا.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_hw_p2_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 3,
    "type": "mcq",
    "sourcePage": "Page 44",
    "sourcePageAr": "صفحة 44",
    "questionEn": "According to the Risk Assessment Matrix, which category is considered the highest priority and should be addressed first?",
    "questionAr": "وفقًا لمصفوفة تقييم المخاطر، أي فئة تُعتبر الأولوية القصوى ويجب التعامل معها أولاً؟",
    "options": [
      {
        "id": "A",
        "textEn": "Low impact and high likelihood",
        "textAr": "أثر منخفض واحتمالية مرتفعة"
      },
      {
        "id": "B",
        "textEn": "High impact and high likelihood (Critical)",
        "textAr": "أثر مرتفع واحتمالية مرتفعة (حرجة)"
      },
      {
        "id": "C",
        "textEn": "Low impact and low likelihood",
        "textAr": "أثر منخفض واحتمالية منخفضة"
      },
      {
        "id": "D",
        "textEn": "Medium impact and zero likelihood",
        "textAr": "أثر متوسط واحتمالية منعدمة"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "High Impact combined with High Likelihood yields maximum critical risk requiring immediate remediation.",
    "explanationAr": "المخاطر التي تجتمع فيها الاحتمالية المرتفعة مع الأثر المرتفع (Critical) تحتل المرتبة الأولى في أولوية العلاج.",
    "distractorExplanationsAr": {
      "A": "مستوى خطر متوسط.",
      "C": "مستوى خطر منخفض جدًا.",
      "D": "لا تشكل خطرًا ملحًا."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_hw_p2_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "homework",
    "assessmentTypeLabelAr": "الواجب المنزلي",
    "assessmentTypeLabelEn": "Homework",
    "periodOrModel": "period_2",
    "periodOrModelLabelAr": "الفترة الثانية",
    "periodOrModelLabelEn": "Second Period",
    "questionOrder": 4,
    "type": "mcq",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "What is meant by the term “Impact” in the context of risk assessment?",
    "questionAr": "ما المقصود بمصطلح \"الأثر (Impact)\" في سياق تقييم المخاطر؟",
    "options": [
      {
        "id": "A",
        "textEn": "The likelihood of the event occurring.",
        "textAr": "احتمالية وقوع الحدث."
      },
      {
        "id": "B",
        "textEn": "The amount of harm or damage if the risk occurs.",
        "textAr": "مقدار الضرر أو الخسارة في حال وقوع الخطر."
      },
      {
        "id": "C",
        "textEn": "The speed of response to the security incident.",
        "textAr": "سرعة الاستجابة للحادث الأمني."
      },
      {
        "id": "D",
        "textEn": "The number of times the incident has occurred.",
        "textAr": "عدد مرات تكرار وقوع الحادث."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Impact measures the severity of adverse consequences (financial, operational, reputational) resulting from an incident.",
    "explanationAr": "الأثر (Impact) هو حجم ومقدار الضرر والخسائر الناتجة عن تحقق الخطر الأمني.",
    "distractorExplanationsAr": {
      "A": "هذا تعريف الاحتمالية (Likelihood).",
      "C": "زمن الاستجابة (MTTR).",
      "D": "تكرار الحوادث مقياس احتمالية."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_ma_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "Define a “security incident” in detail and mention three typical examples, describing each one.",
    "questionAr": "عرّف \"الحادث الأمني\" بالتفصيل واذكر ثلاثة أمثلة نمطية مع وصف كل منها.",
    "actionVerb": "Define / Describe Examples",
    "actionVerbAr": "عرّف الحادث الأمني تفصيليًا واشرح أمثلته الثلاثة",
    "keywords": [
      "Security Incident Definition",
      "Information Leak",
      "Data Tampering",
      "Service Outage",
      "CIA Triad Impact"
    ],
    "keywordsAr": [
      "تعريف الحادث الأمني",
      "تسريب المعلومات",
      "التلاعب بالبيانات",
      "تعطل الخدمة",
      "أثر ثالوث الأمان"
    ],
    "suggestedModelAnswerEn": "A security incident is any adverse event or violation of explicit security policies that compromises the confidentiality, integrity, or availability of digital systems. Three typical examples: 1) Information Leak: unauthorized disclosure of confidential data (violating confidentiality). 2) Data Tampering: illicit modification, corruption, or falsification of files/records (violating integrity). 3) Service Outage: interruption or crashing of services caused by cyberattacks like DoS (violating availability).",
    "suggestedModelAnswerAr": "الحادث الأمني هو أي حدث سلبي أو انتهاك للسياسات الأمنية يهدد أو يلحق ضررًا فعليًا بسرية البيانات أو سلامتها أو توافرها. وأمثلته الثلاثة: 1) تسريب المعلومات: وصول جهات غير مصرح لها إلى معلومات حساسة وسرية (يهدد السرية). 2) التلاعب بالبيانات: التعديل غير المشروع على قواعد البيانات أو تزوير السجلات (يهدد سلامة البيانات). 3) تعطل الخدمة: خروج الخوادم والأنظمة عن العمل نتيجة هجمات حجب الخدمة (يهدد التوافر).",
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_wa_ma_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "List the six stages of incident response in sequential order, with a brief explanation of the “Preparation” and “Containment” stages.",
    "questionAr": "اذكر المراحل الست للاستجابة للحوادث بترتيبها المتسلسل، مع شرح موجز لمرحلتي \"التحضير\" و\"الاحتواء\".",
    "actionVerb": "List in Order / Explain",
    "actionVerbAr": "اذكر المراحل الست بالترتيب مع شرح التحضير والاحتواء",
    "keywords": [
      "Sequential Order",
      "1. Preparation",
      "2. Detection",
      "3. Containment",
      "4. Eradication",
      "5. Recovery",
      "6. Lessons Learned"
    ],
    "keywordsAr": [
      "الترتيب المتسلسل",
      "1. التحضير",
      "2. الاكتشاف",
      "3. الاحتواء",
      "4. الاستئصال",
      "5. الاستعادة",
      "6. الدروس المستفادة"
    ],
    "suggestedModelAnswerEn": "The six incident response stages in sequential order: 1) Preparation, 2) Detection, 3) Containment, 4) Eradication, 5) Recovery, and 6) Lessons Learned and Improvement. Preparation involves setting up tools, response plans, and training teams prior to any incident. Containment focuses on immediately isolating compromised systems to stop the attack from spreading to the rest of the network.",
    "suggestedModelAnswerAr": "المراحل الست للاستجابة للحوادث بترتيبها الإلزامي: 1) التحضير (Preparation)، 2) الاكتشاف (Detection)، 3) الاحتواء (Containment)، 4) الاستئصال (Eradication)، 5) الاستعادة (Recovery)، 6) الدروس المستفادة والتحسين (Lessons Learned). التحضير: تجهيز خطط الطوارئ وتدريب الفريق وتوفير الأدوات قبل وقوع أي هجوم. الاحتواء: عزل الأجهزة المصابة فورًا وحصار الضرر لمنع تفشي الهجوم لبقية الشبكة.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_ma_essay_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "Explain how the “Risk Assessment Matrix” is used to determine treatment priorities based on impact and likelihood.",
    "questionAr": "اشرح كيف تُستخدم \"مصفوفة تقييم المخاطر\" لتحديد أولويات المعالجة بناءً على الأثر والاحتمالية.",
    "actionVerb": "Explain / Analyze",
    "actionVerbAr": "اشرح آلية تحديد أولويات المعالجة في مصفوفة المخاطر",
    "keywords": [
      "Risk Assessment Matrix",
      "Impact vs Likelihood",
      "Priority Quadrants",
      "Critical First",
      "Treatment Plan"
    ],
    "keywordsAr": [
      "مصفوفة تقييم المخاطر",
      "الأثر مقابل الاحتمالية",
      "مربعات الأولويات",
      "الحرجة أولاً",
      "خطة المعالجة"
    ],
    "suggestedModelAnswerEn": "The Risk Assessment Matrix crosses Impact (severity of harm) with Likelihood (probability of occurrence). Risks are classified into levels: Low, Medium, High, and Critical. Priorities are determined logically: Critical risks (high impact + high likelihood) must be addressed first with immediate countermeasures. High-impact but low-likelihood risks receive contingency plans, while low-impact risks are monitored or accepted.",
    "suggestedModelAnswerAr": "تُستخدم المصفوفة بتقاطع معياري الأثر (حجم الضرر) والاحتمالية (فرصة الحدوث) لتصنيف المخاطر لأربع فئات: منخفضة، متوسطة، مرتفعة، وحرجة. وتُحدد الأولويات بتقديم المخاطر الحرجة (أثر مرتفع + احتمالية مرتفعة) أولاً في المعالجة الفورية بتوفير الميزانيات والحلول، تليها المخاطر ذات الأثر المرتفع مع احتمالية منخفضة عبر خطط طوارئ، بينما تُراقب المخاطر المنخفضة دون تكاليف باهظة.",
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_ma_essay_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "Discuss why it is important to carry out the six incident response stages in order, and explain the nature of the potential overlap or repetition between them during actual incident handling.",
    "questionAr": "ناقش سبب أهمية تنفيذ مراحل الاستجابة الست بالترتيب، ووضّح طبيعة التداخل أو التكرار المحتمل بينها أثناء التعامل الفعلي مع الحادث.",
    "actionVerb": "Discuss / Synthesize",
    "actionVerbAr": "ناقش حتمية الترتيب ووضّح مرونة التداخل الواقعي",
    "keywords": [
      "Importance of Order",
      "Containment Before Eradication",
      "Real-World Overlap",
      "Iterative Loops",
      "Feedback into Preparation"
    ],
    "keywordsAr": [
      "أهمية الترتيب",
      "الاحتواء قبل الاستئصال",
      "التداخل في الواقع",
      "الحلقات التكرارية",
      "التغذية الراجعة للتحضير"
    ],
    "suggestedModelAnswerEn": "Order is vital because jumping ahead (e.g., trying to eradicate or recover before containment) causes malware to spread or reinfect restored systems. However, real-world incident response involves practical overlap and feedback loops: teams may simultaneously eradicate threats on isolated systems while still detecting new vectors. Furthermore, lessons learned in the final stage feed directly back into updating the first stage (Preparation) for future readiness.",
    "suggestedModelAnswerAr": "الترتيب حيوي وحاسم لأن التسرع في مرحلة قبل أوانها (مثل استرجاع الخوادم أو محاولة حذف الفيروس قبل عزل الأجهزة) يؤدي إلى تفشي العدوى مجددًا وإفساد النسخ النظيفة. ومع ذلك، تشهد الممارسة الواقعية تداخلاً وتكرارًا مرنًا؛ حيث يمكن استئصال الخطر من أجهزة معزولة بالتوازي مع رصد امتدادات أخرى، كما أن مخرجات مرحلة 'الدروس المستفادة' تعود مباشرة كمدخلات لتطوير مرحلة 'التحضير' لمنع أي هجوم قادم.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_ma_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "An event that affects the confidentiality, integrity, or availability of information, or violates a security policy, is called:",
    "questionAr": "الحدث الذي يؤثر على سرية المعلومات أو سلامتها أو توافرها، أو ينتهك سياسة أمنية، يُسمى:",
    "options": [
      {
        "id": "A",
        "textEn": "A security incident",
        "textAr": "حادث أمني"
      },
      {
        "id": "B",
        "textEn": "A risk assessment",
        "textAr": "تقييم مخاطر"
      },
      {
        "id": "C",
        "textEn": "Threat containment",
        "textAr": "احتواء تهديد"
      },
      {
        "id": "D",
        "textEn": "A lesson learned",
        "textAr": "درس مستفاد"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "A security incident is the formal term for events compromising CIA triad principles or security policy.",
    "explanationAr": "الحادث الأمني (Security Incident) هو المصطلح العلمي الدقيق لأي واقعة تلحق ضررًا بأحد أركان ثالوث أمن المعلومات (CIA).",
    "distractorExplanationsAr": {
      "B": "تقييم المخاطر عملية تحليل وحساب الخطر.",
      "C": "احتواء التهديد إحدى مراحل الاستجابة.",
      "D": "الدروس المستفادة المرحلة الختامية."
    },
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_wa_ma_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "The stage used to limit the spread of damage and isolate the affected part is called:",
    "questionAr": "المرحلة المستخدمة للحد من انتشار الضرر وعزل الجزء المصاب تُسمى:",
    "options": [
      {
        "id": "A",
        "textEn": "Preparation",
        "textAr": "التحضير"
      },
      {
        "id": "B",
        "textEn": "Containment",
        "textAr": "الاحتواء"
      },
      {
        "id": "C",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      },
      {
        "id": "D",
        "textEn": "Eradication",
        "textAr": "الاستئصال"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Containment limits damage spread by isolating infected network segments and hosts.",
    "explanationAr": "مرحلة الاحتواء (Containment) هي المرحلة المخصصة لعزل الجزء المتضرر ومنع انتشار العدوى.",
    "distractorExplanationsAr": {
      "A": "التحضير قبل الحادث.",
      "C": "الاستعادة استرجاع العمليات.",
      "D": "الاستئصال حذف الفيروسات."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_ma_mcq_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "The risks that represent the highest priority in the Risk Assessment Matrix are those with:",
    "questionAr": "المخاطر التي تمثل الأولوية القصوى في مصفوفة تقييم المخاطر هي تلك التي تتسم بـ:",
    "options": [
      {
        "id": "A",
        "textEn": "Low impact and rapid containment",
        "textAr": "أثر منخفض واحتواء سريع"
      },
      {
        "id": "B",
        "textEn": "High impact and high likelihood",
        "textAr": "أثر مرتفع واحتمالية مرتفعة"
      },
      {
        "id": "C",
        "textEn": "Low impact and low likelihood",
        "textAr": "أثر منخفض واحتمالية منخفضة"
      },
      {
        "id": "D",
        "textEn": "Medium impact and zero likelihood",
        "textAr": "أثر متوسط واحتمالية منعدمة"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "High Impact combined with High Likelihood defines critical priority risks.",
    "explanationAr": "المخاطر ذات الأثر المرتفع والاحتمالية المرتفعة هي أعلى درجات الخطر وتتطلب الأولوية القصوى للمعالجة.",
    "distractorExplanationsAr": {
      "A": "مخاطر منخفضة الأهمية.",
      "C": "أدنى درجات الخطر.",
      "D": "مخاطر غير حرجة."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_ma_mcq_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_a",
    "periodOrModelLabelAr": "النموذج (A)",
    "periodOrModelLabelEn": "Model (A)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 45",
    "sourcePageAr": "صفحة 45",
    "questionEn": "What does the “Eradication” stage mean in the incident response model?",
    "questionAr": "ماذا تعني مرحلة \"الاستئصال (Eradication)\" في نموذج الاستجابة للحوادث؟",
    "options": [
      {
        "id": "A",
        "textEn": "Establishing response procedures in advance.",
        "textAr": "وضع إجراءات الاستجابة مسبقًا."
      },
      {
        "id": "B",
        "textEn": "Removing the threat and its causes, such as deleting malware.",
        "textAr": "إزالة التهديد ومسبباته، مثل حذف البرمجيات الخبيثة."
      },
      {
        "id": "C",
        "textEn": "Restoring systems from a backup.",
        "textAr": "استعادة الأنظمة من نسخة احتياطية."
      },
      {
        "id": "D",
        "textEn": "Documenting lessons learned.",
        "textAr": "توثيق الدروس المستفادة."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Eradication removes root causes, malware components, and closes security holes.",
    "explanationAr": "مرحلة الاستئصال تعني القضاء الجذري على أسباب الهجوم عبر إزالة البرمجيات الخبيثة وسد الثغرات المستغلة.",
    "distractorExplanationsAr": {
      "A": "مرحلة التحضير.",
      "C": "مرحلة الاستعادة.",
      "D": "مرحلة الدروس المستفادة."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mb_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "Illustrate in detail the purpose of the “Detection” and “Eradication” stages within the six stages of incident response.",
    "questionAr": "وضّح بالتفصيل الهدف من مرحلتي \"الاكتشاف\" و\"الاستئصال\" ضمن المراحل الست للاستجابة للحوادث.",
    "actionVerb": "Illustrate in Detail",
    "actionVerbAr": "وضّح بالتفصيل دور مرحلة الاكتشاف ودور مرحلة الاستئصال",
    "keywords": [
      "Detection Stage Purpose",
      "Eradication Stage Purpose",
      "Security Alerts Analysis",
      "Malware Elimination",
      "Root Cause Removal"
    ],
    "keywordsAr": [
      "هدف مرحلة الاكتشاف",
      "هدف مرحلة الاستئصال",
      "تحليل التنبيهات الأمنية",
      "إزالة البرمجيات الخبيثة",
      "استئصال السبب الجذري"
    ],
    "suggestedModelAnswerEn": "Detection (Stage 2) aims to continuously monitor network traffic, analyze security alerts from monitoring tools, and quickly verify whether an anomaly constitutes an active security incident. Eradication (Stage 4) aims to completely purge all artifacts of the attack from the environment, including deleting viruses, removing rogue backdoors, and patching vulnerabilities so the exploit cannot be repeated.",
    "suggestedModelAnswerAr": "الهدف من مرحلة الاكتشاف (المرحلة 2) هو مراقبة حركة البيانات وتحليل تنبيهات الأجهزة ورصد أي نشاط مريب لتأكيد وقوع الحادث الأمني وتحديد نطاقه بسرعة. أما الهدف من مرحلة الاستئصال (المرحلة 4) فهو التطهير الكامل لبيئة العمل من بقايا الهجوم عبر حذف البرمجيات الخبيثة وتعطيل الحسابات المخترقة وسد الثغرات حتى لا يعود التهديد مرة أخرى.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mb_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "Explain the meaning of “Impact” and “Likelihood” in the context of risk assessment and how they contribute to calculating the risk level.",
    "questionAr": "اشرح معنى \"الأثر\" و\"الاحتمالية\" في سياق تقييم المخاطر وكيف يساهمان في حساب مستوى الخطر.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح مفهَمي الأثر والاحتمالية ودورهما في حساب مستوى الخطر",
    "keywords": [
      "Impact Definition",
      "Likelihood Definition",
      "Formula: Risk = Impact × Likelihood",
      "Quantifying Risk",
      "Risk Matrix Mapping"
    ],
    "keywordsAr": [
      "تعريف الأثر",
      "تعريف الاحتمالية",
      "معادلة الخطر = الأثر × الاحتمالية",
      "تحديد مستوى الخطر",
      "الإسقاط على مصفوفة المخاطر"
    ],
    "suggestedModelAnswerEn": "Impact defines the severity of consequences—such as financial loss, data theft, operational disruption, or reputational damage—if a risk actually occurs. Likelihood defines the probability or chance that the threat event will take place. Together, they calculate the overall Risk Level through multiplication: Risk Level = Impact × Likelihood. A high score on both creates a critical risk requiring immediate defensive action.",
    "suggestedModelAnswerAr": "الأثر (Impact) يعني حجم الخسائر والأضرار المادية أو المعنوية التي تلحق بالمؤسسة إذا تحقق التهديد (مثل تعطل الخوادم أو تسريب الأسرار). والاحتمالية (Likelihood) تعني فرصة ونسبة توقع حدوث هذا التهديد. ويساهم الاثنان معًا في تحديد مستوى الخطر بالمعادلة: مستوى الخطر = الأثر × الاحتمالية؛ فكلما ارتفعت قيمة العاملين معًا صُنف الخطر كـ 'حرج' يستوجب التدخل الفوري.",
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_mb_essay_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "Discuss the importance of the “Lessons Learned and Improvement” stage and how it contributes to preventing the recurrence of security incidents in the future.",
    "questionAr": "ناقش أهمية مرحلة \"الدروس المستفادة والتحسين\" وكيف تساهم في منع تكرار الحوادث الأمنية في المستقبل.",
    "actionVerb": "Discuss in Detail",
    "actionVerbAr": "ناقش أهمية الدروس المستفادة ودورها الوقائي المستقبلي",
    "keywords": [
      "Lessons Learned Importance",
      "Post-Incident Review",
      "Policy Improvement",
      "Staff Training",
      "Preventing Recurrence"
    ],
    "keywordsAr": [
      "أهمية الدروس المستفادة",
      "المراجعة بعد الحادث",
      "تطوير السياسات",
      "تدريب الموظفين",
      "منع تكرار الهجوم"
    ],
    "suggestedModelAnswerEn": "The Lessons Learned and Improvement stage (Stage 6) transforms an incident into an organizational learning opportunity. The security team holds a debrief meeting to analyze root causes, response bottlenecks, and tool performance. By documenting lessons, updating firewall rules, improving training for employees, and refining emergency procedures, the organization closes the security loopholes that enabled the attack, significantly reducing recurrence risks.",
    "suggestedModelAnswerAr": "تكمن أهمية مرحلة الدروس المستفادة والتحسين (المرحلة 6) في تحويل الحادث إلى فرصة لتطوير المنظومة الدفاعية. يعقد الفريق اجتماع مراجعة شامل لمعرفة الثغرات التي نفذ منها المهاجم ونقاط الضعف في سرعة الاستجابة. ومن خلال توثيق هذه الدروس وتعديل إعدادات الحماية وتدريب الموظفين، تُسد الثغرات الجذرية وتمنع تكرار نفس السيناريو الهجومي مستقبلاً.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mb_essay_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "Compare the three types of security incidents mentioned in the lesson (information leakage, data tampering, and service disruption) in terms of their descriptions.",
    "questionAr": "قارن بين أنواع الحوادث الأمنية الثلاثة المذكورة في الدرس (تسريب المعلومات، التلاعب بالبيانات، وتعطل الخدمة) من حيث وصف كل منها.",
    "actionVerb": "Compare",
    "actionVerbAr": "قارن بين أوصاف الأنواع الثلاثة للحوادث الأمنية",
    "keywords": [
      "Information Leak (Confidentiality)",
      "Data Tampering (Integrity)",
      "Service Disruption (Availability)",
      "Incident Types Comparison"
    ],
    "keywordsAr": [
      "تسريب المعلومات (السرية)",
      "التلاعب بالبيانات (السلامة)",
      "تعطل الخدمة (التوافر)",
      "مقارنة أنواع الحوادث"
    ],
    "suggestedModelAnswerEn": "Comparison: 1) Information Leak: Confidential, sensitive personal or corporate data is exposed or transmitted to unauthorized external parties (breaching confidentiality). 2) Data Tampering: Information within systems is illegally modified, altered, corrupted, or deleted without authorization (breaching integrity). 3) Service Disruption: A server or system is rendered unavailable to legitimate users due to destructive attacks or Denial-of-Service (breaching availability).",
    "suggestedModelAnswerAr": "المقارنة بين الأنواع الثلاثة: 1) تسريب المعلومات: خروج أو تسرب بيانات شخصية أو سرية إلى أطراف خارجية غير مصرح لها بالاطلاع عليها (انتهاك السرية). 2) التلاعب بالبيانات: تعديل أو تزوير أو حذف البيانات داخل الأنظمة دون تصريح (انتهاك سلامة البيانات). 3) تعطل الخدمة: توقف الخدمات أو الأنظمة عن العمل وحرمان المستخدمين الشرعيين من الوصول إليها نتيجة هجمات حجب الخدمة (انتهاك التوافر).",
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_wa_mb_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "Unauthorized modification of data within a system is a typical example of:",
    "questionAr": "التعديل غير المصرح به للبيانات داخل النظام هو مثال نمطي على:",
    "options": [
      {
        "id": "A",
        "textEn": "Service disruption",
        "textAr": "تعطل الخدمة"
      },
      {
        "id": "B",
        "textEn": "Information leakage",
        "textAr": "تسريب المعلومات"
      },
      {
        "id": "C",
        "textEn": "Data tampering",
        "textAr": "التلاعب بالبيانات"
      },
      {
        "id": "D",
        "textEn": "Advance preparation",
        "textAr": "التحضير المسبق"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "Unauthorized modification of data violates integrity, directly defining data tampering.",
    "explanationAr": "تعديل البيانات وتغييرها دون إذن يمس سلامة البيانات (Integrity) ويُعرف علميًا بـ 'التلاعب بالبيانات'.",
    "distractorExplanationsAr": {
      "A": "تعطل الخدمة يمس التوافر.",
      "B": "تسريب المعلومات يمس السرية.",
      "D": "التحضير المسبق إجراء وقائي."
    },
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_wa_mb_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "The stage concerned with restoring systems and services to a safe and normal operating state, including restoration from a backup, is:",
    "questionAr": "المرحلة المعنية بإعادة الأنظمة والخدمات إلى حالة تشغيل آمنة وطبيعية، بما في ذلك الاستعادة من نسخة احتياطية، هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      },
      {
        "id": "B",
        "textEn": "Containment",
        "textAr": "الاحتواء"
      },
      {
        "id": "C",
        "textEn": "Detection",
        "textAr": "الاكتشاف"
      },
      {
        "id": "D",
        "textEn": "Preparation",
        "textAr": "التحضير"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Recovery is the stage focused on returning systems to safe production and restoring clean backups.",
    "explanationAr": "الاستعادة (Recovery) هي المرحلة الخامسة المخصصة لإعادة الخوادم والأنظمة للعمل الطبيعي واسترجاع النسخ الاحتياطية.",
    "distractorExplanationsAr": {
      "B": "الاحتواء عزل الأجهزة.",
      "C": "الاكتشاف رصد الهجوم.",
      "D": "التحضير إعداد الخطط مسبقًا."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mb_mcq_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "The risk level in the simplified model is calculated as follows:",
    "questionAr": "يتم حساب مستوى الخطر في النموذج المبسط على النحو التالي:",
    "options": [
      {
        "id": "A",
        "textEn": "Impact ÷ Likelihood",
        "textAr": "الأثر ÷ الاحتمالية"
      },
      {
        "id": "B",
        "textEn": "Impact + Likelihood",
        "textAr": "الأثر + الاحتمالية"
      },
      {
        "id": "C",
        "textEn": "Impact × Likelihood",
        "textAr": "الأثر × الاحتمالية"
      },
      {
        "id": "D",
        "textEn": "Impact − Likelihood",
        "textAr": "الأثر − الاحتمالية"
      }
    ],
    "correctAnswer": "C",
    "explanationEn": "The official formula for estimating risk level is: Impact × Likelihood.",
    "explanationAr": "المعادلة المعتمدة في منهج الوزارة لحساب مستوى الخطر هي: الأثر × الاحتمالية.",
    "distractorExplanationsAr": {
      "A": "القسمة غير صحيحة.",
      "B": "الجمع غير صحيح.",
      "D": "الطرح غير صحيح."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_mb_mcq_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_b",
    "periodOrModelLabelAr": "النموذج (B)",
    "periodOrModelLabelEn": "Model (B)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 46",
    "sourcePageAr": "صفحة 46",
    "questionEn": "What is meant by “Likelihood” in risk assessment?",
    "questionAr": "ما المقصود بـ \"الاحتمالية (Likelihood)\" في تقييم المخاطر؟",
    "options": [
      {
        "id": "A",
        "textEn": "The amount of expected harm if the event occurs.",
        "textAr": "مقدار الضرر المتوقع في حال وقوع الحدث."
      },
      {
        "id": "B",
        "textEn": "The likelihood or probability of the event or risk occurring.",
        "textAr": "احتمالية أو فرصة وقوع الحدث أو الخطر."
      },
      {
        "id": "C",
        "textEn": "The number of devices affected by the attack.",
        "textAr": "عدد الأجهزة المتأثرة بالهجوم."
      },
      {
        "id": "D",
        "textEn": "The speed of carrying out the response stages.",
        "textAr": "سرعة تنفيذ مراحل الاستجابة."
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Likelihood specifically denotes the probability that a security incident will take place.",
    "explanationAr": "الاحتمالية (Likelihood) تعني نسبة وفرصة وقوع التهديد الأمني أو الخطر.",
    "distractorExplanationsAr": {
      "A": "هذا تعريف الأثر (Impact).",
      "C": "نطاق الإصابة جزء من تقدير الأثر.",
      "D": "كفاءة سرعة الاستجابة."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_mc_essay_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 1,
    "type": "essay",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "Explain in detail how the “Recovery” and “Lessons Learned and Improvement” stages are carried out when handling a security incident such as a ransomware attack.",
    "questionAr": "اشرح بالتفصيل كيف يتم تنفيذ مرحلتي \"الاستعادة\" و\"الدروس المستفادة والتحسين\" عند التعامل مع حادث أمني مثل هجوم برامج الفدية (Ransomware).",
    "actionVerb": "Explain in Detail / Apply Scenario",
    "actionVerbAr": "اشرح بالتفصيل الاستعادة والدروس المستفادة في سيناريو هجوم الفدية",
    "keywords": [
      "Ransomware Recovery",
      "Clean Offline Backups",
      "Integrity Verification",
      "Post-Incident Analysis",
      "Patching Vulnerabilities"
    ],
    "keywordsAr": [
      "استعادة هجوم الفدية",
      "نسخ احتياطية نظيفة غير متصلة",
      "التحقق من سلامة البيانات",
      "التحليل بعد الحادث",
      "سد الثغرات"
    ],
    "suggestedModelAnswerEn": "In a ransomware attack: 1) Recovery: Systems must not be restored until malware is eradicated. The team formats compromised machines and restores data exclusively from clean, isolated offline backups created prior to the infection. Restored systems are tested in a sandbox before rejoining the network. 2) Lessons Learned: The team determines the initial infection vector (e.g., phishing email or unpatched RDP port), documents response delays, strengthens email filtering, enforces multi-factor authentication, and trains staff to prevent future ransomware infections.",
    "suggestedModelAnswerAr": "في سيناريو هجوم برامج الفدية (Ransomware): 1) مرحلة الاستعادة: لا تتم الاستعادة إلا بعد التأكد من عزل الهجوم واستئصاله تمامًا؛ حيث يتم تهيئة الأجهزة المصابة واسترجاع الملفات المشفرة حصريًا من نسخ احتياطية معزولة ونظيفة أُخذت قبل توقيت الإصابة، واختبارها في بيئة آمنة قبل ربطها بالشبكة. 2) مرحلة الدروس المستفادة: يجتمع الفريق لمعرفة كيف دخل الفيروس (هل عبر بريد تصيد أم منفذ RDP مفتوح؟)، وتُسد الثغرة فورًا، وتُحدث برامج الفلترة، ويُدرب الموظفون لضمان عدم تكرار مثل هذا الهجوم.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mc_essay_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 2,
    "type": "essay",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "Discuss the relationship between the “Containment” and “Eradication” stages and why containment should precede the removal of the cause.",
    "questionAr": "ناقش العلاقة بين مرحلتي \"الاحتواء\" و\"الاستئصال\" ولماذا يجب أن يسبق الاحتواء إزالة المسبب.",
    "actionVerb": "Discuss in Detail",
    "actionVerbAr": "ناقش العلاقة وحتمية أسبقية الاحتواء على الاستئصال",
    "keywords": [
      "Containment vs Eradication",
      "Blast Radius Limitation",
      "Premature Removal Failure",
      "Malware Proliferation",
      "Quarantine First"
    ],
    "keywordsAr": [
      "الاحتواء مقابل الاستئصال",
      "تحجيم نطاق الانفجار",
      "فشل الاستئصال المبكر",
      "تكاثر البرمجيات الخبيثة",
      "الحجر الصحي أولاً"
    ],
    "suggestedModelAnswerEn": "Containment and Eradication are sequential defensive barriers. Containment acts as a digital quarantine: it severs the infected system from the rest of the enterprise network to stop lateral movement. Containment must strictly precede Eradication because attempting to clean or delete malware on a connected machine alerts the attacker or triggers automated malware scripts to proliferate to other interconnected servers. Quarantining first ensures the threat is trapped in a box before it is destroyed.",
    "suggestedModelAnswerAr": "العلاقة بين الاحتواء والاستئصال هي علاقة مرحلية متكاملة لا غنى عن ترتيبها؛ فالاحتواء يمثل 'الحجر الصحي الرقمي' الذي يفصل الأجهزة المصابة عن بقية الشبكة لوقف تمدد الهجوم. ويجب أن يسبق الاحتواء عملية الاستئصال لأن محاولة حذف البرمجيات الخبيثة أثناء اتصال الجهاز بالشبكة ينبه المهاجم أو يدفع البرمجية الخبيثة للتكاثر والانتقال فورًا لأجهزة أخرى؛ فالعزل والحجر أولاً يضمن محاصرة الخطر داخل صندوق مغلق قبل تدميره والقضاء عليه.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mc_essay_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 3,
    "type": "essay",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "List the six stages of incident response in sequence, and explain how overlap or a return to previous stages may occur during actual incident response.",
    "questionAr": "اذكر المراحل الست للاستجابة للحوادث بالترتيب، واشرح كيف يمكن أن يحدث تداخل أو عودة لمراحل سابقة أثناء الاستجابة الفعلية للحوادث.",
    "actionVerb": "List in Sequence / Explain Iteration",
    "actionVerbAr": "اذكر المراحل الست بالترتيب مع شرح التداخل والرجوع لمراحل سابقة",
    "keywords": [
      "Six Stages in Sequence",
      "Preparation to Lessons Learned",
      "Non-Linear Reality",
      "Returning to Containment",
      "Dynamic Response"
    ],
    "keywordsAr": [
      "المراحل الست بالترتيب",
      "من التحضير للدروس المستفادة",
      "الواقع غير الخطي",
      "الرجوع للاحتواء",
      "الاستجابة الديناميكية"
    ],
    "suggestedModelAnswerEn": "The six stages in sequence: 1) Preparation, 2) Detection, 3) Containment, 4) Eradication, 5) Recovery, and 6) Lessons Learned. Although designed as a sequence, incident response in practice is an iterative cycle. For example: while in Recovery, administrators might uncover a new undetected backdoor planted by the attacker; the team must immediately pause recovery and loop back to Containment (isolating the system again) and Eradication (purging the backdoor) before resuming recovery.",
    "suggestedModelAnswerAr": "المراحل الست بالتسلسل: 1) التحضير، 2) الاكتشاف، 3) الاحتواء، 4) الاستئصال، 5) الاستعادة، 6) الدروس المستفادة. وعلى الرغم من أن هذا هو الترتيب المنطقي، إلا أن الممارسة العملية تتضمن حلقات تكرارية وعودة للوراء؛ ومثال ذلك: أثناء مرحلة 'الاستعادة' وإعادة تشغيل الخوادم، قد يكتشف مهندس الأمن وجود باب خلفي (Backdoor) أو ملف خبيث إضافي زرعه المخترق، فيتوقف فورًا ويعود بالخادم إلى مرحلة 'الاحتواء' (عزله مجددًا) ثم 'الاستئصال' (تطهيره) قبل معاودة الاستعادة.",
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mc_essay_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 4,
    "type": "essay",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "Explain how organizations use the “Risk Assessment Matrix” to classify risks and direct efforts toward effective initial treatment.",
    "questionAr": "اشرح كيف تستخدم المؤسسات \"مصفوفة تقييم المخاطر\" لتصنيف المخاطر وتوجيه الجهود نحو العلاج الأولي الفعّال.",
    "actionVerb": "Explain in Detail",
    "actionVerbAr": "اشرح كيفية استخدام المؤسسات لمصفوفة المخاطر لتوجيه جهود الحماية",
    "keywords": [
      "Risk Matrix Classification",
      "Directing Efforts",
      "Critical vs Low",
      "Cost-Effective Security",
      "Resource Prioritization"
    ],
    "keywordsAr": [
      "تصنيف مصفوفة المخاطر",
      "توجيه الجهود",
      "المخاطر الحرجة مقابل المنخفضة",
      "الأمان الفعّال بالتكلفة",
      "أولويات الموارد"
    ],
    "suggestedModelAnswerEn": "Organizations use the Risk Assessment Matrix to rank threats objectively rather than reacting randomly. By calculating Risk Level = Impact × Likelihood, risks are grouped into color-coded tiers (Critical, High, Medium, Low). Efforts and budgets are directed first toward Critical risks—those capable of causing existential operational damage and having a high probability—implementing immediate preventative controls, while low-probability and low-impact risks are accepted or monitored without wasting critical resources.",
    "suggestedModelAnswerAr": "تستخدم المؤسسات مصفوفة تقييم المخاطر لترتيب أولويات الأمان بشكل علمي وموضوعي بعيدًا عن العشوائية. فمن خلال معادلة (الخطر = الأثر × الاحتمالية)، يتم توزيع التهديدات على مستويات واضحة (حرجة، مرتفعة، متوسطة، منخفضة). وتُوجه جهود فريق الأمن والميزانيات فورًا نحو المخاطر 'الحرجة' لتأمينها بحلول قوية، بينما يتم التعامل مع المخاطر الضعيفة بالمراقبة فقط دون هدر الموارد المحدودة للمؤسسة.",
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_mc_mcq_1",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 5,
    "type": "mcq",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "The leakage of personal or confidential information to external parties is a security incident involving:",
    "questionAr": "تسريب معلومات شخصية أو سرية إلى أطراف خارجية هو حادث أمني يتضمن:",
    "options": [
      {
        "id": "A",
        "textEn": "Information leakage",
        "textAr": "تسريب المعلومات"
      },
      {
        "id": "B",
        "textEn": "Service disruption",
        "textAr": "تعطل الخدمة"
      },
      {
        "id": "C",
        "textEn": "Data tampering",
        "textAr": "التلاعب بالبيانات"
      },
      {
        "id": "D",
        "textEn": "Secure recovery",
        "textAr": "الاستعادة الآمنة"
      }
    ],
    "correctAnswer": "A",
    "explanationEn": "Disclosure of confidential information to unauthorized parties defines an information leakage incident.",
    "explanationAr": "تسرب البيانات السرية أو الشخصية لأطراف غير مخولة هو التعريف المباشر لـ 'تسريب المعلومات'.",
    "distractorExplanationsAr": {
      "B": "تعطل الخدمة توقف الخوادم.",
      "C": "التلاعب بالبيانات تعديلها وتزويرها.",
      "D": "الاستعادة الآمنة مرحلة استجابة."
    },
    "conceptRef": "incident-types"
  },
  {
    "id": "u2_l23_wa_mc_mcq_2",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 6,
    "type": "mcq",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "Analyzing what happened, documenting lessons learned, and improving controls to reduce the likelihood of recurrence are carried out during the:",
    "questionAr": "تحليل ما حدث، وتوثيق الدروس المستفادة، وتحسين الضوابط لتقليل احتمالية التكرار يتم خلال:",
    "options": [
      {
        "id": "A",
        "textEn": "Preparation stage",
        "textAr": "مرحلة التحضير"
      },
      {
        "id": "B",
        "textEn": "Containment stage",
        "textAr": "مرحلة الاحتواء"
      },
      {
        "id": "C",
        "textEn": "Eradication stage",
        "textAr": "مرحلة الاستئصال"
      },
      {
        "id": "D",
        "textEn": "Lessons Learned and Improvement stage",
        "textAr": "مرحلة الدروس المستفادة والتحسين"
      }
    ],
    "correctAnswer": "D",
    "explanationEn": "Stage 6 reviews the incident, documents learnings, and updates security controls to prevent recurrence.",
    "explanationAr": "مرحلة الدروس المستفادة والتحسين (المرحلة 6) هي المرحلة التي تهتم بتحليل الحادث وتوثيقه وتطوير الدفاعات لمنع تكراره.",
    "distractorExplanationsAr": {
      "A": "التحضير قبل الحادث.",
      "B": "الاحتواء عزل الأنظمة.",
      "C": "الاستئصال إزالة البرمجيات الخبيثة."
    },
    "conceptRef": "incident-stages"
  },
  {
    "id": "u2_l23_wa_mc_mcq_3",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 7,
    "type": "mcq",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "Risks with high impact and low likelihood in a Risk Assessment Matrix are usually classified as:",
    "questionAr": "المخاطر ذات الأثر المرتفع والاحتمالية المنخفضة في مصفوفة تقييم المخاطر تُصنف عادةً كـ:",
    "options": [
      {
        "id": "A",
        "textEn": "Very high risk (Critical)",
        "textAr": "خطر مرتفع جدًا (حرج)"
      },
      {
        "id": "B",
        "textEn": "Medium risk",
        "textAr": "خطر متوسط"
      },
      {
        "id": "C",
        "textEn": "Very low risk",
        "textAr": "خطر منخفض جدًا"
      },
      {
        "id": "D",
        "textEn": "No risk",
        "textAr": "منعدم الخطر"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "When Impact is High but Likelihood is Low, the matrix maps this combination into the Medium risk classification.",
    "explanationAr": "وفقًا لمصفوفة تقييم المخاطر في المنهج (جدول صفحة 47)، فإن الجمع بين أثر مرتفع واحتمالية منخفضة يقع في تصنيف 'خطر متوسط' (Medium Risk).",
    "distractorExplanationsAr": {
      "A": "الخطر الحرج يتطلب أثراً مرتفعاً واحتمالية مرتفعة معًا.",
      "C": "الخطر المنخفض جدًا يتطلب أثراً منخفضاً واحتمالية منخفضة.",
      "D": "لا يوجد خطر منعدم في الأمن السيبراني."
    },
    "conceptRef": "risk-matrix"
  },
  {
    "id": "u2_l23_wa_mc_mcq_4",
    "lessonId": "lesson-2-3",
    "lessonCode": "2-3",
    "lessonTitleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
    "lessonTitleEn": "Lesson 2-3: Incident Response and Risk Management",
    "assessmentType": "weekly_assessment",
    "assessmentTypeLabelAr": "التقييم الأسبوعي",
    "assessmentTypeLabelEn": "Weekly Assessment",
    "periodOrModel": "model_c",
    "periodOrModelLabelAr": "النموذج (C)",
    "periodOrModelLabelEn": "Model (C)",
    "questionOrder": 8,
    "type": "mcq",
    "sourcePage": "Page 47",
    "sourcePageAr": "صفحة 47",
    "questionEn": "The stage that involves detecting and confirming the occurrence of a security incident after advance preparation is the:",
    "questionAr": "المرحلة التي تتضمن اكتشاف وتأكيد وقوع حادث أمني بعد التحضير المسبق هي:",
    "options": [
      {
        "id": "A",
        "textEn": "Recovery",
        "textAr": "الاستعادة"
      },
      {
        "id": "B",
        "textEn": "Detection",
        "textAr": "الاكتشاف"
      },
      {
        "id": "C",
        "textEn": "Lessons Learned",
        "textAr": "الدروس المستفادة"
      },
      {
        "id": "D",
        "textEn": "Eradication",
        "textAr": "الاستئصال"
      }
    ],
    "correctAnswer": "B",
    "explanationEn": "Detection is Stage 2, following Preparation, tasked with recognizing and verifying security incidents.",
    "explanationAr": "مرحلة الاكتشاف (Detection) هي المرحلة الثانية التي تلي التحضير مباشرة وتُعنى برصد وتأكيد وقوع الهجوم.",
    "distractorExplanationsAr": {
      "A": "الاستعادة هي المرحلة الخامسة.",
      "C": "الدروس المستفادة هي المرحلة السادسة.",
      "D": "الاستئصال هي المرحلة الرابعة."
    },
    "conceptRef": "incident-stages"
  }
];

export const MINISTRY_ASSESSMENTS_HIERARCHY = {
  "lessons": [
    {
      "id": "lesson-2-1",
      "code": "2-1",
      "titleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
      "titleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
      "shortTitleAr": "تقنيات التشفير والمصادقة",
      "shortTitleEn": "Cryptographic Tech & Auth",
      "icon": "shield",
      "pageRange": "Pages 30–35",
      "pageRangeAr": "ص 30–35",
      "assessmentTypes": [
        {
          "id": "performance_tasks",
          "titleAr": "المهام الأدائية",
          "titleEn": "Performance Tasks",
          "icon": "task_alt",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Page 30",
              "sourcePageAr": "ص 30",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Page 31",
              "sourcePageAr": "ص 31",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "homework",
          "titleAr": "الواجب المنزلي",
          "titleEn": "Homework",
          "icon": "home_work",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Pages 30–31",
              "sourcePageAr": "ص 30–31",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Page 32",
              "sourcePageAr": "ص 32",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "weekly_assessment",
          "titleAr": "التقييم الأسبوعي",
          "titleEn": "Weekly Assessment",
          "icon": "assignment",
          "periodsOrModels": [
            {
              "id": "model_a",
              "titleAr": "النموذج (A)",
              "titleEn": "Model (A)",
              "sourcePage": "Pages 32–33",
              "sourcePageAr": "ص 32–33",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_b",
              "titleAr": "النموذج (B)",
              "titleEn": "Model (B)",
              "sourcePage": "Pages 33–34",
              "sourcePageAr": "ص 33–34",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_c",
              "titleAr": "النموذج (C)",
              "titleEn": "Model (C)",
              "sourcePage": "Pages 34–35",
              "sourcePageAr": "ص 34–35",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-2-2",
      "code": "2-2",
      "titleAr": "الدرس 2-2: تصميم أمان الشبكة",
      "titleEn": "Lesson 2-2: Network Security Design",
      "shortTitleAr": "تصميم أمان الشبكة",
      "shortTitleEn": "Network Security Design",
      "icon": "hub",
      "pageRange": "Pages 36–42",
      "pageRangeAr": "ص 36–42",
      "assessmentTypes": [
        {
          "id": "performance_tasks",
          "titleAr": "المهام الأدائية",
          "titleEn": "Performance Tasks",
          "icon": "task_alt",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Page 36",
              "sourcePageAr": "ص 36",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Pages 37–38",
              "sourcePageAr": "ص 37–38",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "homework",
          "titleAr": "الواجب المنزلي",
          "titleEn": "Homework",
          "icon": "home_work",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Pages 36–37",
              "sourcePageAr": "ص 36–37",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Pages 38–39",
              "sourcePageAr": "ص 38–39",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "weekly_assessment",
          "titleAr": "التقييم الأسبوعي",
          "titleEn": "Weekly Assessment",
          "icon": "assignment",
          "periodsOrModels": [
            {
              "id": "model_a",
              "titleAr": "النموذج (A)",
              "titleEn": "Model (A)",
              "sourcePage": "Pages 39–40",
              "sourcePageAr": "ص 39–40",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_b",
              "titleAr": "النموذج (B)",
              "titleEn": "Model (B)",
              "sourcePage": "Pages 40–41",
              "sourcePageAr": "ص 40–41",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_c",
              "titleAr": "النموذج (C)",
              "titleEn": "Model (C)",
              "sourcePage": "Pages 41–42",
              "sourcePageAr": "ص 41–42",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-2-3",
      "code": "2-3",
      "titleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
      "titleEn": "Lesson 2-3: Incident Response and Risk Management",
      "shortTitleAr": "الاستجابة للحوادث وإدارة المخاطر",
      "shortTitleEn": "Incident Response & Risk",
      "icon": "security_update_warning",
      "pageRange": "Pages 43–47",
      "pageRangeAr": "ص 43–47",
      "assessmentTypes": [
        {
          "id": "performance_tasks",
          "titleAr": "المهام الأدائية",
          "titleEn": "Performance Tasks",
          "icon": "task_alt",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Page 43",
              "sourcePageAr": "ص 43",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Page 44",
              "sourcePageAr": "ص 44",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "homework",
          "titleAr": "الواجب المنزلي",
          "titleEn": "Homework",
          "icon": "home_work",
          "periodsOrModels": [
            {
              "id": "period_1",
              "titleAr": "الفترة الأولى",
              "titleEn": "First Period",
              "sourcePage": "Pages 43–44",
              "sourcePageAr": "ص 43–44",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            },
            {
              "id": "period_2",
              "titleAr": "الفترة الثانية",
              "titleEn": "Second Period",
              "sourcePage": "Pages 44–45",
              "sourcePageAr": "ص 44–45",
              "totalQuestions": 4,
              "essayCount": 2,
              "mcqCount": 2
            }
          ]
        },
        {
          "id": "weekly_assessment",
          "titleAr": "التقييم الأسبوعي",
          "titleEn": "Weekly Assessment",
          "icon": "assignment",
          "periodsOrModels": [
            {
              "id": "model_a",
              "titleAr": "النموذج (A)",
              "titleEn": "Model (A)",
              "sourcePage": "Pages 45–46",
              "sourcePageAr": "ص 45–46",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_b",
              "titleAr": "النموذج (B)",
              "titleEn": "Model (B)",
              "sourcePage": "Page 46",
              "sourcePageAr": "ص 46",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            },
            {
              "id": "model_c",
              "titleAr": "النموذج (C)",
              "titleEn": "Model (C)",
              "sourcePage": "Page 47",
              "sourcePageAr": "ص 47",
              "totalQuestions": 8,
              "essayCount": 4,
              "mcqCount": 4
            }
          ]
        }
      ]
    }
  ]
};

/**
 * Filter questions by lesson, assessment type, period/model, and question kind filter
 * @param { lessonId: string, assessmentTypeId: string, periodOrModelId: string, filterType?: 'all' | 'essay' | 'mcq' } params
 * @returns {Array} Filtered list of questions in original source order
 */
export function getQuestionsByFilter({ lessonId, assessmentTypeId, periodOrModelId, filterType = 'all' }) {
  return MINISTRY_ASSESSMENTS_DATA.filter((q) => {
    const matchesLesson = q.lessonId === lessonId;
    const matchesType = q.assessmentType === assessmentTypeId;
    const matchesModel = q.periodOrModel === periodOrModelId;
    if (!matchesLesson || !matchesType || !matchesModel) return false;

    if (filterType === 'essay') return q.type === 'essay';
    if (filterType === 'mcq') return q.type === 'mcq';
    return true; // 'all'
  });
}

/**
 * Retrieve metadata for a specific assessment set
 */
export function getAssessmentMeta(lessonId, assessmentTypeId, periodOrModelId) {
  const lesson = MINISTRY_ASSESSMENTS_HIERARCHY.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  const assessmentType = lesson.assessmentTypes.find((t) => t.id === assessmentTypeId);
  if (!assessmentType) return null;
  const periodOrModel = assessmentType.periodsOrModels.find((p) => p.id === periodOrModelId);
  if (!periodOrModel) return null;

  return {
    lesson,
    assessmentType,
    periodOrModel,
  };
}

/**
 * Retrieve question by unique ID
 */
export function getQuestionById(questionId) {
  return MINISTRY_ASSESSMENTS_DATA.find((q) => q.id === questionId) || null;
}
