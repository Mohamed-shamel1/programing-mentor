/**
 * Lesson 3-2: Web Application Communication Methods
 * Unit 3: Web Applications (Grade 11 / Secondary 2 — Languages)
 *
 * Strictly sourced from:
 *   1. Official Ministry English Textbook (`programmig-English.pdf`, Unit 3, Lesson 3-2, pp. 62–67)
 *   2. Official Ministry Assessments (`_برمجة 2ث ت1 E نهائي.pdf`, printed pages 53–54)
 */

export const LESSON_32_META = {
  id: 'lesson-3-2',
  unitNumber: 3,
  unitTitleEn: 'Unit 3: Web Applications',
  unitTitleAr: 'الوحدة الثالثة: تطبيقات الويب',
  lessonNumber: '3-2',
  titleEn: 'Web Application Communication Methods',
  titleAr: 'طرق الاتصال في تطبيقات الويب',
  textbookPageEn: 'pp. 62–67',
  textbookPageAr: 'ص ٦٢ – ٦٧',
  subtitleEn: 'Client-Server Model, HTTP/HTTPS Protocols, Methods, Status Codes, APIs & JSON',
  subtitleAr: 'نموذج العميل والخادم، بروتوكولات HTTP و HTTPS، طرق الطلب، رموز الحالة، وواجهات البرمجة API و JSON',
  keyFactEn:
    'Web applications work by a client sending requests and a server returning responses, using protocols (HTTP/HTTPS) and often APIs that exchange data in formats like JSON.',
  keyFactAr:
    'تعمل تطبيقات الويب من خلال إرسال العميل للطلبات وإرجاع الخادم للاستجابات، باستخدام بروتوكولات الاتصال (HTTP/HTTPS)، وغالباً عبر واجهات برمجة التطبيقات (APIs) التي تتبادل البيانات بصيغ منظمة مثل JSON.',
  guidingQuestionEn:
    'How do the client and server communicate to make a web application work, and what rules and messages do they use?',
  guidingQuestionAr:
    'كيف يتواصل العميل والخادم لتشغيل تطبيق الويب، وما القواعد والرسائل المستخدمة بينهما؟',
  heroImage: '/images/lesson-3-2/hero-communication.jpg',
  heroCaptionEn: 'Mobile client communicating securely with a remote server (Official Textbook p. 62)',
  heroCaptionAr: 'جهاز المستخدم (العميل) يتواصل بشكل آمن مع الخادم البعيد عبر الشبكة (الكتاب المدرسي ص ٦٢)',
  learningObjectives: [
    {
      number: 1,
      en: 'Explain the client and server model and the difference between HTTP and HTTPS.',
      ar: 'شرح نموذج العميل والخادم (Client-Server Model) والفرق بين بروتوكول HTTP وبروتوكول HTTPS الآمن.',
    },
    {
      number: 2,
      en: 'Describe how HTTP requests and responses work.',
      ar: 'وصف آلية عمل طلبات واستجابات HTTP بما في ذلك طرق الطلب (GET و POST) ورموز الحالة (Status Codes).',
    },
    {
      number: 3,
      en: 'Explain the role of APIs in exchanging data.',
      ar: 'توضيح دور واجهة برمجة التطبيقات (API) وصيغة JSON في تبادل البيانات المنظمة بين البرامج والواجهات.',
    },
  ],
  keyConcepts: [
    { term: 'Client / Server', ar: 'العميل / الخادم' },
    { term: 'HTTP / HTTPS', ar: 'بروتوكولات نقل النص الفائق' },
    { term: 'HTTP Method (GET / POST)', ar: 'طرق طلب HTTP' },
    { term: 'Status Code (200 / 404 / 500)', ar: 'رموز حالة الاستجابة' },
    { term: 'API / JSON', ar: 'واجهة البرمجة / صيغة البيانات' },
  ],
};

