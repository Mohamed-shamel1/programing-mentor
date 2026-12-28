import React, { useState } from 'react';
import Lesson42BookletSheets from './Lesson42BookletSheets.jsx';
import '../../lesson33/booklet/styles/lesson33Booklet.css';

export default function Lesson42BookletPage({ onBackToLesson, onBackToToc }) {
  const [zoom, setZoom] = useState(100);

  const scrollToPage = (pageNum) => {
    const el = document.getElementById(`l42-booklet-page-${pageNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l33-booklet-viewport" data-testid="lesson42-booklet-root">
      <nav className="l33-booklet-toolbar screen-only-controls" aria-label="Lesson 4-2 Booklet Controls">
        <div className="l33-tb-group">
          {onBackToToc && (
            <button type="button" className="l33-tb-btn" onClick={onBackToToc} data-testid="l42-booklet-back-toc">
              ← Table of Contents
            </button>
          )}
          {onBackToLesson && (
            <button type="button" className="l33-tb-btn" onClick={onBackToLesson} data-testid="l42-booklet-back-lesson">
              📖 Study Lesson 4-2
            </button>
          )}
          <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: 700 }}>
            Lesson 4-2 Booklet (3 Pages • A4 Portrait)
          </span>
        </div>

        <div className="l33-tb-group">
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(1)}>
            Page 1: Persona &amp; Wireframe
          </button>
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(2)}>
            Page 2: CRAP Principles
          </button>
          <button type="button" className="l33-tb-jump" onClick={() => scrollToPage(3)}>
            Page 3: UCD &amp; Summary
          </button>
        </div>

        <div className="l33-tb-group">
          <button type="button" className="l33-tb-btn" onClick={() => setZoom((z) => Math.max(60, z - 10))} disabled={zoom <= 60}>
            −
          </button>
          <span className="l33-tb-zoom" onClick={() => setZoom(100)} title="Reset Zoom">
            {zoom}%
          </span>
          <button type="button" className="l33-tb-btn" onClick={() => setZoom((z) => Math.min(130, z + 10))} disabled={zoom >= 130}>
            +
          </button>
          <button type="button" className="l33-tb-btn primary" onClick={() => window.print()} data-testid="l42-booklet-print-btn">
            🖨️ Print Booklet (3 Pages A4)
          </button>
        </div>
      </nav>

      <div className="l33-booklet-pages-wrap" style={{ transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined }}>
        <Lesson42BookletSheets />
      </div>
    </div>
  );
}
