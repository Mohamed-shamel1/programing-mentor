/**
 * Chapter 3: Web Applications
 * Lesson 1: The Three Tiers of Web Applications
 * Comprehensive Bilingual Educational Data (Secondary 2 - Languages)
 * 
 * Based on:
 * - Official Ministry Textbook (Unit 3, Lesson 1)
 * - Ministry Official Weekly Assessments (Models A, B, C & Performance Tasks)
 * - Al-Faez Computer Science Textbook (Pages 94–98)
 */

export const CHAPTER_03_METADATA = {
  chapterNumber: 3,
  chapterTitleEn: "Web Applications",
  chapterTitleAr: "تطبيقات الويب",
  lessonNumber: "Lesson 3-1",
  lessonTitleEn: "The Three Tiers of Web Applications",
  lessonTitleAr: "الطبقات الثلاث لتطبيقات الويب",
  gradeLevelEn: "Secondary 2 — Languages (First Term)",
  gradeLevelAr: "الصف الثاني الثانوي — لغات (الفصل الدراسي الأول)",
  subjectEn: "Programming and Artificial Intelligence",
  subjectAr: "البرمجة والذكاء الاصطناعي",
  totalPages: 3,
  targetFormat: "A4 Portrait (210 × 297 mm)",
  disclaimerEn: "Educational Booklet & Model Answers for Classroom Revision",
  disclaimerAr: "ملزمة تعليمية ونماذج إجابة استرشادية للمراجعة المدرسية",
};

/**
 * PAGE 1: Understanding Web Applications & The Three-Tier Architecture
 */
