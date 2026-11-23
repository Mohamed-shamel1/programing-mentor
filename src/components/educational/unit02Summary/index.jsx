import React, { useState, useEffect } from 'react';
import Icon from '../../ui/Icon.jsx';
import SheetUnit02Cybersecurity from './SheetUnit02Cybersecurity.jsx';
import './styles/unit02Summary.css';

/**
 * Unit02MasterSummaryLandscapeModular
 * Master Revision Container for Unit 2: Cybersecurity (A4 Landscape Single Sheet)
 * Decoupled screen zoom scaling from physical A4 print engine.
 */
export default function Unit02MasterSummaryLandscapeModular({
  onBack,
  onGoToAssessments = null,
  returnToAssessmentsActive = false,
}) {
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    document.body.classList.add('unit02-landscape-active');

    // Dynamic @page style override to guarantee A4 Landscape in browser print dialog
    const styleId = 'unit02-summary-print-page-override';
    let styleEl = document.getElementById(styleId);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      @page {
        size: A4 landscape;
        margin: 0mm;
      }
      @page landscape-sheet {
        size: A4 landscape;
        margin: 0mm;
      }
    `;

    return () => {
      document.body.classList.remove('unit02-landscape-active');
      const el = document.getElementById(styleId);
      if (el) el.remove();
    };
  }, []);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(1.4, Number((prev + 0.1).toFixed(1))));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(0.7, Number((prev - 0.1).toFixed(1))));
  const handleZoomReset = () => setZoomLevel(1);

  return (
    <div className="unit02-summary-page">
      {/* Top Screen-Only Navigation & Control Bar */}
      <div
        className="screen-only-controls"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: '#0f172a',
          borderBottom: '1px solid #1e293b',
          padding: '8px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          color: '#ffffff',
          boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
        }}
      >
        {/* Left: Back button & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              style={{
                backgroundColor: '#1e293b',
                color: '#ffffff',
                border: '1px solid #334155',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: "'Outfit', 'Cairo', sans-serif",
              }}
            >
              <Icon name="arrow_back" size={16} />
              <span>{returnToAssessmentsActive ? 'العودة للسؤال (Back)' : 'Back / العودة'}</span>
            </button>
          )}

          {onGoToAssessments && (
            <button
              type="button"
              onClick={onGoToAssessments}
              style={{
                backgroundColor: returnToAssessmentsActive ? '#0284c7' : '#1e293b',
                color: '#ffffff',
                border: '1px solid ' + (returnToAssessmentsActive ? '#38bdf8' : '#334155'),
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: "'Outfit', 'Cairo', sans-serif",
                boxShadow: returnToAssessmentsActive ? '0 0 10px rgba(56, 189, 248, 0.4)' : 'none',
              }}
            >
              <Icon name="quiz" size={16} />
              <span>{returnToAssessmentsActive ? 'استئناف حل التقييمات ➔' : 'حل تقييمات الوزارة ➔'}</span>
            </button>
          )}

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  backgroundColor: '#059669',
                  color: '#ffffff',
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  letterSpacing: '0.5px',
                }}
              >
                A4 LANDSCAPE
              </span>
              <strong style={{ fontSize: '13.5px', letterSpacing: '-0.2px' }}>
                Unit 2: Cybersecurity — Final Master Revision
              </strong>
            </div>
            <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>
              Official curriculum & ministry assessment questions (Pages 30–47)
            </p>
          </div>
        </div>

        {/* Right: Zoom Controls & Direct Print Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Zoom Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#1e293b',
              borderRadius: '6px',
              border: '1px solid #334155',
              padding: '2px 4px',
            }}
          >
            <button
              type="button"
              onClick={handleZoomOut}
              title="Zoom Out"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                padding: '4px 8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Icon name="remove" size={16} />
            </button>
            <span
              onClick={handleZoomReset}
              title="Reset Zoom"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#e2e8f0',
                padding: '0 6px',
                cursor: 'pointer',
                minWidth: '42px',
                textAlign: 'center',
                userSelect: 'none',
              }}
            >
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              title="Zoom In"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                padding: '4px 8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Icon name="add" size={16} />
            </button>
          </div>

          {/* Direct Print Button */}
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              backgroundColor: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              padding: '7px 16px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(5, 150, 105, 0.4)',
            }}
          >
            <Icon name="print" size={16} />
            <span>Print Sheet (A4) / طباعة الورقة</span>
          </button>
        </div>
      </div>

      {/* Screen Zoom Viewport & Scaler */}
      <div className="unit02-zoom-viewport">
        <div
          className="unit02-zoom-scaler"
          style={{
            transform: `scale(${zoomLevel})`,
          }}
        >
          <SheetUnit02Cybersecurity />
        </div>
      </div>
    </div>
  );
}
