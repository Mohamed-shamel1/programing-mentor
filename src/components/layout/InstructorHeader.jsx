import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.js';
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx';
import Icon from '../ui/Icon.jsx';
import { CURRICULUM_LESSONS } from '../../data/curriculumRegistry.js';

/**
 * InstructorHeader (Option B Streamlined)
 * Authoritative top application header with 5 core academic anchors:
 *   1. Table of Contents (فهرس الكتاب 📖)
 *   2. Curriculum Guide (دليل المنهج 📚)
 *   3. Master Revisions (المراجعات الشاملة 📄) [Dropdown: Unit 1 A4, Unit 2 A4]
 *   4. Ministry Assessments (تقييمات الوزارة 🏛️) [Dropdown: Unit 1 Bank 159 Qs, Unit 1 Quick 28 Qs, Unit 2 Bank 120 Qs]
 *   5. Educational Booklets (الملزمات والكتيبات 📘) [Dropdown: Three Tiers A4, Opening Trilogy A4]
 * Plus:
 *   - Quick Lessons Dropdown
 *   - Collapsible Reader Sidebar Toggle Button (Ctrl+B)
 *   - Brand Identity & Language Switcher
 */
export default function InstructorHeader({
  activeNavTab,
  activeLessonId,
  onSelectHome,
  onSelectTableOfContents,
  onSelectFrontMatter,
  onSelectLesson,
  onSelectUnitSummary,
  onSelectUnit02Summary,
  onSelectUnit01Assessments,
  onSelectUnit01QuickRevision,
  onSelectComprehensiveExam,
  onSelectMinistryAssessments,
  onSelectChapter03Booklet,
  onSelectBookletTrilogy,
  onToggleSidebar,
  isSidebarOpen,
}) {
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  // Active Dropdown States
  const [activeDropdown, setActiveDropdown] = useState(null); // 'LESSONS' | 'REVISIONS' | 'ASSESSMENTS' | 'BOOKLETS' | null
  const headerNavRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (headerNavRef.current && !headerNavRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const currentLesson =
    CURRICULUM_LESSONS.find((l) => l.id === activeLessonId) ||
    CURRICULUM_LESSONS[0];

  const currentLessonTitle = isEn
    ? currentLesson.shortTitleEn
    : currentLesson.shortTitleAr;

  return (
    <header
      className="screen-only instructor-top-header"
      style={{
        backgroundColor: '#091322',
        color: '#ffffff',
        padding: '8px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #1e293b',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.3)',
        gap: '12px',
        flexWrap: 'wrap',
      }}
    >
      {/* 1. Brand Mark & Sidebar Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Reader Sidebar Drawer Button */}
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={isEn ? 'Toggle Reader Sidebar (Ctrl+B)' : 'فتح/إغلاق الفهرس السريع (Ctrl+B)'}
            style={{
              background: isSidebarOpen ? '#0284c7' : '#1e293b',
              color: '#ffffff',
              border: '1px solid #334155',
              borderRadius: '8px',
              padding: '6px 10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 700,
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name="view_sidebar" size={17} />
            <span className="hidden-mobile">{isEn ? 'Index' : 'الفهرس'}</span>
          </button>
        )}

        {/* Brand Link */}
        <div
          role="button"
          tabIndex={0}
          onClick={onSelectHome}
          onKeyDown={(e) => e.key === 'Enter' && onSelectHome()}
          title={t('returnHomeTooltip')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: '#2563eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.35)',
            }}
          >
            <Icon name="psychology" size={20} color="#ffffff" />
          </div>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: '900',
                fontSize: '13.5px',
                color: '#ffffff',
                display: 'block',
                lineHeight: 1.15,
              }}
            >
              {t('platformName')}
            </span>
            <span
              style={{
                fontSize: '9.5px',
                color: '#94a3b8',
                display: 'block',
              }}
            >
              {t('platformSubtitle')}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Primary Navigation Tabs (5 Core Anchors + Lessons Dropdown) */}
      <nav
        ref={headerNavRef}
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid #1e293b',
          borderRadius: '10px',
          padding: '3px',
          gap: '3px',
          maxWidth: '100%',
          overflowX: 'auto',
          flexShrink: 1,
        }}
        aria-label="Instructor Main Navigation"
      >
        {/* Anchor 1: Table of Contents (فهرس الكتاب 📖) */}
        <button
          type="button"
          onClick={onSelectTableOfContents}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            fontSize: '12px',
            fontFamily: 'var(--font-heading)',
            fontWeight: activeNavTab === 'TABLE_OF_CONTENTS' ? 'bold' : '600',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            backgroundColor:
              activeNavTab === 'TABLE_OF_CONTENTS'
                ? '#0284c7'
                : 'transparent',
            color: activeNavTab === 'TABLE_OF_CONTENTS' ? '#ffffff' : '#cbd5e1',
            transition: 'all 0.15s ease',
          }}
          title="فهرس الكتاب المدرسي الرقمي الكامل"
        >
          <Icon name="menu_book" size={15} />
          <span>{isEn ? 'Table of Contents' : 'فهرس الكتاب'}</span>
        </button>

        {/* Anchor 2: Curriculum Guide (دليل المنهج 📚) */}
        <button
          type="button"
          onClick={onSelectFrontMatter}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            fontSize: '12px',
            fontFamily: 'var(--font-heading)',
            fontWeight: activeNavTab === 'FRONT_MATTER' ? 'bold' : '600',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            backgroundColor:
              activeNavTab === 'FRONT_MATTER'
                ? '#2563eb'
                : 'transparent',
            color: activeNavTab === 'FRONT_MATTER' ? '#ffffff' : '#cbd5e1',
            transition: 'all 0.15s ease',
          }}
        >
          <Icon name="route" size={15} />
          <span>{isEn ? 'Curriculum Guide' : 'دليل المنهج'}</span>
        </button>

        {/* Lessons Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => toggleDropdown('LESSONS')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontFamily: 'var(--font-heading)',
              fontWeight: activeNavTab === 'LESSON' || activeNavTab === 'LESSON_3_2' || activeNavTab === 'LESSON_3_3' || activeNavTab === 'LESSON_4_1' || activeNavTab === 'LESSON_4_2' || activeNavTab === 'LESSON_4_3' ? 'bold' : '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor:
                activeNavTab === 'LESSON' || activeNavTab === 'LESSON_3_2' || activeNavTab === 'LESSON_3_3' || activeNavTab === 'LESSON_4_1' || activeNavTab === 'LESSON_4_2' || activeNavTab === 'LESSON_4_3'
                  ? '#2563eb'
                  : 'transparent',
              color: activeNavTab === 'LESSON' || activeNavTab === 'LESSON_3_2' || activeNavTab === 'LESSON_3_3' || activeNavTab === 'LESSON_4_1' || activeNavTab === 'LESSON_4_2' || activeNavTab === 'LESSON_4_3' ? '#ffffff' : '#cbd5e1',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name="auto_stories" size={15} />
            <span>{currentLessonTitle}</span>
            <Icon
              name={activeDropdown === 'LESSONS' ? 'expand_less' : 'expand_more'}
              size={14}
            />
          </button>

          {activeDropdown === 'LESSONS' && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '280px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '10px',
                padding: '6px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
                zIndex: 110,
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: '800',
                  color: '#64748b',
                  padding: '6px 10px',
                  borderBottom: '1px solid #1e293b',
                  marginBottom: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{isEn ? 'CURRICULUM LESSONS' : 'فهرس دروس المنهج'}</span>
                <span>{CURRICULUM_LESSONS.length} {isEn ? 'Lessons' : 'دروس'}</span>
              </div>

              {CURRICULUM_LESSONS.map((l) => {
                const isSelected = l.id === activeLessonId && activeNavTab === 'LESSON';
                const isUpcoming = l.status === 'upcoming';
                const title = isEn ? l.shortTitleEn : l.shortTitleAr;

                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      if (!isUpcoming) {
                        onSelectLesson(l.id);
                        setActiveDropdown(null);
                      }
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.25)' : 'transparent',
                      color: isSelected ? '#38bdf8' : isUpcoming ? '#64748b' : '#cbd5e1',
                      cursor: isUpcoming ? 'not-allowed' : 'pointer',
                      fontSize: '12px',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: isSelected ? 'bold' : '500',
                      textAlign: 'right',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Icon
                        name={l.icon || 'terminal'}
                        size={15}
                        color={isSelected ? '#38bdf8' : isUpcoming ? '#475569' : '#94a3b8'}
                      />
                      <span>{title}</span>
                    </div>
                    {isUpcoming && (
                      <span style={{ fontSize: '9px', background: '#334155', padding: '1px 5px', borderRadius: '4px' }}>
                        قريباً
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Anchor 3: Master Revisions Dropdown (المراجعات الشاملة 📄) */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => toggleDropdown('REVISIONS')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontFamily: 'var(--font-heading)',
              fontWeight:
                activeNavTab === 'UNIT_SUMMARY' || activeNavTab === 'UNIT_02_SUMMARY'
                  ? 'bold'
                  : '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor:
                activeNavTab === 'UNIT_SUMMARY' || activeNavTab === 'UNIT_02_SUMMARY'
                  ? '#0d9488'
                  : 'transparent',
              color:
                activeNavTab === 'UNIT_SUMMARY' || activeNavTab === 'UNIT_02_SUMMARY'
                  ? '#ffffff'
                  : '#cbd5e1',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name="dashboard" size={15} />
            <span>{isEn ? 'Master Blueprints' : 'المراجعات الشاملة'}</span>
            <Icon
              name={activeDropdown === 'REVISIONS' ? 'expand_less' : 'expand_more'}
              size={14}
            />
          </button>

          {activeDropdown === 'REVISIONS' && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '240px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '10px',
                padding: '6px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
                zIndex: 110,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectUnitSummary();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: activeNavTab === 'UNIT_SUMMARY' ? 'rgba(13, 148, 136, 0.25)' : 'transparent',
                  color: activeNavTab === 'UNIT_SUMMARY' ? '#2dd4bf' : '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="dashboard" size={16} color="#2dd4bf" />
                <span>ملخص الوحدة الأولى (A4 أفقي)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectUnit02Summary();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: activeNavTab === 'UNIT_02_SUMMARY' ? 'rgba(13, 148, 136, 0.25)' : 'transparent',
                  color: activeNavTab === 'UNIT_02_SUMMARY' ? '#2dd4bf' : '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="shield" size={16} color="#38bdf8" />
                <span>ملخص الوحدة الثانية (A4 أفقي)</span>
              </button>
            </div>
          )}
        </div>

        {/* Anchor 4: Ministry Assessments Dropdown (تقييمات الوزارة 🏛️) */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => toggleDropdown('ASSESSMENTS')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontFamily: 'var(--font-heading)',
              fontWeight:
                activeNavTab === 'MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_QUICK_REVISION' ||
                activeNavTab === 'COMPREHENSIVE_EXAM_UNITS_1_2'
                  ? 'bold'
                  : '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor:
                activeNavTab === 'MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_QUICK_REVISION' ||
                activeNavTab === 'COMPREHENSIVE_EXAM_UNITS_1_2'
                  ? '#ea580c'
                  : 'transparent',
              color:
                activeNavTab === 'MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_MINISTRY_ASSESSMENTS' ||
                activeNavTab === 'UNIT_01_QUICK_REVISION' ||
                activeNavTab === 'COMPREHENSIVE_EXAM_UNITS_1_2'
                  ? '#ffffff'
                  : '#cbd5e1',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name="verified" size={15} />
            <span>{isEn ? 'Ministry Bank' : 'تقييمات الوزارة'}</span>
            <Icon
              name={activeDropdown === 'ASSESSMENTS' ? 'expand_less' : 'expand_more'}
              size={14}
            />
          </button>

          {activeDropdown === 'ASSESSMENTS' && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '280px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '10px',
                padding: '6px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
                zIndex: 110,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (onSelectUnit01QuickRevision) onSelectUnit01QuickRevision();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'rgba(234, 179, 8, 0.15)',
                  color: '#fbbf24',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '700',
                  textAlign: 'right',
                  marginBottom: '4px',
                }}
              >
                <Icon name="bolt" size={16} color="#fbbf24" />
                <span>المراجعة السريعة ⚡ (28 سؤالاً)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onSelectUnit01Assessments) onSelectUnit01Assessments();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="verified" size={16} color="#f97316" />
                <span>تقييمات الوحدة الأولى (159 سؤالاً)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectMinistryAssessments();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="shield" size={16} color="#38bdf8" />
                <span>تقييمات الوحدة الثانية (120 سؤالاً)</span>
              </button>

              {onSelectComprehensiveExam && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectComprehensiveExam('solve');
                    setActiveDropdown(null);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    backgroundColor: 'rgba(16, 185, 129, 0.14)',
                    color: '#34d399',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '700',
                    textAlign: 'right',
                    marginTop: '4px',
                  }}
                  data-testid="header-comprehensive-exam-btn"
                >
                  <Icon name="assignment" size={16} color="#34d399" />
                  <span>الامتحان الشامل: الوحدتان ١ و ٢ (30 درجة)</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Anchor 5: Educational Booklets Dropdown (الملزمات والكتيبات 📘) */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => toggleDropdown('BOOKLETS')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontFamily: 'var(--font-heading)',
              fontWeight:
                activeNavTab === 'CHAPTER_03_THREE_TIERS_BOOKLET' ||
                activeNavTab === 'BOOKLET_TRILOGY'
                  ? 'bold'
                  : '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor:
                activeNavTab === 'CHAPTER_03_THREE_TIERS_BOOKLET' ||
                activeNavTab === 'BOOKLET_TRILOGY'
                  ? '#059669'
                  : 'transparent',
              color:
                activeNavTab === 'CHAPTER_03_THREE_TIERS_BOOKLET' ||
                activeNavTab === 'BOOKLET_TRILOGY'
                  ? '#ffffff'
                  : '#cbd5e1',
              transition: 'all 0.15s ease',
            }}
          >
            <Icon name="layers" size={15} />
            <span>{isEn ? 'Booklets' : 'الملزمات'}</span>
            <Icon
              name={activeDropdown === 'BOOKLETS' ? 'expand_less' : 'expand_more'}
              size={14}
            />
          </button>

          {activeDropdown === 'BOOKLETS' && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '260px',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '10px',
                padding: '6px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
                zIndex: 110,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectChapter03Booklet();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#34d399',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="menu_book" size={16} color="#34d399" />
                <span>ملزمة The Three Tiers (الوحدة 3 - A4)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onSelectBookletTrilogy) onSelectBookletTrilogy();
                  setActiveDropdown(null);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: '600',
                  textAlign: 'right',
                }}
              >
                <Icon name="print" size={16} color="#f87171" />
                <span>كتيب افتتاحية المنهج المجمع (A4)</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* 3. Language Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
