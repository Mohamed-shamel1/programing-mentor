/**
 * Unit 2: Cybersecurity — Master Final Revision Dataset (Streamlined Edition)
 * Egyptian Thanawya Amma Grade 11 AI & Computer Science Curriculum
 * Unified Bilingual Source (Official English Terminology + Concise Exam Sentences + Arabic Explanations)
 * Optimized for strict A4 Landscape single-page layout without clipping or overflow.
 */

export const unit02MasterSummaryData = {
  header: {
    titleEn: 'Unit 2 — Cybersecurity | Final Revision',
    titleAr: 'الوحدة الثانية: الأمن السيبراني | المراجعة النهائية',
    subtitleEn: 'Based on the curriculum and ministry assessment questions (Pages 30–47)',
    subtitleAr: 'وفق المنهج المعتمد وأسئلة تقييمات الوزارة الرسمية',
    badgeEn: 'A4 Landscape Blueprint',
    badgeAr: 'مخطط A4 أفقي',
  },

  // --------------------------------------------------------------------------
  // LESSON 2-1: CRYPTOGRAPHIC TECHNOLOGIES & AUTHENTICATION
  // --------------------------------------------------------------------------
  lesson21: {
    id: 'lesson-2-1',
    badge: '2-1',
    titleEn: 'Cryptographic Technologies & Authentication',
    titleAr: 'تقنيات التشفير والمصادقة',

    // Visual 1: Complete TLS Handshake & CA Trust Cycle (4-Step Lifecycle)
    tlsHandshake: {
      titleEn: 'TLS Handshake & CA Trust Cycle',
      titleAr: 'دورة مصافحة TLS وتوثيق هيئة الشهادات (CA)',
      steps: [
        {
          num: '1',
          nameEn: 'CA Issuance & Request',
          nameAr: 'إصدار الـ CA وطلب الاتصال',
          descEn: 'CA binds domain to Server Public Key. Browser sends HTTPS request.',
          descAr: 'تصدر CA شهادة بمفتاح السيرفر العام، ويبدأ المتصفح الاتصال.',
        },
        {
          num: '2',
          nameEn: 'Cert & CA Trust Check',
          nameAr: 'فحص الشهادة وسلسلة الثقة',
          descEn: 'Server sends cert. Browser validates CA signature via Root CA & domain.',
          descAr: 'يرسل السيرفر الشهادة؛ يتحقق المتصفح من توقيع CA لمنع الانتحال.',
        },
        {
          num: '3',
          nameEn: 'Key Agreement & Private Key',
          nameAr: 'تبادل المفاتيح وفك التشفير',
          descEn: 'Browser encrypts Session Key with Public Key; Server decrypts with Private Key.',
          descAr: 'المتصفح يشفر مفتاح الجلسة بالمفتاح العام؛ السيرفر يفكه بمفتاحه الخاص.',
        },
        {
          num: '4',
          nameEn: 'Fast Symmetric Stream',
          nameAr: 'نقل مشفر سريع بالجلسة',
          descEn: 'Both use shared Session Key for ultra-fast bulk HTTP data encryption.',
          descAr: 'الطرفان يشفران كل بيانات الويب بمفتاح الجلسة بسرعة وكفاءة.',
        },
      ],
      divisionOfRoles: {
        titleEn: 'Division of Roles (تقسيم الأدوار للامتحان)',
        en: 'Public-Key: Safe key agreement • Symmetric: Fast bulk data exchange.',
        ar: 'المفتاح العام لتبادل المفاتيح بأمان • والمفتاح المتماثل لنقل البيانات بسرعة فائقة.',
      },
    },

    // Symmetric vs Asymmetric Comparison Table
    cryptoTable: {
      titleEn: 'Symmetric vs. Asymmetric Cryptography',
      titleAr: 'المقارنة بين التشفير المتماثل وغير المتماثل',
      rows: [
        {
          typeEn: 'Symmetric (Common-Key)',
          typeAr: 'المتماثل (المفتاح المشترك)',
          keysEn: '1 Shared Key • Ultra-Fast',
          keysAr: 'مفتاح مشترك واحد • فائق السرعة',
          en: 'Uses a single shared key for bulk data; very fast; challenges: safe key sharing.',
          ar: 'مفتاح مشترك واحد؛ فائق السرعة للبيانات الضخمة؛ التحدي: تبادل المفتاح بأمان.',
        },
        {
          typeEn: 'Asymmetric (Public-Key)',
          typeAr: 'غير المتماثل (المفتاح العام)',
          keysEn: 'Key Pair (Public + Private) • Slower',
          keysAr: 'زوج مفاتيح (عام + خاص) • أبطأ حسابياً',
          en: 'Public key encrypts, private key decrypts; safely solves key sharing over public networks.',
          ar: 'مفتاح عام للتشفير ومفتاح خاص سري للفك؛ يحل معضلة تبادل المفاتيح بأمان.',
        },
      ],
    },

    // Digital Certificate vs Digital Signature Table
    certSigTable: {
      titleEn: 'Digital Certificate & CA vs. Digital Signature',
      titleAr: 'الشهادة الرقمية وهيئة CA مقابل التوقيع الرقمي',
      rows: [
        {
          itemEn: 'Digital Certificate (via CA)',
          itemAr: 'الشهادة الرقمية (عبر هيئة CA)',
          roleEn: 'Server Authenticity & Domain Binding',
          roleAr: 'إثبات هوية الخادم والنطاق',
          en: 'Issued by trusted CA to bind domain & public key; does NOT guarantee safe content.',
          ar: 'تصدرها هيئة CA لربط السيرفر بنطاقه وإثبات أصالته (لا تضمن أمان أو مصداقية المحتوى).',
        },
        {
          itemEn: 'Digital Signature',
          itemAr: 'التوقيع الرقمي',
          roleEn: 'Integrity & Non-repudiation',
          roleAr: 'كشف التلاعب وعدم الإنكار',
          en: 'Signed with sender’s private key; detects tampering & guarantees non-repudiation.',
          ar: 'يُنشأ بالمفتاح الخاص للمرسل لكشف أي تلاعب بالبيانات وتأكيد عدم الإنكار.',
        },
      ],
    },

    // Authentication Factors & 2FA / MFA
    auth: {
      titleEn: 'Authentication Factors & 2FA / MFA',
      titleAr: 'فئات المصادقة والمصادقة متعددة العوامل',
      factors: [
        { catEn: 'Knowledge (معرفة)', meanEn: 'Something you know', egEn: 'Password, PIN, Secret Question' },
        { catEn: 'Possession (حيازة)', meanEn: 'Something you have', egEn: 'Smartphone, SMS OTP, Token' },
        { catEn: 'Biometrics (حيوية)', meanEn: 'Something you are', egEn: 'Fingerprint, Face ID' },
      ],
      ruleEn: '2FA Rule: Requires 2 factors from 2 distinct categories. MFA blocks unauthorized logins if a password leaks.',
      ruleAr: 'قاعدة 2FA: تتطلب عاملين من فئتين مختلفتين كلياً. نظام MFA يمنع الاختراق فوراً حال تسرب كلمة المرور.',
    },
  },

  // --------------------------------------------------------------------------
  // LESSON 2-2: NETWORK SECURITY DESIGN
  // --------------------------------------------------------------------------
  lesson22: {
    id: 'lesson-2-2',
    badge: '2-2',
    titleEn: 'Network Security Design',
    titleAr: 'تصميم أمان الشبكة',

    // Visual 2: Network Topology Flow (Internet -> FW -> DMZ -> FW -> Internal)
    topology: {
      titleEn: 'Network Defense & DMZ Architecture',
      titleAr: 'طوبولوجيا أمان الشبكة والـ DMZ',
      flow: [
        { id: 'net', nameEn: 'Internet', nameAr: 'إنترنت عام' },
        { id: 'fw1', nameEn: 'Firewall', nameAr: 'جدار خارجي' },
        { id: 'dmz', nameEn: 'DMZ (Web)', nameAr: 'خادم الويب', isDmz: true },
        { id: 'fw2', nameEn: 'Firewall', nameAr: 'جدار داخلي' },
        { id: 'db', nameEn: 'Internal DB', nameAr: 'قواعد البيانات' },
      ],
    },

    // Core Defenses Table
    defensesTable: {
      titleEn: 'Core Network Defenses',
      titleAr: 'أسلحة أمان الشبكة الأساسية',
      rows: [
        {
          nameEn: 'Firewall (جدار الحماية)',
          en: 'Monitors traffic; allows or blocks connections based on predefined security rules.',
          ar: 'يفحص الترافيك ويسمح أو يمنع الاتصالات وفق قواعد أمنية مسبقة.',
        },
        {
          nameEn: 'VPN (الشبكة الافتراضية)',
          en: 'Encrypted logical tunnel over public networks for secure remote access & Wi-Fi safety.',
          ar: 'نفق مشفر عبر شبكة عامة لتأمين الوصول عن بعد والحماية من التنصت عبر Wi-Fi.',
        },
        {
          nameEn: 'DMZ (المنطقة العازلة)',
          en: 'Buffer subnet hosting public servers; isolates & protects sensitive internal databases.',
          ar: 'شبكة عازلة تضع خوادم الويب العامة في معزل لمنع الوصول المباشر لقواعد البيانات.',
        },
      ],
    },

    // Defense in Depth 4 Layers
    defenseInDepth: {
      titleEn: 'Defense in Depth (4 Coordinated Layers)',
      titleAr: 'الدفاع في العمق (4 طبقات متسلسلة)',
      principleEn: 'If one layer fails, subsequent layers maintain protection to minimize risk.',
      principleAr: 'إذا فشلت طبقة تظل باقي الطبقات قائمة لتقليل الخطر ومنع الاختراق الكامل.',
      layers: [
        { num: '1', areaEn: 'Network Entry (المدخل)', ctrlEn: 'Firewall', descEn: 'Filters ports & traffic.' },
        { num: '2', areaEn: 'Comm. Path (المسار)', ctrlEn: 'VPN', descEn: 'Encrypts remote data.' },
        { num: '3', areaEn: 'Server Place (الخوادم)', ctrlEn: 'DMZ Subnet', descEn: 'Isolates web from DB.' },
        { num: '4', areaEn: 'Endpoints (الأجهزة)', ctrlEn: 'Antivirus & OS', descEn: 'Protects user PCs.' },
      ],
    },

    // Perimeter Security vs Zero Trust Table
    zeroTrustTable: {
      titleEn: 'Perimeter Security vs. Zero Trust Approach',
      titleAr: 'الأمان المحيطي مقابل انعدام الثقة (Zero Trust)',
      rows: [
        {
          modelEn: 'Perimeter (المحيطي التقليدي)',
          conceptEn: 'Trust inside, distrust outside',
          en: 'Trusts internal devices; weakened by cloud computing and remote work.',
          ar: 'يثق تلقائياً بما هو داخل الشبكة؛ تراجعت فعاليته مع السحابة والعمل عن بعد.',
        },
        {
          modelEn: 'Zero Trust (انعدام الثقة)',
          conceptEn: 'Never trust, always verify',
          en: 'Never trusts by default; verifies every request based on identity & context.',
          ar: 'لا يثق بأي طلب تلقائياً؛ يتحقق باستمرار بناءً على الهوية والصلاحيات والسياق.',
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // LESSON 2-3: INCIDENT RESPONSE & RISK MANAGEMENT
  // --------------------------------------------------------------------------
  lesson23: {
    id: 'lesson-2-3',
    badge: '2-3',
    titleEn: 'Incident Response & Risk Management',
    titleAr: 'الاستجابة للحوادث وإدارة المخاطر',

    // Incident Definition & 3 Types Table
    incidentTable: {
      titleEn: 'Security Incident & Typical Types',
      titleAr: 'الحادث الأمني وأنواعه النموذجية',
      defEn: 'Actual damage occurring due to an information security problem affecting the CIA triad.',
      defAr: 'موقف يحدث فيه ضرر فعلي يؤثر على سرية أو سلامة أو توافر المعلومات (ثالوث CIA).',
      rows: [
        { typeEn: 'Information Leak', ciaEn: 'Confidentiality (السرية)', descEn: 'Confidential data leaked outside.' },
        { typeEn: 'Data Tampering', ciaEn: 'Integrity (السلامة)', descEn: 'Data altered without authorization.' },
        { typeEn: 'Service Outage', ciaEn: 'Availability (التوافر)', descEn: 'Server knocked offline by attack.' },
      ],
    },

    // Visual 3: Six Stages of Incident Response with Full Explanations
    sixStagesTable: {
      titleEn: 'Six Stages of Incident Response (Functions & Flow)',
      titleAr: 'المراحل الست للاستجابة للحوادث (الوظائف والترتيب)',
      stages: [
        {
          num: '1',
          nameEn: 'Preparation',
          nameAr: 'التحضير',
          descEn: 'Prepare response plans, tools and team.',
          descAr: 'إعداد خطط وأدوات وفريق الاستجابة مسبقاً.',
        },
        {
          num: '2',
          nameEn: 'Detection',
          nameAr: 'الاكتشاف',
          descEn: 'Detect and confirm the security incident.',
          descAr: 'اكتشاف ورصد وتأكيد وقوع الحادث الأمني.',
        },
        {
          num: '3',
          nameEn: 'Containment',
          nameAr: 'الاحتواء',
          descEn: 'Isolate affected systems to prevent spreading.',
          descAr: 'عزل الأجهزة المصابة لوقف تفشي الضرر.',
        },
        {
          num: '4',
          nameEn: 'Eradication',
          nameAr: 'الاستئصال',
          descEn: 'Remove malware and fix vulnerabilities.',
          descAr: 'إزالة البرمجيات الخبيثة وسد الثغرات المسببة.',
        },
        {
          num: '5',
          nameEn: 'Recovery',
          nameAr: 'الاستعادة',
          descEn: 'Restore systems and verify safe operation.',
          descAr: 'استعادة الأنظمة والتأكد من تشغيلها الآمن.',
        },
        {
          num: '6',
          nameEn: 'Lessons Learned',
          nameAr: 'الدروس والوقاية',
          descEn: 'Analyze the incident and improve defenses.',
          descAr: 'تحليل الحادث وتطوير الدفاعات لمنع تكراره.',
        },
      ],
    },

    // Order Logic & Crucial Distinctions
    orderMatters: {
      titleEn: 'Order Logic & Key Distinctions',
      titleAr: 'منطق الترتيب والفروق الجوهرية للامتحان',
      distinctions: [
        {
          titleEn: 'Containment ≠ Eradication',
          ruleEn: 'Containment: Stop the spread (isolate) | Eradication: Remove the cause (malware).',
          ruleAr: 'الاحتواء: عزل لوقف الانتشار | الاستئصال: إزالة السبب الجذري والبرمجيات الخبيثة.',
        },
        {
          titleEn: 'Eradication ≠ Recovery',
          ruleEn: 'Eradicate before restoring; restoring too early means the incident may recur.',
          ruleAr: 'الاستئصال يسبق الاستعادة؛ الاستعادة المبكرة تعني أن الحادث قد يتكرر فوراً.',
        },
      ],
      iterativeNoteEn: 'Real-world: Taught in sequential order (1-6), but practical response is iterative (stages may overlap or loop back).',
    },

    // Visual 4: Risk Assessment Formula & 3x3 Matrix
    riskAssessment: {
      titleEn: 'Risk Assessment & Priority Matrix',
      titleAr: 'معادلة تقييم المخاطر ومصفوفة 3×3',
      formulaEn: 'Risk = Impact × Likelihood (Multiplication, NOT addition)',
      formulaAr: 'الخطر = التأثير × الاحتمالية (ضرب وليس جمع)',
      priorityEn: 'Priority Rule: High-Impact + High-Likelihood risks (Critical) are addressed first.',
      matrix: [
        { impact: 'High', likelihood: 'Low', level: 'Medium', color: '#fef08a' },
        { impact: 'High', likelihood: 'Medium', level: 'High', color: '#fed7aa' },
        { impact: 'High', likelihood: 'High', level: 'Critical (1st)', color: '#fca5a5' },
        { impact: 'Medium', likelihood: 'Low', level: 'Low', color: '#bbf7d0' },
        { impact: 'Medium', likelihood: 'Medium', level: 'Medium', color: '#fef08a' },
        { impact: 'Medium', likelihood: 'High', level: 'High', color: '#fed7aa' },
        { impact: 'Low', likelihood: 'Low', level: 'Very Low', color: '#dcfce7' },
        { impact: 'Low', likelihood: 'Medium', level: 'Low', color: '#bbf7d0' },
        { impact: 'Low', likelihood: 'High', level: 'Medium', color: '#fef08a' },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // BOTTOM BAR: CRITICAL EXAM TRAPS & SCIENTIFIC NUANCES
  // --------------------------------------------------------------------------
  bottomTraps: {
    titleEn: 'Critical Exam Traps & Scientific Nuances',
    titleAr: 'أفخاخ الامتحانات والتنبيهات العلمية الذهبية',
    traps: [
      {
        id: 'trap-2fa',
        titleEn: '2FA Trap: Same Category',
        descEn: 'Password + Security Question is NOT 2FA (both are Knowledge). Requires 2 different factor categories.',
        descAr: 'كلمة المرور + سؤال الأمان ليسا 2FA (كلاهما معرفة). يلزم دمج فئتين مختلفتين كلياً.',
      },
      {
        id: 'trap-incident',
        titleEn: 'Incident Trap: Routine Updates',
        descEn: 'A routine software update or feature addition is NOT a security incident (no actual damage).',
        descAr: 'التحديث البرمجي والصيانة الدورية ليست حادثاً أمنياً لعدم وجود ضرر فعلي.',
      },
      {
        id: 'trap-recovery',
        titleEn: 'Recovery Trap: Premature Restore',
        descEn: 'Restoring backups before eliminating the cause means the same incident may recur.',
        descAr: 'الاستعادة قبل إزالة الفيروس وسد الثغرة تؤدي إلى أن الحادث ذاته قد يتكرر (may recur).',
      },
      {
        id: 'trap-limits',
        titleEn: 'Scientific Fact: Security is Never Absolute',
        descEn: 'Firewalls, DMZ, and HTTPS isolate assets and reduce risk, but do NOT guarantee 100% invulnerability.',
        descAr: 'التشفير والجدار الناري والـ DMZ تقلل المخاطر وتمنع الوصول المباشر، لكنها لا توفر حصانة 100%.',
      },
    ],
  },

  // Footer metadata
  footer: {
    curriculumEn: 'Grade 11 Secondary — AI & Computer Science',
    coverageNoteEn: '100% Aligned with Official Ministry Assessments & Performance Tasks (Pages 30–47)',
  },
};
