import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';

/**
 * Lesson42InteractiveDemo
 * Live CRAP Principles & Wireframe Sandbox for Lesson 4-2:
 *  Mode 1: Interactive CRAP Switchboard (toggle Contrast, Repetition, Alignment, Proximity + RTL Arabic Mode!)
 *  Mode 2: Wireframe Blueprint vs Finished Visual Design Comparison
 */
export default function Lesson42InteractiveDemo({ showArabic = true }) {
  const [labTab, setLabTab] = useState('crap'); // 'crap' | 'wireframe'
  const [contrastOn, setContrastOn] = useState(true);
  const [repetitionOn, setRepetitionOn] = useState(true);
  const [alignmentOn, setAlignmentOn] = useState(true);
  const [proximityOn, setProximityOn] = useState(true);
  const [arabicMode, setArabicMode] = useState(false);
  const [wireframeOnly, setWireframeOnly] = useState(true);

  const activeCount = [contrastOn, repetitionOn, alignmentOn, proximityOn].filter(Boolean).length;

  const products = arabicMode
    ? [
        { name: 'سماعة لاسلكية برو', price: '1,250 ج.م', tag: 'الأكثر مبيعًا' },
        { name: 'ساعة ذكية سبورت', price: '2,100 ج.م', tag: 'جديد' },
        { name: 'شاحن سريع 65W', price: '680 ج.م', tag: 'عرض خاص' },
      ]
    : [
        { name: 'Wireless Headphones Pro', price: '$49', tag: 'Best Seller' },
        { name: 'Smart Watch Sport', price: '$89', tag: 'New' },
        { name: 'Fast Charger 65W', price: '$25', tag: 'Sale' },
      ];

  return (
    <section id="interactive-demo" className="l33-section" data-testid="l42-interactive-demo">
      <div className="l33-section-header">
        <h2 className="l33-section-heading-en">
          <span className="l33-section-num">Section 4</span>
          Live CRAP Principles &amp; Wireframe Sandbox
        </h2>
        {showArabic && (
          <div className="l33-section-heading-ar">
            المختبر التفاعلي: تجربة مبادئ CRAP والمحاذاة العربية (RTL) والـ Wireframe
          </div>
        )}
      </div>

      <div className="l33-demo-shell">
        <div className="l33-demo-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.92rem' }}>
            <Icon name="design_services" size={18} />
            <span>UX &amp; Information Design Lab</span>
          </div>
          <div className="l33-demo-stage-tabs">
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'crap' ? 'active' : ''}`}
              onClick={() => setLabTab('crap')}
            >
              1. Live CRAP Switchboard
            </button>
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'wireframe' ? 'active' : ''}`}
              onClick={() => setLabTab('wireframe')}
            >
              2. Wireframe vs Visual Design
            </button>
          </div>
        </div>

        <div className="l41-lab-body">
          {labTab === 'crap' ? (
            <div>
              {/* Toggle Controls */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '14px' }}>
                <button
                  type="button"
                  className={`l41-scenario-pill ${contrastOn ? 'active' : ''}`}
                  onClick={() => setContrastOn((v) => !v)}
                >
                  {contrastOn ? '✓' : '✕'} C: Contrast
                </button>
                <button
                  type="button"
                  className={`l41-scenario-pill ${repetitionOn ? 'active' : ''}`}
                  onClick={() => setRepetitionOn((v) => !v)}
                >
                  {repetitionOn ? '✓' : '✕'} R: Repetition
                </button>
                <button
                  type="button"
                  className={`l41-scenario-pill ${alignmentOn ? 'active' : ''}`}
                  onClick={() => setAlignmentOn((v) => !v)}
                >
                  {alignmentOn ? '✓' : '✕'} A: Alignment
                </button>
                <button
                  type="button"
                  className={`l41-scenario-pill ${proximityOn ? 'active' : ''}`}
                  onClick={() => setProximityOn((v) => !v)}
                >
                  {proximityOn ? '✓' : '✕'} P: Proximity
                </button>

                <button
                  type="button"
                  className="l33-ar-toggle-btn active"
                  onClick={() => setArabicMode((v) => !v)}
                  style={{ marginLeft: 'auto', background: arabicMode ? '#0f766e' : '#1e3a8a', borderColor: '#334155' }}
                >
                  <Icon name="translate" size={14} />
                  <span>{arabicMode ? 'Interface: Arabic (RTL)' : 'Interface: English (LTR)'}</span>
                </button>
              </div>

              {/* Live Preview Box */}
              <div
                dir={arabicMode ? 'rtl' : 'ltr'}
                style={{
                  background: '#ffffff',
                  border: '2px solid #cbd5e1',
                  borderRadius: '12px',
                  padding: '20px',
                  textAlign: alignmentOn ? (arabicMode ? 'right' : 'left') : 'center',
                  fontFamily: arabicMode ? "'Cairo', sans-serif" : "'Outfit', sans-serif",
                }}
              >
                <div
                  style={{
                    fontSize: contrastOn ? '1.35rem' : '0.92rem',
                    fontWeight: contrastOn ? 900 : 400,
                    color: contrastOn ? '#0b152f' : '#64748b',
                    marginBottom: proximityOn ? '14px' : '2px',
                    paddingLeft: !alignmentOn ? '28px' : 0,
                  }}
                >
                  {arabicMode ? 'متجر الإلكترونيات الذكية — العروض المميزة' : 'Smart Tech Store — Featured Deals'}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: proximityOn ? '14px' : '2px',
                  }}
                >
                  {products.map((p, i) => (
                    <div
                      key={p.name}
                      style={{
                        border: repetitionOn ? '1.5px solid #cbd5e1' : i === 1 ? '2px dashed #f59e0b' : '1px dotted #94a3b8',
                        borderRadius: repetitionOn ? '10px' : i === 0 ? '0px' : '22px',
                        padding: proximityOn ? '12px' : '4px',
                        background: repetitionOn ? '#f8fafc' : i === 1 ? '#fef9c3' : '#f1f5f9',
                        textAlign: alignmentOn ? (arabicMode ? 'right' : 'left') : i === 1 ? 'center' : arabicMode ? 'left' : 'right',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-block',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '999px',
                          background: repetitionOn ? '#dbeafe' : i === 1 ? '#fde68a' : '#e2e8f0',
                          color: repetitionOn ? '#1e40af' : '#334155',
                          marginBottom: proximityOn ? '6px' : '14px',
                        }}
                      >
                        {p.tag}
                      </div>
                      <div
                        style={{
                          fontSize: contrastOn ? '1rem' : '0.86rem',
                          fontWeight: contrastOn ? 800 : 400,
                          fontStyle: !repetitionOn && i === 1 ? 'italic' : 'normal',
                          color: contrastOn ? '#0f172a' : '#64748b',
                          marginBottom: proximityOn ? '3px' : '16px',
                        }}
                      >
                        {p.name}
                      </div>
                      <div
                        style={{
                          fontSize: contrastOn ? '1.05rem' : '0.85rem',
                          fontWeight: contrastOn ? 900 : 400,
                          color: contrastOn ? '#0f766e' : '#64748b',
                          marginBottom: proximityOn ? '10px' : '2px',
                        }}
                      >
                        {p.price}
                      </div>
                      <button
                        type="button"
                        style={{
                          padding: contrastOn ? '7px 14px' : '4px 8px',
                          borderRadius: repetitionOn ? '7px' : '0px',
                          border: contrastOn ? 'none' : '1px solid #cbd5e1',
                          background: contrastOn ? '#0284c7' : '#e2e8f0',
                          color: contrastOn ? '#ffffff' : '#64748b',
                          fontWeight: contrastOn ? 800 : 400,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {arabicMode ? 'اشترِ الآن' : 'Buy Now'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: '12px',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: activeCount === 4 ? '#ecfdf5' : '#fffbeb',
                  border: activeCount === 4 ? '1px solid #10b981' : '1px solid #f59e0b',
                  fontSize: '0.86rem',
                  color: '#0f172a',
                }}
              >
                <strong>Active CRAP Principles: {activeCount}/4</strong> —{' '}
                {activeCount === 4
                  ? 'All four principles active! Headings & buttons stand out (C), cards match (R), baseline follows language direction (A), and each product’s details stay grouped (P).'
                  : 'Notice how turning off even one CRAP principle makes the page harder to scan and confuses visual hierarchy!'}
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`l41-scenario-pill ${wireframeOnly ? 'active' : ''}`}
                  onClick={() => setWireframeOnly(true)}
                >
                  Step 1: Wireframe Blueprint (No Colors / Decoration)
                </button>
                <button
                  type="button"
                  className={`l41-scenario-pill ${!wireframeOnly ? 'active' : ''}`}
                  onClick={() => setWireframeOnly(false)}
                >
                  Step 2: Visual Design (Colors, Fonts &amp; CRAP Applied)
                </button>
              </div>

              <div
                style={{
                  background: wireframeOnly ? '#f1f5f9' : '#ffffff',
                  border: wireframeOnly ? '2px dashed #64748b' : '2px solid #0b152f',
                  borderRadius: '12px',
                  padding: '16px',
                  filter: wireframeOnly ? 'grayscale(100%)' : 'none',
                }}
              >
                <div
                  style={{
                    background: wireframeOnly ? '#cbd5e1' : '#0b152f',
                    color: wireframeOnly ? '#1e293b' : '#ffffff',
                    padding: '10px 14px',
                    borderRadius: '6px',
                    fontWeight: 800,
                    marginBottom: '8px',
                  }}
                >
                  {wireframeOnly ? '[ HEADER: Clinic Logo / Site Name ]' : '🏥 City Community Clinic'}
                </div>
                <div
                  style={{
                    background: wireframeOnly ? '#94a3b8' : '#1e3a8a',
                    color: '#ffffff',
                    padding: '7px 14px',
                    borderRadius: '6px',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    marginBottom: '10px',
                  }}
                >
                  {wireframeOnly ? '[ NAVIGATION: Hours | Services | Directions | Contact ]' : 'Opening Hours   •   Services   •   Directions   •   Book Visit'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px', marginBottom: '10px' }}>
                  <div
                    style={{
                      background: wireframeOnly ? '#e2e8f0' : '#eff6ff',
                      border: wireframeOnly ? '1px solid #94a3b8' : '1px solid #93c5fd',
                      padding: '14px',
                      borderRadius: '6px',
                    }}
                  >
                    <div style={{ fontWeight: 800, marginBottom: '6px' }}>
                      {wireframeOnly ? '[ MAIN CONTENT — Priority #1: Opening Hours & Services ]' : 'Opening Hours: Daily 8:00 AM – 8:00 PM'}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#334155' }}>
                      {wireframeOnly
                        ? 'Placeholder lines showing placement and priority before choosing colors or fonts.'
                        : 'Walk-in care, family medicine, lab tests, and wheelchair-accessible entrance on Main St.'}
                    </div>
                  </div>
                  <div
                    style={{
                      background: wireframeOnly ? '#e2e8f0' : '#f0fdf4',
                      border: wireframeOnly ? '1px solid #94a3b8' : '1px solid #86efac',
                      padding: '14px',
                      borderRadius: '6px',
                    }}
                  >
                    <div style={{ fontWeight: 800, marginBottom: '4px' }}>
                      {wireframeOnly ? '[ SIDEBAR: Quick Map & Phone ]' : '📍 Emergency Hotline'}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#334155' }}>
                      {wireframeOnly ? 'Related links & directions box' : 'Call 123-4567 • Free Parking'}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    background: wireframeOnly ? '#cbd5e1' : '#f8fafc',
                    border: '1px solid #cbd5e1',
                    padding: '8px 14px',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    color: '#475569',
                    textAlign: 'center',
                  }}
                >
                  {wireframeOnly ? '[ FOOTER: Copyright, Contact Info, Accessibility Links ]' : '© 2026 City Community Clinic • Accessible Web Design'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
