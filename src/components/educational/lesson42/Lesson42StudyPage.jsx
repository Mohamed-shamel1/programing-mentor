import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_42_META,
  LESSON_42_SECTIONS,
  LESSON_42_SUMMARY,
} from '../../../data/lesson42UxData.js';
import Lesson42InteractiveDemo from './Lesson42InteractiveDemo.jsx';
import Lesson42BookletSheets from './booklet/Lesson42BookletSheets.jsx';
import '../lesson33/styles/lesson33.css';
import '../lesson33/booklet/styles/lesson33Booklet.css';
import '../lesson41/styles/lesson41.css';

const SECTION_STEPS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'section-1', label: '1. Persona & Wireframe' },
  { id: 'section-2', label: '2. CRAP Principles' },
  { id: 'section-3', label: '3. UCD & Accessibility' },
  { id: 'interactive-demo', label: '4. CRAP Lab' },
  { id: 'summary', label: 'Summary' },
];

/**
 * Lesson42StudyPage
 * Complete Study Lesson Page for Unit 04 — Lesson 4-2: Information Design and User Experience for Websites.
 */
export default function Lesson42StudyPage({
  onBackToToc,
  onOpenBooklet,
  onOpenQuickRevision,
  onOpenMinistryAssessments,
}) {
  const [activeStepId, setActiveStepId] = useState('objectives');
  const [showArabic, setShowArabic] = useState(true);
  const [showPauseAnswer, setShowPauseAnswer] = useState(false);

  const { personaAndWireframe, crapPrinciples, ucdSection } = LESSON_42_SECTIONS;

  const jumpToSection = (sectionId) => {
    setActiveStepId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l33-page-wrapper" data-testid="lesson42-page-root">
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
                  data-testid="l42-back-toc-btn"
                >
                  <Icon name="menu_book" size={15} />
                  <span>Table of Contents</span>
                </button>
              )}
              <span className="l33-lesson-pill">Lesson 4-2 • UX &amp; CRAP</span>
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
                data-testid="l42-toggle-arabic"
              >
                <Icon name="translate" size={15} />
                <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
              </button>
              {onOpenBooklet && (
                <button
                  type="button"
                  className="l33-print-btn"
                  onClick={onOpenBooklet}
                  data-testid="l42-open-booklet-btn"
                >
                  <Icon name="print" size={15} />
                  <span>A4 Booklet</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Academic Paper */}
        <article className="l33-paper">
          {/* 2-Column Hero Banner */}
          <header id="objectives" className="l33-hero">
            <div>
              <div className="l33-breadcrumb-badges">
                <span className="l33-unit-badge">{LESSON_42_META.unitTitleEn}</span>
                <span className="l33-page-badge">
                  Textbook {LESSON_42_META.printedPagesEn} • Ministry Bank {LESSON_42_META.assessmentPagesEn}
                </span>
              </div>

              <h1 className="l33-hero-title">
                Lesson {LESSON_42_META.code}: {LESSON_42_META.titleEn}
              </h1>
              {showArabic && (
                <div className="l33-hero-title-ar">
                  الدرس {LESSON_42_META.code}: {LESSON_42_META.titleAr}
                </div>
              )}

              <div className="l33-keyfact-box">
                <div className="l33-keyfact-label">📌 Key Fact</div>
                <div style={{ fontSize: '0.92rem', color: '#0f172a', lineHeight: 1.55 }}>
                  {LESSON_42_META.keyFactEn}
                </div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#1e3a8a', marginTop: '4px' }}>
                    {LESSON_42_META.keyFactAr}
                  </div>
                )}
              </div>

              <div className="l33-guiding-box">
                <div>❓ <strong>Guiding Question:</strong> {LESSON_42_META.guidingQuestionEn}</div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#713f12', marginTop: '4px' }}>
                    {LESSON_42_META.guidingQuestionAr}
                  </div>
                )}
              </div>

              <div className="l41-hero-actions">
                {onOpenBooklet && (
                  <button type="button" className="l41-cta-btn" onClick={onOpenBooklet}>
                    <Icon name="print" size={15} />
                    <span>Printable A4 Booklet (3 Pages)</span>
                  </button>
                )}
                {onOpenQuickRevision && (
                  <button
                    type="button"
                    className="l41-cta-btn amber"
                    onClick={onOpenQuickRevision}
                    data-testid="l42-goto-quick-revision"
                  >
                    <Icon name="bolt" size={15} />
                    <span>Quick Revision (10 Qs)</span>
                  </button>
                )}
                {onOpenMinistryAssessments && (
                  <button
                    type="button"
                    className="l41-cta-btn teal"
                    onClick={onOpenMinistryAssessments}
                    data-testid="l42-goto-ministry"
                  >
                    <Icon name="verified" size={15} />
                    <span>Ministry Assessments (40 Qs)</span>
                  </button>
                )}
              </div>
            </div>

            <figure className="l33-hero-img-card" style={{ margin: 0 }}>
              <img src={LESSON_42_META.heroImage.src} alt={LESSON_42_META.heroImage.altEn} />
              <figcaption className="l33-img-caption">
                <div>{LESSON_42_META.heroImage.captionEn}</div>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                    {LESSON_42_META.heroImage.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </header>

          {/* Learning Objectives & Key Terms */}
          <div className="l33-objectives-card">
            <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.96rem' }}>
              🎯 Learning Objectives &amp; Key Terms
            </div>
            <div className="l33-objectives-grid">
              {LESSON_42_META.objectives.map((obj, idx) => (
                <div key={obj.id} className="l33-obj-item">
                  <span className="l33-obj-num">{idx + 1}</span>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', lineHeight: 1.45 }}>
                      {obj.en}
                    </div>
                    {showArabic && (
                      <div className="l41-sc-item-ar" style={{ color: '#1e3a8a' }}>{obj.ar}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="l41-terms-grid">
              {LESSON_42_META.keyTerms.map((kt) => (
                <div key={kt.term} className="l41-term-chip">
                  <div className="l41-term-head">
                    <span className="l41-term-name">{kt.term}</span>
                    {showArabic && <span className="l41-term-ar">{kt.termAr}</span>}
                  </div>
                  <div>{kt.defEn}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ==================== SECTION 1: PERSONA & WIREFRAME ==================== */}
          <section id="section-1" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 1</span>
                {personaAndWireframe.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{personaAndWireframe.titleAr}</div>
              )}
            </div>

            <p className="l33-lead-text">{personaAndWireframe.introEn}</p>
            {showArabic && <div className="l33-ar-lead">{personaAndWireframe.introAr}</div>}

            {/* Persona Card + Image */}
            <div className="l33-visual-grid">
              <div className="l33-concept-card indigo">
                <div className="l33-card-top">
                  <h3 className="l33-card-title-en">1. Persona (Who is the user?)</h3>
                  <span className="l33-card-badge">Target User Profile</span>
                </div>
                <p className="l33-card-def-en">{personaAndWireframe.personaDetails.definitionEn}</p>
                {showArabic && <div className="l33-card-ar-box">{personaAndWireframe.personaDetails.definitionAr}</div>}
                <p className="l33-card-def-en">
                  <strong>Why it helps:</strong> {personaAndWireframe.personaDetails.benefitEn}
                </p>
                <div className="l33-analogy-tag">
                  <strong>Example:</strong> {personaAndWireframe.personaDetails.exampleEn}
                  {showArabic && <div className="l41-sc-item-ar" style={{ color: '#7c2d12' }}>{personaAndWireframe.personaDetails.exampleAr}</div>}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#b91c1c', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '6px 10px' }}>
                  ⚠️ {personaAndWireframe.personaDetails.notIncludedTipEn}
                  {showArabic && <div className="l41-sc-item-ar" style={{ color: '#991b1b' }}>{personaAndWireframe.personaDetails.notIncludedTipAr}</div>}
                </div>
              </div>

              <figure className="l33-figure-box">
                <img src={personaAndWireframe.personaImage.src} alt={personaAndWireframe.personaImage.altEn} />
                <figcaption className="l33-figure-caption">
                  <div>{personaAndWireframe.personaImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {personaAndWireframe.personaImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            {/* Wireframe Card + Official Wireframe Example */}
            <div className="l33-visual-grid">
              <div className="l33-concept-card sky">
                <div className="l33-card-top">
                  <h3 className="l33-card-title-en">2. Wireframe (What goes where?)</h3>
                  <span className="l33-card-badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>Layout Blueprint</span>
                </div>
                <p className="l33-card-def-en">{personaAndWireframe.wireframeDetails.definitionEn}</p>
                {showArabic && <div className="l33-card-ar-box">{personaAndWireframe.wireframeDetails.definitionAr}</div>}
                <p className="l33-card-def-en">
                  <strong>Why before visual design?</strong> {personaAndWireframe.wireframeDetails.whyBeforeVisualEn}
                </p>
                {showArabic && <div className="l33-card-ar-box">{personaAndWireframe.wireframeDetails.whyBeforeVisualAr}</div>}

                {/* Pause & Think */}
                <div className="l41-pause-box" style={{ marginTop: '6px' }}>
                  <div style={{ fontWeight: 800, color: '#b45309', fontSize: '0.86rem', marginBottom: '4px' }}>
                    💡 Pause &amp; Think
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#1e293b', marginBottom: '6px' }}>
                    {personaAndWireframe.pauseAndThink.questionEn}
                  </div>
                  <button
                    type="button"
                    className="l41-pause-btn"
                    onClick={() => setShowPauseAnswer((v) => !v)}
                  >
                    {showPauseAnswer ? 'Hide Suggested Answer' : 'Show Suggested Answer'}
                  </button>
                  {showPauseAnswer && (
                    <div style={{ marginTop: '8px', fontSize: '0.84rem', color: '#0f172a' }}>
                      <div>{personaAndWireframe.pauseAndThink.answerEn}</div>
                      {showArabic && <div className="l41-sc-item-ar">{personaAndWireframe.pauseAndThink.answerAr}</div>}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <figure className="l33-figure-box">
                  <img src={personaAndWireframe.wireframeExampleImage.src} alt={personaAndWireframe.wireframeExampleImage.altEn} />
                  <figcaption className="l33-figure-caption">
                    <div>{personaAndWireframe.wireframeExampleImage.captionEn}</div>
                    {showArabic && (
                      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                        {personaAndWireframe.wireframeExampleImage.captionAr}
                      </div>
                    )}
                  </figcaption>
                </figure>
                <figure className="l33-figure-box">
                  <img src={personaAndWireframe.wireframeEvoImage.src} alt={personaAndWireframe.wireframeEvoImage.altEn} />
                  <figcaption className="l33-figure-caption">
                    <div>{personaAndWireframe.wireframeEvoImage.captionEn}</div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* ==================== SECTION 2: CRAP PRINCIPLES ==================== */}
          <section id="section-2" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 2</span>
                {crapPrinciples.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{crapPrinciples.titleAr}</div>
              )}
            </div>

            <p className="l33-lead-text">{crapPrinciples.introEn}</p>
            {showArabic && <div className="l33-ar-lead">{crapPrinciples.introAr}</div>}

            <figure className="l33-figure-box" style={{ marginBottom: '18px' }}>
              <img
                src={crapPrinciples.diagramImage.src}
                alt={crapPrinciples.diagramImage.altEn}
                style={{ maxHeight: '360px' }}
              />
              <figcaption className="l33-figure-caption">
                <div>{crapPrinciples.diagramImage.captionEn}</div>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                    {crapPrinciples.diagramImage.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>

            <div className="l33-cards-2">
              {crapPrinciples.principles.map((p) => (
                <div key={p.id} className={`l33-concept-card ${p.colorTheme}`}>
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">
                      ({p.letter}) {p.nameEn}
                    </h3>
                    <span className="l33-card-badge">
                      {p.verbEn} {showArabic ? `• ${p.verbAr}` : ''}
                    </span>
                  </div>
                  <p className="l33-card-def-en"><strong>Purpose:</strong> {p.purposeEn}</p>
                  {showArabic && <div className="l33-card-ar-box">{p.purposeAr}</div>}
                  <ul style={{ margin: '4px 0 0', paddingLeft: '18px', fontSize: '0.85rem', color: '#334155', lineHeight: 1.5 }}>
                    {p.techniquesEn.map((t, i) => (
                      <li key={i} style={{ marginBottom: '4px' }}>
                        <div>{t}</div>
                        {showArabic && p.techniquesAr[i] && (
                          <div className="l41-sc-item-ar">{p.techniquesAr[i]}</div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ==================== SECTION 3: UCD, USABILITY & ACCESSIBILITY ==================== */}
          <section id="section-3" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 3</span>
                {ucdSection.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{ucdSection.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{ucdSection.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{ucdSection.introAr}</div>}
              </div>
              <figure className="l33-figure-box">
                <img src={ucdSection.loopImage.src} alt={ucdSection.loopImage.altEn} />
                <figcaption className="l33-figure-caption">
                  <div>{ucdSection.loopImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {ucdSection.loopImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l33-cards-3">
              {ucdSection.pillars.map((pl, idx) => (
                <div key={idx} className={`l33-concept-card ${idx === 0 ? 'indigo' : idx === 1 ? 'sky' : 'teal'}`}>
                  <h3 className="l33-card-title-en">{pl.titleEn}</h3>
                  <p className="l33-card-def-en">{pl.detailEn}</p>
                  {showArabic && <div className="l33-card-ar-box">{pl.detailAr}</div>}
                </div>
              ))}
            </div>

            {/* Worked Example */}
            <div className="l41-worked-box">
              <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.98rem', marginBottom: '10px' }}>
                ✎ Textbook Worked Example &amp; Solution
              </div>
              <div style={{ fontWeight: 700, color: '#334155', fontSize: '0.88rem', marginBottom: '8px' }}>
                {ucdSection.workedExample.part1TitleEn}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px' }}>
                {ucdSection.workedExample.part1Items.map((it) => (
                  <div key={it.letter} className="l41-worked-row">
                    <div style={{ flex: 1, fontSize: '0.88rem' }}>
                      <strong>{it.letter}.</strong> {it.statementEn}
                      <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '2px' }}>
                        → {it.reasonEn}
                        {showArabic && <span dir="rtl"> — {it.reasonAr}</span>}
                      </div>
                    </div>
                    <span className={`l41-mark-pill ${it.isTrue ? 'true' : 'false'}`}>
                      {it.mark} {it.isTrue ? 'True' : 'False'}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ fontWeight: 700, color: '#334155', fontSize: '0.88rem', marginBottom: '8px' }}>
                {ucdSection.workedExample.part2TitleEn}
              </div>
              <div className="l33-cards-2" style={{ marginBottom: 0 }}>
                {ucdSection.workedExample.part2Items.map((it) => (
                  <div key={it.letter} className="l41-sc-item">
                    <div style={{ fontSize: '0.86rem', color: '#0f172a' }}>
                      <strong>{it.letter}.</strong> {it.promptEn}
                    </div>
                    <div style={{ fontWeight: 800, color: '#0369a1', fontSize: '0.85rem', marginTop: '4px' }}>
                      ✓ {it.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Think as an Engineer */}
            <div className="l41-engineer-box">
              <div style={{ fontWeight: 800, color: '#166534', fontSize: '0.94rem', marginBottom: '5px' }}>
                ⚙️ {ucdSection.engineerCase.titleEn}
              </div>
              <p className="l33-card-def-en" style={{ marginBottom: showArabic ? '6px' : 0 }}>
                {ucdSection.engineerCase.scenarioEn}
              </p>
              {showArabic && (
                <div className="l41-sc-item-ar" style={{ color: '#14532d' }}>
                  {ucdSection.engineerCase.scenarioAr}
                </div>
              )}
            </div>
          </section>

          {/* ==================== SECTION 4: INTERACTIVE LAB ==================== */}
          <Lesson42InteractiveDemo showArabic={showArabic} />

          {/* ==================== SUMMARY & PRACTICE CTA ==================== */}
          <section id="summary" className="l33-section" style={{ borderBottom: 'none', marginBottom: 0, paddingBottom: 0 }}>
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Summary</span>
                Lesson Summary &amp; High-Yield Exam Checklist
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">ملخص الدرس ونقاط الامتحان الذهبية</div>
              )}
            </div>

            <div className="l41-takeaway-banner">
              <div style={{ fontWeight: 800, color: '#fbbf24', fontSize: '0.9rem', marginBottom: '5px' }}>
                ⭐ Key Takeaway
              </div>
              <p style={{ margin: '0 0 6px 0', fontSize: '0.98rem', lineHeight: 1.55 }}>
                {LESSON_42_SUMMARY.takeawayEn}
              </p>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {LESSON_42_SUMMARY.takeawayAr}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {LESSON_42_SUMMARY.examTips.map((tip, idx) => (
                <div key={idx} className="l41-tip-item">
                  <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.88rem' }}>{tip.en}</div>
                  {showArabic && <div className="l41-sc-item-ar">{tip.ar}</div>}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {onOpenBooklet && (
                <button type="button" className="l41-cta-btn lg" onClick={onOpenBooklet}>
                  <Icon name="print" size={16} />
                  <span>Open Printable A4 Booklet (3 Pages)</span>
                </button>
              )}
              {onOpenQuickRevision && (
                <button type="button" className="l41-cta-btn amber lg" onClick={onOpenQuickRevision}>
                  <Icon name="bolt" size={16} />
                  <span>Start Quick Revision (10 Qs)</span>
                </button>
              )}
              {onOpenMinistryAssessments && (
                <button type="button" className="l41-cta-btn teal lg" onClick={onOpenMinistryAssessments}>
                  <Icon name="verified" size={16} />
                  <span>Open Official Ministry Assessments (40 Qs)</span>
                </button>
              )}
            </div>
          </section>
        </article>
      </div>

      {/* Print-Only A4 Booklet */}
      <div className="l33-print-booklet-embedded">
        <Lesson42BookletSheets />
      </div>
    </div>
  );
}
