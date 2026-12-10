import React from 'react';
import Icon from '../../ui/Icon.jsx';
import { VIEWS } from '../../../app/routes.js';
import './styles/textbook.css';

/**
 * TextbookTableOfContents
 * Classic Academic Digital Textbook Index (Option B).
 * Features:
 *   - Cream Paper background (#fcfbf7), Deep Navy ink (#0f172a), dotted leader lines.
 *   - Official Thanawya Amma textbook page numbers (p. 4, 12, 19, 26, 33, 41, 48, 55...).
 *   - Status indicators: Available vs Coming Soon.
 *   - Direct Action Pills: Master Blueprints A4, Quick Revision 28 Qs, Ministry Bank 159 Qs.
 */
export default function TextbookTableOfContents({ onNavigate }) {
  const unitsData = [
    {
      id: 'unit-01',
      unitNum: 'الوحدة الأولى',
      unitNumEn: 'Unit 1',
      titleAr: 'تكنولوجيا المعلومات والمجتمع',
      titleEn: 'Information Technology and Society',
      badge: 'متاح بالكامل',
      badgeType: 'available',
      summaryView: VIEWS.UNIT_01_MASTER_SUMMARY,
      quickRevisionView: VIEWS.UNIT_01_QUICK_REVISION,
      assessmentsView: VIEWS.UNIT_01_MINISTRY_ASSESSMENTS,
      lessons: [
        {
          num: '1-1',
          titleAr: 'تطور تكنولوجيا المعلومات والتحول الاجتماعي',
          titleEn: 'Evolution of IT & Social Transformation',
          pageAr: 'ص ٤',
          pageEn: 'p. 4',
          view: VIEWS.LESSON_1_1_PAGE0,
          status: 'available',
        },
        {
          num: '1-2',
          titleAr: 'أسس الذكاء الاصطناعي — المفاهيم والآليات والتحولات',
          titleEn: 'Foundations of AI — Concepts & Mechanisms',
          pageAr: 'ص ١٢',
          pageEn: 'p. 12',
          view: VIEWS.LESSON_1_2_PAGE0,
          status: 'available',
        },
        {
          num: '1-3',
          titleAr: 'الذكاء الاصطناعي في الحياة اليومية والصناعة',
          titleEn: 'AI in Daily Life & Industry',
          pageAr: 'ص ١٩',
          pageEn: 'p. 19',
          view: VIEWS.LESSON_1_3_PAGE1,
          status: 'available',
        },
        {
          num: '1-4',
          titleAr: 'القضايا الأخلاقية المتعلقة بالذكاء الاصطناعي',
          titleEn: 'Ethical Issues with AI',
          pageAr: 'ص ٢٦',
          pageEn: 'p. 26',
          view: VIEWS.LESSON_1_4_PAGE1,
          status: 'available',
        },
      ],
    },
    {
      id: 'unit-02',
      unitNum: 'الوحدة الثانية',
      unitNumEn: 'Unit 2',
      titleAr: 'الأمن السيبراني',
      titleEn: 'Cybersecurity',
      badge: 'متاح بالكامل',
      badgeType: 'available',
      summaryView: VIEWS.UNIT_02_MASTER_SUMMARY,
      assessmentsView: VIEWS.UNIT_02_MINISTRY_ASSESSMENTS,
      lessons: [
        {
          num: '2-1',
          titleAr: 'تقنيات التشفير والمصادقة الرقمية',
          titleEn: 'Cryptographic Technologies & Authentication',
          pageAr: 'ص ٣٣',
          pageEn: 'p. 33',
          view: VIEWS.LESSON_2_1_PAGE1,
          status: 'available',
        },
        {
          num: '2-2',
          titleAr: 'تهديدات الهجمات السيبرانية وسبل الحماية',
          titleEn: 'Cyber Attack Threats & Defense',
          pageAr: 'ص ٤١',
          pageEn: 'p. 41',
          view: VIEWS.LESSON_2_2_PAGE1,
          status: 'available',
        },
        {
          num: '2-3',
          titleAr: 'أمن الشبكات والتحكم في الوصول',
          titleEn: 'Network Security & Access Control',
          pageAr: 'ص ٤٨',
          pageEn: 'p. 48',
          view: VIEWS.LESSON_2_3_PAGE1,
          status: 'available',
        },
      ],
    },
    {
      id: 'unit-03',
      unitNum: 'الوحدة الثالثة',
      unitNumEn: 'Unit 3',
      titleAr: 'تطبيقات الويب',
      titleEn: 'Web Applications',
      badge: 'الدروس 3-1 و 3-2 و 3-3 متاحة',
      badgeType: 'available',
      bookletView: VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET,
      lessons: [
        {
          num: '3-1',
          titleAr: 'الهيكل العام لتطبيقات الويب (The Three Tiers)',
          titleEn: 'The Overall Structure of Web Applications',
          pageAr: 'ص ٥٥',
          pageEn: 'p. 55',
          view: VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET,
          status: 'available',
          isBooklet: true,
        },
        {
          num: '3-2',
          titleAr: 'طرق الاتصال في تطبيقات الويب',
          titleEn: 'Web Application Communication Methods',
          pageAr: 'ص ٦٢',
          pageEn: 'p. 62',
          view: VIEWS.LESSON_3_2,
          status: 'available',
          subActions: [
            {
              id: 'study',
              label: '📖 Study Lesson — شرح الدرس',
              view: VIEWS.LESSON_3_2,
              tone: 'study',
            },
            {
              id: 'booklet',
              label: '🖨️ Print Booklet — طباعة الملزمة',
              view: VIEWS.LESSON_3_2_BOOKLET,
              tone: 'booklet',
            },
            {
              id: 'quick',
              label: '⚡ Quick Revision — مراجعة سريعة (10)',
              view: VIEWS.LESSON_3_2_QUICK_REVISION,
              tone: 'quick',
            },
            {
              id: 'ministry',
              label: '🏛️ Ministry Assessments — تقييمات الوزارة (16)',
              view: VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS,
              tone: 'ministry',
            },
          ],
        },
        {
          num: '3-3',
          titleAr: 'أساسيات تقنية الواجهة الأمامية',
          titleEn: 'Fundamentals of Frontend Technology',
          pageAr: 'ص ٦٨',
          pageEn: 'p. 68',
          view: VIEWS.LESSON_3_3,
          status: 'available',
          subActions: [
            {
              id: 'study',
              label: '📖 Study Lesson — شرح الدرس',
              view: VIEWS.LESSON_3_3,
              tone: 'study',
            },
            {
              id: 'booklet',
              label: '🖨️ Printable A4 Booklet — ملزمة 3 صفحات',
              view: VIEWS.LESSON_3_3_BOOKLET,
              tone: 'booklet',
            },
            {
              id: 'demo',
              label: '💻 Interactive Demo — تجربة عملية',
              view: VIEWS.LESSON_3_3,
              anchorId: 'interactive-demo',
              tone: 'demo',
            },
            {
              id: 'quick',
              label: '⚡ Quick Revision — مراجعة سريعة (10)',
              view: VIEWS.LESSON_3_3_QUICK_REVISION,
              tone: 'quick',
            },
            {
              id: 'ministry',
              label: '🏛️ Ministry Assessments — تقييمات الوزارة (40)',
              view: VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS,
              tone: 'ministry',
            },
          ],
          ministryTree: [
            {
              periodTitle: 'First Period (الحصة ١)',
              links: [
                { id: 'first_period_pt', label: 'Performance Tasks (4)' },
                { id: 'first_period_hw', label: 'Homework (4)' },
              ],
            },
            {
              periodTitle: 'Second Period (الحصة ٢)',
              links: [
                { id: 'second_period_pt', label: 'Performance Tasks (4)' },
                { id: 'second_period_hw', label: 'Homework (4)' },
              ],
            },
            {
              periodTitle: 'Third Period (أسبوعي ٣)',
              links: [
                { id: 'third_period_model_a', label: 'Model A (8)' },
                { id: 'third_period_model_b', label: 'Model B (8)' },
                { id: 'third_period_model_c', label: 'Model C (8)' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'unit-04',
      unitNum: 'الوحدة الرابعة',
      unitNumEn: 'Unit 4',
      titleAr: 'أنظمة الذكاء الاصطناعي والمشاريع التطبيقية',
      titleEn: 'Applied AI Systems & Projects',
      badge: 'الفصل الثاني',
      badgeType: 'coming-soon',
      lessons: [
        {
          num: '4-1',
          titleAr: 'معالجة اللغات الطبيعية ونماذج المحادثة',
          titleEn: 'Natural Language Processing & Chatbots',
          pageAr: 'ص ٧٥',
          pageEn: 'p. 75',
          view: null,
          status: 'coming-soon',
        },
        {
          num: '4-2',
          titleAr: 'الرؤية الحاسوبية وتطبيقاتها الذكية',
          titleEn: 'Computer Vision & Intelligent Applications',
          pageAr: 'ص ٨٤',
          pageEn: 'p. 84',
          view: null,
          status: 'coming-soon',
        },
        {
          num: '4-3',
          titleAr: 'مشروع التخرج والتقييم النهائي',
          titleEn: 'Capstone Project & Final Assessment',
          pageAr: 'ص ٩٥',
          pageEn: 'p. 95',
          view: null,
          status: 'coming-soon',
        },
      ],
    },
  ];

  return (
    <div className="textbook-toc-wrapper" data-testid="textbook-toc-root">
      <div className="textbook-paper">
        {/* Textbook Header */}
        <header className="textbook-header">
          <div className="textbook-title-group">
            <h1>
              <span className="book-icon">📖</span>
              <span>فهرس الكتاب المدرسي الرقمي</span>
            </h1>
            <p className="book-subtitle">
              منهاج مادة البرمجة والذكاء الاصطناعي — الصف الثاني الثانوي (لغات)
            </p>
          </div>

          <div className="textbook-meta-badge">
            <span><strong>العام الدراسي:</strong> 2026/2027</span>
            <span><strong>المصدر الرسمي:</strong> وزارة التربية والتعليم والتعليم الفني</span>
          </div>
        </header>

        {/* Quick Unit Jump Anchors */}
        <nav className="toc-quick-anchors" aria-label="Jump to unit">
          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#475569', alignSelf: 'center' }}>
            الانتقال السريع:
          </span>
          <a href="#toc-unit-01" className="toc-anchor-pill">
            <span>1️⃣ الوحدة الأولى</span>
          </a>
          <a href="#toc-unit-02" className="toc-anchor-pill">
            <span>2️⃣ الوحدة الثانية</span>
          </a>
          <a href="#toc-unit-03" className="toc-anchor-pill">
            <span>3️⃣ الوحدة الثالثة</span>
          </a>
          <a href="#toc-unit-04" className="toc-anchor-pill">
            <span>4️⃣ الوحدة الرابعة</span>
          </a>
          <a href="#toc-front-matter" className="toc-anchor-pill">
            <span>📚 افتتاحية المنهج</span>
          </a>
        </nav>

        {/* Curriculum Units */}
        {unitsData.map((unit) => (
          <section key={unit.id} id={`toc-${unit.id}`} className="toc-unit-block">
            {/* Unit Header */}
            <div className="toc-unit-header">
              <div className="toc-unit-title-area">
                <span className="toc-unit-badge">{unit.unitNum}</span>
                <h2 className="toc-unit-title">{unit.titleAr}</h2>
                <span className="toc-unit-english-title">({unit.titleEn})</span>
              </div>

              {/* Action Buttons */}
              <div className="toc-unit-actions">
                {unit.summaryView && (
                  <button
                    type="button"
                    className="toc-action-btn btn-summary"
                    onClick={() => onNavigate(unit.summaryView)}
                    title="فتح ورقة المراجعة والملخص النهائي A4 أفقي"
                  >
                    <Icon name="dashboard" size={16} />
                    <span>ملخص الوحدة A4</span>
                  </button>
                )}

                {unit.quickRevisionView && (
                  <button
                    type="button"
                    className="toc-action-btn btn-quick"
                    onClick={() => onNavigate(unit.quickRevisionView)}
                    title="بدء المراجعة السريعة المركزة — 28 سؤالاً نموذجياً"
                  >
                    <Icon name="bolt" size={16} />
                    <span>المراجعة السريعة ⚡ (28 سؤال)</span>
                  </button>
                )}

                {unit.assessmentsView && (
                  <button
                    type="button"
                    className="toc-action-btn btn-bank"
                    onClick={() => onNavigate(unit.assessmentsView)}
                    title="فتح بنك تقييمات الوزارة التفاعلي للعرض داخل الفصل"
                  >
                    <Icon name="verified" size={16} />
                    <span>بنك التقييمات 🏛️</span>
                  </button>
                )}

                {unit.bookletView && (
                  <button
                    type="button"
                    className="toc-action-btn btn-booklet"
                    onClick={() => onNavigate(unit.bookletView)}
                    title="فتح ملزمة Three Tiers النموذجية A4 Portrait"
                  >
                    <Icon name="menu_book" size={16} />
                    <span>ملزمة الفصل (A4 Portrait)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Lessons with Dotted Leaders */}
            <div className="toc-lessons-list">
              {unit.lessons.map((lesson) => {
                const isClickable = Boolean(lesson.view);
                return (
                  <React.Fragment key={lesson.num}>
                    <div
                      className={`toc-lesson-row ${!isClickable ? 'disabled' : ''}`}
                      onClick={() => {
                        if (isClickable) onNavigate(lesson.view);
                      }}
                      role={isClickable ? 'button' : 'presentation'}
                      tabIndex={isClickable ? 0 : -1}
                      onKeyDown={(e) => {
                        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onNavigate(lesson.view);
                        }
                      }}
                    >
                      <div className="toc-lesson-info">
                        <span className="toc-lesson-num">الدرس {lesson.num}:</span>
                        <span className="toc-lesson-title-ar">{lesson.titleAr}</span>
                        <span className="toc-lesson-title-en">({lesson.titleEn})</span>
                      </div>

                      <div className="toc-dotted-leader" aria-hidden="true" />

                      <div className="toc-lesson-tail">
                        <span className={`toc-status-tag ${lesson.status}`}>
                          {lesson.status === 'available' ? 'متاح' : 'قريباً'}
                        </span>
                        <span className="toc-page-num">{lesson.pageAr}</span>
                      </div>
                    </div>

                    {lesson.subActions && lesson.subActions.length > 0 && (
                      <div className="toc-lesson-subactions" data-testid={`toc-subactions-${lesson.num}`}>
                        {lesson.subActions.map((act) => {
                          const prefix = lesson.num === '3-2' ? 'l32' : lesson.num === '3-3' ? 'l33' : lesson.num;
                          return (
                            <button
                              key={act.id}
                              type="button"
                              className={`toc-subaction-pill ${act.tone}`}
                              onClick={() => onNavigate(act.view, act.anchorId ? { anchorId: act.anchorId } : undefined)}
                              data-testid={`toc-${prefix}-${act.id}-btn`}
                            >
                              {act.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {lesson.ministryTree && (
                      <div className="toc-ministry-tree" data-testid={`toc-ministry-tree-${lesson.num}`}>
                        {lesson.ministryTree.map((pRow) => (
                          <div key={pRow.periodTitle} className="toc-ministry-period-row">
                            <span className="toc-ministry-period-label">↳ {pRow.periodTitle}:</span>
                            {pRow.links.map((lnk) => (
                              <button
                                key={lnk.id}
                                type="button"
                                className="toc-ministry-chip"
                                onClick={() =>
                                  onNavigate(VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS, { groupId: lnk.id })
                                }
                                data-testid={`toc-l33-tree-${lnk.id}`}
                              >
                                {lnk.label}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </section>
        ))}

        {/* Front Matter & Booklets Box */}
        <section id="toc-front-matter" className="toc-special-section">
          <h3 className="toc-special-title">
            <Icon name="collections_bookmark" size={20} />
            <span>وثائق وافتتاحية المنهج الرسمية (Curriculum Front Matter)</span>
          </h3>

          <div className="toc-special-grid">
            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.CURRICULUM_COVER)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="palette" size={20} color="#0284c7" />
                <div>
                  <div className="toc-special-item-title">غلاف المنهج الرسمي</div>
                  <div className="toc-special-item-desc">الهوية البصرية والتقديم الأكاديمي</div>
                </div>
              </div>
              <span className="toc-page-num">الغلاف</span>
            </div>

            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.ROADMAP_PAGE1)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="route" size={20} color="#d97706" />
                <div>
                  <div className="toc-special-item-title">الرؤية الكبرى وخريطة الفصول</div>
                  <div className="toc-special-item-desc">المسار الأكاديمي للمقرر</div>
                </div>
              </div>
              <span className="toc-page-num">ص ١</span>
            </div>

            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.TRACKER_PAGE2)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="trending_up" size={20} color="#16a34a" />
                <div>
                  <div className="toc-special-item-title">خطة ومسار تقدم الطالب</div>
                  <div className="toc-special-item-desc">متابعة الأهداف ومخرجات التعلم</div>
                </div>
              </div>
              <span className="toc-page-num">ص ٢</span>
            </div>

            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.PEDAGOGY_PAGE3)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="psychology" size={20} color="#9333ea" />
                <div>
                  <div className="toc-special-item-title">دورة الإتقان وفلسفة التعلم</div>
                  <div className="toc-special-item-desc">نموذج التدريس والتمكين المعرفي</div>
                </div>
              </div>
              <span className="toc-page-num">ص ٣</span>
            </div>

            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.BOOKLET_TRILOGY)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="print" size={20} color="#dc2626" />
                <div>
                  <div className="toc-special-item-title">طباعة الافتتاحية كاملاً</div>
                  <div className="toc-special-item-desc">كتيب الافتتاحية المجمع (A4)</div>
                </div>
              </div>
              <span className="toc-page-num">A4</span>
            </div>

            <div
              className="toc-special-item"
              onClick={() => onNavigate(VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET)}
              role="button"
              tabIndex={0}
            >
              <div className="toc-special-item-left">
                <Icon name="auto_stories" size={20} color="#0d9488" />
                <div>
                  <div className="toc-special-item-title">ملزمة The Three Tiers (الوحدة 3)</div>
                  <div className="toc-special-item-desc">ملزمة شرح وتدريبات نموذجية (A4)</div>
                </div>
              </div>
              <span className="toc-page-num">ص ٥٥</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