export const LESSON_32_SECTIONS = {
  // ===========================================================================
  // SECTION 1: CLIENT AND SERVER
  // ===========================================================================
  clientServer: {
    id: 'section-1',
    number: '1',
    titleEn: 'Client and Server',
    titleAr: 'العميل والخادم (Client & Server)',
    introEn:
      'When you click a link or press "search," your device does not hold the whole website — it asks a distant computer for it. A web application operates through a continuous conversation between two sides: the Client and the Server.',
    introAr:
      'عندما تضغط على رابط أو زر «بحث»، لا يحتوي جهازك على الموقع بالكامل؛ بل يطلب البيانات من حاسوب بعيد. يعمل تطبيق الويب عبر تبادل مستمر بين طرفين: العميل (Client) والخادم (Server).',
    keyRuleEn: 'Many clients request; one server responds.',
    keyRuleAr: 'قاعدة أساسية: العديد من العملاء يرسلون الطلبات، وخادم واحد يستجيب للجميع.',
    coreRoles: [
      {
        id: 'client',
        titleEn: 'Client',
        titleAr: 'العميل',
        badgeEn: 'Requester Side',
        colorToken: 'emerald',
        definitionEn:
          'The side that requests data or processing from the server. Web browsers and smartphone apps fall into this category.',
        explanationAr:
          'الطرف الذي يطلب البيانات أو المعالجة من الخادم (مثل متصفح الويب أو تطبيق الهاتف الذكي).',
        examples: [
          'Web browsers (Google Chrome, Microsoft Edge, Safari) loading a news or school portal.',
          'Smartphone applications (e-commerce, weather, or messaging apps) fetching updated screens.',
          'Websites executing actions when a user clicks a link, submits a search query, or opens a profile.',
        ],
      },
      {
        id: 'server',
        titleEn: 'Server',
        titleAr: 'الخادم',
        badgeEn: 'Responder Side',
        colorToken: 'cobalt',
        definitionEn:
          'The side that receives requests from clients, processes them, and returns responses.',
        explanationAr:
          'الطرف الذي يستقبل الطلبات من العملاء، يعالجها وينفذ المطلوب، ثم يعيد الاستجابة.',
        examples: [
          'Web servers returning HTML pages, images, and search results upon request.',
          'Application servers authenticating a student login or checking store inventory.',
        ],
      },
    ],
    cycleSteps: [
      {
        labelEn: 'Request',
        labelAr: 'الطلب (Request)',
        descEn:
          'A message sent from the client to the server asking for data (e.g., "Show me this page") or requesting an operation.',
        descAr: 'رسالة يرسلها العميل إلى الخادم لطلب صفحة أو بيانات أو تنفيذ عملية معينة.',
      },
      {
        labelEn: 'Response',
        labelAr: 'الاستجابة (Response)',
        descEn:
          'The reply returned from the server to the client containing the requested data, web page, or error status.',
        descAr: 'الرد الذي يعيده الخادم إلى العميل متضمناً البيانات المطلوبة أو نتيجة المعالجة.',
      },
    ],
    textbookDiagram: {
      src: '/images/lesson-3-2/client-server-diagram.jpg',
      altEn: 'Official textbook diagram showing Client-Server Communication: Request from Client to Server and Response back to Client',
      captionEn: 'Official Textbook Diagram: Client-Server Communication (p. 63)',
      captionAr: 'الشكل التوضيحي الرسمي من الكتاب المدرسي: التواصل بين العميل والخادم (ص ٦٣)',
    },
    multiClientVisual: {
      src: '/images/lesson-3-2/multi-client-server.jpg',
      altEn: 'Multiple client devices (laptop, tablet, smartphone) sending requests to a central server',
      captionEn: 'Multiple clients (browsers & smartphone apps) connecting simultaneously to a server (Textbook p. 63)',
      captionAr: 'أجهزة متعددة (حاسوب محمول، جهاز لوحي، هاتف ذكي) تتصل بالخادم في وقت واحد (الكتاب المدرسي ص ٦٣)',
    },
  },

  // ===========================================================================
  // SECTION 2: HTTP AND HTTPS
  // ===========================================================================
  httpHttps: {
    id: 'section-2',
    number: '2',
    titleEn: 'HTTP and HTTPS',
    titleAr: 'بروتوكولا الاتصال HTTP و HTTPS',
    introEn:
      'Communication between clients and servers follows shared rules called protocols. On the web, the two primary communication protocols are HTTP and HTTPS.',
    introAr:
      'يخضع التواصل بين العميل والخادم لقواعد متفق عليها تُسمى «البروتوكولات» (Protocols). في تطبيقات الويب، البروتوكولان الرئيسيان هما HTTP و HTTPS.',
    protocols: [
      {
        id: 'http',
        nameEn: 'HTTP (HyperText Transfer Protocol)',
        nameAr: 'بروتوكول نقل النص الفائق',
        definitionEn:
          'A communication protocol for exchanging data between clients (browsers and apps) and servers.',
        explanationAr:
          'بروتوكول الاتصال القياسي لتبادل البيانات بين العملاء (المتصفحات والتطبيقات) والخوادم، لكنه ينقل البيانات بصيغة غير مشفرة.',
        urlPrefix: 'http://',
        securityLevel: 'Unencrypted (Plain text)',
      },
      {
        id: 'https',
        nameEn: 'HTTPS (HTTP Secure)',
        nameAr: 'بروتوكول نقل النص الفائق الآمن',
        definitionEn:
          'A communication protocol that adds TLS encryption to HTTP. Because communication content is encrypted, the risk of its being read by third parties is reduced.',
        explanationAr:
          'بروتوكول اتصال يضيف طبقة تشفير TLS فوق HTTP لحماية المحتوى وتقليل خطر قراءته أو التجسس عليه من قبل أطراف ثالثة. تبدأ مواقعها بـ "https://".',
        urlPrefix: 'https://',
        securityLevel: 'Encrypted via TLS',
      },
    ],
    tlsNote: {
      titleEn: 'Role of TLS Encryption',
      titleAr: 'دور تشفير TLS في بروتوكول HTTPS',
      textEn:
        'TLS (Transport Layer Security) encrypts the data sent between the browser and the server. Websites whose URLs begin with "https://" use HTTPS communication to protect sensitive details.',
      textAr:
        'تشفير TLS يحوّل البيانات المتبادلة إلى رموز مشفرة غير مفهومة لأي متسلل على الشبكة. جميع المواقع التي يبدأ عنوانها بـ "https://" تستخدم هذا الاتصال الآمن.',
    },
    pauseAndThink: {
      questionEn: 'Why should a login page use HTTPS rather than plain HTTP?',
      answerEn:
        'Because login pages transmit sensitive data such as usernames and passwords. Plain HTTP sends data unencrypted, making it vulnerable to eavesdropping, whereas HTTPS adds TLS encryption so third parties cannot easily read the credentials.',
      answerAr:
        'لأن صفحة تسجيل الدخول ترسل بيانات حساسة مثل اسم المستخدم وكلمة المرور؛ في HTTP تكون مكشوفة ويمكن التنصت عليها، بينما يقوم HTTPS بتشفيرها عبر TLS لمنع أطراف ثالثة من قراءتها.',
    },
    comparisonTable: [
      {
        aspectEn: 'Full Name',
        aspectAr: 'الاسم الكامل',
        http: 'HyperText Transfer Protocol',
        https: 'HyperText Transfer Protocol Secure',
      },
      {
        aspectEn: 'Encryption (TLS)',
        aspectAr: 'التشفير',
        http: 'No encryption (plain readable data)',
        https: 'Uses TLS encryption to scramble data',
      },
      {
        aspectEn: 'URL Prefix',
        aspectAr: 'بادئة الرابط',
        http: 'http://',
        https: 'https://',
      },
      {
        aspectEn: 'Third-Party Risk',
        aspectAr: 'خطر التجسس',
        http: 'High risk of interception / eavesdropping',
        https: 'Risk of being read by third parties is greatly reduced',
      },
      {
        aspectEn: 'Best Use Case',
        aspectAr: 'الاستخدام المناسب',
        http: 'Only basic non-sensitive public pages',
        https: 'Logins, passwords, banking, online shopping, all modern web apps',
      },
    ],
    textbookIllustration: {
      src: '/images/lesson-3-2/http-request-response.jpg',
      altEn: 'Browser client exchanging HTTP request and response messages with a cloud web server',
      captionEn: 'HTTP/HTTPS Request-Response exchange between browser client and cloud server (Textbook p. 64)',
      captionAr: 'تبادل رسائل الطلب والاستجابة بين متصفح العميل وخادم الويب (الكتاب المدرسي ص ٦٤)',
    },
  },

  // ===========================================================================
  // SECTION 3: HTTP REQUESTS AND RESPONSES (HTTP METHODS)
  // ===========================================================================
  httpMethods: {
    id: 'section-3',
    number: '3',
    titleEn: 'HTTP Requests and Responses',
    titleAr: 'طلبات واستجابات HTTP (طرق الطلب)',
    introEn:
      'Requests sent from the client to the server include information called an HTTP method that indicates "what kind of operation is desired." Every HTTP request receives a matching HTTP response from the server.',
    introAr:
      'تتضمن الطلبات المرسلة من العميل إلى الخادم معلومة تُسمى «طريقة HTTP» (HTTP Method) توضح نوع العملية المطلوبة. ولكل طلب HTTP استجابة واحدة مطابقة من الخادم.',
    goldenRuleEn: 'One HTTP request, one matching response.',
    goldenRuleAr: 'لكل طلب HTTP استجابة واحدة مطابقة تعود من الخادم.',
    methods: [
      {
        name: 'GET',
        purposeEn: 'Retrieve data from the server',
        purposeAr: 'استرجاع / جلب البيانات من الخادم',
        definitionEn:
          'An HTTP method sent by the client when requesting to read, fetch, or display a resource or data from the server without modifying server records.',
        explanationAr:
          'تُستخدم لطلب قراءة أو عرض صفحة أو بيانات موجودة على الخادم مثل صفحات الويب أو نتائج البحث.',
        examples: [
          'Displaying a web page (e.g., opening a news article or home page).',
          'Retrieving search results when searching for a topic or product.',
          'Fetching today’s weather forecast from a weather service API.',
        ],
      },
      {
        name: 'POST',
        purposeEn: 'Send data to the server',
        purposeAr: 'إرسال البيانات إلى الخادم',
        definitionEn:
          'An HTTP method sent by the client to submit or transmit new information to the server for processing, authentication, or storage.',
        explanationAr:
          'تُستخدم لإرسال بيانات جديدة أو حساسة من العميل إلى الخادم ليقوم بمعالجتها أو حفظها.',
        examples: [
          'Sending login information (username and password).',
          'Submitting form contents (registration form, contact form, or order checkout).',
          'Posting a new comment or message in a social app.',
        ],
      },
    ],
    comparisonTable: [
      {
        featureEn: 'Primary Purpose',
        featureAr: 'الهدف الأساسي',
        get: 'Retrieve data from the server',
        post: 'Send data to the server',
      },
      {
        featureEn: 'Data Direction',
        featureAr: 'اتجاه البيانات الأساسي',
        get: 'Server ➔ Client (Fetch & Display)',
        post: 'Client ➔ Server (Submit & Process)',
      },
      {
        featureEn: 'Textbook Examples',
        featureAr: 'أمثلة الكتاب المدرسي',
        get: 'Displaying a web page, retrieving search results',
        post: 'Sending login information, submitting form contents',
      },
      {
        featureEn: 'Common Scenarios',
        featureAr: 'حالات شائعة',
        get: 'Viewing timetable, loading grades, opening product page',
        post: 'Registering a new user, submitting contact form, logging in',
      },
    ],
    relationshipNoteEn:
      'Relationship between Request & Response: When the client sends an HTTP Request (specifying a URL and an HTTP Method such as GET or POST), the server executes the requested operation and sends back a corresponding HTTP Response containing a Status Code and any requested payload (such as HTML or JSON).',
    relationshipNoteAr:
      'العلاقة بين الطلب والاستجابة: عندما يرسل العميل طلب HTTP يحدد فيه المسار ونوع العملية (GET أو POST)، يعالج الخادم هذا الطلب ويعيد استجابة HTTP مقابلة تحمل رمز الحالة (Status Code) والبيانات الناتجة.',
  },

  // ===========================================================================
  // SECTION 4: HTTP STATUS CODES
  // ===========================================================================
  statusCodes: {
    id: 'section-4',
    number: '4',
    titleEn: 'HTTP Status Codes',
    titleAr: 'رموز حالة HTTP (Status Codes)',
    introEn:
      'Responses returned from the server to the client include a number indicating the result of processing, called a status code.',
    introAr:
      'تتضمن الاستجابات العائدة من الخادم إلى العميل رقماً يوضح نتيجة معالجة الطلب ويُسمى «رمز الحالة» (Status Code).',
    codes: [
      {
        code: '200',
        labelEn: 'Success',
        labelAr: 'نجاح الطلب',
        meaningEn: 'The request was processed successfully.',
        meaningAr: 'تمت معالجة الطلب بنجاح وأرسل الخادم البيانات المطلوبة.',
        practicalExampleEn:
          'You click a valid link to your school timetable page, the server finds the schedule, and returns the page with status code 200.',
        practicalExampleAr:
          'تفتح صفحة الجدول المدرسي بنجاح، فيعالج الخادم الطلب ويرجع الصفحة مع رمز 200.',
        tone: 'success',
        sideResponsible: 'Completed normally',
      },
      {
        code: '404',
        labelEn: 'Page Not Found',
        labelAr: 'الصفحة غير موجودة',
        meaningEn: 'The specified URL / requested resource does not exist.',
        meaningAr: 'العنوان (URL) المحدد أو المورد المطلوب غير موجود على الخادم.',
        practicalExampleEn:
          'You type a mistyped website address (e.g., /studnet-grades instead of /student-grades) or click a broken/deleted link, so the server responds with 404.',
        practicalExampleAr:
          'تكتب رابطاً خطأ بالمتصفح أو تفتح صفحة تم حذفها، فيرد الخادم برمز 404.',
        tone: 'warning',
        sideResponsible: 'Client requested invalid/missing URL',
      },
      {
        code: '500',
        labelEn: 'Server Error',
        labelAr: 'خطأ في الخادم',
        meaningEn: 'A problem occurred on the server side.',
        meaningAr: 'حدث عطل أو خطأ داخلي في الخادم أثناء محاولة تنفيذ الطلب.',
        practicalExampleEn:
          'You submit a valid request, but a bug in the backend code or a disconnected database prevents the server from completing it, returning status code 500.',
        practicalExampleAr:
          'الرابط صحيح، لكن تعطل كود السيرفر أو انقطع اتصاله بقاعدة البيانات، فيعود رمز 500.',
        tone: 'danger',
        sideResponsible: 'Server-side failure',
      },
    ],
    pauseAndThink: {
      questionEn:
        'If a browser receives status code 404, what should it tell the user — and whose side had the problem?',
      answerEn:
        'It should inform the user that the requested page or URL was not found ("Page Not Found"). Typically, the issue is that the client requested a mistyped, outdated, or non-existent URL rather than a server crash.',
      answerAr:
        'يجب أن يخبر المستخدم أن الصفحة أو الرابط المطلوب غير موجود (Page Not Found)، وغالباً ما يكون الخطأ من جهة العميل (رابط مكتوب بشكل خاطئ أو محذوف) وليس عطلاً داخلياً في الخادم.',
    },
  },

  // ===========================================================================
  // SECTION 5: API AND JSON
  // ===========================================================================
  apiJson: {
    id: 'section-5',
    number: '5',
    titleEn: 'API and JSON',
    titleAr: 'واجهة برمجة التطبيقات (API) وصيغة JSON',
    apiSection: {
      fullNameEn: 'API — Application Programming Interface',
      fullNameAr: 'واجهة برمجة التطبيقات',
      definitionEn:
        'A system (and fixed contract/set of rules) for exchanging data between different pieces of software.',
      explanationAr:
        'نظام ومجموعة قواعد ثابتة لتبادل البيانات والتواصل بين البرمجيات والتطبيقات المختلفة.',
      whyUsedEn:
        'Applications use APIs so different software components (or completely separate systems like a mobile app and a weather service) can share data cleanly without needing to know each other’s internal code.',
      whyUsedAr:
        'تستخدم التطبيقات الـ API لتمكين البرامج المختلفة أو أجزاء التطبيق (الواجهة والخادم) من تبادل البيانات عبر عقد واضح دون كشف تفاصيل الكود الداخلي.',
      frontendBackendFlowEn:
        'In web applications, the frontend often sends requests to the backend through an API and receives structured data back in response.',
      frontendBackendFlowAr:
        'في تطبيقات الويب، غالباً ما ترسل الواجهة الأمامية (Frontend) طلبات إلى الخادم الخلفي (Backend) عبر API وتستقبل البيانات الناتجة.',
      keyRuleEn: 'An API is a fixed contract for exchanging data.',
      keyRuleAr: 'الـ API هو عقد ثابت ومنظم لتبادل البيانات بين البرامج.',
    },
    jsonSection: {
      fullNameEn: 'JSON — JavaScript Object Notation',
      fullNameAr: 'ترميز كائنات جافاسكريبت لتبادل البيانات',
      definitionEn:
        'A lightweight text-based format for representing structured data (using key-value objects and arrays) that is often exchanged through an API.',
      explanationAr:
        'صيغة نصية شائعة ومنظمة لتمثيل البيانات (في صورة أزواج مفتاح وقيمة ومصفوفات) تُستخدم في تبادل البيانات عبر الـ API.',
      whyUsefulEn:
        'JSON is both easy for humans to read and easy for computers to parse and process automatically.',
      whyUsefulAr:
        'تتميز JSON بأنها سهلة القراءة والفهم للإنسان، وفي الوقت نفسه سهلة التحليل والمعالجة السريعة بواسطة الحاسوب.',
      sampleJson: `{
  "lesson": "3-2",
  "topic": "Web Communication",
  "status": 200,
  "items": ["HTTP", "HTTPS", "API", "JSON"]
}`,
    },
    textbookIllustration: {
      src: '/images/lesson-3-2/api-interface.jpg',
      altEn: 'Conceptual illustration of an API connecting software components to structured data modules',
      captionEn: 'An API acts as a fixed plug-and-exchange contract between software components (Textbook p. 64)',
      captionAr: 'واجهة برمجة التطبيقات (API) تعمل كموصل قياسي لتبادل البيانات بين البرمجيات (الكتاب المدرسي ص ٦٤)',
    },
    weatherAppExample: {
      titleEn: 'Weather Application Example (Textbook p. 66)',
      titleAr: 'تطبيق حالة الطقس عبر الـ API (الكتاب المدرسي ص ٦٦)',
      scenarioEn:
        'A weather service offers an API that returns today’s forecast when a client (browser or mobile app) sends a request.',
      scenarioAr:
        'تتيح خدمة الأرصاد واجهة API تعيد نشرة الطقس اليومية عند إرسال طلب من العميل.',
      steps: [
        'Method: Uses GET to retrieve today’s forecast data from the weather API.',
        'Protocol: Uses HTTPS to encrypt requests/keys and prevent third-party tampering.',
        'Format: Receives structured JSON (easy for humans to read & apps to parse directly).',
      ],
    },
    differentiationGuide: [
      {
        concept: 'HTTP',
        category: 'Protocol',
        roleEn: 'Basic web communication rules for sending requests & responses (unencrypted).',
        roleAr: 'بروتوكول نقل البيانات الأساسي (غير مشفر).',
      },
      {
        concept: 'HTTPS',
        category: 'Secure Protocol',
        roleEn: 'HTTP combined with TLS encryption to protect data during transit.',
        roleAr: 'نسخة مؤمّنة من HTTP تضيف تشفير TLS.',
      },
      {
        concept: 'GET / POST',
        category: 'HTTP Methods',
        roleEn: 'Verbs inside a request telling the server what operation is wanted (GET = retrieve, POST = send).',
        roleAr: 'أوامر تحدد نوع العملية المطلوبة في الطلب.',
      },
      {
        concept: '200 / 404 / 500',
        category: 'Status Codes',
        roleEn: 'Numbers inside a response reporting the outcome (Success, Not Found, Server Error).',
        roleAr: 'أرقام في الاستجابة توضح نتيجة تنفيذ الطلب.',
      },
      {
        concept: 'API',
        category: 'Software Interface',
        roleEn: 'The bridge/contract letting software (like Frontend & Backend) exchange data.',
        roleAr: 'الواجهة والقواعد التي تربط البرمجيات لتبادل البيانات.',
      },
      {
        concept: 'JSON',
        category: 'Data Format',
        roleEn: 'The structured text format (objects & arrays) used to write the data sent over an API.',
        roleAr: 'تنسيق نصي منظم تُكتب به البيانات المتبادلة.',
      },
    ],
  },
};

