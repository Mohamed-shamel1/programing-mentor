import React from 'react';
import './styles/lesson33Booklet.css';

/**
 * Lesson33BookletSheets
 * Shared 3-page A4 Portrait Booklet component for Lesson 3-3: Fundamentals of Frontend Technology.
 * Pure lesson booklet (NO exam questions or quiz blocks inside):
 *   Page 1: HTML, CSS, JavaScript + Comparison Table + Building Analogy + Registration Page 3-Stage Diagram
 *   Page 2: Semantic HTML (<header>, <nav>, <main>, <footer>) + Accessibility vs SEO + Responsive Design & Mobile-First Diagram
 *   Page 3: Frameworks (React, Vue, Next.js) + Comparison Table + Exam Differences + Complete Lesson Summary
 */
export default function Lesson33BookletSheets() {
  return (
    <div className="l33-booklet-pages-wrap" data-testid="l33-booklet-sheets-wrap">
      {/* =====================================================================
          PAGE 1: HTML, CSS & JAVASCRIPT + COMPARISON + BUILDING ANALOGY + REGISTRATION DIAGRAM
         ===================================================================== */}
      <article id="l33-booklet-page-1" className="l33-a4-page" data-testid="l33-a4-page-1">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">Unit 3 • Lesson 3-3 Booklet (Page 1 of 3)</span>
            <span>Textbook Pages 68–74 • Secondary 2 (Lang)</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">1. HTML, CSS &amp; JavaScript (Core Web Page Roles)</h1>
            <span className="l33-a4-title-ar" dir="rtl">أساسيات تقنية الواجهة الأمامية</span>
          </div>
          <p className="l33-a4-subtitle">
            Key Fact: A web page combines <strong>HTML</strong> (structure), <strong>CSS</strong> (appearance), and <strong>JavaScript</strong> (behavior); modern frontends add Semantic HTML, Responsive Design &amp; Frameworks.
          </p>
        </header>

        {/* Core 3 Technologies */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">1.1 Independent Roles of the Three Core Technologies</span>
            <span className="l33-a4-sec-ar" dir="rtl">الأدوار المستقلة لتقنيات بناء صفحة الويب</span>
          </div>

          <div className="l33-a4-grid-3">
            <div className="l33-a4-card">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">HTML</span>
                <span className="l33-a4-pill indigo">Structure</span>
              </div>
              <p className="l33-a4-text-en">
                <strong>Defines the structure (skeleton)</strong> of a web page: headings, paragraphs, images, links, and input forms.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تحدد البنية والهيكل الأساسي للصفحة (العناوين، الفقرات، الصور، الروابط، والنماذج).
              </p>
            </div>

            <div className="l33-a4-card">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">CSS</span>
                <span className="l33-a4-pill sky">Appearance</span>
              </div>
              <p className="l33-a4-text-en">
                <strong>Specifies the visual appearance</strong> of a page: colors, backgrounds, layout, sizes, borders, and fonts.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تحدد الشكل والمظهر المرئي للصفحة (الألوان، الخلفيات، التخطيط، الأحجام، والخطوط).
              </p>
            </div>

            <div className="l33-a4-card">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">JavaScript</span>
                <span className="l33-a4-pill amber">Behavior</span>
              </div>
              <p className="l33-a4-text-en">
                <strong>Adds behavior &amp; interactivity:</strong> responds to button clicks, validates forms, and updates part of the screen.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تضيف السلوك والتفاعل: الاستجابة لضغط الأزرار، التحقق من المدخلات، وتحديث جزء من الشاشة.
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Comparison Table with Building Analogy */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">1.2 Detailed Comparison &amp; Building Analogy (تشبيه المبنى)</span>
            <span className="l33-a4-sec-ar" dir="rtl">جدول المقارنة الرسمي وتشبيه المبنى</span>
          </div>

          <table className="l33-a4-table">
            <thead>
              <tr>
                <th style={{ width: '14%' }}>Technology</th>
                <th style={{ width: '36%' }}>Primary Role in Web Page</th>
                <th style={{ width: '25%' }}>Building Analogy (تشبيه المبنى)</th>
                <th style={{ width: '25%' }}>Concrete Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>HTML</strong></td>
                <td>Defines structure / skeleton of elements.<br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', fontSize: '8pt' }}>تبني هيكل العناصر</span></td>
                <td><strong>The frame of a building</strong><br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#475569', fontSize: '7.8pt' }}>الإطار الإنشائي للمبنى</span></td>
                <td><code>&lt;h1&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;form&gt;</code></td>
              </tr>
              <tr>
                <td><strong>CSS</strong></td>
                <td>Controls appearance &amp; layout styling.<br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', fontSize: '8pt' }}>تنسيق المظهر والألوان</span></td>
                <td><strong>Interior &amp; exterior of a building</strong><br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#475569', fontSize: '7.8pt' }}>التشطيبات الداخلية والخارجية</span></td>
                <td>Colors, fonts, margins, borders, backgrounds, flex/grid</td>
              </tr>
              <tr>
                <td><strong>JavaScript</strong></td>
                <td>Adds interactive behavior &amp; updates part of screen.<br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', fontSize: '8pt' }}>تضيف التفاعل وتحديث الشاشة</span></td>
                <td><strong>Electrical &amp; plumbing systems</strong><br /><span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#475569', fontSize: '7.8pt' }}>أنظمة الكهرباء والسباكة</span></td>
                <td>Button click events, form validation, live counters</td>
              </tr>
            </tbody>
          </table>

          <div className="l33-a4-card cream" style={{ marginBottom: 0 }}>
            <p className="l33-a4-text-en">
              <strong>Why combine all three?</strong> HTML alone produces plain text and boxes; adding CSS turns it into a styled layout; adding JavaScript activates interactions without reloading the page.
            </p>
            <p className="l33-a4-text-ar" dir="rtl">
              كل تقنية لها دور مستقل، وتُبنى صفحة الويب المتكاملة بدمج التقنيات الثلاث معًا.
            </p>
          </div>
        </section>

        {/* Original Diagram: Student Registration Page across 3 Stages */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">1.3 Practical Example: Building a Student Registration Page in 3 Stages</span>
            <span className="l33-a4-sec-ar" dir="rtl">مخطط تطبيقي: صفحة تسجيل طالب</span>
          </div>

          <div className="l33-a4-diagram-box">
            <svg viewBox="0 0 700 182" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="3 stages of building a Student Registration page: HTML structure, CSS styling, JavaScript interactivity">
              {/* Stage 1: HTML */}
              <rect x="8" y="8" width="206" height="164" rx="8" fill="#f8fafc" stroke="#4f46e5" strokeWidth="1.6" />
              <rect x="8" y="8" width="206" height="24" rx="8" fill="#4f46e5" />
              <text x="111" y="24" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">Stage 1: HTML Only (Structure)</text>
              <text x="20" y="48" fill="#0f172a" fontSize="11" fontWeight="800" fontFamily="serif">Student Registration</text>
              <rect x="20" y="58" width="142" height="18" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
              <text x="24" y="70" fill="#64748b" fontSize="8.5">Student Name</text>
              <rect x="20" y="82" width="142" height="18" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
              <text x="24" y="94" fill="#64748b" fontSize="8.5">Email Address</text>
              <rect x="20" y="108" width="68" height="19" fill="#e2e8f0" stroke="#475569" strokeWidth="1" />
              <text x="54" y="121" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="700">Register</text>
              <text x="111" y="144" textAnchor="middle" fill="#4338ca" fontSize="8.5" fontWeight="700">Creates heading, inputs &amp; button</text>
              <text x="111" y="160" textAnchor="middle" fill="#475569" fontSize="8">(No colors or click response yet)</text>

              {/* Arrow 1 -> 2 */}
              <line x1="218" y1="90" x2="242" y2="90" stroke="#0284c7" strokeWidth="2.4" />
              <polygon points="240,85 249,90 240,95" fill="#0284c7" />

              {/* Stage 2: HTML + CSS */}
              <rect x="250" y="8" width="206" height="164" rx="8" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.6" />
              <rect x="250" y="8" width="206" height="24" rx="8" fill="#0284c7" />
              <text x="353" y="24" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">Stage 2: + CSS (Appearance)</text>
              <rect x="264" y="40" width="178" height="92" rx="7" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.4" />
              <text x="353" y="55" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="800">Student Registration</text>
              <rect x="276" y="63" width="154" height="17" rx="4" fill="#f8fafc" stroke="#7dd3fc" strokeWidth="1.2" />
              <text x="282" y="75" fill="#64748b" fontSize="8">Name: Sara Ahmed</text>
              <rect x="276" y="84" width="154" height="17" rx="4" fill="#f8fafc" stroke="#7dd3fc" strokeWidth="1.2" />
              <text x="282" y="96" fill="#64748b" fontSize="8">Email: sara@school.edu</text>
              <rect x="296" y="106" width="114" height="19" rx="5" fill="#0284c7" />
              <text x="353" y="119" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800">Register Now</text>
              <text x="353" y="147" textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="700">Adds colors, fonts &amp; rounded layout</text>
              <text x="353" y="160" textAnchor="middle" fill="#475569" fontSize="8">(Still static on button click)</text>

              {/* Arrow 2 -> 3 */}
              <line x1="460" y1="90" x2="484" y2="90" stroke="#d97706" strokeWidth="2.4" />
              <polygon points="482,85 491,90 482,95" fill="#d97706" />

              {/* Stage 3: + JavaScript */}
              <rect x="492" y="8" width="200" height="164" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
              <rect x="492" y="8" width="200" height="24" rx="8" fill="#d97706" />
              <text x="592" y="24" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">Stage 3: + JS (Behavior)</text>
              <rect x="504" y="40" width="176" height="92" rx="7" fill="#ffffff" stroke="#fcd34d" strokeWidth="1.4" />
              <text x="592" y="55" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">Click Event &amp; Validation</text>
              <rect x="514" y="62" width="156" height="18" rx="4" fill="#fef3c7" stroke="#f59e0b" />
              <text x="592" y="74" textAnchor="middle" fill="#92400e" fontSize="8" fontWeight="700">1. Validates name &amp; "@" email</text>
              <rect x="514" y="85" width="156" height="22" rx="4" fill="#dcfce7" stroke="#22c55e" />
              <text x="592" y="99" textAnchor="middle" fill="#166534" fontSize="8" fontWeight="800">2. Welcome Sara! (Registered)</text>
              <text x="592" y="122" textAnchor="middle" fill="#b45309" fontSize="8" fontWeight="800">3. Updates part of screen only</text>
              <text x="592" y="147" textAnchor="middle" fill="#92400e" fontSize="8.5" fontWeight="700">Dynamic interactive response</text>
              <text x="592" y="160" textAnchor="middle" fill="#475569" fontSize="8">(No full page reload required)</text>
            </svg>
            <div className="l33-a4-diagram-caption">
              Figure 1 — Applying HTML (Structure), CSS (Appearance), and JavaScript (Behavior) step-by-step on a Student Registration Page.
            </div>
          </div>
        </section>

        <footer className="l33-a4-footer">
          <span>The Mentor • Programming &amp; AI • Grade 11 (Secondary 2)</span>
          <span className="l33-a4-page-num">Page 1 of 3</span>
          <span>Unit 3 — Lesson 3-3: Core Frontend Layers</span>
        </footer>
      </article>

      {/* =====================================================================
          PAGE 2: SEMANTIC HTML + ACCESSIBILITY & SEO + RESPONSIVE DESIGN & MOBILE-FIRST
         ===================================================================== */}
      <article id="l33-booklet-page-2" className="l33-a4-page" data-testid="l33-a4-page-2">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge blue">Unit 3 • Lesson 3-3 Booklet (Page 2 of 3)</span>
            <span>Semantic HTML &amp; Responsive Web Design</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">2. Semantic HTML &amp; Responsive Design</h1>
            <span className="l33-a4-title-ar" dir="rtl">الوسوم الدلالية والتصميم المتجاوب</span>
          </div>
          <p className="l33-a4-subtitle">
            Making web pages meaningful for assistive software &amp; search engines, and adaptable to every device screen.
          </p>
        </header>

        {/* Section 2: Semantic HTML */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">2.1 Semantic HTML (الوسوم الدلالية المعبرة عن المعنى)</span>
            <span className="l33-a4-sec-ar" dir="rtl">تعريف Semantic HTML وعناصرها الأربعة</span>
          </div>

          <div className="l33-a4-card cream">
            <p className="l33-a4-text-en">
              <strong>Definition:</strong> Semantic HTML is the practice of giving each part of a web page <strong>clear meaning</strong> using HTML elements (tags) whose names explicitly represent their role (NOT tags like <code>&lt;e-mail&gt;</code>, which is not a standard element).
            </p>
            <p className="l33-a4-text-ar" dir="rtl">
              تُعطي Semantic HTML كل جزء في الصفحة معنًى واضحًا عبر وسوم تعبّر عن وظيفتها الفعلية في الصفحة.
            </p>
          </div>

          <div className="l33-a4-grid-4">
            <div className="l33-a4-card" style={{ borderTop: '3px solid #2563eb' }}>
              <div className="l33-a4-card-title" style={{ color: '#1e40af' }}>&lt;header&gt;</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>Top section (header) of a page (title/logo).</p>
              <p className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>رأس الصفحة في الأعلى.</p>
            </div>
            <div className="l33-a4-card" style={{ borderTop: '3px solid #0d9488' }}>
              <div className="l33-a4-card-title" style={{ color: '#0f766e' }}>&lt;nav&gt;</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>Navigation links between website parts.</p>
              <p className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>شريط التنقل والروابط.</p>
            </div>
            <div className="l33-a4-card" style={{ borderTop: '3px solid #7c3aed' }}>
              <div className="l33-a4-card-title" style={{ color: '#6d28d9' }}>&lt;main&gt;</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>Main central body content of the page.</p>
              <p className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>المحتوى الرئيسي للصفحة.</p>
            </div>
            <div className="l33-a4-card" style={{ borderTop: '3px solid #b45309' }}>
              <div className="l33-a4-card-title" style={{ color: '#92400e' }}>&lt;footer&gt;</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>Bottom footer (copyright &amp; contact links).</p>
              <p className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>تذييل الصفحة بالأسفل.</p>
            </div>
          </div>

          <div className="l33-a4-grid-2">
            <div className="l33-a4-card highlight">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">Benefit 1: Accessibility (سهولة الوصول)</span>
              </div>
              <p className="l33-a4-text-en">
                Helps <strong>screen reader software</strong> understand page structure, making websites easier to navigate for users with <strong>visual impairments</strong>.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تمكّن برامج قراءة الشاشة من فهم بنية الصفحة ومساعدة ذوي الإعاقة البصرية.
              </p>
            </div>

            <div className="l33-a4-card green">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">Benefit 2: SEO (Search Engine Optimization)</span>
              </div>
              <p className="l33-a4-text-en">
                Helps <strong>search engines</strong> understand page content and structure correctly, increasing chances of better display in search results.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تساعد محركات البحث على فهم المحتوى وترتيب الصفحة بشكل أفضل في النتائج.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Responsive Design & Mobile-First */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">2.2 Responsive Design &amp; Mobile-First Approach</span>
            <span className="l33-a4-sec-ar" dir="rtl">التصميم المتجاوب وأسلوب الهاتف أولًا</span>
          </div>

          <div className="l33-a4-grid-2">
            <div className="l33-a4-card">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">Responsive Design</span>
                <span className="l33-a4-pill teal">Adaptive Layout</span>
              </div>
              <p className="l33-a4-text-en">
                A web design where the <strong>layout is automatically adjusted</strong> according to different screen sizes (PCs, tablets, and smartphones), making one page easy to view anywhere.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                تصميم يتكيّف فيه التخطيط تلقائيًا ليناسب الكمبيوتر والتابلت والهاتف بصفحة واحدة.
              </p>
            </div>

            <div className="l33-a4-card cream">
              <div className="l33-a4-card-head">
                <span className="l33-a4-card-title">Mobile-First Approach</span>
                <span className="l33-a4-pill amber">Small Screen First</span>
              </div>
              <p className="l33-a4-text-en">
                Prioritizing <strong>small screens such as smartphones</strong> from the initial design stage, because most users access modern services on phones.
              </p>
              <p className="l33-a4-text-ar" dir="rtl">
                البدء بتصميم الشاشات الصغيرة مثل الهواتف الذكية أولًا منذ بداية التخطيط.
              </p>
            </div>
          </div>

          {/* Diagram: Single Page Adapting to Desktop, Tablet, Mobile */}
          <div className="l33-a4-diagram-box">
            <svg viewBox="0 0 700 174" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Semantic and Responsive Layout across Desktop, Tablet, and Smartphone">
              {/* Desktop */}
              <rect x="12" y="10" width="292" height="154" rx="7" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
              <text x="158" y="25" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">Desktop View (Multi-Column + Horizontal Nav)</text>
              <rect x="24" y="33" width="268" height="18" rx="3" fill="#dbeafe" stroke="#2563eb" />
              <text x="158" y="45" textAnchor="middle" fill="#1e40af" fontSize="8.5" fontWeight="700">&lt;header&gt; Portal Banner &amp; Title</text>
              <rect x="24" y="55" width="268" height="15" rx="3" fill="#ccfbf1" stroke="#0d9488" />
              <text x="158" y="66" textAnchor="middle" fill="#0f766e" fontSize="8" fontWeight="700">&lt;nav&gt; Home | Lessons | Revision | Assessments</text>
              <rect x="24" y="74" width="130" height="58" rx="4" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="89" y="106" textAnchor="middle" fill="#6d28d9" fontSize="8.5" fontWeight="700">&lt;main&gt; Article Card</text>
              <rect x="162" y="74" width="130" height="58" rx="4" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="227" y="106" textAnchor="middle" fill="#6d28d9" fontSize="8.5" fontWeight="700">&lt;main&gt; Visual Demo</text>
              <rect x="24" y="137" width="268" height="16" rx="3" fill="#fef3c7" stroke="#b45309" />
              <text x="158" y="148" textAnchor="middle" fill="#92400e" fontSize="8" fontWeight="700">&lt;footer&gt; Copyright &amp; Info</text>

              {/* Tablet */}
              <rect x="330" y="10" width="188" height="154" rx="8" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="1.6" />
              <text x="424" y="25" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="800">Tablet (2-Col Stack)</text>
              <rect x="342" y="33" width="164" height="17" rx="3" fill="#dbeafe" stroke="#2563eb" />
              <text x="424" y="44" textAnchor="middle" fill="#1e40af" fontSize="8" fontWeight="700">&lt;header&gt; Compact Banner</text>
              <rect x="342" y="54" width="164" height="15" rx="3" fill="#ccfbf1" stroke="#0d9488" />
              <text x="424" y="64" textAnchor="middle" fill="#0f766e" fontSize="7.8" fontWeight="700">&lt;nav&gt; Wrapped Links</text>
              <rect x="342" y="73" width="79" height="58" rx="4" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="381" y="105" textAnchor="middle" fill="#6d28d9" fontSize="7.8" fontWeight="700">&lt;main&gt; A</text>
              <rect x="427" y="73" width="79" height="58" rx="4" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="466" y="105" textAnchor="middle" fill="#6d28d9" fontSize="7.8" fontWeight="700">&lt;main&gt; B</text>
              <rect x="342" y="136" width="164" height="16" rx="3" fill="#fef3c7" stroke="#b45309" />
              <text x="424" y="147" textAnchor="middle" fill="#92400e" fontSize="7.8" fontWeight="700">&lt;footer&gt;</text>

              {/* Smartphone */}
              <rect x="546" y="10" width="142" height="154" rx="10" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.8" />
              <text x="617" y="25" textAnchor="middle" fill="#0f766e" fontSize="9.5" fontWeight="800">Mobile (1 Column)</text>
              <rect x="560" y="33" width="114" height="15" rx="3" fill="#dbeafe" stroke="#2563eb" />
              <text x="617" y="43" textAnchor="middle" fill="#1e40af" fontSize="7.5" fontWeight="700">&lt;header&gt;</text>
              <rect x="560" y="51" width="114" height="14" rx="3" fill="#ccfbf1" stroke="#0d9488" />
              <text x="617" y="61" textAnchor="middle" fill="#0f766e" fontSize="7.5" fontWeight="700">&lt;nav&gt; Menu ☰</text>
              <rect x="560" y="69" width="114" height="29" rx="3" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="617" y="86" textAnchor="middle" fill="#6d28d9" fontSize="7.5" fontWeight="700">&lt;main&gt; Card A</text>
              <rect x="560" y="102" width="114" height="29" rx="3" fill="#f3e8ff" stroke="#7c3aed" />
              <text x="617" y="119" textAnchor="middle" fill="#6d28d9" fontSize="7.5" fontWeight="700">&lt;main&gt; Card B</text>
              <rect x="560" y="136" width="114" height="16" rx="3" fill="#fef3c7" stroke="#b45309" />
              <text x="617" y="147" textAnchor="middle" fill="#92400e" fontSize="7.5" fontWeight="700">&lt;footer&gt;</text>
            </svg>
            <div className="l33-a4-diagram-caption">
              Figure 2 — Combined Semantic Landmarks (&lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;footer&gt;) adapting automatically across Desktop, Tablet, and Smartphone.
            </div>
          </div>
        </section>

        <footer className="l33-a4-footer">
          <span>The Mentor • Programming &amp; AI • Grade 11 (Secondary 2)</span>
          <span className="l33-a4-page-num">Page 2 of 3</span>
          <span>Unit 3 — Lesson 3-3: Semantic HTML &amp; Responsive Design</span>
        </footer>
      </article>

      {/* =====================================================================
          PAGE 3: FRAMEWORKS (REACT, VUE, NEXT.JS) + EXAM DIFFERENCES + SUMMARY
         ===================================================================== */}
      <article id="l33-booklet-page-3" className="l33-a4-page" data-testid="l33-a4-page-3">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge teal">Unit 3 • Lesson 3-3 Booklet (Page 3 of 3)</span>
            <span>Frontend Frameworks &amp; Lesson Summary</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">3. Frameworks &amp; Complete Lesson Summary</h1>
            <span className="l33-a4-title-ar" dir="rtl">أُطر العمل والملخص الشامل للدرس</span>
          </div>
          <p className="l33-a4-subtitle">
            Reusing proven components and ready-made functions to build fast, maintainable web applications + core exam rules.
          </p>
        </header>

        {/* Frameworks Definition & Benefits */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">3.1 Framework Concept &amp; Why Developers Use It</span>
            <span className="l33-a4-sec-ar" dir="rtl">مفهوم إطار العمل (Framework) وفوائده</span>
          </div>

          <div className="l33-a4-card highlight">
            <p className="l33-a4-text-en">
              <strong>Definition:</strong> A framework is a structure that provides <strong>commonly needed functions and components in advance</strong>, making web application development faster and more efficient without writing all code from scratch.
            </p>
            <p className="l33-a4-text-ar" dir="rtl">
              إطار العمل هيكل برمجي يوفر وظائف ومكونات شائعة مسبقًا، ليغني المطور عن كتابة كل الكود من الصفر ويجعل التطوير أسرع وأكفأ.
            </p>
          </div>

          <div className="l33-a4-grid-4">
            <div className="l33-a4-card cream" style={{ marginBottom: 0 }}>
              <div className="l33-a4-card-title" style={{ fontSize: '8.5pt' }}>Reusable Components</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8pt' }}>Build UI blocks once and reuse everywhere.</p>
            </div>
            <div className="l33-a4-card cream" style={{ marginBottom: 0 }}>
              <div className="l33-a4-card-title" style={{ fontSize: '8.5pt' }}>Ready Functions</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8pt' }}>Built-in routing, state &amp; UI update logic.</p>
            </div>
            <div className="l33-a4-card cream" style={{ marginBottom: 0 }}>
              <div className="l33-a4-card-title" style={{ fontSize: '8.5pt' }}>Efficient Work</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8pt' }}>Avoids repetitive coding from scratch.</p>
            </div>
            <div className="l33-a4-card cream" style={{ marginBottom: 0 }}>
              <div className="l33-a4-card-title" style={{ fontSize: '8.5pt' }}>Scalability</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8pt' }}>Clean structure for large team projects.</p>
            </div>
          </div>
        </section>

        {/* Representative Frameworks Table */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">3.2 Representative Frontend Frameworks &amp; Libraries (Textbook Comparison)</span>
            <span className="l33-a4-sec-ar" dir="rtl">مقارنة أُطر العمل والمكتبات المقررة</span>
          </div>

          <table className="l33-a4-table">
            <thead>
              <tr>
                <th style={{ width: '16%' }}>Name</th>
                <th style={{ width: '48%' }}>Official Textbook Characteristics</th>
                <th style={{ width: '36%' }}>الشرح بالعربي</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>React</strong><br /><span style={{ fontSize: '7.4pt', color: '#475569' }}>UI Library (Meta)</span></td>
                <td>Developed by Meta; uses reusable UI components; <strong>efficiently updates only part of the screen</strong>; suited to <strong>large-scale web applications</strong>.</td>
                <td dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a' }}>مكتبة طورتها Meta لبناء واجهات بمكونات قابلة لإعادة الاستخدام وتحديث جزء من الشاشة بكفاءة للتطبيقات الكبيرة.</td>
              </tr>
              <tr>
                <td><strong>Vue</strong><br /><span style={{ fontSize: '7.4pt', color: '#475569' }}>Progressive JS</span></td>
                <td><strong>Simple structure</strong> and allows developers to build applications <strong>incrementally / progressively</strong> starting from small features.</td>
                <td dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a' }}>إطار عمل يتميز ببنية بسيطة ومرنة، يدعم البناء التدريجي للتطبيق بدءًا من ميزات صغيرة.</td>
              </tr>
              <tr>
                <td><strong>Next.js</strong><br /><span style={{ fontSize: '7.4pt', color: '#475569' }}>React Framework</span></td>
                <td><strong>Built on React</strong>; provides page routing and mechanisms to <strong>speed up page display (rendering)</strong>.</td>
                <td dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a' }}>إطار عمل مبني على React يوفّر التوجيه وآليات متقدمة لتسريع عرض الصفحات وتحسين الأداء.</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Important Exam Differences */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">3.3 Important Exam Distinctions (فروق امتحانية هامة)</span>
            <span className="l33-a4-sec-ar" dir="rtl">لا تخلط بين هذه المفاهيم</span>
          </div>

          <div className="l33-a4-grid-3">
            <div className="l33-a4-card">
              <div className="l33-a4-card-title" style={{ color: '#3730a3' }}>HTML vs CSS vs JS</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>
                <strong>HTML</strong> = Structure (what is on page). <strong>CSS</strong> = Appearance (how it looks). <strong>JS</strong> = Behavior (how it reacts).
              </p>
            </div>
            <div className="l33-a4-card">
              <div className="l33-a4-card-title" style={{ color: '#0f766e' }}>Accessibility vs SEO</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>
                <strong>Accessibility</strong> aids people via screen readers. <strong>SEO</strong> aids search engines in indexing &amp; ranking pages.
              </p>
            </div>
            <div className="l33-a4-card">
              <div className="l33-a4-card-title" style={{ color: '#b45309' }}>React vs Next.js</div>
              <p className="l33-a4-text-en" style={{ fontSize: '8.2pt' }}>
                <strong>React</strong> is a UI library (partial updates). <strong>Next.js</strong> is a framework built on React adding routing &amp; faster rendering.
              </p>
            </div>
          </div>
        </section>

        {/* Complete Lesson Summary */}
        <section>
          <div className="l33-a4-sec-bar">
            <span className="l33-a4-sec-en">3.4 Complete Lesson 3-3 Quick Summary Rules</span>
            <span className="l33-a4-sec-ar" dir="rtl">القواعد الذهبية للدرس</span>
          </div>

          <div className="l33-a4-summary-grid">
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#0f172a' }}>HTML = Structure</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>البنية الأساسية (كإطار المبنى)</div>
            </div>
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#0369a1' }}>CSS = Appearance</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>الألوان والخطوط والتخطيط</div>
            </div>
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#b45309' }}>JavaScript = Behavior</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>التفاعل والتحقق وتحديث الشاشة</div>
            </div>
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#4338ca' }}>Semantic = Meaningful Tags</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>&lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;footer&gt;</div>
            </div>
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#0f766e' }}>Responsive = Any Screen</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>يتكيّف + أسلوب Mobile-First</div>
            </div>
            <div className="l33-a4-summary-chip">
              <strong style={{ fontSize: '8.5pt', color: '#1e3a8a' }}>Frameworks = Reuse &amp; Speed</strong>
              <div className="l33-a4-text-ar" dir="rtl" style={{ fontSize: '8pt' }}>React • Vue • Next.js</div>
            </div>
          </div>
        </section>

        <footer className="l33-a4-footer">
          <span>The Mentor • Programming &amp; AI • Grade 11 (Secondary 2)</span>
          <span className="l33-a4-page-num">Page 3 of 3</span>
          <span>Unit 3 — Lesson 3-3: Frameworks &amp; Summary</span>
        </footer>
      </article>
    </div>
  );
}
