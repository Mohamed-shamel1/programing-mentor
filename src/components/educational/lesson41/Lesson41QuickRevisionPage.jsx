import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import Lesson41QuickRevision from './Lesson41QuickRevision.jsx';
import '../lesson33/styles/lesson33.css';

/**
 * Lesson41QuickRevisionPage
 * Independent page for Lesson 4-1 Quick Revision (10 Questions: 5 MCQ + 5 Essay).
 */
export default function Lesson41QuickRevisionPage({
  onBackToToc,
  onBackToLesson,
  onOpenBooklet,
  onOpenMinistry,
}) {
  const [showArabic, setShowArabic] = useState(true);

  return (
    <div className="l33-page-wrapper" data-testid="lesson41-quick-revision-page">
      <div className="l33-sticky-stepper screen-only">
        <div className="l33-stepper-inner">
          <div className="l33-stepper-left">
            {onBackToToc && (
              <button
                type="button"
                className="l33-back-toc-btn"
                onClick={onBackToToc}
                data-testid="l41-qr-back-toc"
              >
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
                data-testid="l41-qr-back-lesson"
              >
                <Icon name="arrow_back" size={15} />
                <span>Back to Lesson 4-1</span>
              </button>
            )}
            <span className="l33-lesson-pill">Quick Revision • Lesson 4-1</span>
          </div>

          <div className="l33-stepper-tools">
            {onOpenBooklet && (
              <button type="button" className="l33-back-toc-btn" onClick={onOpenBooklet}>
                <Icon name="print" size={15} />
                <span>A4 Booklet</span>
              </button>
            )}
            {onOpenMinistry && (
              <button
                type="button"
                className="l33-back-toc-btn"
                onClick={onOpenMinistry}
                style={{ background: '#0f766e', borderColor: '#14b8a6' }}
                data-testid="l41-qr-to-ministry"
              >
                <Icon name="verified" size={15} />
                <span>Ministry Assessments (40 Qs)</span>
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
            <span className="l33-unit-badge">Unit 4 • Lesson 4-1</span>
            <span className="l33-page-badge">Independent Practice Page • 10 Questions</span>
          </div>
          <h1 className="l33-hero-title" style={{ marginBottom: '4px' }}>
            Lesson 4-1 Quick Revision — Practice Check
          </h1>
          {showArabic && (
            <div className="l33-hero-title-ar" dir="rtl" style={{ marginBottom: '4px' }}>
              مراجعة سريعة للدرس 4-1: أنواع وخصائص الوسائط (٥ اختيار من متعدد + ٥ مقالي)
            </div>
          )}
        </header>

        <Lesson41QuickRevision showArabic={showArabic} onBackToLesson={onBackToLesson} />
      </article>
    </div>
  );
}