// =============================================================================
// LESSON SUMMARY (Quick Comparison Review Cards)
// =============================================================================
export const LESSON_32_SUMMARY = {
  takeawayEn:
    'Client requests, server responds — over HTTP/HTTPS, with a method (GET/POST), a status code (200/404/500), and often an API returning JSON.',
  takeawayAr:
    'العميل يطلب والخادم يستجيب — عبر بروتوكول HTTP/HTTPS، وبطريقة طلب (GET/POST)، ورمز حالة (200/404/500)، وغالباً عبر واجهة API تُعيد بيانات بصيغة JSON.',
  cards: [
    {
      title: 'Client vs. Server',
      titleAr: 'العميل مقابل الخادم',
      leftLabel: 'Client',
      leftText: 'Browser or app that sends requests for data or processing.',
      rightLabel: 'Server',
      rightText: 'Computer that receives, processes requests, and returns responses.',
    },
    {
      title: 'HTTP vs. HTTPS',
      titleAr: 'بروتوكول HTTP مقابل HTTPS',
      leftLabel: 'HTTP',
      leftText: 'Standard web transfer protocol without encryption (plain text).',
      rightLabel: 'HTTPS',
      rightText: 'Adds TLS encryption to HTTP so third parties cannot easily read data.',
    },
    {
      title: 'GET vs. POST',
      titleAr: 'طريقة GET مقابل POST',
      leftLabel: 'GET',
      leftText: 'Retrieves data from server (web pages, search results).',
      rightLabel: 'POST',
      rightText: 'Sends data to server (login info, form submissions).',
    },
    {
      title: 'Status Codes (200 / 404 / 500)',
      titleAr: 'رموز الحالة الأساسية',
      leftLabel: '200 Success',
      leftText: 'Request processed successfully.',
      rightLabel: '404 / 500',
      rightText: '404 = URL Not Found (client/link) • 500 = Internal Server Error.',
    },
    {
      title: 'API vs. JSON',
      titleAr: 'واجهة API مقابل صيغة JSON',
      leftLabel: 'API',
      leftText: 'Interface/contract allowing software programs to communicate.',
      rightLabel: 'JSON',
      rightText: 'Human- & machine-readable structured data format exchanged via APIs.',
    },
  ],
};

