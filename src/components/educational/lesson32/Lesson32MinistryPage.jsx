import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import Lesson32MinistryAssessments from './Lesson32MinistryAssessments.jsx';
import './styles/lesson32.css';

/**
 * Lesson32MinistryPage
 * Independent page for Official Ministry Assessments of Lesson 3-2 (16 Questions, Printed Pages 53–54).
 * Strictly separated from Lesson Study Content, preserving the 4 original assessment groups.
 */
export default function Lesson32MinistryPage({
  onBackToToc,
  onBackToLesson,
  onOpenQuickRevision,
  onOpenBooklet,
}) {
  const [showArabic, setShowArabic] = useState(true);

  return (
    <div className="l32-page-wrapper" data-testid="lesson32-ministry-page">
      {/* Top Navigation Ribbon */}
      <div className="l32-sticky-stepper screen-only">
        <div className="l32-stepper-inner">
          <div className="l32-stepper-left">
            {onBackToToc && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onBackToToc}
                data-testid="ministry-page-back-toc"
              >
                <Icon name="menu_book" size={15} />
                <span>Table of Contents</span>
              </button>
            )}
            {onBackToLesson && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onBackToLesson}
                style={{ background: '#1e3a8a', borderColor: '#3b82f6' }}
                data-testid="ministry-page-back-lesson"
              >
                <Icon name="arrow_back" size={15} />
                <span>Back to Lesson 3-2</span>
              </button>
            )}
            <span className="l32-lesson-pill">Ministry Bank • Lesson 3-2</span>
          </div>

          <div className="l32-stepper-tools">
            {onOpenBooklet && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onOpenBooklet}
              >
                <Icon name="print" size={15} />
                <span>A4 Booklet</span>
              </button>
            )}
            {onOpenQuickRevision && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onOpenQuickRevision}
                style={{ background: '#b45309', borderColor: '#f59e0b' }}
                data-testid="ministry-page-to-qr"
              >
                <Icon name="bolt" size={15} />
                <span>Quick Revision (10 Qs)</span>
              </button>
            )}
            <button
              type="button"
              className={`l32-ar-toggle-btn ${showArabic ? 'active' : ''}`}
              onClick={() => setShowArabic((v) => !v)}
            >
              <Icon name="translate" size={15} />
              <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Cream Paper Container */}
      <article className="l32-paper">
        <header style={{ borderBottom: '2px solid #0f172a', paddingBottom: '16px', marginBottom: '22px' }}>
          <div className="l32-breadcrumb-badges">
            <span className="l32-unit-badge">Unit 3 • Lesson 3-2</span>
            <span className="l32-page-badge">Official Ministry Booklet • Printed Pages 53–54</span>
          </div>
          <h1 className="l32-hero-title" style={{ marginBottom: '4px' }}>
            Lesson 3-2 Official Ministry Assessments
          </h1>
          <p className="l32-hero-subtitle" style={{ margin: 0 }}>
            4 Official Groups (First &amp; Second Period Performance Tasks &amp; Homework) • 8 Essay + 8 Multiple Choice
          </p>
        </header>

        <Lesson32MinistryAssessments showArabic={showArabic} />

        {/* Bottom Navigation */}
        <div
          className="l32-section-nav-row"
          style={{ borderTop: '1px solid #e2ddd0', paddingTop: '16px', flexWrap: 'wrap', gap: '10px' }}
        >
          {onBackToLesson && (
            <button
              type="button"
              className="l32-jump-btn"
              onClick={onBackToLesson}
            >
              ← Return to Study Lesson 3-2
            </button>
          )}
          {onBackToToc && (
            <button
              type="button"
              className="l32-jump-btn primary"
              onClick={onBackToToc}
            >
              Back to Digital Table of Contents →
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

