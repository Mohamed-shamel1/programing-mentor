import React, { useEffect } from 'react';
import Icon from '../ui/Icon.jsx';
import { VIEWS } from '../../app/routes.js';
import './styles/collapsibleSidebar.css';

/**
 * CollapsibleReaderSidebar
 * Slide-out academic navigation drawer (Option B).
 * Allows rapid jumping across units, lessons, summaries, and assessments
 * without cluttering the screen or interfering with full-page presentation.
 */
export default function CollapsibleReaderSidebar({
  isOpen,
  onClose,
  activeView,
  onNavigate,
}) {
  // Keyboard listener: Escape to close, Ctrl+B / Cmd+B to toggle
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleItemClick = (viewId) => {
    onNavigate(viewId);
    // Auto-close on small screens
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop overlay for mobile & focus */}
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <aside
        className={`reader-sidebar-drawer ${isOpen ? 'open' : ''}`}
        aria-label="Academic Reader Sidebar"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="sidebar-drawer-header">
          <div className="sidebar-header-title">
            <Icon name="auto_stories" size={20} className="book-icon" />
            <span>فهرس الكتاب السريع</span>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            title="إغلاق الفهرس (Esc)"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* Quick Table of Contents Launch */}
        <div className="sidebar-toc-action">
          <button
            type="button"
            className="sidebar-toc-btn"
            onClick={() => handleItemClick(VIEWS.TABLE_OF_CONTENTS)}
          >
            <Icon name="menu_book" size={18} />
            <span>فتح فهرس الكتاب الكامل 📖</span>
          </button>
        </div>

        {/* Drawer Body - Navigation Tree */}
        <div className="sidebar-drawer-body">
          {/* Unit 1 */}
          <div className="sidebar-unit-section">
            <span className="sidebar-unit-label">الوحدة الأولى: تكنولوجيا المعلومات</span>
            <div className="sidebar-quick-links">
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.UNIT_01_MASTER_SUMMARY)}
                title="ملخص الوحدة الأولى A4"
              >
                <span>📄 ملخص A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.UNIT_01_QUICK_REVISION)}
                title="المراجعة السريعة 28 سؤالاً"
              >
                <span>⚡ سريعة (28 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.UNIT_01_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة 159 سؤالاً"
              >
                <span>🏛️ بنك الوزارة</span>
              </button>
            </div>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_1_1') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_1_1_PAGE0)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="terminal" size={16} />
                <span>الدرس 1-1: تطور تكنولوجيا المعلومات</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٤</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_1_2') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_1_2_PAGE0)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="psychology" size={16} />
                <span>الدرس 1-2: أسس الذكاء الاصطناعي</span>
              </div>
              <span className="sidebar-lesson-badge">ص ١٢</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_1_3') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_1_3_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="precision_manufacturing" size={16} />
                <span>الدرس 1-3: الذكاء الاصطناعي والصناعة</span>
              </div>
              <span className="sidebar-lesson-badge">ص ١٩</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_1_4') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_1_4_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="balance" size={16} />
                <span>الدرس 1-4: أخلاقيات الذكاء الاصطناعي</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٢٦</span>
            </button>
          </div>

          {/* Unit 2 */}
          <div className="sidebar-unit-section">
            <span className="sidebar-unit-label">الوحدة الثانية: الأمن السيبراني</span>
            <div className="sidebar-quick-links">
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.UNIT_02_MASTER_SUMMARY)}
                title="ملخص الوحدة الثانية A4"
              >
                <span>📄 ملخص A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.UNIT_02_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة 120 سؤالاً"
              >
                <span>🏛️ بنك الوزارة (120 س)</span>
              </button>
            </div>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_2_1') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_2_1_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="vpn_key" size={16} />
                <span>الدرس 2-1: تقنيات التشفير والمصادقة</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٣٣</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_2_2') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_2_2_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="security" size={16} />
                <span>الدرس 2-2: تهديدات الهجمات السيبرانية</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٤١</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView.startsWith('LESSON_2_3') ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_2_3_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="lan" size={16} />
                <span>الدرس 2-3: أمن الشبكات والوصول</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٤٨</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2)}
              style={{ marginTop: '6px', border: '1px solid rgba(245, 158, 11, 0.5)', background: activeView === VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2 ? undefined : 'rgba(245, 158, 11, 0.08)' }}
              data-testid="sidebar-comprehensive-exam-btn"
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="assignment" size={16} color="#fbbf24" />
                <span>الامتحان الشامل: الوحدتان ١ و ٢</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#b45309', color: '#fff' }}>30 د</span>
            </button>
          </div>

          {/* Unit 3 */}
          <div className="sidebar-unit-section">
            <span className="sidebar-unit-label">الوحدة الثالثة: تطبيقات الويب</span>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="layers" size={16} color="#0d9488" />
                <span>الدرس 3-1: ملزمة The Three Tiers</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#0d9488', color: '#fff' }}>ص ٥٥</span>
            </button>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.LESSON_3_2 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_3_2)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="sync_alt" size={16} color="#4f46e5" />
                <span>الدرس 3-2: شرح طرق الاتصال</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#4f46e5', color: '#fff' }}>ص ٦٢</span>
            </button>

            <div className="sidebar-quick-links" style={{ marginTop: '4px' }}>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_2_BOOKLET)}
                title="ملزمة الدرس 3-2 للطباعة A4"
              >
                <span>🖨️ ملزمة A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_2_QUICK_REVISION)}
                title="المراجعة السريعة للدرس 3-2 (10 أسئلة)"
              >
                <span>⚡ سريعة (10 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة للدرس 3-2 (16 سؤالاً)"
              >
                <span>🏛️ تقييمات (16 س)</span>
              </button>
            </div>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.LESSON_3_3 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_3_3)}
              style={{ marginTop: '6px' }}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="web" size={16} color="#0f766e" />
                <span>الدرس 3-3: أساسيات الواجهة الأمامية</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#0f766e', color: '#fff' }}>ص ٦٨</span>
            </button>

            <div className="sidebar-quick-links" style={{ marginTop: '4px' }}>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_3_BOOKLET)}
                title="ملزمة الدرس 3-3 للطباعة (3 صفحات A4)"
              >
                <span>🖨️ ملزمة A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_3_QUICK_REVISION)}
                title="المراجعة السريعة للدرس 3-3 (10 أسئلة)"
              >
                <span>⚡ سريعة (10 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة للدرس 3-3 (40 سؤالاً)"
              >
                <span>🏛️ تقييمات (40 س)</span>
              </button>
            </div>
          </div>

          {/* Unit 4 */}
          <div className="sidebar-unit-section">
            <span className="sidebar-unit-label">الوحدة الرابعة: تصميم الويب والوسائط</span>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.LESSON_4_1 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_4_1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="perm_media" size={16} color="#0284c7" />
                <span>الدرس 4-1: أنواع وخصائص الوسائط</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#0284c7', color: '#fff' }}>ص ٧٥</span>
            </button>

            <div className="sidebar-quick-links" style={{ marginTop: '4px' }}>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_1_BOOKLET)}
                title="ملزمة الدرس 4-1 للطباعة (3 صفحات A4)"
              >
                <span>🖨️ ملزمة A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_1_QUICK_REVISION)}
                title="المراجعة السريعة للدرس 4-1 (10 أسئلة)"
              >
                <span>⚡ سريعة (10 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة للدرس 4-1 (40 سؤالاً)"
              >
                <span>🏛️ تقييمات (40 س)</span>
              </button>
            </div>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.LESSON_4_2 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_4_2)}
              style={{ marginTop: '6px' }}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="design_services" size={16} color="#4f46e5" />
                <span>الدرس 4-2: تصميم المعلومات وUX</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#4f46e5', color: '#fff' }}>ص ٨١</span>
            </button>

            <div className="sidebar-quick-links" style={{ marginTop: '4px' }}>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_2_BOOKLET)}
                title="ملزمة الدرس 4-2 للطباعة (3 صفحات A4)"
              >
                <span>🖨️ ملزمة A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_2_QUICK_REVISION)}
                title="المراجعة السريعة للدرس 4-2 (10 أسئلة)"
              >
                <span>⚡ سريعة (10 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة للدرس 4-2 (40 سؤالاً)"
              >
                <span>🏛️ تقييمات (40 س)</span>
              </button>
            </div>

            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.LESSON_4_3 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.LESSON_4_3)}
              style={{ marginTop: '6px' }}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="analytics" size={16} color="#0f766e" />
                <span>الدرس 4-3: طرق تقييم مواقع الويب</span>
              </div>
              <span className="sidebar-lesson-badge" style={{ background: '#0f766e', color: '#fff' }}>ص ٨٨</span>
            </button>

            <div className="sidebar-quick-links" style={{ marginTop: '4px' }}>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_3_BOOKLET)}
                title="ملزمة الدرس 4-3 للطباعة (3 صفحات A4)"
              >
                <span>🖨️ ملزمة A4</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_3_QUICK_REVISION)}
                title="المراجعة السريعة للدرس 4-3 (10 أسئلة)"
              >
                <span>⚡ سريعة (10 س)</span>
              </button>
              <button
                type="button"
                className="sidebar-mini-pill"
                onClick={() => handleItemClick(VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS)}
                title="تقييمات الوزارة للدرس 4-3 (40 سؤالاً)"
              >
                <span>🏛️ تقييمات (40 س)</span>
              </button>
            </div>
          </div>

          {/* Front Matter Guides */}
          <div className="sidebar-unit-section">
            <span className="sidebar-unit-label">افتتاحية ودليل المنهج</span>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.CURRICULUM_COVER ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.CURRICULUM_COVER)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="palette" size={16} />
                <span>غلاف المنهج الرسمي</span>
              </div>
            </button>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.ROADMAP_PAGE1 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.ROADMAP_PAGE1)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="route" size={16} />
                <span>الرؤية الكبرى وخريطة الفصول</span>
              </div>
              <span className="sidebar-lesson-badge">ص ١</span>
            </button>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.TRACKER_PAGE2 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.TRACKER_PAGE2)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="trending_up" size={16} />
                <span>خطة ومسار تقدم الطالب</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٢</span>
            </button>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.PEDAGOGY_PAGE3 ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.PEDAGOGY_PAGE3)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="psychology" size={16} />
                <span>دورة الإتقان وفلسفة التعلم</span>
              </div>
              <span className="sidebar-lesson-badge">ص ٣</span>
            </button>
            <button
              type="button"
              className={`sidebar-lesson-item ${activeView === VIEWS.BOOKLET_TRILOGY ? 'active' : ''}`}
              onClick={() => handleItemClick(VIEWS.BOOKLET_TRILOGY)}
            >
              <div className="sidebar-lesson-item-left">
                <Icon name="print" size={16} />
                <span>طباعة كتيب الافتتاحية المجمع</span>
              </div>
              <span className="sidebar-lesson-badge">A4</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="sidebar-drawer-footer">
          <span>التبديل السريع:</span>
          <span className="shortcut-kbd">Ctrl + B</span>
        </div>
      </aside>
    </>
  );
}
