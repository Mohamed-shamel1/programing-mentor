import React, { useState } from 'react';
import Lesson32BookletSheets from './Lesson32BookletSheets.jsx';
import './styles/lesson32Booklet.css';

/**
 * Lesson32BookletPage
 * Dedicated A4 Portrait (210mm × 297mm) Printable Booklet View for Lesson 3-2.
 * Modeled directly on Chapter03BookletPage with zoom, page jumpers, and strict 3-page print.
 */
export default function Lesson32BookletPage({ onBackToLesson, onBackToToc }) {
  const [zoom, setZoom] = useState(100);

  const scrollToPage = (pageNum) => {
    const el = document.getElementById(`l32-booklet-page-${pageNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l32-booklet-viewport" data-testid="lesson32-booklet-root">
      {/* Screen-Only Toolbar */}
      <nav className="l32-booklet-toolbar screen-only-controls" aria-label="Lesson 3-2 Booklet Controls">
        <div className="l32-tb-group">
          {onBackToToc && (
            <button
              type="button"
              className="l32-tb-btn"
              onClick={onBackToToc}
              data-testid="l32-booklet-back-toc"
            >
              ← Table of Contents
            </button>
          )}
          {onBackToLesson && (
            <button
              type="button"
              className="l32-tb-btn"
              onClick={onBackToLesson}
              data-testid="l32-booklet-back-lesson"
            >
              📖 Study Lesson
            </button>
          )}
          <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: 700 }}>
            Lesson 3-2 Booklet (3 Pages • A4 Portrait)
          </span>
        </div>

        <div className="l32-tb-group">
          <button type="button" className="l32-tb-jump" onClick={() => scrollToPage(1)}>
            Page 1: Client–Server &amp; HTTPS
          </button>
          <button type="button" className="l32-tb-jump" onClick={() => scrollToPage(2)}>
            Page 2: Methods &amp; Status
          </button>
          <button type="button" className="l32-tb-jump" onClick={() => scrollToPage(3)}>
            Page 3: API, JSON &amp; Summary
          </button>
        </div>

        <div className="l32-tb-group">
          <button
            type="button"
            className="l32-tb-btn"
            onClick={() => setZoom((z) => Math.max(60, z - 10))}
            disabled={zoom <= 60}
          >
            −
          </button>
          <span className="l32-tb-zoom" onClick={() => setZoom(100)} title="Reset Zoom">
            {zoom}%
          </span>
          <button
            type="button"
            className="l32-tb-btn"
            onClick={() => setZoom((z) => Math.min(130, z + 10))}
            disabled={zoom >= 130}
          >
            +
          </button>
          <button
            type="button"
            className="l32-tb-btn primary"
            onClick={() => window.print()}
            data-testid="l32-booklet-print-btn"
          >
            🖨️ Print Booklet (3 Pages A4)
          </button>
        </div>
      </nav>

      {/* Scalable Booklet Pages Container */}
      <div
        className="l32-booklet-pages-wrap"
        style={{ transform: zoom !== 100 ? `scale(${zoom / 100})` : 'none' }}
      >
        <Lesson32BookletSheets />
      </div>
    </div>
  );
}

