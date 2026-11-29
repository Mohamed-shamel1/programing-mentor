import React, { useState } from 'react';
import Page1UnderstandingTiers from './Page1UnderstandingTiers';
import Page2CooperationFlow from './Page2CooperationFlow';
import Page3ExamPrepAndPractice from './Page3ExamPrepAndPractice';
import './styles/chapter03Booklet.css';

/**
 * Chapter03BookletPage
 * Master Container for Chapter 3: Web Applications Educational Booklet
 * Formatted as strictly 3 Pages A4 Portrait (210mm × 297mm)
 */
export default function Chapter03BookletPage({ onBack }) {
  const [zoom, setZoom] = useState(100);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 10, 130));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 10, 60));
  };

  const handleZoomReset = () => {
    setZoom(100);
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToPage = (pageNum) => {
    const el = document.getElementById(`ch03-page-${pageNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.location.hash = '#overview';
    }
  };

  return (
    <div className="ch03-booklet-viewport">
      {/* Sticky Screen-only Toolbar */}
      <nav className="ch03-toolbar-sticky screen-only-controls" aria-label="Booklet Controls">
        <div className="toolbar-left">
          <button
            type="button"
            className="btn-tool"
            onClick={handleBack}
            title="Return to Main Menu"
          >
            ← Back / العودة
          </button>
          <div className="doc-title-pill">
            <span className="badge-format">A4 Portrait</span>
            <span>Chapter 3: The Three Tiers Booklet</span>
          </div>
        </div>

        <div className="toolbar-center">
          <div className="page-jumpers">
            <button type="button" className="btn-jump" onClick={() => scrollToPage(1)}>
              Page 1: Architecture
            </button>
            <button type="button" className="btn-jump" onClick={() => scrollToPage(2)}>
              Page 2: 8-Step Flow
            </button>
            <button type="button" className="btn-jump" onClick={() => scrollToPage(3)}>
              Page 3: Exam Lab
            </button>
          </div>
        </div>

        <div className="toolbar-right">
          <button
            type="button"
            className="btn-tool"
            onClick={handleZoomOut}
            title="Zoom Out"
            disabled={zoom <= 60}
          >
            −
          </button>
          <span className="zoom-indicator" onClick={handleZoomReset} title="Click to Reset Zoom">
            {zoom}%
          </span>
          <button
            type="button"
            className="btn-tool"
            onClick={handleZoomIn}
            title="Zoom In"
            disabled={zoom >= 130}
          >
            +
          </button>
          <button
            type="button"
            className="btn-tool btn-primary"
            onClick={handlePrint}
            title="Print Booklet (A4 Portrait)"
          >
            🖨️ Print Booklet (3 Pages A4)
          </button>
        </div>
      </nav>

      {/* Scalable Container for the 3 Pages */}
      <div
        className="ch03-pages-container"
        style={{
          transform: zoom !== 100 ? `scale(${zoom / 100})` : 'none',
        }}
      >
        <Page1UnderstandingTiers />
        <Page2CooperationFlow />
        <Page3ExamPrepAndPractice />
      </div>
    </div>
  );
}
