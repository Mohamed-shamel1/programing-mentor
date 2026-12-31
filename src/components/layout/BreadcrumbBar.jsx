import React from 'react';
import Icon from '../ui/Icon.jsx';
import { VIEWS } from '../../app/routes.js';
import './styles/breadcrumbBar.css';

/**
 * BreadcrumbBar
 * Contextual academic breadcrumb navigation with previous/next lesson pagination
 * and a direct link back to the Table of Contents.
 */
export default function BreadcrumbBar({
  activeView,
  onNavigate,
  onOpenSidebar,
}) {
  // Compute breadcrumb trail
  const getCrumbs = () => {
    const crumbs = [
      { label: 'الرئيسية', view: VIEWS.HOME, icon: 'home' },
    ];

    if (activeView === VIEWS.TABLE_OF_CONTENTS) {
      crumbs.push({ label: 'فهرس الكتاب المدرسي', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.CURRICULUM_COVER || activeView === VIEWS.ROADMAP_PAGE1 || activeView === VIEWS.TRACKER_PAGE2 || activeView === VIEWS.PEDAGOGY_PAGE3 || activeView === VIEWS.BOOKLET_TRILOGY) {
      crumbs.push({ label: 'دليل وافتتاحية المنهج', view: VIEWS.CURRICULUM_COVER });
      if (activeView === VIEWS.ROADMAP_PAGE1) crumbs.push({ label: 'خريطة الفصول', active: true });
      else if (activeView === VIEWS.TRACKER_PAGE2) crumbs.push({ label: 'مسار تقدم الطالب', active: true });
      else if (activeView === VIEWS.PEDAGOGY_PAGE3) crumbs.push({ label: 'دورة الإتقان', active: true });
      else if (activeView === VIEWS.BOOKLET_TRILOGY) crumbs.push({ label: 'كتيب الافتتاحية A4', active: true });
      else crumbs.push({ label: 'الغلاف الرسمي', active: true });
      return crumbs;
    }

    if (activeView.startsWith('LESSON_1_1')) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 1-1: تطور IT', active: true });
      return crumbs;
    }
    if (activeView.startsWith('LESSON_1_2')) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 1-2: أسس الذكاء الاصطناعي', active: true });
      return crumbs;
    }
    if (activeView.startsWith('LESSON_1_3')) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 1-3: الذكاء الاصطناعي والصناعة', active: true });
      return crumbs;
    }
    if (activeView.startsWith('LESSON_1_4')) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 1-4: أخلاقيات الذكاء الاصطناعي', active: true });
      return crumbs;
    }

    if (activeView.startsWith('LESSON_2_1')) {
      crumbs.push({ label: 'الوحدة الثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 2-1: تقنيات التشفير', active: true });
      return crumbs;
    }
    if (activeView.startsWith('LESSON_2_2')) {
      crumbs.push({ label: 'الوحدة الثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 2-2: التهديدات والحماية', active: true });
      return crumbs;
    }
    if (activeView.startsWith('LESSON_2_3')) {
      crumbs.push({ label: 'الوحدة الثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 2-3: أمن الشبكات', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-1: ملزمة The Three Tiers (A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_2) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-2: شرح طرق الاتصال في تطبيقات الويب', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_2_BOOKLET) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-2', view: VIEWS.LESSON_3_2 });
      crumbs.push({ label: 'ملزمة الطباعة (3 صفحات A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_2_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-2', view: VIEWS.LESSON_3_2 });
      crumbs.push({ label: 'المراجعة السريعة (10 أسئلة)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-2', view: VIEWS.LESSON_3_2 });
      crumbs.push({ label: 'تقييمات الوزارة (16 سؤالاً)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_3) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-3: أساسيات تقنية الواجهة الأمامية', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_3_BOOKLET) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-3', view: VIEWS.LESSON_3_3 });
      crumbs.push({ label: 'ملزمة الطباعة (3 صفحات A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_3_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-3', view: VIEWS.LESSON_3_3 });
      crumbs.push({ label: 'المراجعة السريعة (10 أسئلة)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الثالثة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 3-3', view: VIEWS.LESSON_3_3 });
      crumbs.push({ label: 'تقييمات الوزارة (40 سؤالاً)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_1) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-1: أنواع وخصائص الوسائط', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_1_BOOKLET) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-1', view: VIEWS.LESSON_4_1 });
      crumbs.push({ label: 'ملزمة الطباعة (3 صفحات A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_1_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-1', view: VIEWS.LESSON_4_1 });
      crumbs.push({ label: 'المراجعة السريعة (10 أسئلة)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-1', view: VIEWS.LESSON_4_1 });
      crumbs.push({ label: 'تقييمات الوزارة (40 سؤالاً)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_2) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-2: تصميم المعلومات وUX', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_2_BOOKLET) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-2', view: VIEWS.LESSON_4_2 });
      crumbs.push({ label: 'ملزمة الطباعة (3 صفحات A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_2_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-2', view: VIEWS.LESSON_4_2 });
      crumbs.push({ label: 'المراجعة السريعة (10 أسئلة)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-2', view: VIEWS.LESSON_4_2 });
      crumbs.push({ label: 'تقييمات الوزارة (40 سؤالاً)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_3) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-3: طرق تقييم مواقع الويب', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_3_BOOKLET) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-3', view: VIEWS.LESSON_4_3 });
      crumbs.push({ label: 'ملزمة الطباعة (3 صفحات A4)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_3_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-3', view: VIEWS.LESSON_4_3 });
      crumbs.push({ label: 'المراجعة السريعة (10 أسئلة)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الرابعة', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الدرس 4-3', view: VIEWS.LESSON_4_3 });
      crumbs.push({ label: 'تقييمات الوزارة (40 سؤالاً)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.UNIT_01_MASTER_SUMMARY) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'ملخص الوحدة الأولى (A4 أفقي)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.UNIT_02_MASTER_SUMMARY) {
      crumbs.push({ label: 'الوحدة الثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'ملخص الوحدة الثانية (A4 أفقي)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.UNIT_01_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'تقييمات الوزارة الرسمية (159 س)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.UNIT_01_QUICK_REVISION) {
      crumbs.push({ label: 'الوحدة الأولى', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'المراجعة السريعة المركزة (28 س)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.UNIT_02_MINISTRY_ASSESSMENTS) {
      crumbs.push({ label: 'الوحدة الثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'تقييمات الوزارة الرسمية (120 س)', active: true });
      return crumbs;
    }

    if (activeView === VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2) {
      crumbs.push({ label: 'الوحدة الأولى والثانية', view: VIEWS.TABLE_OF_CONTENTS });
      crumbs.push({ label: 'الامتحان الشامل (25 سؤالاً / 30 درجة)', active: true });
      return crumbs;
    }

    crumbs.push({ label: 'عرض المحتوى', active: true });
    return crumbs;
  };

  const crumbs = getCrumbs();

  return (
    <div className="breadcrumb-bar-container screen-only" data-testid="breadcrumb-bar">
      {/* Breadcrumb Trail */}
      <nav className="breadcrumb-path" aria-label="Breadcrumb">
        {crumbs.map((c, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="breadcrumb-separator">/</span>}
            {c.active ? (
              <span className="breadcrumb-active">{c.label}</span>
            ) : (
              <button
                type="button"
                className="breadcrumb-link"
                onClick={() => onNavigate(c.view)}
                style={{ background: 'none', border: 'none', padding: 0 }}
              >
                {c.icon && <Icon name={c.icon} size={15} />}
                <span>{c.label}</span>
              </button>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Contextual Pager & Controls */}
      <div className="breadcrumb-pager-controls">
        <button
          type="button"
          className="breadcrumb-nav-btn breadcrumb-btn-toc"
          onClick={() => onNavigate(VIEWS.TABLE_OF_CONTENTS)}
          title="الانتقال إلى فهرس الكتاب المدرسي الكامل"
        >
          <Icon name="menu_book" size={16} />
          <span>فهرس الكتاب 📖</span>
        </button>

        {onOpenSidebar && (
          <button
            type="button"
            className="breadcrumb-nav-btn"
            onClick={onOpenSidebar}
            title="فتح الفهرس السريع الجانبي (Ctrl+B)"
          >
            <Icon name="view_sidebar" size={16} />
            <span>الفهرس السريع</span>
          </button>
        )}
      </div>
    </div>
  );
}