export const PAGE_1_DATA = {
  header: {
    badgeEn: "A4 Portrait — Page 1 of 3",
    badgeAr: "الصفحة الأولى من 3",
    titleEn: "Understanding Web Applications & The Three Tiers",
    titleAr: "مفهوم تطبيقات الويب والمعمارية ثلاثية الطبقات",
    subtitleEn: "Fundamental Concepts, Core Responsibilities, and Comparative Analysis",
    subtitleAr: "المفاهيم التأسيسية، المسؤوليات المحورية، والتحليل المقارن",
  },

  // Section A: What is a Web Application?
  webAppIntro: {
    sectionTitleEn: "What Is a Web Application?",
    sectionTitleAr: "ما هو تطبيق الويب؟ (Web Application)",
    officialDefinitionEn:
      "A web application is a software program accessed and operated through a web browser over a network (the Internet or intranet), without requiring users to install dedicated software on their local client devices.",
    pedagogicalExplanationAr:
      "تطبيق بتفتحه وتستخدمه مباشرة من داخل متصفح الإنترنت (زي Chrome أو Edge أو Safari) من أي جهاز متصل بالشبكة، من غير ما تحتاج تنزل وتسطب أي برنامج خاص على جهازك. كل المطلوب هو متصفح وإنترنت!",
    coreCharacteristics: [
      {
        en: "Runs inside standard web browsers across multiple platforms (Windows, macOS, Android, iOS).",
        ar: "يعمل داخل المتصفحات القياسية على جميع أنظمة التشغيل دون الحاجة لتثبيت برامج منفصلة.",
      },
      {
        en: "Data and processing are centralized on remote servers rather than stored entirely on the client device.",
        ar: "المعالجة والبيانات مركزية على خوادم بعيدة وليست مخزنة بالكامل على جهاز المستخدم.",
      },
      {
        en: "Seamless automatic updates handled on the server side without user intervention.",
        ar: "تحديثات برمجية فورية وسلسة تتم على السيرفر مباشرة دون تحميل وتثبيت من الطالب.",
      },
    ],
    familiarExamples: [
      { name: "YouTube", categoryEn: "Video Streaming", categoryAr: "بث ومشاركة الفيديو", icon: "video" },
      { name: "Facebook", categoryEn: "Social Networking (SNS)", categoryAr: "شبكة تواصل اجتماعي", icon: "users" },
      { name: "Amazon", categoryEn: "E-Commerce", categoryAr: "تجارة وتسوق إلكتروني", icon: "shopping-cart" },
      { name: "Gmail", categoryEn: "Webmail Service", categoryAr: "خدمة بريد إلكتروني", icon: "mail" },
      { name: "Google Maps", categoryEn: "Navigation & GIS", categoryAr: "خرائط وملاحة تفاعلية", icon: "map-pin" },
    ],
  },

  // Section B: Architecture Philosophy
  architecturePhilosophy: {
    sectionTitleEn: "The Three-Tier Architecture Philosophy",
    sectionTitleAr: "فلسفة تقسيم تطبيق الويب إلى ثلاث طبقات",
    conceptEn:
      "To ensure robust software engineering, standard web applications divide their operations into three specialized, cooperating layers: the Frontend, the Backend, and the Database.",
    conceptAr:
      "لضمان الكفاءة والأمان، يقسم مهندسو البرمجيات تطبيق الويب إلى 3 طبقات مستقلة ومتعاونة: طبقة تتعامل مع عين وتفاعل المستخدم، وطبقة تفكر وتحسب وتتخذ القرارات في الخادم، وطبقة تحفظ وتدير البيانات بأمان.",
    pedagogicalNoteAr:
      "ملحوظة تعليمية مهمة: معمارية الطبقات الثلاث (Three-Tier Architecture) هي النموذج المعياري الدراسي الأساسي المعتمد في المنهج لتوضيح فصل المهام، بينما قد تدمج بعض التطبيقات المصغرة في الواقع العملي بعض هذه الوظائف.",
    coreBenefits: [
      {
        titleEn: "Separation of Concerns",
        titleAr: "فصل المسؤوليات",
        descEn: "Each tier focuses on its specific specialty (UI, logic, or data storage) without clutter.",
        descAr: "كل طبقة تركز على مهمتها المحددة (عرض، معالجة، أو حفظ) دون تداخل.",
      },
      {
        titleEn: "Enhanced Security",
        titleAr: "أمان البيانات",
        descEn: "Direct access to the database from the client browser is strictly prevented; queries pass through the Backend.",
        descAr: "حظر الاتصال المباشر بين متصفح العميل وقاعدة البيانات، وحصر الاستعلامات عبر الخادم فقط.",
      },
      {
        titleEn: "Maintainability & Scalability",
        titleAr: "سهولة الصيانة والتطوير",
        descEn: "Developers can update business logic or upgrade database capacity without altering the user-facing interface.",
        descAr: "إمكانية ترقية وتعديل كود الخادم أو زيادة سعة التخزين دون الحاجة لإعادة تصميم الواجهة.",
      },
    ],
  },

  // Sections C, D, E: The Three Tiers Breakdown
  tiers: [
    {
      id: "frontend",
      number: "1",
      nameEn: "Frontend (Client-Side)",
      nameAr: "الواجهة الأمامية",
      badgeColor: "#059669",
      bgLight: "#ecfdf5",
      borderLight: "#a7f3d0",
      definitionEn:
        "The client-side component of a web application that users see, interact with, and operate directly inside their web browser.",
      explanationAr:
        "الواجهة اللي عين المستخدم بتشوفها وإيده بتدوس عليها: القوائم، الأزرار، مربعات البحث، ونماذج إدخال البيانات.",
      responsibilities: [
        { en: "Displaying user interface elements, multimedia, and styled layouts.", ar: "عرض وتنسيق النصوص، الصور، الفيديوهات، ومكونات الواجهة." },
        { en: "Capturing user inputs, keyboard typing, clicks, and gestures.", ar: "استقبال مدخلات وضغطات المستخدم وتفاعلاته المختلفة." },
        { en: "Formatting and sending user requests (HTTP requests) to the Backend.", ar: "إرسال طلبات المستخدم إلى خادم التطبيق (Backend) عبر الشبكة." },
        { en: "Rendering the processed results returned from the Backend.", ar: "استقبال البيانات المعالجة من الخادم وعرضها للمستخدم بشكل جذاب." },
      ],
      realWorldExampleEn: "Amazon product search bar, YouTube video player interface, Facebook comment box.",
      realWorldExampleAr: "شريط البحث في أمازون، مشغل الفيديو وأزرار التحكم في يوتيوب، مربع كتابة المنشور في فيسبوك.",
      keyTerms: ["User Interface (UI)", "Client-side", "Display", "User Interaction", "Input Reception"],
    },
    {
      id: "backend",
      number: "2",
      nameEn: "Backend (Server-Side)",
      nameAr: "خادم التطبيق والمعالجة",
      badgeColor: "#1d4ed8",
      bgLight: "#eff6ff",
      borderLight: "#bfdbfe",
      definitionEn:
        "The server-side component of a web application that operates behind the scenes, responsible for processing user requests, executing application logic, and making decisions.",
      explanationAr:
        "العقل المفكر والمطبخ غير المرئي في السيرفر؛ بيستلم الطلبات، ينفذ الحسابات وقواعد العمل، يفحص الصلاحيات، ويكلم قاعدة البيانات.",
      responsibilities: [
        { en: "Receiving and parsing user requests forwarded by the Frontend.", ar: "استقبال وفحص طلبات المستخدم القادمة من الواجهة الأمامية." },
        { en: "Executing business logic, calculations, algorithms, and decision-making.", ar: "تنفيذ منطق التطبيق، خوارزميات الترتيب، والعمليات الحسابية." },
        { en: "Authenticating user credentials and validating permissions (Security).", ar: "التحقق من صحة كلمات المرور وتراخيص الدخول (الأمان)." },
        { en: "Formulating queries, fetching data from the Database, and verifying stock.", ar: "إنشاء استعلامات قاعدة البيانات، جلب السجلات، والتحقق من توافر المخزون." },
        { en: "Formatting response data (e.g. JSON/HTML) and dispatching it to the Frontend.", ar: "تنسيق البيانات المعالجة وإرسالها في حزمة استجابة منسقة للواجهة." },
      ],
      realWorldExampleEn: "Running search ranking algorithm, calculating shopping cart discounts & taxes, verifying password.",
      realWorldExampleAr: "تشغيل خوارزمية البحث والترتيب، حساب الخصومات والضرائب في السلة، فحص صحة كلمة المرور.",
      keyTerms: ["Server-side", "Application Logic", "Processing", "Decision-Making", "Authentication"],
    },
    {
      id: "database",
      number: "3",
      nameEn: "Database (Data Tier)",
      nameAr: "قاعدة البيانات والتخزين",
      badgeColor: "#b45309",
      bgLight: "#fffbeb",
      borderLight: "#fde68a",
      definitionEn:
        "The dedicated storage system that persistently stores, organizes, manages, and retrieves application records and files upon request.",
      explanationAr:
        "الخزنة الرقمية الثابتة والمنظمة؛ مكان تخزين وحفظ السجلات والملفات في جداول آمنة، بتستجيب لاستعلامات السيرفر وتديله البيانات المطلوبة.",
      responsibilities: [
        { en: "Persistently storing structured data (user profiles, products, order records).", ar: "التخزين الدائم والمنظم للبيانات والجداول دون فقدانها عند إغلاق التطبيق." },
        { en: "Executing database queries sent by the Backend and returning matched records.", ar: "تنفيذ أوامر الاستعلام القادمة من الخادم واسترجاع السجلات المطابقة بدقة." },
        { en: "Inserting new records, updating existing entries, and recording transactions.", ar: "إضافة مستخدمين جدد، تعديل أسعار المنتجات، وحفظ عمليات الشراء." },
        { en: "Preserving data integrity, consistency, backups, and access protection.", ar: "الحفاظ على سلامة وتطابق البيانات وعمل نسخ احتياطية دورية." },
      ],
      realWorldExampleEn: "Storing catalog of 100,000 products, user passwords & emails, historical order invoices.",
      realWorldExampleAr: "حفظ مواصفات وأسعار 100,000 منتج، بيانات حسابات العملاء، وسجل الفواتير السابقة.",
      keyTerms: ["Data Storage", "Record Management", "Query Retrieval", "Data Persistence", "Database Records"],
    },
  ],

  // Section F: Comparative Summary Table
  comparisonTable: {
    sectionTitleEn: "Comparative Architecture Matrix",
    sectionTitleAr: "جدول المقارنة المعياري بين الطبقات الثلاث",
    rows: [
      {
        tierEn: "Frontend (Client)",
        tierAr: "الواجهة الأمامية",
        locationEn: "Client Web Browser (Visible)",
        locationAr: "متصفح جهاز العميل (مرئية)",
        coreRoleEn: "Displaying interface & capturing interactions",
        coreRoleAr: "عرض المحتوى واستقبال تفاعلات المستخدم",
        examplesEn: "Search bar, product cards, video player",
        examplesAr: "مربع البحث، بطاقات العرض، أزرار التحكم",
        examKeywords: "UI, Display, Interaction, Input, Client",
      },
      {
        tierEn: "Backend (Server)",
        tierAr: "الخادم / المعالجة",
        locationEn: "Remote Application Server (Hidden)",
        locationAr: "خادم التطبيق البعيد (غير مرئية)",
        coreRoleEn: "Processing logic, calculations, & queries",
        coreRoleAr: "معالجة الطلبات، اتخاذ القرارات، وتطبيق المنطق",
        examplesEn: "Search logic, auth check, payment gateway",
        examplesAr: "منطق البحث، فحص المخزون، بوابة الدفع",
        examKeywords: "Processing, Logic, Decisions, Server, Auth",
      },
      {
        tierEn: "Database (Storage)",
        tierAr: "قاعدة البيانات",
        locationEn: "Secure Database Server (Hidden)",
        locationAr: "خادم قاعدة البيانات الآمن (غير مرئية)",
        coreRoleEn: "Persistently storing & retrieving records",
        coreRoleAr: "الحفظ المنظم والدائم واسترجاع السجلات",
        examplesEn: "Product catalog table, user credentials",
        examplesAr: "جداول المنتجات، حسابات العملاء، الفواتير",
        examKeywords: "Storage, Records, Persistence, Query, Tables",
      },
    ],
  },
};

