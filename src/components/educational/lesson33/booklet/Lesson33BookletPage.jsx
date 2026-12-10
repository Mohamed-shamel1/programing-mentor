import React, { useState } from 'react';
import Lesson33BookletSheets from './Lesson33BookletSheets.jsx';
import './styles/lesson33Booklet.css';

/**
 * Lesson33BookletPage
 * Dedicated A4 Portrait (210mm × 297mm) Printable Booklet View for Lesson 3-3.
 * Matches Lesson 3-2's 3-page Cream/Navy booklet format with zoom & isolated print.
 */
export default function Lesson33BookletPage({ onBackToLesson, onBackToToc }) {
  const [zoom, setZoom] = useState(100);

  const scrollToPage = (pageNum) => {
    const el = document.getElementById(`l33-booklet-page-${pageNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l33-booklet-viewport" data-testid="lesson33-booklet-root">
      {/* Screen-Only Toolbar */}
      <nav className="l33-booklet-toolbar screen-only-controls" aria-label="Lesson 3-3 Booklet Controls">
        <div className="l33-tb-group">
          {onBackToToc && (
            <button
              type="button"
              className="l33-tb-btn"
              onClick={onBackToToc}
              data-testid="l33-booklet-back-toc"
            >
              ← Table of Contents
            </button>
          )}
          {onBackToLesson && (
            <button
              type="button"
              className="l33-tb-btn"
              onClick={onBackToLesson}
              data-testid="l33-booklet-back-lesson"
            >
              📖 Study Lesson 3-3
            </button>
          )}
          <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: 700 }}>
            Lesson 3-3 Booklet (3 Pages • A4 Portrait)
          </span>
        </div>

        <div className="l33-tb-group">
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(1)}>
            Page 1: HTML/CSS/JS
          </button>
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(2)}>
            Page 2: Semantic &amp; Responsive
          </button>
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(3)}>
            Page 3: Frameworks &amp; Summary
          </button>
        </div>

        <div className="l33-tb-group">
          <button
            type="button"
            className="l33-tb-btn"
            onClick={() => setZoom((z) => Math.max(60, z - 10))}
            disabled={zoom <= 60}
          >
            −
          </button>
          <span className="l33-tb-zoom" onClick={() => setZoom(100)} title="Reset Zoom">
            {zoom}%
          </span>
          <button
            type="button"
            className="l33-tb-btn"
            onClick={() => setZoom((z) => Math.min(130, z + 10))}
            disabled={zoom >= 130}
          >
            +
          </button>
          <button
            type="button"
            className="l33-tb-btn primary"
            onClick={() => window.print()}
            data-testid="l33-booklet-print-btn"
          >
            🖨️ Print Booklet (3 Pages A4)
          </button>
        </div>
      </nav>

      {/* Scalable Booklet Pages Container */}
      <div
        className="l33-booklet-pages-wrap"
        style={{
          transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
        }}
      >
        <Lesson33BookletSheets />
      </div>
    </div>
  );
}