// =============================================================================
// QUICK REVISION: 10 QUESTIONS (5 MCQ + 5 ESSAY) COVERING ALL 5 SECTIONS
// =============================================================================
export const LESSON_32_QUICK_REVISION = {
  mcqs: [
    {
      id: 'qr_mcq_1',
      number: 1,
      sectionRef: 'Section 1 — Client & Server',
      questionEn:
        'A student opens Google Chrome on a tablet to view today’s school announcements. Which role does the tablet’s browser perform in this model?',
      questionAr: 'يفتح طالب متصفح Chrome على جهاز لوحي لعرض إعلانات المدرسة. ما الدور الذي يؤديه المتصفح في هذا النموذج؟',
      options: [
        { id: 'A', textEn: 'Database engine storing announcements' },
        { id: 'B', textEn: 'Server generating the announcements' },
        { id: 'C', textEn: 'Client sending a request for data' },
        { id: 'D', textEn: 'TLS encryption certificate authority' },
      ],
      correctAnswer: 'C',
      explanationEn:
        'Web browsers and smartphone apps act as the Client: the side that sends requests for data or processing from the server.',
    },
    {
      id: 'qr_mcq_2',
      number: 2,
      sectionRef: 'Section 2 — HTTP & HTTPS',
      questionEn:
        'Which protocol feature protects a user’s password from being read by third parties while traveling across a network?',
      questionAr: 'ما الميزة البروتوكولية التي تحمي كلمة مرور المستخدم من قراءتها عبر الشبكة؟',
      options: [
        { id: 'A', textEn: 'Plain HTTP formatting' },
        { id: 'B', textEn: 'TLS encryption added by HTTPS' },
        { id: 'C', textEn: 'GET method query parameters' },
        { id: 'D', textEn: 'Status code 404 detection' },
      ],
      correctAnswer: 'B',
      explanationEn:
        'HTTPS adds TLS encryption to HTTP so transmitted data is scrambled and cannot easily be read by eavesdroppers.',
    },
    {
      id: 'qr_mcq_3',
      number: 3,
      sectionRef: 'Section 3 — HTTP Methods',
      questionEn:
        'Which HTTP method is specifically intended to retrieve search results or display a web page without submitting sensitive account data?',
      questionAr: 'أي طريقة HTTP مخصصة لاسترجاع نتائج البحث أو عرض صفحة ويب دون إرسال بيانات حساب حساسة؟',
      options: [
        { id: 'A', textEn: 'GET' },
        { id: 'B', textEn: 'POST' },
        { id: 'C', textEn: 'TLS' },
        { id: 'D', textEn: 'JSON' },
      ],
      correctAnswer: 'A',
      explanationEn:
        'The GET method retrieves data from the server (such as displaying a page or search results), whereas POST sends data to the server.',
    },
    {
      id: 'qr_mcq_4',
      number: 4,
      sectionRef: 'Section 4 — Status Codes',
      questionEn:
        'A user submits a valid request on a web app, but the page crashes because of an unexpected error inside the server’s code. Which status code does the server return?',
      questionAr: 'أرسل مستخدم طلباً صحيحاً، لكن تعطل التنفيذ بسبب خطأ برمجي داخل الخادم. ما رمز الحالة الذي يعيده الخادم؟',
      options: [
        { id: 'A', textEn: '200' },
        { id: 'B', textEn: '404' },
        { id: 'C', textEn: '500' },
        { id: 'D', textEn: '100' },
      ],
      correctAnswer: 'C',
      explanationEn:
        'Status code 500 indicates an internal server error (a problem occurred on the server side), whereas 200 means success and 404 means URL not found.',
    },
    {
      id: 'qr_mcq_5',
      number: 5,
      sectionRef: 'Section 5 — API & JSON',
      questionEn:
        'Why is JSON widely chosen as the data format exchanged through web APIs?',
      questionAr: 'لماذا يتم اختيار صيغة JSON على نطاق واسع لتبادل البيانات عبر واجهات API؟',
      options: [
        { id: 'A', textEn: 'It encrypts network traffic instead of HTTPS' },
        { id: 'B', textEn: 'It is easy for both humans to read and computers to process' },
        { id: 'C', textEn: 'It replaces the web browser on client devices' },
        { id: 'D', textEn: 'It prevents HTTP status codes from appearing' },
      ],
      correctAnswer: 'B',
      explanationEn:
        'JSON (JavaScript Object Notation) structures data clearly so humans can read it easily and computers can parse and process it rapidly.',
    },
  ],
  essays: [
    {
      id: 'qr_essay_1',
      number: 6,
      sectionRef: 'Section 1 — Client & Server',
      questionEn:
        'Describe what happens between a smartphone app (Client) and a remote Server when the user taps a button to check today’s school timetable.',
      questionAr: 'صف ما يحدث بين تطبيق الهاتف (العميل) والخادم البعيد عندما يضغط الطالب لعرض الجدول المدرسي.',
      keywords: ['Client sends request', 'Server receives & processes', 'Returns response', 'Timetable data'],
      modelAnswerEn:
        'The smartphone app acts as the Client and sends an HTTP request to the server asking for the timetable. The remote Server receives the request, processes it (retrieves the schedule), and returns an HTTP response containing the timetable data to display on the app screen.',
      modelAnswerAr:
        'يقوم تطبيق الهاتف (العميل) بإرسال طلب (Request) عبر الشبكة لطلب الجدول، فيستقبل الخادم (Server) الطلب ويعالجه ثم يرسل استجابة (Response) تحتوي على بيانات الجدول ليتم عرضها.',
    },
    {
      id: 'qr_essay_2',
      number: 7,
      sectionRef: 'Section 2 — HTTP & HTTPS',
      questionEn:
        'How can a user verify in the browser address bar that a website is using HTTPS, and what protection does HTTPS provide?',
      questionAr: 'كيف يتأكد المستخدم من شريط العنوان أن الموقع يستخدم HTTPS، وما الحماية التي يوفرها؟',
      keywords: ['https:// prefix', 'TLS encryption', 'Protects against third-party reading'],
      modelAnswerEn:
        'A user can check that the website URL begins with "https://". HTTPS adds TLS encryption to HTTP, ensuring transmitted data is encrypted and reducing the risk of third parties reading sensitive information.',
      modelAnswerAr:
        'يتأكد المستخدم من بدء الرابط بـ "https://"، حيث يضيف البروتوكول تشفير TLS لحماية البيانات ومنع أطراف ثالثة من قراءتها.',
    },
    {
      id: 'qr_essay_3',
      number: 8,
      sectionRef: 'Section 3 — HTTP Methods',
      questionEn:
        'Give one scenario where a web application should use GET and one scenario where it must use POST, explaining why.',
      questionAr: 'اذكر سيناريو واحداً مناسباً لطريقة GET وآخر مناسباً لطريقة POST مع ذكر السبب.',
      keywords: ['GET retrieves data', 'Search/View page', 'POST sends data', 'Login/Contact form'],
      modelAnswerEn:
        'GET should be used when loading search results or displaying a web page because it retrieves data from the server. POST should be used when submitting a contact form or login credentials because it sends new user data to the server for processing.',
      modelAnswerAr:
        'تُستخدم GET لعرض صفحة أو استرجاع نتائج البحث لأنها تجلب البيانات من الخادم، بينما تُستخدم POST لإرسال نموذج تواصل أو بيانات دخول لأنها ترسل بيانات إلى الخادم لمعالجتها.',
    },
    {
      id: 'qr_essay_4',
      number: 9,
      sectionRef: 'Section 4 — Status Codes',
      questionEn:
        'Compare the meaning and cause of HTTP status code 404 versus status code 500.',
      questionAr: 'قارن بين معنى وسبب ظهور رمز الحالة 404 مقابل رمز الحالة 500.',
      keywords: ['404 Page Not Found', 'URL does not exist', '500 Server Error', 'Problem on server side'],
      modelAnswerEn:
        'Status code 404 means "Page Not Found" and occurs when the specified URL requested by the client does not exist. Status code 500 means "Server Error" and occurs when an internal problem prevents the server itself from fulfilling a request.',
      modelAnswerAr:
        'الرمز 404 يعني أن الصفحة أو الرابط المطلوب غير موجود (مشكلة في العنوان المطلوب)، بينما الرمز 500 يعني حدوث خطأ داخلي في الخادم نفسه أثناء المعالجة.',
    },
    {
      id: 'qr_essay_5',
      number: 10,
      sectionRef: 'Section 5 — API & JSON',
      questionEn:
        'Explain how a Frontend and Backend use an API together with JSON to exchange data in a modern web application.',
      questionAr: 'اشرح كيف تتعاون الواجهة الأمامية والخادم عبر API باستخدام صيغة JSON لتبادل البيانات.',
      keywords: ['API contract', 'Frontend sends request', 'Backend returns JSON', 'Structured & readable'],
      modelAnswerEn:
        'The Frontend sends an API request to the Backend following the API’s fixed communication rules. The Backend processes the request and returns a structured JSON response (key-value pairs/arrays) that the Frontend can easily read and render on screen.',
      modelAnswerAr:
        'ترسل الواجهة الأمامية طلباً عبر الـ API إلى الخادم، فيعالج الخادم الطلب ويرد ببيانات منظمة بصيغة JSON تسهل على الحاسوب معالجتها وعرضها للمستخدم.',
    },
  ],
};

