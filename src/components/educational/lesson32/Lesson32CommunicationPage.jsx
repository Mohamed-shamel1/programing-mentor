import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_32_META,
  LESSON_32_SECTIONS,
  LESSON_32_SUMMARY,
} from '../../../data/lesson32CommunicationData.js';
import {
  HttpVsHttpsDiagram,
  ApiJsonFlowDiagram,
  MasterCommunicationSummaryDiagram,
} from './Lesson32Diagrams.jsx';
import Lesson32QuickRevision from './Lesson32QuickRevision.jsx';
import Lesson32MinistryAssessments from './Lesson32MinistryAssessments.jsx';
import './styles/lesson32.css';

const SECTION_STEPS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'section-1', label: '1. Client & Server' },
  { id: 'section-2', label: '2. HTTP & HTTPS' },
  { id: 'section-3', label: '3. HTTP Methods' },
  { id: 'section-4', label: '4. Status Codes' },
  { id: 'section-5', label: '5. API & JSON' },
  { id: 'summary', label: 'Summary' },
  { id: 'quick-revision', label: 'Quick Revision (10)' },
  { id: 'ministry-assessments', label: 'Ministry Bank (16)' },
];

/**
 * Lesson32CommunicationPage
 * Complete integrated website page for Unit 03 — Lesson 3-2:
 * Web Application Communication Methods.
 * Follows the classic Cream & Navy digital textbook aesthetic and complete student flow.
 */
