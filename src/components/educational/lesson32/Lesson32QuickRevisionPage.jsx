import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import Lesson32QuickRevision from './Lesson32QuickRevision.jsx';
import './styles/lesson32.css';

/**
 * Lesson32QuickRevisionPage
 * Independent page for Lesson 3-2 Quick Revision (10 Questions: 5 MCQ + 5 Essay).
 * Strictly separated from Lesson Study Content, with clear return/next navigation.
 */
export default function Lesson32QuickRevisionPage({
  onBackToToc,
  onBackToLesson,
  onOpenBooklet,
  onOpenMinistry,
}) {
  const [showArabic, setShowArabic] = useState(true);

  return (
    <div className="l32-page-wrapper" data-testid="lesson32-quick-revision-page">
      {/* Top Navigation Ribbon */}
      <div className="l32-sticky-stepper screen-only">
        <div className="l32-stepper-inner">
          <div className="l32-stepper-left">
            {onBackToToc && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onBackToToc}
                data-testid="qr-page-back-toc"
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
                data-testid="qr-page-back-lesson"
              >
                <Icon name="arrow_back" size={15} />
                <span>Back to Lesson 3-2</span>
              </button>
            )}
            <span className="l32-lesson-pill">Quick Revision • Lesson 3-2</span>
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
            {onOpenMinistry && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onOpenMinistry}
                style={{ background: '#0f766e', borderColor: '#14b8a6' }}
                data-testid="qr-page-to-ministry"
              >
                <Icon name="verified" size={15} />
                <span>Ministry Assessments (16 Qs)</span>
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
            <span className="l32-page-badge">Independent Practice Page • 10 Questions</span>
          </div>
          <h1 className="l32-hero-title" style={{ marginBottom: '4px' }}>
            Lesson 3-2 Quick Revision — Practice Check
          </h1>
          <p className="l32-hero-subtitle" style={{ margin: 0 }}>
            Web Application Communication Methods (Client–Server, HTTP/HTTPS, Methods, Status Codes, API &amp; JSON)
          </p>
        </header>

        <Lesson32QuickRevision showArabic={showArabic} />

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
          {onOpenMinistry && (
            <button
              type="button"
              className="l32-jump-btn primary"
              onClick={onOpenMinistry}
            >
              Continue to Official Ministry Assessments (16 Questions) →
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

