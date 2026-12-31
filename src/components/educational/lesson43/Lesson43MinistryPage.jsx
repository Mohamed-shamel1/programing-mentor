import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import Lesson43MinistryAssessments from './Lesson43MinistryAssessments.jsx';
import '../lesson33/styles/lesson33.css';

export default function Lesson43MinistryPage({
  onBackToToc,
  onBackToLesson,
  onOpenQuickRevision,
  onOpenBooklet,
  initialGroupId = 'first_period_pt',
}) {
  const [showArabic, setShowArabic] = useState(true);

  return (
    <div className="l33-page-wrapper" data-testid="lesson43-ministry-page">
      <div className="l33-sticky-stepper screen-only">
        <div className="l33-stepper-inner">
          <div className="l33-stepper-left">
            {onBackToToc && (
              <button type="button" className="l33-back-toc-btn" onClick={onBackToToc} data-testid="l43-ministry-back-toc">
                <Icon name="menu_book" size={15} />
                <span>Table of Contents</span>
              </button>
            )}
            {onBackToLesson && (
              <button
                type="button"
                className="l33-back-toc-btn"
                onClick={onBackToLesson}
                style={{ background: '#1e3a8a', borderColor: '#3b82f6' }}
                data-testid="l43-ministry-back-lesson"
              >
                <Icon name="arrow_back" size={15} />
                <span>Back to Lesson 4-3</span>
              </button>
            )}
            <span className="l33-lesson-pill">Ministry Bank • Lesson 4-3 (40 Qs)</span>
          </div>

          <div className="l33-stepper-tools">
            {onOpenBooklet && (
              <button type="button" className="l33-back-toc-btn" onClick={onOpenBooklet}>
                <Icon name="print" size={15} />
                <span>A4 Booklet</span>
              </button>
            )}
            {onOpenQuickRevision && (
              <button
                type="button"
                className="l33-back-toc-btn"
                onClick={onOpenQuickRevision}
                style={{ background: '#b45309', borderColor: '#f59e0b' }}
                data-testid="l43-ministry-to-qr"
              >
                <Icon name="bolt" size={15} />
                <span>Quick Revision (10 Qs)</span>
              </button>
            )}
            <button
              type="button"
              className={`l33-ar-toggle-btn ${showArabic ? 'active' : ''}`}
              onClick={() => setShowArabic((v) => !v)}
            >
              <Icon name="translate" size={15} />
              <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      <article className="l33-paper">
        <header style={{ borderBottom: '2px solid #0f172a', paddingBottom: '14px', marginBottom: '20px' }}>
          <div className="l33-breadcrumb-badges">
            <span className="l33-unit-badge">Unit 4 • Lesson 4-3</span>
            <span className="l33-page-badge">Official Ministry Booklet • Printed Pages 75–80</span>
          </div>
          <h1 className="l33-hero-title" style={{ marginBottom: '4px' }}>
            Lesson 4-3 Official Ministry Assessments (40 Questions)
          </h1>
          {showArabic && (
            <div className="l33-hero-title-ar" dir="rtl" style={{ marginBottom: '4px' }}>
              تقييمات الوزارة الرسمية للدرس 4-3: الحصة الأولى + الحصة الثانية + التقييمات الأسبوعية (A, B, C)
            </div>
          )}
        </header>

        <Lesson43MinistryAssessments
          showArabic={showArabic}
          initialGroupId={initialGroupId}
          onBackToLesson={onBackToLesson}
        />
      </article>
    </div>
  );
}
