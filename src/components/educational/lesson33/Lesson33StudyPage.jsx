import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_33_META,
  LESSON_33_SECTIONS,
  LESSON_33_SUMMARY,
} from '../../../data/lesson33FrontendData.js';
import Lesson33InteractiveDemo from './Lesson33InteractiveDemo.jsx';
import Lesson33BookletSheets from './booklet/Lesson33BookletSheets.jsx';
import './styles/lesson33.css';
import './booklet/styles/lesson33Booklet.css';

const SECTION_STEPS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'section-1', label: '1. HTML/CSS/JS' },
  { id: 'section-2', label: '2. Semantic HTML' },
  { id: 'section-3', label: '3. Responsive' },
  { id: 'section-4', label: '4. Frameworks' },
  { id: 'interactive-demo', label: '5. Live Lab' },
  { id: 'summary', label: 'Summary' },
];

/**
 * Lesson33StudyPage
 * Complete Study Lesson Page for Unit 03 — Lesson 3-3: Fundamentals of Frontend Technology.
 * Strictly separated from interactive exams: contains ONLY Lesson Explanation + Interactive Labs + Lesson Summary
 * + Print Lesson Booklet action + standalone links to Quick Revision and Official Ministry Assessments.
 */
export default function Lesson33StudyPage({
  onBackToToc,
  onOpenBooklet,
  onOpenQuickRevision,
  onOpenMinistryAssessments,
}) {
  const [activeStepId, setActiveStepId] = useState('objectives');
  const [showArabic, setShowArabic] = useState(true);

  // Small helper interactive state for Section 2, 3, and 4 compact demos
  const [selectedSemanticTag, setSelectedSemanticTag] = useState('<header>');
  const [responsiveView, setResponsiveView] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [selectedFwName, setSelectedFwName] = useState('React');

  const { htmlCssJs, semanticHtml, responsiveDesign, frameworks } = LESSON_33_SECTIONS;

  const jumpToSection = (sectionId) => {
    setActiveStepId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeSemanticObj =
    semanticHtml.elements.find((el) => el.tag === selectedSemanticTag) || semanticHtml.elements[0];

  const activeFwObj =
    frameworks.table.find((f) => f.name === selectedFwName) || frameworks.table[0];

  return (
    <div className="l33-page-wrapper" data-testid="lesson33-page-root">
      {/* Screen-Only Lesson Content */}
      <div className="l33-study-screen-only">
        {/* Top Stepper Ribbon */}
        <div className="l33-sticky-stepper screen-only">
          <div className="l33-stepper-inner">
            <div className="l33-stepper-left">
              {onBackToToc && (
                <button
                  type="button"
                  className="l33-back-toc-btn"
                  onClick={onBackToToc}
                  data-testid="l33-back-toc-btn"
                >
                  <Icon name="menu_book" size={15} />
                  <span>Table of Contents</span>
                </button>
              )}
              <span className="l33-lesson-pill">Lesson 3-3 • Frontend</span>
            </div>

            <nav className="l33-stepper-nav" aria-label="Lesson Sections">
              {SECTION_STEPS.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  className={`l33-step-chip ${activeStepId === step.id ? 'active' : ''}`}
                  onClick={() => jumpToSection(step.id)}
                >
                  {step.label}
                </button>
              ))}
            </nav>

            <div className="l33-stepper-tools">
              <button
                type="button"
                className={`l33-ar-toggle-btn ${showArabic ? 'active' : ''}`}
                onClick={() => setShowArabic((v) => !v)}
                data-testid="l33-toggle-arabic"
              >
                <Icon name="translate" size={14} />
                <span>{showArabic ? 'AR ON' : 'AR OFF'}</span>
              </button>

              <button
                type="button"
                className="l33-print-btn"
                onClick={() => window.print()}
                data-testid="l33-study-print-btn"
              >
                <Icon name="print" size={14} />
                <span>Print Booklet (A4)</span>
              </button>

              {onOpenBooklet && (
                <button
                  type="button"
                  className="l33-back-toc-btn"
                  onClick={onOpenBooklet}
                  data-testid="l33-open-booklet-btn"
                >
                  <Icon name="chrome_reader_mode" size={14} />
                  <span>Preview Booklet</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Cream Paper Study Sheet */}
        <article className="l33-paper">
          {/* Hero */}
          <header className="l33-hero">
            <div>
              <div className="l33-breadcrumb-badges">
                <span className="l33-unit-badge">{LESSON_33_META.unitTitleEn}</span>
                <span className="l33-page-badge">
                  Lesson {LESSON_33_META.code} • {LESSON_33_META.printedPagesEn}
                </span>
              </div>
              <h1 className="l33-hero-title">{LESSON_33_META.titleEn}</h1>
              {showArabic && (
                <div className="l33-hero-title-ar" dir="rtl">
                  الدرس 3-3: {LESSON_33_META.titleAr}
                </div>
              )}

              <div className="l33-keyfact-box">
                <div className="l33-keyfact-label">Key Fact • القاعدة الأساسية للدرس</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a' }}>
                  {LESSON_33_META.keyFactEn}
                </div>
                {showArabic && (
                  <div
                    dir="rtl"
                    style={{
                      fontFamily: 'Cairo, sans-serif',
                      fontSize: '0.86rem',
                      color: '#1e3a8a',
                      marginTop: '4px',
                    }}
                  >
                    {LESSON_33_META.keyFactAr}
                  </div>
                )}
              </div>

              <div className="l33-guiding-box">
                <strong>Guiding Question:</strong> {LESSON_33_META.guidingQuestionEn}
              </div>
            </div>

            <div className="l33-hero-img-card">
              <img
                src={LESSON_33_META.heroImage.src}
                alt={LESSON_33_META.heroImage.altEn}
              />
              <div className="l33-img-caption">
                {LESSON_33_META.heroImage.captionEn}
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '3px' }}>
                    {LESSON_33_META.heroImage.captionAr}
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Learning Objectives */}
          <section id="objectives" className="l33-objectives-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <strong style={{ fontSize: '1.05rem', color: '#0b152f' }}>
                Learning Objectives (أهداف الدرس الرسمية)
              </strong>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>
                Official Ministry Textbook • Pages 68–74
              </span>
            </div>

            <div className="l33-objectives-grid">
              {LESSON_33_META.objectives.map((obj, idx) => (
                <div key={obj.id} className="l33-obj-item">
                  <div className="l33-obj-num">{idx + 1}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0f172a' }}>
                      {obj.en}
                    </div>
                    {showArabic && (
                      <div
                        dir="rtl"
                        style={{
                          fontFamily: 'Cairo, sans-serif',
                          fontSize: '0.84rem',
                          color: '#1e3a8a',
                          marginTop: '3px',
                        }}
                      >
                        {obj.ar}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* =================================================================
              SECTION 1 — HTML, CSS AND JAVASCRIPT + BUILDING ANALOGY
             ================================================================= */}
          <section id={htmlCssJs.id} className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section {htmlCssJs.number}</span>
                {htmlCssJs.titleEn}
              </h2>
              {showArabic && (
                <span className="l33-section-heading-ar" dir="rtl">
                  {htmlCssJs.titleAr}
                </span>
              )}
            </div>

            <p className="l33-lead-text">{htmlCssJs.introEn}</p>
            {showArabic && (
              <div className="l33-ar-lead" dir="rtl">
                {htmlCssJs.introAr}
              </div>
            )}

            <div className="l33-cards-3">
              {htmlCssJs.technologies.map((tech) => (
                <div key={tech.id} className={`l33-concept-card ${tech.colorTheme}`}>
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">{tech.nameEn}</h3>
                    <span className="l33-card-badge">{tech.roleBadgeEn}</span>
                  </div>
                  <p className="l33-card-def-en">{tech.definitionEn}</p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {tech.definitionAr}
                    </div>
                  )}
                  <div className="l33-analogy-tag">
                    Building Analogy: <strong>{tech.analogyEn}</strong>
                    {showArabic && (
                      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                        تشبيه المبنى: {tech.analogyAr}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison Table + Official Textbook Visuals */}
            <div className="l33-visual-grid">
              <div className="l33-table-wrap" style={{ marginBottom: 0 }}>
                <table className="l33-table">
                  <thead>
                    <tr>
                      <th>Technology</th>
                      <th>Role in Building Web Page</th>
                      <th>Building Analogy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {htmlCssJs.comparisonTable.map((row) => (
                      <tr key={row.tech}>
                        <td><strong>{row.tech}</strong></td>
                        <td>
                          {row.roleEn}
                          {showArabic && (
                            <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.78rem', color: '#1e3a8a', marginTop: '2px' }}>
                              {row.roleAr}
                            </div>
                          )}
                        </td>
                        <td>
                          <strong>{row.analogyEn}</strong>
                          {showArabic && (
                            <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.78rem', color: '#475569' }}>
                              {row.analogyAr}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <figure className="l33-figure-box">
                  <img
                    src={htmlCssJs.rolesDiagramImage.src}
                    alt={htmlCssJs.rolesDiagramImage.altEn}
                  />
                  <figcaption className="l33-figure-caption">
                    {htmlCssJs.rolesDiagramImage.captionEn}
                    {showArabic && (
                      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                        {htmlCssJs.rolesDiagramImage.captionAr}
                      </div>
                    )}
                  </figcaption>
                </figure>

                <figure className="l33-figure-box">
                  <img
                    src={htmlCssJs.layersImage.src}
                    alt={htmlCssJs.layersImage.altEn}
                  />
                  <figcaption className="l33-figure-caption">
                    {htmlCssJs.layersImage.captionEn}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* =================================================================
              SECTION 2 — SEMANTIC HTML + ACCESSIBILITY vs SEO + INTERACTIVE STRUCTURE
             ================================================================= */}
          <section id={semanticHtml.id} className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section {semanticHtml.number}</span>
                {semanticHtml.titleEn}
              </h2>
              {showArabic && (
                <span className="l33-section-heading-ar" dir="rtl">
                  {semanticHtml.titleAr}
                </span>
              )}
            </div>

            <p className="l33-lead-text">{semanticHtml.definitionEn}</p>
            {showArabic && (
              <div className="l33-ar-lead" dir="rtl">
                {semanticHtml.definitionAr}
              </div>
            )}

            <div className="l33-cards-4">
              {semanticHtml.elements.map((el) => (
                <div
                  key={el.tag}
                  className="l33-concept-card"
                  style={{ borderTop: `4px solid ${el.color}` }}
                >
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en" style={{ color: el.color }}>
                      {el.tag}
                    </h3>
                    <span className="l33-card-badge">{el.locationEn}</span>
                  </div>
                  <p className="l33-card-def-en">{el.purposeEn}</p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {el.purposeAr}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Semantic HTML Structure Inspector */}
            <div className="l33-minidemo-box" data-testid="mini-demo-semantic">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                <strong style={{ fontSize: '0.94rem', color: '#0b152f' }}>
                  Interactive Inspector: Click any Semantic Tag to inspect its Page Zone
                </strong>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {semanticHtml.elements.map((el) => (
                    <button
                      key={el.tag}
                      type="button"
                      className={`l33-q-tab ${selectedSemanticTag === el.tag ? 'active' : ''}`}
                      onClick={() => setSelectedSemanticTag(el.tag)}
                    >
                      {el.tag}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', alignItems: 'center' }}>
                <div style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px', background: '#f8fafc' }}>
                  {semanticHtml.elements.map((el) => {
                    const active = el.tag === selectedSemanticTag;
                    return (
                      <div
                        key={el.tag}
                        onClick={() => setSelectedSemanticTag(el.tag)}
                        style={{
                          cursor: 'pointer',
                          padding: el.tag === '<main>' ? '16px 10px' : '7px 10px',
                          marginBottom: '6px',
                          borderRadius: '6px',
                          border: active ? `2px solid ${el.color}` : '1px dashed #94a3b8',
                          background: active ? '#ffffff' : '#f1f5f9',
                          fontWeight: active ? 800 : 600,
                          color: active ? el.color : '#475569',
                          fontSize: '0.84rem',
                        }}
                      >
                        {el.tag} — {el.locationEn}
                      </div>
                    );
                  })}
                </div>

                <div style={{ padding: '10px 14px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                  <div style={{ fontWeight: 900, fontSize: '1.05rem', color: activeSemanticObj.color }}>
                    {activeSemanticObj.tag}
                  </div>
                  <p style={{ margin: '6px 0', fontSize: '0.9rem', color: '#0f172a' }}>
                    {activeSemanticObj.purposeEn}
                  </p>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.86rem', color: '#1e3a8a' }}>
                      {activeSemanticObj.purposeAr}
                    </div>
                  )}
                  <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#b45309', fontWeight: 700 }}>
                    {semanticHtml.noteEn}
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits: Accessibility vs SEO */}
            <div className="l33-cards-2">
              {semanticHtml.benefits.map((b) => (
                <div key={b.id} className="l33-concept-card teal">
                  <h3 className="l33-card-title-en">{b.titleEn}</h3>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f766e' }}>
                    {b.subtitleEn}
                  </div>
                  <p className="l33-card-def-en">{b.bodyEn}</p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {b.bodyAr}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* =================================================================
              SECTION 3 — RESPONSIVE DESIGN & MOBILE-FIRST + DEVICE PREVIEW
             ================================================================= */}
          <section id={responsiveDesign.id} className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section {responsiveDesign.number}</span>
                {responsiveDesign.titleEn}
              </h2>
              {showArabic && (
                <span className="l33-section-heading-ar" dir="rtl">
                  {responsiveDesign.titleAr}
                </span>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <div className="l33-concept-card sky" style={{ marginBottom: '12px' }}>
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">Responsive Design Definition</h3>
                    <span className="l33-card-badge">Desktop • Tablet • Smartphone</span>
                  </div>
                  <p className="l33-card-def-en">
                    {responsiveDesign.definitionEn} {responsiveDesign.keyBenefitEn}
                  </p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {responsiveDesign.definitionAr} — {responsiveDesign.keyBenefitAr}
                    </div>
                  )}
                </div>

                <div className="l33-concept-card amber">
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">{responsiveDesign.mobileFirst.titleEn}</h3>
                    <span className="l33-card-badge">Small Screen First</span>
                  </div>
                  <p className="l33-card-def-en">
                    {responsiveDesign.mobileFirst.definitionEn}
                  </p>
                  <p className="l33-card-def-en" style={{ color: '#475569' }}>
                    <strong>Why it is used:</strong> {responsiveDesign.mobileFirst.whyUsedEn}
                  </p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {responsiveDesign.mobileFirst.definitionAr} ({responsiveDesign.mobileFirst.whyUsedAr})
                    </div>
                  )}
                </div>
              </div>

              <figure className="l33-figure-box">
                <img
                  src={responsiveDesign.devicesImage.src}
                  alt={responsiveDesign.devicesImage.altEn}
                />
                <figcaption className="l33-figure-caption">
                  {responsiveDesign.devicesImage.captionEn}
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                      {responsiveDesign.devicesImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            {/* Interactive Responsive Preview Toggle */}
            <div className="l33-minidemo-box" data-testid="mini-demo-responsive">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ fontSize: '0.94rem', color: '#0b152f' }}>
                  Interactive Responsive Preview: Switch Device Width
                </strong>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['desktop', 'tablet', 'mobile'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      className={`l33-q-tab ${responsiveView === mode ? 'active' : ''}`}
                      onClick={() => setResponsiveView(mode)}
                      data-testid={`resp-toggle-${mode}`}
                    >
                      {mode === 'desktop' && 'Desktop View (3 Cols)'}
                      {mode === 'tablet' && 'Tablet View (2 Cols)'}
                      {mode === 'mobile' && 'Mobile View (1 Col)'}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="l33-resp-stage"
                data-view-mode={responsiveView}
                style={{
                  maxWidth:
                    responsiveView === 'desktop'
                      ? '100%'
                      : responsiveView === 'tablet'
                        ? '520px'
                        : '280px',
                }}
              >
                <div style={{ background: '#1e3a8a', color: '#ffffff', padding: '6px 10px', borderRadius: '5px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '8px' }}>
                  &lt;header&gt; + &lt;nav&gt; Portal Header ({responsiveView.toUpperCase()})
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      responsiveView === 'desktop'
                        ? 'repeat(3, 1fr)'
                        : responsiveView === 'tablet'
                          ? 'repeat(2, 1fr)'
                          : '1fr',
                    gap: '8px',
                  }}
                >
                  <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px', fontSize: '0.8rem', fontWeight: 700 }}>
                    Card 1: Course Info
                  </div>
                  <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px', fontSize: '0.8rem', fontWeight: 700 }}>
                    Card 2: Live Video
                  </div>
                  <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px', fontSize: '0.8rem', fontWeight: 700 }}>
                    Card 3: Practice Lab
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================================
              SECTION 4 — FRAMEWORKS (REACT, VUE, NEXT.JS) + MINI PREVIEW
             ================================================================= */}
          <section id={frameworks.id} className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section {frameworks.number}</span>
                {frameworks.titleEn}
              </h2>
              {showArabic && (
                <span className="l33-section-heading-ar" dir="rtl">
                  {frameworks.titleAr}
                </span>
              )}
            </div>

            <p className="l33-lead-text">{frameworks.definitionEn}</p>
            {showArabic && (
              <div className="l33-ar-lead" dir="rtl">
                {frameworks.definitionAr}
              </div>
            )}

            <div className="l33-cards-4">
              {frameworks.benefits.map((b) => (
                <div key={b.titleEn} className="l33-concept-card indigo">
                  <h3 className="l33-card-title-en">{b.titleEn}</h3>
                  <p className="l33-card-def-en">{b.descEn}</p>
                  {showArabic && (
                    <div className="l33-card-ar-box" dir="rtl">
                      {b.titleAr}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="l33-visual-grid">
              <div className="l33-table-wrap" style={{ marginBottom: 0 }}>
                <table className="l33-table">
                  <thead>
                    <tr>
                      <th>Framework / Library</th>
                      <th>Official Textbook Characteristics</th>
                    </tr>
                  </thead>
                  <tbody>
                    {frameworks.table.map((fw) => (
                      <tr key={fw.name}>
                        <td>
                          <strong>{fw.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: '#475569' }}>{fw.developer}</div>
                        </td>
                        <td>
                          {fw.characteristicsEn}
                          {showArabic && (
                            <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.8rem', color: '#1e3a8a', marginTop: '3px' }}>
                              {fw.characteristicsAr}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <figure className="l33-figure-box">
                <img
                  src={frameworks.diagramImage.src}
                  alt={frameworks.diagramImage.altEn}
                />
                <figcaption className="l33-figure-caption">
                  {frameworks.diagramImage.captionEn}
                </figcaption>
              </figure>
            </div>

            {/* Compact Framework Explorer */}
            <div className="l33-minidemo-box" data-testid="mini-demo-frameworks">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                <strong style={{ fontSize: '0.92rem' }}>
                  Framework Focus Switcher (مقارنة سريعة):
                </strong>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {frameworks.table.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      className={`l33-q-tab ${selectedFwName === f.name ? 'active' : ''}`}
                      onClick={() => setSelectedFwName(f.name)}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px' }}>
                <strong>{activeFwObj.name}</strong> — <span style={{ color: '#0369a1', fontWeight: 700 }}>{activeFwObj.examFocusEn}</span>
              </div>
            </div>
          </section>

          {/* =================================================================
              SECTION 5 — INTERACTIVE PRACTICAL DEMONSTRATION (STUDENT REGISTRATION)
             ================================================================= */}
          <Lesson33InteractiveDemo showArabic={showArabic} />

          {/* =================================================================
              LESSON SUMMARY + INDEPENDENT LINKS TO PRINT, REVISION & ASSESSMENTS
             ================================================================= */}
          <section id="summary" className="l33-section" style={{ borderBottom: 'none', paddingBottom: 0 }}>
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Lesson Summary</span>
                Core Exam Rules &amp; Final Recap
              </h2>
              {showArabic && (
                <span className="l33-section-heading-ar" dir="rtl">
                  الملخص المركز وقواعد الامتحان النهائية
                </span>
              )}
            </div>

            <div className="l33-cards-3">
              {LESSON_33_SUMMARY.rules.map((r) => (
                <div key={r.keyEn} className="l33-concept-card" style={{ padding: '11px 13px' }}>
                  <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.94rem' }}>
                    {r.keyEn} = <span style={{ color: '#1e40af' }}>{r.meaningEn}</span>
                  </div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.82rem', color: '#475569' }}>
                      {r.meaningAr}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="l33-table-wrap">
              <table className="l33-table">
                <thead>
                  <tr>
                    <th style={{ width: '25%' }}>Key Comparison</th>
                    <th>Exam Distinction Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {LESSON_33_SUMMARY.examDifferences.map((d) => (
                    <tr key={d.pairEn}>
                      <td><strong>{d.pairEn}</strong></td>
                      <td>
                        {d.diffEn}
                        {showArabic && (
                          <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.8rem', color: '#1e3a8a', marginTop: '2px' }}>
                            {d.diffAr}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Clean Transitions to Booklet, Quick Revision (10 Qs), & Ministry Assessments (40 Qs) */}
            <div className="l33-independent-links-banner" data-testid="l33-independent-links">
              <strong style={{ fontSize: '1.04rem', color: '#0b152f' }}>
                Next Classroom Steps — Printable Booklet &amp; Independent Assessments
              </strong>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.86rem', color: '#475569', marginTop: '2px' }}>
                  الأسئلة مفصولة تمامًا عن صفحة الشرح — انتقل من هنا لطباعة الملزمة أو حل أسئلة المراجعة والوزارة:
                </div>
              )}

              <div className="l33-independent-cards-grid">
                {onOpenBooklet && (
                  <button
                    type="button"
                    className="l33-ind-card"
                    onClick={onOpenBooklet}
                    data-testid="l33-card-open-booklet"
                  >
                    <div style={{ fontWeight: 900, color: '#0f766e', marginBottom: '4px' }}>
                      📄 Printable A4 Booklet (3 Pages)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                      Preview and print the 3-page Cream/Navy A4 Portrait summary booklet.
                    </div>
                  </button>
                )}

                {onOpenQuickRevision && (
                  <button
                    type="button"
                    className="l33-ind-card"
                    onClick={onOpenQuickRevision}
                    data-testid="l33-card-open-qr"
                  >
                    <div style={{ fontWeight: 900, color: '#b45309', marginBottom: '4px' }}>
                      ⚡ Quick Revision (10 Questions)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                      5 MCQ + 5 Essay covering all 4 sections with interactive scoring.
                    </div>
                  </button>
                )}

                {onOpenMinistryAssessments && (
                  <button
                    type="button"
                    className="l33-ind-card"
                    onClick={onOpenMinistryAssessments}
                    data-testid="l33-card-open-ministry"
                  >
                    <div style={{ fontWeight: 900, color: '#1e3a8a', marginBottom: '4px' }}>
                      🏛️ Ministry Assessments (40 Official Qs)
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                      First Period, Second Period &amp; Third Period (Models A, B, C) + Teacher Mode.
                    </div>
                  </button>
                )}
              </div>
            </div>
          </section>
        </article>
      </div>

      {/* Print-Only Embedded 3-Page A4 Booklet (Revealed cleanly by @media print) */}
      <div className="l33-print-booklet-embedded" aria-hidden="true">
        <Lesson33BookletSheets />
      </div>
    </div>
  );
}