// =============================================================================
// OFFICIAL MINISTRY ASSESSMENTS (Printed Pages 53 & 54 — Exact 16 Questions)
// Preserves the 4 original groups without mixing.
// =============================================================================
export const LESSON_32_MINISTRY_ASSESSMENTS = {
  sourceName: 'Official Ministry Assessments (_برمجة 2ث ت1 E نهائي.pdf)',
  sourcePages: 'Printed Pages 53–54',
  totalQuestions: 16,
  totalMcq: 8,
  totalEssay: 8,
  groups: [
    {
      id: 'first_period_pt',
      periodEn: 'First Period',
      periodAr: 'الفترة الأولى',
      typeEn: 'A. Performance Tasks',
      typeAr: 'أولاً: المهام الأدائية',
      sourcePage: 'Printed Page 53',
      essays: [
        {
          id: 'l32_p1_pt_essay_1',
          order: 1,
          questionEn: 'Explain the Client-Server Model.',
          questionAr: 'اشرح نموذج العميل والخادم (Client-Server Model).',
          keywords: ['Client', 'Server', 'Request', 'Response', 'Processing'],
          modelAnswerEn:
            'The Client-Server Model is a communication architecture where the Client (such as a web browser or smartphone app) sends a request for data or processing over a network, and the Server receives the request, processes it, and returns a response containing the requested result.',
          modelAnswerAr:
            'نموذج العميل والخادم هو معمارية تواصل يقوم فيها العميل (مثل المتصفح أو تطبيق الهاتف) بإرسال طلب للبيانات أو المعالجة، ويستقبل الخادم هذا الطلب ويعالجه ثم يعيد الاستجابة بالنتيجة المطلوبة.',
        },
        {
          id: 'l32_p1_pt_essay_2',
          order: 2,
          questionEn: 'Design a diagram showing how communication occurs between the client and the server.',
          questionAr: 'صمّم مخططاً يوضح كيفية حدوث الاتصال بين العميل والخادم.',
          keywords: ['Client Box', 'Request Arrow ➔', 'Server Box', 'Response Arrow ⬅'],
          modelAnswerEn:
            'Draw two main blocks: "Client (Browser / Smartphone App)" on the left and "Server (Web Server / App Server)" on the right. Draw a forward arrow from Client to Server labeled "Request (HTTP/HTTPS — e.g., Show me this page)", and a return arrow from Server to Client labeled "Response (Returns requested data + Status Code)".',
          modelAnswerAr:
            'يتم رسم مستطيلين: الأول للعميل (Client: المتصفح/التطبيق) والثاني للخادم (Server)، يخرج سهم من العميل إلى الخادم بعنوان «طلب Request»، ويعود سهم من الخادم إلى العميل بعنوان «استجابة Response (إرجاع البيانات)».',
          hasDiagramPreview: true,
        },
      ],
      mcqs: [
        {
          id: 'l32_p1_pt_mcq_1',
          order: 1,
          questionEn: 'The client in web applications is:',
          questionAr: 'العميل (Client) في تطبيقات الويب هو:',
          options: [
            { id: 'A', textEn: 'The server that processes requests.' },
            { id: 'B', textEn: 'The program or device that sends requests.' },
            { id: 'C', textEn: 'The database.' },
            { id: 'D', textEn: 'The communication protocol.' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'The client is the side (program or device such as a web browser or mobile app) that sends requests to the server for data or processing.',
        },
        {
          id: 'l32_p1_pt_mcq_2',
          order: 2,
          questionEn: 'When sending login information, it is preferable to use:',
          questionAr: 'عند إرسال بيانات تسجيل الدخول، يُفضل استخدام طريقة:',
          options: [
            { id: 'A', textEn: 'GET' },
            { id: 'B', textEn: 'POST' },
            { id: 'C', textEn: '200' },
            { id: 'D', textEn: '404' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'POST is the HTTP method designed to send data (such as login credentials or form contents) to the server. 200 and 404 are status codes, not methods.',
        },
      ],
    },
    {
      id: 'first_period_hw',
      periodEn: 'First Period',
      periodAr: 'الفترة الأولى',
      typeEn: 'B. Homework',
      typeAr: 'ثانياً: الواجب المنزلي',
      sourcePage: 'Printed Pages 53–54',
      essays: [
        {
          id: 'l32_p1_hw_essay_1',
          order: 1,
          questionEn: 'Why is HTTPS considered more secure than HTTP? Give an example.',
          questionAr: 'لماذا يُعد بروتوكول HTTPS أكثر أماناً من HTTP؟ أعطِ مثالاً.',
          keywords: ['TLS encryption', 'Prevent third-party reading', 'Login/Banking example'],
          modelAnswerEn:
            'HTTPS adds TLS encryption on top of HTTP, scrambling the transmitted data so third parties on the network cannot easily intercept or read it. Example: Online banking portals or login pages use "https://" to protect usernames, passwords, and credit card numbers.',
          modelAnswerAr:
            'لأن HTTPS يضيف تشفير TLS إلى HTTP، مما يحمي محتوى الاتصال ويقلل خطر قراءته من أطراف ثالثة. مثال: استخدامه في صفحات تسجيل الدخول أو المواقع البنكية.',
        },
        {
          id: 'l32_p1_hw_essay_2',
          order: 2,
          questionEn: 'Explain the difference between GET and POST methods, giving an example of each.',
          questionAr: 'اشرح الفرق بين طريقتي GET و POST، مع ذكر مثال لكل منهما.',
          keywords: ['GET retrieves data', 'POST sends data', 'Display/Search example', 'Login/Form example'],
          modelAnswerEn:
            'GET is used to retrieve data from the server (e.g., displaying a web page or retrieving search results). POST is used to send data to the server for processing or storage (e.g., sending login information or submitting a registration form).',
          modelAnswerAr:
            'تُستخدم طريقة GET لاسترجاع وجلب البيانات من الخادم (مثل عرض صفحة ويب أو نتائج البحث)، بينما تُستخدم طريقة POST لإرسال البيانات إلى الخادم (مثل إرسال بيانات تسجيل الدخول أو محتويات نموذج).',
        },
      ],
      mcqs: [
        {
          id: 'l32_p1_hw_mcq_1',
          order: 1,
          questionEn: 'Status code 200 means:',
          questionAr: 'رمز الحالة 200 يعني:',
          options: [
            { id: 'A', textEn: 'Internal server error.' },
            { id: 'B', textEn: 'Successful request.' },
            { id: 'C', textEn: 'Resource not found.' },
            { id: 'D', textEn: 'Unauthorized request.' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'HTTP status code 200 means Success — the client request was received and processed successfully by the server.',
        },
        {
          id: 'l32_p1_hw_mcq_2',
          order: 2,
          questionEn: 'Status code 404 indicates:',
          questionAr: 'يشير رمز الحالة 404 إلى:',
          options: [
            { id: 'A', textEn: 'Successful request.' },
            { id: 'B', textEn: 'Internal server error.' },
            { id: 'C', textEn: 'Resource not found.' },
            { id: 'D', textEn: 'Secure connection.' },
          ],
          correctAnswer: 'C',
          explanationEn:
            'Status code 404 means Page / Resource Not Found — the specified URL requested by the client does not exist on the server.',
        },
      ],
    },
    {
      id: 'second_period_pt',
      periodEn: 'Second Period',
      periodAr: 'الفترة الثانية',
      typeEn: 'A. Performance Tasks',
      typeAr: 'أولاً: المهام الأدائية',
      sourcePage: 'Printed Page 54',
      essays: [
        {
          id: 'l32_p2_pt_essay_1',
          order: 1,
          questionEn: 'Explain the meaning of status code 200 in HTTP.',
          questionAr: 'اشرح معنى رمز الحالة 200 في بروتوكول HTTP.',
          keywords: ['Success', 'Request processed successfully', 'Server response'],
          modelAnswerEn:
            'Status code 200 in HTTP means "Success." It indicates that the server received the client’s request, processed it without any errors, and returned the requested resource or data in the response.',
          modelAnswerAr:
            'يعني رمز الحالة 200 «النجاح»، ويدل على أن الخادم استقبل طلب العميل وعالجه بنجاح دون أخطاء وأعاد النتيجة المطلوبة.',
        },
        {
          id: 'l32_p2_pt_essay_2',
          order: 2,
          questionEn: 'What does status code 404 mean? When does it appear?',
          questionAr: 'ماذا يعني رمز الحالة 404؟ ومتى يظهر؟',
          keywords: ['Page Not Found', 'Non-existent URL', 'Broken/mistyped link'],
          modelAnswerEn:
            'Status code 404 means "Page Not Found" (Resource Not Found). It appears when a user or client sends a request for a URL or web page that does not exist on the server (for example, due to a mistyped address or a deleted link).',
          modelAnswerAr:
            'يعني رمز 404 «الصفحة غير موجودة»، ويظهر عندما يطلب العميل عنوان URL غير موجود على الخادم (بسبب خطأ إملائي في الرابط أو حذف الصفحة).',
        },
      ],
      mcqs: [
        {
          id: 'l32_p2_pt_mcq_1',
          order: 1,
          questionEn: 'The main difference between HTTP and HTTPS is:',
          questionAr: 'الفرق الرئيسي بين HTTP و HTTPS هو:',
          options: [
            { id: 'A', textEn: 'HTTPS uses TLS encryption.' },
            { id: 'B', textEn: 'HTTP is always faster.' },
            { id: 'C', textEn: 'HTTPS does not support POST.' },
            { id: 'D', textEn: 'HTTP uses JSON.' },
          ],
          correctAnswer: 'A',
          explanationEn:
            'HTTPS stands for HTTP Secure because it adds TLS encryption to standard HTTP, protecting communication from unauthorized reading.',
        },
        {
          id: 'l32_p2_pt_mcq_2',
          order: 2,
          questionEn: 'JSON format is used for:',
          questionAr: 'تُستخدم صيغة JSON في:',
          options: [
            { id: 'A', textEn: 'Designing the user interface.' },
            { id: 'B', textEn: 'Exchanging structured data.' },
            { id: 'C', textEn: 'Encrypting communication.' },
            { id: 'D', textEn: 'Determining status codes.' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'JSON (JavaScript Object Notation) is a lightweight structured data format used by APIs to exchange data that is easy for humans to read and computers to process.',
        },
      ],
    },
    {
      id: 'second_period_hw',
      periodEn: 'Second Period',
      periodAr: 'الفترة الثانية',
      typeEn: 'B. Homework',
      typeAr: 'ثانياً: الواجب المنزلي',
      sourcePage: 'Printed Page 54',
      essays: [
        {
          id: 'l32_p2_hw_essay_1',
          order: 1,
          questionEn: 'What is the role of status code 500 in communication between the client and server?',
          questionAr: 'ما دور رمز الحالة 500 في الاتصال بين العميل والخادم؟',
          keywords: ['Server Error', 'Internal server failure', 'Alerts client'],
          modelAnswerEn:
            'Status code 500 informs the client that an internal "Server Error" occurred on the server side while trying to fulfill the request, meaning the failure happened in the server’s processing rather than an invalid client URL.',
          modelAnswerAr:
            'يقوم رمز الحالة 500 بإبلاغ العميل بحدوث خطأ داخلي من جهة الخادم (Server Error) منعه من إتمام معالجة الطلب رغم صحة الرابط.',
        },
        {
          id: 'l32_p2_hw_essay_2',
          order: 2,
          questionEn: 'What is an API? How does it help in web application development?',
          questionAr: 'ما هي واجهة برمجة التطبيقات (API)؟ وكيف تساعد في تطوير تطبيقات الويب؟',
          keywords: ['Application Programming Interface', 'Fixed contract', 'Frontend-Backend exchange', 'Modularity'],
          modelAnswerEn:
            'An API (Application Programming Interface) is a system and set of rules for exchanging data between different pieces of software. In web development, it allows the Frontend and Backend (or external services) to communicate cleanly using standardized requests and data formats such as JSON.',
          modelAnswerAr:
            'الـ API (واجهة برمجة التطبيقات) هي نظام وقواعد لتبادل البيانات بين البرمجيات المختلفة، وتساعد في تطوير تطبيقات الويب عبر ربط الواجهة الأمامية بالخادم الخلفي والخدمات الخارجية لتبادل البيانات بسهولة بصيغة مثل JSON.',
        },
      ],
      mcqs: [
        {
          id: 'l32_p2_hw_mcq_1',
          order: 1,
          questionEn: 'The API is:',
          questionAr: 'واجهة برمجة التطبيقات (API) هي:',
          options: [
            { id: 'A', textEn: 'database.' },
            { id: 'B', textEn: 'A set of rules for inter-program communication.' },
            { id: 'C', textEn: 'Security protocol.' },
            { id: 'D', textEn: 'Data format.' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'An API (Application Programming Interface) is a system / set of rules acting as a contract that allows different software programs to communicate and exchange data.',
        },
        {
          id: 'l32_p2_hw_mcq_2',
          order: 2,
          questionEn: 'When displaying data from the server, it is typically used:',
          questionAr: 'عند عرض البيانات من الخادم، يُستخدم عادةً:',
          options: [
            { id: 'A', textEn: 'POST.' },
            { id: 'B', textEn: 'GET.' },
            { id: 'C', textEn: '500.' },
            { id: 'D', textEn: 'HTTPS.' },
          ],
          correctAnswer: 'B',
          explanationEn:
            'GET is the standard HTTP method used to retrieve and display data or web pages from the server.',
        },
      ],
    },
  ],
};