/**
 * PAGE 2: How the Three Tiers Cooperate (The 8-Step Round-Trip & Real Systems)
 */
export const PAGE_2_DATA = {
  header: {
    badgeEn: "A4 Portrait — Page 2 of 3",
    badgeAr: "الصفحة الثانية من 3",
    titleEn: "How the Three Tiers Cooperate",
    titleAr: "آلية تعاون وتكامل الطبقات الثلاث في تطبيقات الويب",
    subtitleEn: "The 8-Step Request–Response Lifecycle, Search Engines, & Real-World Matrix",
    subtitleAr: "رحلة الـ 8 خطوات الرسمية، محركات البحث، ومصفوفة الأنظمة الحياتية",
  },

  // Section A: The 8-Step Product Search Request-Response Flow (Official Curriculum)
  cooperationFlow: {
    sectionTitleEn: "The 8-Step Cooperation Flow: Product Search Scenario",
    sectionTitleAr: "رحلة التعاون في 8 خطوات: سيناريو البحث عن «Laptop» في متجر إلكتروني",
    descriptionEn:
      "When a user searches for a product on an e-commerce website, the three tiers cooperate in an exact sequential round-trip (Steps 1–5 Request Path, Steps 6–8 Response Path).",
    descriptionAr:
      "عندما يكتب المستخدم كلمة بحث في متجر إلكتروني، تتعاون الطبقات الثلاث في دورة محكمة من 8 خطوات بالترتيب (من 1 إلى 5 لمسار الطلب، ومن 6 إلى 8 لمسار الاستجابة وعرض النتائج):",
    steps: [
      {
        stepNumber: 1,
        tierEn: "User (Client)",
        tierAr: "المستخدم",
        direction: "User ➔ FE",
        actionEn: "User enters product keyword (types 'Laptop') in search box.",
        actionAr: "يدخل المستخدم كلمة البحث في مربع البحث بالمتصفح.",
        dataTransferredEn: "User keystrokes: 'Laptop'",
        dataTransferredAr: "مدخلات لوحة المفاتيح",
        phase: "request",
      },
      {
        stepNumber: 2,
        tierEn: "Frontend (Browser)",
        tierAr: "الواجهة",
        direction: "FE Internal",
        actionEn: "Frontend captures search keyword within browser input form.",
        actionAr: "تستقبل الواجهة الكلمة في المتصفح.",
        dataTransferredEn: "Captured form value ('Laptop')",
        dataTransferredAr: "تسجيل قيمة البحث",
        phase: "request",
      },
      {
        stepNumber: 3,
        tierEn: "Frontend ➔ Backend",
        tierAr: "واجهة ➔ خادم",
        direction: "FE ➔ BE",
        actionEn: "Frontend transmits HTTP request with keyword to Backend.",
        actionAr: "ترسل الواجهة طلب البحث للخادم عبر الشبكة.",
        dataTransferredEn: "HTTP Request (?keyword=Laptop)",
        dataTransferredAr: "طلب HTTP يحمل معامل البحث",
        phase: "request",
      },
      {
        stepNumber: 4,
        tierEn: "Backend (Server)",
        tierAr: "الخادم",
        direction: "BE Internal",
        actionEn: "Backend parses request and creates matching database query.",
        actionAr: "الخادم يحلل الطلب وينشئ استعلام البحث.",
        dataTransferredEn: "Generated SQL/Database Query",
        dataTransferredAr: "استعلام قاعدة البيانات برمجياً",
        phase: "request",
      },
      {
        stepNumber: 5,
        tierEn: "Backend ➔ Database",
        tierAr: "خادم ➔ قاعدة",
        direction: "BE ➔ DB",
        actionEn: "Backend sends query to Database storage engine.",
        actionAr: "يرسل الخادم الاستعلام لمحرك القاعدة.",
        dataTransferredEn: "Transmitted Database Query",
        dataTransferredAr: "أمر الاستعلام المنفذ بالقاعدة",
        phase: "request",
      },
      {
        stepNumber: 6,
        tierEn: "Database ➔ Backend",
        tierAr: "قاعدة ➔ خادم",
        direction: "DB ➔ BE",
        actionEn: "Database searches tables and returns matching product records.",
        actionAr: "القاعدة تسترجع سجلات المنتجات المطابقة للخادم.",
        dataTransferredEn: "Raw Product Records (specs, price)",
        dataTransferredAr: "بيانات المنتجات والأسعار والمخزون",
        phase: "response",
      },
      {
        stepNumber: 7,
        tierEn: "Backend ➔ Frontend",
        tierAr: "خادم ➔ واجهة",
        direction: "BE ➔ FE",
        actionEn: "Backend formats results into JSON package & sends response.",
        actionAr: "الخادم ينسق حزمة النتائج ويرسل استجابة للواجهة.",
        dataTransferredEn: "Formatted Response (JSON payload)",
        dataTransferredAr: "حزمة استجابة منسقة للعرض",
        phase: "response",
      },
      {
        stepNumber: 8,
        tierEn: "Frontend (Browser)",
        tierAr: "الواجهة",
        direction: "FE ➔ User",
        actionEn: "Frontend renders product listings and images on user's screen.",
        actionAr: "الواجهة تعرض المنتجات وصورها وأسعارها للمستخدم.",
        dataTransferredEn: "Rendered HTML/CSS Results Page",
        dataTransferredAr: "صفحة نتائج بصرية تفاعلية كاملة",
        phase: "response",
      },
    ],
  },

  // Section B: Search Engine Architecture Summary
  searchEngineNote: {
    sectionTitleEn: "Search Engine Working Mechanism",
    sectionTitleAr: "منطق عمل محركات البحث (Search Engines)",
    summaryEn:
      "A search engine applies this same three-tier architecture at massive scale: The Frontend captures queries from billions of devices; the Backend executes ranking and AI relevance algorithms; and the Database retrieves indexed web pages from vast distributed server farms.",
    summaryAr:
      "يطبق محرك البحث المعمارية ذاتها بضخامة هائلة: الواجهة تستقبل كلمات البحث، والخادم يشغل خوارزميات الذكاء الاصطناعي لترتيب النتائج، وقاعدة البيانات تبحث في مليارات صفحات الويب المفهرسة مسبقًا.",
  },

  // Section C: 3x3 Real-World Applications Matrix
  realWorldMatrix: {
    sectionTitleEn: "Real-World Web Applications Matrix (Ministry Standard)",
    sectionTitleAr: "مصفوفة مقارنة الأنظمة الواقعية الثلاثة (المنهج الرسمي)",
    services: [
      {
        serviceEn: "Video-Sharing Site (e.g. YouTube)",
        serviceAr: "موقع مشاركة الفيديو (مثل: YouTube)",
        icon: "video",
        frontendEn: "Display of video player, search bar, playback controls, comment input form.",
        frontendAr: "مشغل الفيديو، شريط البحث، أزرار التحكم في التشغيل، ومربع إضافة التعليقات.",
        backendEn: "Executing recommendation algorithm, calculating view counts, video stream encoding.",
        backendAr: "خوارزمية ترشيح الفيديوهات، حساب وتحديث عدد المشاهدات، ومعالجة تدفق الفيديو.",
        databaseEn: "Persistent storage of video media files, user account profiles, and watch history.",
        databaseAr: "تخزين ملفات الفيديو، بيانات الحسابات والقنوات، وسجل المشاهدات السابق.",
      },
      {
        serviceEn: "Social Networking Service (SNS, e.g. Facebook)",
        serviceAr: "شبكة تواصل اجتماعي (مثل: Facebook)",
        icon: "users",
        frontendEn: "Display of user feed/timeline, post creation box, like/share reaction buttons.",
        frontendAr: "عرض التايم لاين، نافذة كتابة المنشورات، وأزرار التفاعل (إعجاب ومشاركة).",
        backendEn: "Determining feed ranking order, processing real-time notifications and messages.",
        backendAr: "تحديد ترتيب البوستات على الصفحة الرئيسية، ومعالجة الإشعارات والرسائل اللحظية.",
        databaseEn: "Storage of user profile data, text posts, media uploads, and friend connection graphs.",
        databaseAr: "تخزين بيانات الملف الشخصي، نصوص وصور المنشورات، وشبكة علاقات الأصدقاء.",
      },
      {
        serviceEn: "E-Commerce Platform (e.g. Amazon)",
        serviceAr: "منصة تجارة إلكترونية (مثل: Amazon)",
        icon: "shopping-bag",
        frontendEn: "Display of product catalog, shopping cart UI, checkout forms, rating stars.",
        frontendAr: "عرض كتالوج المنتجات، شاشة سلة التسوق، ونماذج إدخال عنوان الشحن والدفع.",
        backendEn: "Checking warehouse stock availability, payment processing, tax/discount calculation.",
        backendAr: "التحقق من توفر كمية المخزون، معالجة بوابات الدفع الإلكتروني، وحساب الضرائب.",
        databaseEn: "Storage of product specifications, pricing records, customer orders, and invoice history.",
        databaseAr: "تخزين سجلات المنتجات والأسعار، بيانات المشترين، وسجل الفواتير والطلبات.",
      },
    ],
  },

  // Section D: Edge-Case Scenario (Weather App & External APIs)
  weatherAppScenario: {
    sectionTitleEn: "Special Architecture Case: Weather Forecast App & External Data Services",
    sectionTitleAr: "حالة معمارية خاصة: تطبيق الطقس واستدعاء الخدمات الخارجية (External APIs)",
    scenarioEn:
      "In a weather application, the user enters a city name in the Frontend. The Backend receives the request and, instead of querying only its local database, contacts an external weather satellite service (Third-Party API) to retrieve live atmospheric telemetry, which it then formats and sends back to the Frontend.",
    scenarioAr:
      "في تطبيق الطقس، يدخل المستخدم اسم المدينة في الواجهة. يستقبل الخادم الطلب، وبدلاً من الاكتفاء بقاعدة بياناته المحلية، يتصل بخدمة أرصاد خارجية (Third-Party API)، ثم ينسق البيانات ويرسل درجات الحرارة وتوقعات المطر إلى الواجهة لتعرضها للمستخدم.",
    pedagogicalTakeawayEn:
      "Core Takeaway: The data tier is not always a single internal database table; the Backend can coordinate with external specialized data services and APIs to fetch authoritative real-time information.",
    pedagogicalTakeawayAr:
      "الفائدة التعليمية: طبقة البيانات ليست بالضرورة خادماً محلياً واحداً؛ الخادم يستطيع التخاطب مع خدمات خارجية وقواعد بيانات سحابية لجلب بيانات حية موثوقة.",
  },
};