export default function Lesson32CommunicationPage({ onBackToToc }) {
  const [activeStepId, setActiveStepId] = useState('objectives');
  const [showArabic, setShowArabic] = useState(true);
  const [showPause1, setShowPause1] = useState(false);
  const [showPause2, setShowPause2] = useState(false);

  const { clientServer, httpHttps, httpMethods, statusCodes, apiJson } = LESSON_32_SECTIONS;

  const jumpToSection = (sectionId) => {
    setActiveStepId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l32-page-wrapper" data-testid="lesson32-page-root">
      {/* Sticky Section Stepper & Controls */}
      <div className="l32-sticky-stepper screen-only">
        <div className="l32-stepper-inner">
          <div className="l32-stepper-left">
            {onBackToToc && (
              <button
                type="button"
                className="l32-back-toc-btn"
                onClick={onBackToToc}
                data-testid="l32-back-toc-btn"
              >
                <Icon name="menu_book" size={15} />
                <span>Table of Contents</span>
              </button>
            )}
            <span className="l32-lesson-pill">Lesson 3-2</span>
          </div>

          <nav className="l32-stepper-nav" aria-label="Lesson 3-2 Sections">
            {SECTION_STEPS.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`l32-step-chip ${activeStepId === st.id ? 'active' : ''}`}
                onClick={() => jumpToSection(st.id)}
                data-testid={`l32-nav-${st.id}`}
              >
                {st.label}
              </button>
            ))}
          </nav>

          <div className="l32-stepper-tools">
            <button
              type="button"
              className={`l32-ar-toggle-btn ${showArabic ? 'active' : ''}`}
              onClick={() => setShowArabic((v) => !v)}
              data-testid="l32-arabic-toggle"
            >
              <Icon name="translate" size={15} />
              <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Digital Textbook Cream Paper Sheet */}
      <article className="l32-paper">
        {/* LESSON HERO HEADER */}
        <header className="l32-hero">
          <div>
            <div className="l32-breadcrumb-badges">
              <span className="l32-unit-badge">{LESSON_32_META.unitTitleEn}</span>
              <span className="l32-page-badge">
                Lesson {LESSON_32_META.lessonNumber} • Textbook {LESSON_32_META.textbookPageEn}
              </span>
            </div>

            <h1 className="l32-hero-title">{LESSON_32_META.titleEn}</h1>

            {showArabic && (
              <p className="l32-hero-title-ar" dir="rtl">
                الدرس {LESSON_32_META.lessonNumber}: {LESSON_32_META.titleAr} ({LESSON_32_META.textbookPageAr})
              </p>
            )}

            <p className="l32-hero-subtitle">{LESSON_32_META.subtitleEn}</p>

            <div className="l32-key-fact-box">
              <strong>Key Fact:</strong> {LESSON_32_META.keyFactEn}
              {showArabic && (
                <div className="l32-ar-note" dir="rtl" style={{ marginTop: '8px', background: '#ffffff' }}>
                  {LESSON_32_META.keyFactAr}
                </div>
              )}
            </div>
          </div>

          <figure className="l32-hero-figure">
            <img
              src={LESSON_32_META.heroImage}
              alt={LESSON_32_META.heroCaptionEn}
            />
            <figcaption className="l32-figure-caption">
              {LESSON_32_META.heroCaptionEn}
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px', color: '#1e3a8a' }}>
                  {LESSON_32_META.heroCaptionAr}
                </div>
              )}
            </figcaption>
          </figure>
        </header>

        {/* LEARNING OBJECTIVES & GUIDING QUESTION */}
        <section id="objectives" className="l32-objectives-grid" style={{ scrollMarginTop: '112px' }}>
          <div className="l32-card">
            <h2 className="l32-card-title">
              <Icon name="flag" size={20} color="#1e3a8a" />
              <span>Learning Objectives</span>
            </h2>
            <ul className="l32-objectives-list">
              {LESSON_32_META.learningObjectives.map((obj) => (
                <li key={obj.number}>
                  <span className="l32-obj-num">{obj.number}</span>
                  <div>
                    <strong>{obj.en}</strong>
                    {showArabic && (
                      <div className="l32-ar-note" dir="rtl">
                        {obj.ar}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="l32-guiding-card">
            <div>
              <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#93c5fd', fontWeight: 800 }}>
                Guiding Question
              </span>
              <p style={{ margin: '6px 0 0', fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.5 }}>
                {LESSON_32_META.guidingQuestionEn}
              </p>
              {showArabic && (
                <p dir="rtl" style={{ margin: '8px 0 0', fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', color: '#e0f2fe', textAlign: 'right' }}>
                  {LESSON_32_META.guidingQuestionAr}
                </p>
              )}
            </div>

            <div>
              <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#93c5fd', fontWeight: 800, display: 'block', marginBottom: '6px' }}>
                Key Concepts
              </span>
              <div className="l32-concepts-wrap">
                {LESSON_32_META.keyConcepts.map((kc, i) => (
                  <span key={i} className="l32-concept-pill">
                    {kc.term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 1: CLIENT AND SERVER
            =================================================================== */}
        <section id={clientServer.id} className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Section {clientServer.number}</span>
              {clientServer.titleEn}
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                {clientServer.titleAr}
              </span>
            )}
          </div>

          <p className="l32-lead-text">{clientServer.introEn}</p>
          {showArabic && (
            <div className="l32-ar-note" dir="rtl" style={{ marginBottom: '14px' }}>
              {clientServer.introAr}
            </div>
          )}

          {/* Client vs Server Cards */}
          <div className="l32-grid-2">
            {clientServer.coreRoles.map((role) => (
              <div
                key={role.id}
                className={`l32-role-card ${role.colorToken === 'cobalt' ? 'cobalt' : ''}`}
              >
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.1rem', color: '#0f172a' }}>
                    {role.titleEn} {showArabic ? `(${role.titleAr})` : ''}
                  </strong>
                  <span className="l32-role-badge">{role.badgeEn}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.5 }}>
                  <strong>Definition:</strong> {role.definitionEn}
                </p>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    {role.explanationAr}
                  </div>
                )}
                <div style={{ marginTop: '10px', fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                  Practical Examples:
                </div>
                <ul className="l32-bullet-list">
                  {role.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Request & Response Definitions */}
          <div className="l32-grid-2">
            {clientServer.cycleSteps.map((step, i) => (
              <div key={i} className="l32-card" style={{ padding: '14px 16px' }}>
                <strong style={{ fontSize: '0.96rem', color: i === 0 ? '#1d4ed8' : '#059669' }}>
                  {step.labelEn} {showArabic ? `— ${step.labelAr}` : ''}
                </strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
                  {step.descEn}
                </p>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    {step.descAr}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Original Textbook Diagrams for Section 1 */}
          <div className="l32-visual-grid">
            <figure className="l32-figure-box">
              <img
                src={clientServer.textbookDiagram.src}
                alt={clientServer.textbookDiagram.altEn}
              />
              <figcaption className="l32-figure-caption">
                <strong>{clientServer.textbookDiagram.captionEn}</strong>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                    {clientServer.textbookDiagram.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>

            <figure className="l32-figure-box">
              <img
                src={clientServer.multiClientVisual.src}
                alt={clientServer.multiClientVisual.altEn}
              />
              <figcaption className="l32-figure-caption">
                <strong>{clientServer.keyRuleEn}</strong> — {clientServer.multiClientVisual.captionEn}
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                    {clientServer.keyRuleAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </div>

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('objectives')}>
              ↑ Learning Objectives
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('section-2')}>
              Next: 2. HTTP &amp; HTTPS →
            </button>
          </div>
        </section>

        {/* ===================================================================
            SECTION 2: HTTP AND HTTPS
            =================================================================== */}
        <section id={httpHttps.id} className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Section {httpHttps.number}</span>
              {httpHttps.titleEn}
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                {httpHttps.titleAr}
              </span>
            )}
          </div>

          <p className="l32-lead-text">{httpHttps.introEn}</p>
          {showArabic && (
            <div className="l32-ar-note" dir="rtl" style={{ marginBottom: '14px' }}>
              {httpHttps.introAr}
            </div>
          )}

          {/* HTTP & HTTPS Protocol Cards */}
          <div className="l32-grid-2">
            {httpHttps.protocols.map((proto) => (
              <div
                key={proto.id}
                className={`l32-role-card ${proto.id === 'http' ? 'amber' : ''}`}
              >
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.02rem', color: '#0f172a' }}>{proto.nameEn}</strong>
                  <span className="l32-role-badge">{proto.urlPrefix}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.5 }}>
                  {proto.definitionEn}
                </p>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: proto.id === 'https' ? '#065f46' : '#92400e', marginTop: '4px' }}>
                  Security: {proto.securityLevel}
                </div>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    {proto.explanationAr}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* TLS Encryption Explanation */}
          <div className="l32-callout info">
            <strong style={{ color: '#1e3a8a' }}>{httpHttps.tlsNote.titleEn}:</strong>{' '}
            <span>{httpHttps.tlsNote.textEn}</span>
            {showArabic && (
              <div className="l32-ar-note" dir="rtl" style={{ background: '#ffffff' }}>
                <strong>{httpHttps.tlsNote.titleAr}:</strong> {httpHttps.tlsNote.textAr}
              </div>
            )}
          </div>

          {/* Textbook Pause & Think Question */}
          <div className="l32-callout">
            <strong style={{ color: '#92400e' }}>Pause &amp; Think (Textbook p. 63):</strong>{' '}
            <span>{httpHttps.pauseAndThink.questionEn}</span>
            <div>
              <button
                type="button"
                className="l32-callout-btn"
                onClick={() => setShowPause1((v) => !v)}
              >
                {showPause1 ? 'Hide Answer' : 'Check Answer'}
              </button>
            </div>
            {showPause1 && (
              <div style={{ marginTop: '8px', fontSize: '0.88rem', color: '#78350f' }}>
                <strong>Answer:</strong> {httpHttps.pauseAndThink.answerEn}
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl" style={{ background: '#ffffff' }}>
                    {httpHttps.pauseAndThink.answerAr}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* HTTP vs HTTPS Comparison Table + Textbook Illustration */}
          <div className="l32-visual-grid">
            <div className="l32-table-wrap" style={{ marginBottom: 0 }}>
              <table className="l32-table">
                <thead>
                  <tr>
                    <th>Comparison Point</th>
                    <th>HTTP (http://)</th>
                    <th>HTTPS (https://)</th>
                  </tr>
                </thead>
                <tbody>
                  {httpHttps.comparisonTable.map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <strong>{row.aspectEn}</strong>
                        {showArabic && (
                          <div dir="rtl" style={{ fontSize: '0.78rem', fontFamily: 'Cairo, sans-serif', color: '#64748b' }}>
                            {row.aspectAr}
                          </div>
                        )}
                      </td>
                      <td>{row.http}</td>
                      <td style={{ fontWeight: 600, color: '#065f46' }}>{row.https}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure className="l32-figure-box">
              <img
                src={httpHttps.textbookIllustration.src}
                alt={httpHttps.textbookIllustration.altEn}
              />
              <figcaption className="l32-figure-caption">
                {httpHttps.textbookIllustration.captionEn}
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '2px' }}>
                    {httpHttps.textbookIllustration.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </div>

          {/* Supporting Diagram: Plain HTTP vs TLS Encrypted HTTPS */}
          <HttpVsHttpsDiagram />

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('section-1')}>
              ← 1. Client &amp; Server
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('section-3')}>
              Next: 3. HTTP Methods →
            </button>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3: HTTP REQUESTS AND RESPONSES (HTTP METHODS)
            =================================================================== */}
        <section id={httpMethods.id} className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Section {httpMethods.number}</span>
              {httpMethods.titleEn}
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                {httpMethods.titleAr}
              </span>
            )}
          </div>

          <p className="l32-lead-text">{httpMethods.introEn}</p>
          {showArabic && (
            <div className="l32-ar-note" dir="rtl" style={{ marginBottom: '14px' }}>
              {httpMethods.introAr}
            </div>
          )}

          <div className="l32-grid-2">
            {httpMethods.methods.map((m) => (
              <div
                key={m.name}
                className={`l32-role-card ${m.name === 'POST' ? 'indigo' : ''}`}
              >
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.15rem', color: '#0f172a' }}>
                    {m.name} Method
                  </strong>
                  <span className="l32-role-badge">{m.purposeEn}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.5 }}>
                  <strong>Definition:</strong> {m.definitionEn}
                </p>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    <strong>{m.purposeAr}:</strong> {m.explanationAr}
                  </div>
                )}
                <div style={{ marginTop: '10px', fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                  Practical Examples:
                </div>
                <ul className="l32-bullet-list">
                  {m.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* GET vs POST Comparison Table */}
          <div className="l32-table-wrap">
            <table className="l32-table">
              <thead>
                <tr>
                  <th>Comparison Point</th>
                  <th>GET Method</th>
                  <th>POST Method</th>
                </tr>
              </thead>
              <tbody>
                {httpMethods.comparisonTable.map((row, i) => (
                  <tr key={i}>
                    <td>
                      <strong>{row.featureEn}</strong>
                      {showArabic && (
                        <div dir="rtl" style={{ fontSize: '0.78rem', fontFamily: 'Cairo, sans-serif', color: '#64748b' }}>
                          {row.featureAr}
                        </div>
                      )}
                    </td>
                    <td style={{ color: '#065f46', fontWeight: 600 }}>{row.get}</td>
                    <td style={{ color: '#3730a3', fontWeight: 600 }}>{row.post}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Request-Response Relationship */}
          <div className="l32-callout info">
            <strong>{httpMethods.goldenRuleEn}</strong> — {httpMethods.relationshipNoteEn}
            {showArabic && (
              <div className="l32-ar-note" dir="rtl" style={{ background: '#ffffff' }}>
                {httpMethods.relationshipNoteAr}
              </div>
            )}
          </div>

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('section-2')}>
              ← 2. HTTP &amp; HTTPS
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('section-4')}>
              Next: 4. Status Codes →
            </button>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: HTTP STATUS CODES
            =================================================================== */}
        <section id={statusCodes.id} className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Section {statusCodes.number}</span>
              {statusCodes.titleEn}
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                {statusCodes.titleAr}
              </span>
            )}
          </div>

          <p className="l32-lead-text">{statusCodes.introEn}</p>
          {showArabic && (
            <div className="l32-ar-note" dir="rtl" style={{ marginBottom: '14px' }}>
              {statusCodes.introAr}
            </div>
          )}

          {/* Visual Status Code Comparison Cards (200, 404, 500) */}
          <div className="l32-grid-3">
            {statusCodes.codes.map((sc) => (
              <div
                key={sc.code}
                className={`l32-role-card ${
                  sc.tone === 'warning' ? 'amber' : sc.tone === 'danger' ? 'danger' : ''
                }`}
              >
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', fontFamily: 'monospace' }}>
                    {sc.code}
                  </strong>
                  <span className="l32-role-badge">{sc.labelEn}</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>
                  {sc.meaningEn}
                </p>
                <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: '#334155', lineHeight: 1.5 }}>
                  <strong>Example:</strong> {sc.practicalExampleEn}
                </p>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>
                  Diagnosis: {sc.sideResponsible}
                </div>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    <strong>{sc.labelAr}:</strong> {sc.meaningAr}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Visual Comparison Table for Status Codes */}
          <div className="l32-table-wrap">
            <table className="l32-table">
              <thead>
                <tr>
                  <th>Status Code</th>
                  <th>Official Meaning</th>
                  <th>Responsible Side / Cause</th>
                  <th>Practical Example</th>
                </tr>
              </thead>
              <tbody>
                {statusCodes.codes.map((sc) => (
                  <tr key={sc.code}>
                    <td>
                      <strong style={{ fontFamily: 'monospace', fontSize: '1rem' }}>{sc.code}</strong> — {sc.labelEn}
                    </td>
                    <td>{sc.meaningEn}</td>
                    <td>{sc.sideResponsible}</td>
                    <td>{sc.practicalExampleEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pause & Think 404 Question */}
          <div className="l32-callout">
            <strong style={{ color: '#92400e' }}>Pause &amp; Think (Textbook p. 65):</strong>{' '}
            <span>{statusCodes.pauseAndThink.questionEn}</span>
            <div>
              <button
                type="button"
                className="l32-callout-btn"
                onClick={() => setShowPause2((v) => !v)}
              >
                {showPause2 ? 'Hide Answer' : 'Check Answer'}
              </button>
            </div>
            {showPause2 && (
              <div style={{ marginTop: '8px', fontSize: '0.88rem', color: '#78350f' }}>
                <strong>Answer:</strong> {statusCodes.pauseAndThink.answerEn}
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl" style={{ background: '#ffffff' }}>
                    {statusCodes.pauseAndThink.answerAr}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('section-3')}>
              ← 3. HTTP Methods
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('section-5')}>
              Next: 5. API &amp; JSON →
            </button>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5: API AND JSON
            =================================================================== */}
        <section id={apiJson.id} className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Section {apiJson.number}</span>
              {apiJson.titleEn}
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                {apiJson.titleAr}
              </span>
            )}
          </div>

          <div className="l32-visual-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* API Card */}
              <div className="l32-role-card indigo">
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.06rem', color: '#0f172a' }}>
                    {apiJson.apiSection.fullNameEn}
                  </strong>
                  <span className="l32-role-badge">Software Interface</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  <strong>Definition:</strong> {apiJson.apiSection.definitionEn}
                </p>
                <p style={{ margin: '0 0 6px', fontSize: '0.88rem', color: '#334155', lineHeight: 1.55 }}>
                  <strong>Why Software Uses APIs:</strong> {apiJson.apiSection.whyUsedEn}
                </p>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#1e3a8a', fontWeight: 600 }}>
                  {apiJson.apiSection.frontendBackendFlowEn}
                </p>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    <strong>{apiJson.apiSection.fullNameAr}:</strong> {apiJson.apiSection.explanationAr} — {apiJson.apiSection.frontendBackendFlowAr}
                  </div>
                )}
              </div>

              {/* JSON Card */}
              <div className="l32-role-card">
                <div className="l32-role-header">
                  <strong style={{ fontSize: '1.06rem', color: '#0f172a' }}>
                    {apiJson.jsonSection.fullNameEn}
                  </strong>
                  <span className="l32-role-badge">Data Format</span>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  <strong>Definition:</strong> {apiJson.jsonSection.definitionEn}
                </p>
                <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: '#065f46', fontWeight: 600 }}>
                  <strong>Why JSON Is Useful:</strong> {apiJson.jsonSection.whyUsefulEn}
                </p>
                <pre className="l32-code-block" aria-label="Sample JSON response">
                  {apiJson.jsonSection.sampleJson}
                </pre>
                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    <strong>{apiJson.jsonSection.fullNameAr}:</strong> {apiJson.jsonSection.whyUsefulAr}
                  </div>
                )}
              </div>
            </div>

            {/* Official Textbook API Illustration */}
            <figure className="l32-figure-box">
              <img
                src={apiJson.textbookIllustration.src}
                alt={apiJson.textbookIllustration.altEn}
              />
              <figcaption className="l32-figure-caption">
                <strong>{apiJson.apiSection.keyRuleEn}</strong> — {apiJson.textbookIllustration.captionEn}
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '4px' }}>
                    {apiJson.textbookIllustration.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </div>

          {/* Required API Communication Flow Diagram */}
          <ApiJsonFlowDiagram />

          {/* Clear Concept Differentiation Guide */}
          <h3 style={{ margin: '14px 0 8px', fontSize: '1.02rem', fontWeight: 800, color: '#0f172a' }}>
            Do Not Confuse These Concepts — Distinct Roles Reference
          </h3>
          <div className="l32-table-wrap">
            <table className="l32-table">
              <thead>
                <tr>
                  <th>Concept</th>
                  <th>Category</th>
                  <th>Specific Role in Web Communication</th>
                </tr>
              </thead>
              <tbody>
                {apiJson.differentiationGuide.map((item) => (
                  <tr key={item.concept}>
                    <td><strong>{item.concept}</strong></td>
                    <td><span style={{ fontWeight: 700, color: '#3730a3' }}>{item.category}</span></td>
                    <td>
                      {item.roleEn}
                      {showArabic && (
                        <div dir="rtl" style={{ fontSize: '0.8rem', fontFamily: 'Cairo, sans-serif', color: '#64748b' }}>
                          {item.roleAr}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('section-4')}>
              ← 4. Status Codes
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('summary')}>
              Next: Lesson Summary →
            </button>
          </div>
        </section>

        {/* ===================================================================
            LESSON SUMMARY
            =================================================================== */}
        <section id="summary" className="l32-section">
          <div className="l32-section-header">
            <h2 className="l32-section-heading-en">
              <span className="l32-section-num">Summary</span>
              Quick Concept Comparison &amp; Communication Flow
            </h2>
            {showArabic && (
              <span className="l32-section-heading-ar" dir="rtl">
                ملخص الدرس ومخطط التدفق الشامل
              </span>
            )}
          </div>

          <div className="l32-callout info" style={{ marginBottom: '16px' }}>
            <strong>Key Takeaway (Textbook p. 67):</strong> {LESSON_32_SUMMARY.takeawayEn}
            {showArabic && (
              <div className="l32-ar-note" dir="rtl" style={{ background: '#ffffff' }}>
                {LESSON_32_SUMMARY.takeawayAr}
              </div>
            )}
          </div>

          <div className="l32-table-wrap">
            <table className="l32-table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Side / Term A</th>
                  <th>Side / Term B</th>
                </tr>
              </thead>
              <tbody>
                {LESSON_32_SUMMARY.cards.map((c, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong>{c.title}</strong>
                      {showArabic && (
                        <div dir="rtl" style={{ fontSize: '0.78rem', fontFamily: 'Cairo, sans-serif', color: '#64748b' }}>
                          {c.titleAr}
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{c.leftLabel}:</strong> {c.leftText}
                    </td>
                    <td>
                      <strong>{c.rightLabel}:</strong> {c.rightText}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <MasterCommunicationSummaryDiagram />

          <div className="l32-section-nav-row">
            <button type="button" className="l32-jump-btn" onClick={() => jumpToSection('section-5')}>
              ← 5. API &amp; JSON
            </button>
            <button type="button" className="l32-jump-btn primary" onClick={() => jumpToSection('quick-revision')}>
              Next: Quick Revision (10 Questions) →
            </button>
          </div>
        </section>

        {/* ===================================================================
            QUICK REVISION (10 QUESTIONS: 5 MCQ + 5 ESSAY)
            =================================================================== */}
        <Lesson32QuickRevision showArabic={showArabic} />

        {/* ===================================================================
            OFFICIAL MINISTRY ASSESSMENTS (16 QUESTIONS ACROSS 4 GROUPS)
            =================================================================== */}
        <Lesson32MinistryAssessments showArabic={showArabic} />
      </article>
    </div>
  );
}