/**
 * PAGE 3: Exam Preparation, Scenario Practice & Core Questions
 */
export const PAGE_3_DATA = {
  header: {
    badgeEn: "A4 Portrait — Page 3 of 3",
    badgeAr: "الصفحة الثالثة من 3",
    titleEn: "Exam Mastery & Practice Lab",
    titleAr: "مختبر التدريب الامتحاني والأسئلة النموذجية المعتمدة",
    subtitleEn: "Scenario Mapping, Key Distinctions, Essay Model Answers, Common Pitfalls, & MCQs",
    subtitleAr: "تحديد الطبقات المسؤولة، الفروق الجوهرية، الإجابات المقالية، والأخطاء الشائعة",
  },

  // Priority 1: Which Tier is Responsible? Scenario Table (10 Scenarios)
  scenariosTable: {
    sectionTitleEn: "Priority 1: 'Which Tier Is Responsible?' Scenario Table",
    sectionTitleAr: "الأولوية الأولى: جدول تحديد الطبقة المسؤولة عن العمليات (10 سيناريوهات)",
    descriptionEn: "Mastery guide for exam questions asking which tier performs a specific operation:",
    descriptionAr: "دليل الطالب للإجابة على أسئلة الامتحانات المتكررة حول تحديد الطبقة المسؤولة:",
    items: [
      {
        taskEn: "Displaying search box, buttons & product cards",
        taskAr: "عرض شريط البحث والأزرار والمنتجات",
        tierEn: "Frontend",
        tierAr: "الواجهة",
        color: "#059669",
        rationaleEn: "Visible UI rendered in browser",
        rationaleAr: "واجهة مرئية في المتصفح",
      },
      {
        taskEn: "Receiving keyboard typing & mouse clicks",
        taskAr: "استقبال الكتابة والضغطات",
        tierEn: "Frontend",
        tierAr: "الواجهة",
        color: "#059669",
        rationaleEn: "Direct client interaction point",
        rationaleAr: "نقطة التفاعل مع المستخدم",
      },
      {
        taskEn: "Executing keyword search logic & ranking",
        taskAr: "تنفيذ خوارزميات البحث والترتيب",
        tierEn: "Backend",
        tierAr: "الخادم",
        color: "#1d4ed8",
        rationaleEn: "Computational server-side processing",
        rationaleAr: "معالجة منطقية على الخادم",
      },
      {
        taskEn: "Checking warehouse stock availability before purchase",
        taskAr: "التحقق من توفر كميات المخزون",
        tierEn: "Backend",
        tierAr: "الخادم",
        color: "#1d4ed8",
        rationaleEn: "Business decision-making logic",
        rationaleAr: "منطق اتخاذ القرار بالخادم",
      },
      {
        taskEn: "Verifying login credentials & password auth",
        taskAr: "التحقق من صحة كلمة المرور والحساب",
        tierEn: "Backend",
        tierAr: "الخادم",
        color: "#1d4ed8",
        rationaleEn: "Security & permissions validation",
        rationaleAr: "الأمان وفحص الصلاحيات",
      },
      {
        taskEn: "Calculating cart totals, discounts & taxes",
        taskAr: "حساب إجمالي السلة والخصم والضريبة",
        tierEn: "Backend",
        tierAr: "الخادم",
        color: "#1d4ed8",
        rationaleEn: "Financial algorithms & logic",
        rationaleAr: "حسابات ومنطق مالي",
      },
      {
        taskEn: "Storing 50,000 product specs permanently",
        taskAr: "تخزين 50,000 منتج بشكل دائم",
        tierEn: "Database",
        tierAr: "قاعدة البيانات",
        color: "#b45309",
        rationaleEn: "Persistent structured tables storage",
        rationaleAr: "حفظ دائم في جداول منظمة",
      },
      {
        taskEn: "Retrieving customer past order invoices",
        taskAr: "استرجاع فواتير وسجل الطلبات السابقة",
        tierEn: "Database",
        tierAr: "قاعدة البيانات",
        color: "#b45309",
        rationaleEn: "Archived query record retrieval",
        rationaleAr: "استعلام واسترجاع السجلات",
      },
      {
        taskEn: "Selecting personalized video recommendations",
        taskAr: "ترشيح الفيديوهات المقترحة للمستخدم",
        tierEn: "Backend",
        tierAr: "الخادم",
        color: "#1d4ed8",
        rationaleEn: "Algorithmic decision logic",
        rationaleAr: "خوارزميات القرار والذكاء الاصطناعي",
      },
      {
        taskEn: "Displaying shopping cart summary on screen",
        taskAr: "عرض ملخص سلة الشراء على الشاشة",
        tierEn: "Frontend",
        tierAr: "الواجهة",
        color: "#059669",
        rationaleEn: "Visual UI rendering in browser",
        rationaleAr: "عرض مرئي على الشاشة",
      },
    ],
  },

  // Priority 2: Key Conceptual Distinctions
  keyDistinctions: {
    sectionTitleEn: "Priority 2: Critical Conceptual Distinctions",
    sectionTitleAr: "الأولوية الثانية: فروق امتحانية دقيقة وجوهرية بين الطبقات",
    items: [
      {
        titleEn: "Displaying vs. Processing Data",
        titleAr: "عرض البيانات (Display) مقابل معالجة البيانات (Processing)",
        descEn: "Frontend ONLY displays data visually on the screen; Backend analyzes, filters, validates, and makes decisions about data.",
        descAr: "الـ Frontend يعرض البيانات للمستخدم فقط؛ بينما الـ Backend هو من يفحصها ويحللها ويتخذ القرارات بشأنها.",
      },
      {
        titleEn: "Receiving Input vs. Storing Input",
        titleAr: "استقبال المدخلات (Receiving) مقابل تخزين المدخلات (Storing)",
        descEn: "Frontend receives user keystrokes in the browser; Database permanently stores and indexes those records for future retrieval.",
        descAr: "الـ Frontend يستقبل ما يكتبه المستخدم لحظياً؛ بينما الـ Database تحفظ السجلات بشكل دائم في جداول.",
      },
      {
        titleEn: "Backend vs. Database",
        titleAr: "خادم التطبيق (Backend) مقابل قاعدة البيانات (Database)",
        descEn: "Backend is the computational brain that decides and queries; Database is passive structured memory that stores and returns records upon request.",
        descAr: "الـ Backend هو العقل المفكر والمعالج اللحظي؛ بينما الـ Database هي الذاكرة التخزينية التي لا تتخذ قرارات بنفسها.",
      },
    ],
  },

  // Priority 3: 4 Essential Essay Questions with Suggested Model Answers
  essayQuestions: {
    sectionTitleEn: "Priority 3: Essential Essay Questions & Suggested Model Answers",
    sectionTitleAr: "الأولوية الثالثة: الأسئلة المقالية الأربعة ونماذج الإجابة المقترحة",
    disclaimerEn: "Note: The answers below represent comprehensive Suggested Model Answers (إجابة نموذجية مقترحة غير رسمية) formulated according to official Ministry learning objectives.",
    questions: [
      {
        id: "essay_1",
        directiveEn: "Define & Explain",
        directiveAr: "تعريف وشرح",
        questionEn: "Q1: Define a Web Application and explain how it operates across its core tiers.",
        questionAr: "س1: عرّف تطبيق الويب، واشرح كيف يعمل من خلال طبقاته الأساسية المتعاونة.",
        suggestedAnswerEn:
          "A software program accessed via a web browser without local installation. It operates through three cooperating tiers: Frontend (displays UI & captures input), Backend (processes requests & application logic), and Database (stores & retrieves structured records upon query).",
        keyKeywordsEn: ["Browser-based (No installation)", "Frontend (UI/Input)", "Backend (Logic)", "Database (Storage)"],
        examTipAr: "احرص على ذكر عدم الحاجة للتثبيت ودور كل طبقة.",
      },
      {
        id: "essay_2",
        directiveEn: "Compare with Examples",
        directiveAr: "مقارنة مع أمثلة",
        questionEn: "Q2: Compare between Frontend and Backend, providing one clear example for each.",
        questionAr: "س2: قارن بين الواجهة (Frontend) والخادم (Backend) مع مثال واضح لكل منهما.",
        suggestedAnswerEn:
          "Frontend is the visible client-side layer in the browser that displays UI and captures user clicks (Example: Amazon search bar & product cards). Backend is the hidden server-side layer that executes business logic, algorithms, and verifies stock (Example: Amazon search ranking engine & password authentication).",
        keyKeywordsEn: ["Frontend: Visible/Client UI", "Backend: Hidden/Server Logic", "Amazon examples"],
        examTipAr: "قارن من حيث مكان العمل (Client vs Server) والرؤية والوظيفة.",
      },
      {
        id: "essay_3",
        directiveEn: "Trace Cooperation Flow",
        directiveAr: "تتبع خطوات التعاون",
        questionEn: "Q3: Trace the flow of the three tiers during an e-commerce product search.",
        questionAr: "س3: تتبع خطوات تعاون الطبقات الثلاث أثناء البحث عن منتج في متجر إلكتروني.",
        suggestedAnswerEn:
          "1) User enters keyword in search box ➔ 2) Frontend sends HTTP request to Backend ➔ 3) Backend queries Database ➔ 4) Database retrieves matching records to Backend ➔ 5) Backend formats response ➔ 6) Frontend renders results page on user's screen.",
        keyKeywordsEn: ["User input ➔ FE ➔ BE ➔ DB query", "DB records ➔ BE format ➔ FE display"],
        examTipAr: "الترتيب الدقيق: طلب (User➔FE➔BE➔DB) ثم استجابة (DB➔BE➔FE➔User).",
      },
      {
        id: "essay_4",
        directiveEn: "Explain Engineering Importance",
        directiveAr: "توضيح الأهمية الهندسية",
        questionEn: "Q4: Why does a web application rely on three cooperating tiers instead of a single tier?",
        questionAr: "س4: لماذا يعتمد تطبيق الويب على ثلاث طبقات متعاونة بدلاً من طبقة واحدة؟",
        suggestedAnswerEn:
          "1) Separation of Responsibilities (each tier specializes in UI, logic, or storage). 2) Enhanced Security (prevents direct browser access to the database). 3) Easier Maintenance & Scalability (server code or database capacity can be upgraded without rebuilding UI).",
        keyKeywordsEn: ["Separation of concerns", "Security (No direct DB access)", "Maintainability & Scalability"],
        examTipAr: "اذكر: فصل المسؤوليات، الأمان، وسهولة الصيانة والتطوير.",
      },
    ],
  },

  // Priority 4: Top 5 Common Exam Pitfalls & Misconceptions
  commonPitfalls: {
    sectionTitleEn: "Priority 4: Top 5 Common Exam Pitfalls & Misconceptions",
    sectionTitleAr: "الأولوية الرابعة: أشهر 5 أخطاء يقع فيها الطلاب في الامتحانات",
    pitfalls: [
      {
        number: 1,
        misconceptionEn: "Thinking the Frontend stores the database records locally.",
        correctionEn: "Correction: The browser only renders temporary display markup; persistent data is stored solely in the Database tier.",
        correctionAr: "خطأ: الاعتقاد أن المتصفح يخزن البيانات؛ الصواب: المتصفح يعرض مؤقتًا، والتخزين الدائم بالقاعدة فقط.",
      },
      {
        number: 2,
        misconceptionEn: "Confusing the Backend with the Database.",
        correctionEn: "Correction: The Backend executes computational logic and makes decisions; the Database only stores and retrieves structured records upon query.",
        correctionAr: "خطأ: الخلط بين الخادم والقاعدة؛ الصواب: الخادم يفكر ويحسب ويتخذ القرارات، والقاعدة تخزن وتسترجع فقط.",
      },
      {
        number: 3,
        misconceptionEn: "Believing users connect directly to the Database.",
        correctionEn: "Correction: In standard 3-tier architecture, direct database access from client browsers is strictly blocked for security; all communication flows via the Backend.",
        correctionAr: "خطأ: الظن بأن المستخدم يتصل بالقاعدة مباشرة؛ الصواب: الاتصال المباشر محظور أمنياً، والوسيط دائمًا هو الخادم.",
      },
      {
        number: 4,
        misconceptionEn: "Mixing up displaying search results with executing search algorithms.",
        correctionEn: "Correction: Displaying results is a Frontend function; running the search algorithm and filtering stock is a Backend function.",
        correctionAr: "خطأ: الخلط بين عرض النتائج والبحث؛ الصواب: العرض وظيفة واجهة، وخوارزمية البحث وظيفة خادم.",
      },
      {
        number: 5,
        misconceptionEn: "Assuming all real-world applications use identical three-tier setups.",
        correctionEn: "Correction: The Three-Tier Architecture is the standard pedagogical curriculum model; simple real-world apps might combine layers, while large ones use microservices.",
        correctionAr: "خطأ: افتراض تطابق كل البرامج واقعياً؛ الصواب: معمارية الطبقات الثلاث هي النموذج الدراسي المعياري لفصل المهام.",
      },
    ],
  },

  // Priority 5: High-Yield MCQs (Strictly 3 Focused Questions)
  highYieldMCQs: {
    sectionTitleEn: "Priority 5: High-Yield MCQ Practice (Official Pattern)",
    sectionTitleAr: "الأولوية الخامسة: أسئلة اختيار من متعدد محورية (نمط امتحانات الوزارة)",
    questions: [
      {
        id: "mcq_1",
        targetTopic: "Definition & Concept",
        questionEn: "1. A primary characteristic of a web application is that it:",
        questionAr: "1. من الخصائص الأساسية لتطبيق الويب (Web Application) أنه:",
        options: [
          { key: "A", textEn: "Requires dedicated software installation on every client device.", textAr: "يتطلب تثبيت برنامج مخصص على كل جهاز مستخدم." },
          { key: "B", textEn: "Can be accessed via a web browser without installing dedicated software.", textAr: "يمكن استخدامه عبر متصفح الويب دون الحاجة لتثبيت برامج مخصصة.", isCorrect: true },
          { key: "C", textEn: "Operates exclusively offline without any network connectivity.", textAr: "يعمل فقط دون اتصال بالإنترنت أو الشبكة." },
          { key: "D", textEn: "Consists of a single tier that combines UI, logic, and data storage.", textAr: "يتكون من طبقة واحدة فقط تدمج كل الوظائف معاً." },
        ],
        rationaleEn: "Correct Answer (B): Web apps are designed to run in browsers across platforms without manual client-side installation.",
        rationaleAr: "الإجابة الصحيحة (B): لأن تطبيقات الويب تعمل عبر المتصفح دون الحاجة لتثبيت برامج مخصصة على جهاز المستخدم.",
      },
      {
        id: "mcq_2",
        targetTopic: "Backend Responsibility",
        questionEn: "2. On an online shopping platform, which tier is responsible for analyzing search keywords and checking warehouse stock?",
        questionAr: "2. في متجر إلكتروني، أي طبقة مسؤولة عن تحليل كلمات البحث والتحقق من توافر المخزون؟",
        options: [
          { key: "A", textEn: "Frontend Tier", textAr: "الواجهة الأمامية (Frontend)" },
          { key: "B", textEn: "Backend Tier", textAr: "خادم التطبيق (Backend)", isCorrect: true },
          { key: "C", textEn: "Database Tier", textAr: "قاعدة البيانات (Database)" },
          { key: "D", textEn: "Client Web Browser", textAr: "متصفح الويب لدى العميل" },
        ],
        rationaleEn: "Correct Answer (B): Business logic, keyword parsing, and stock verification decisions are executed by the Backend server.",
        rationaleAr: "الإجابة الصحيحة (B): لأن معالجة منطق العمل وفحص توفر كميات المخزون مسؤولية الخادم (Backend).",
      },
      {
        id: "mcq_3",
        targetTopic: "Database Responsibility",
        questionEn: "3. Which of the following functions is performed exclusively by the Database tier?",
        questionAr: "3. أي من الوظائف التالية تقوم به حصرياً طبقة قاعدة البيانات (Database Tier)؟",
        options: [
          { key: "A", textEn: "Displaying timeline posts and navigation buttons on screen.", textAr: "عرض المنشورات وأزرار التنقل على الشاشة." },
          { key: "B", textEn: "Calculating discounted shopping cart totals with tax.", textAr: "حساب الخصومات والضرائب على سلة المشتريات." },
          { key: "C", textEn: "Persistently storing product records, user accounts, and order history.", textAr: "التخزين الدائم لسجلات المنتجات وحسابات العملاء والفواتير.", isCorrect: true },
          { key: "D", textEn: "Receiving touch gestures and clicks from the user.", textAr: "استقبال تفاعلات وضغطات المستخدم على الشاشة." },
        ],
        rationaleEn: "Correct Answer (C): Structured, persistent record storage and retrieval upon query is the exclusive role of the Database.",
        rationaleAr: "الإجابة الصحيحة (C): لأن الحفظ المنظم والدائم للسجلات هو الدور الحصري لقاعدة البيانات.",
      },
    ],
  },

  // Priority 6: Quick Revision Capsule
  quickCapsule: {
    sectionTitleEn: "Priority 6: 'Remember Before Your Exam' Quick Summary Capsule",
    sectionTitleAr: "الأولوية السادسة: كبسولة التذكر السريع قبل اللجنة (ملخص ذهبي)",
    summaryLines: [
      {
        tierEn: "Frontend (Client)",
        tierAr: "الواجهة الأمامية",
        icon: "eye",
        capsuleEn: "Display & User Interaction — Buttons, layouts, search box, results page (Visible in browser).",
        capsuleAr: "العرض والتفاعل: الأزرار، النماذج، مربع البحث، وعرض النتائج على شاشة المتصفح.",
      },
      {
        tierEn: "Backend (Server)",
        tierAr: "الخادم والمعالجة",
        icon: "cpu",
        capsuleEn: "Processing & Business Logic — Parsing keywords, decisions, authentication, stock check, queries DB.",
        capsuleAr: "المعالجة ومنطق العمل: تحليل كلمات البحث، اتخاذ القرارات، فحص الصلاحيات والمخزون، وتوليد الاستعلامات.",
      },
      {
        tierEn: "Database (Storage)",
        tierAr: "قاعدة البيانات",
        icon: "database",
        capsuleEn: "Storing & Managing Data — Tables, records, user accounts, product specs, historical orders (Passive persistence).",
        capsuleAr: "التخزين الدائم والمنظم: جداول المنتجات، حسابات المستخدمين، واسترجاع السجلات عند الاستعلام.",
      },
    ],
  },
};
