import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_43_META,
  LESSON_43_SECTIONS,
  LESSON_43_SUMMARY,
} from '../../../data/lesson43EvalData.js';
import Lesson43InteractiveDemo from './Lesson43InteractiveDemo.jsx';
import Lesson43BookletSheets from './booklet/Lesson43BookletSheets.jsx';
import '../lesson33/styles/lesson33.css';
import '../lesson33/booklet/styles/lesson33Booklet.css';
import '../lesson41/styles/lesson41.css';

const SECTION_STEPS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'section-1', label: '1. Qual vs Quant' },
  { id: 'section-2', label: '2. Web Analytics' },
  { id: 'section-3', label: '3. Heuristics' },
  { id: 'interactive-demo', label: '4. Analytics Lab' },
  { id: 'summary', label: 'Summary' },
];

/**
 * Lesson43StudyPage
 * Complete Study Lesson Page for Unit 04 — Lesson 4-3: Methods for Evaluating Websites.
 */
export default function Lesson43StudyPage({
  onBackToToc,
  onOpenBooklet,
  onOpenQuickRevision,
  onOpenMinistryAssessments,
}) {
  const [activeStepId, setActiveStepId] = useState('objectives');
  const [showArabic, setShowArabic] = useState(true);
  const [showPauseAnswer, setShowPauseAnswer] = useState(false);

  const { qualVsQuant, webAnalytics, heuristicSection } = LESSON_43_SECTIONS;

  const jumpToSection = (sectionId) => {
    setActiveStepId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l33-page-wrapper" data-testid="lesson43-page-root">
      {/* Screen-Only Lesson Content */}
      <div className="l33-study-screen-only">
        <div className="l33-sticky-stepper screen-only">
          <div className="l33-stepper-inner">
            <div className="l33-stepper-left">
              {onBackToToc && (
                <button
                  type="button"
                  className="l33-back-toc-btn"
                  onClick={onBackToToc}
                  data-testid="l43-back-toc-btn"
                >
                  <Icon name="menu_book" size={15} />
                  <span>Table of Contents</span>
                </button>
              )}
              <span className="l33-lesson-pill">Lesson 4-3 • Web Evaluation</span>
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
                data-testid="l43-toggle-arabic"
              >
                <Icon name="translate" size={15} />
                <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
              </button>
              {onOpenBooklet && (
                <button
                  type="button"
                  className="l33-print-btn"
                  onClick={onOpenBooklet}
                  data-testid="l43-open-booklet-btn"
                >
                  <Icon name="print" size={15} />
                  <span>A4 Booklet</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <article className="l33-paper">
          {/* 2-Column Hero Banner */}
          <header id="objectives" className="l33-hero">
            <div>
              <div className="l33-breadcrumb-badges">
                <span className="l33-unit-badge">{LESSON_43_META.unitTitleEn}</span>
                <span className="l33-page-badge">
                  Textbook {LESSON_43_META.printedPagesEn} • Ministry Bank {LESSON_43_META.assessmentPagesEn}
                </span>
              </div>

              <h1 className="l33-hero-title">
                Lesson {LESSON_43_META.code}: {LESSON_43_META.titleEn}
              </h1>
              {showArabic && (
                <div className="l33-hero-title-ar">
                  الدرس {LESSON_43_META.code}: {LESSON_43_META.titleAr}
                </div>
              )}

              <div className="l33-keyfact-box">
                <div className="l33-keyfact-label">📌 Key Fact</div>
                <div style={{ fontSize: '0.92rem', color: '#0f172a', lineHeight: 1.55 }}>
                  {LESSON_43_META.keyFactEn}
                </div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#1e3a8a', marginTop: '4px' }}>
                    {LESSON_43_META.keyFactAr}
                  </div>
                )}
              </div>

              <div className="l33-guiding-box">
                <div>❓ <strong>Guiding Question:</strong> {LESSON_43_META.guidingQuestionEn}</div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#713f12', marginTop: '4px' }}>
                    {LESSON_43_META.guidingQuestionAr}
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
                    data-testid="l43-goto-quick-revision"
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
                    data-testid="l43-goto-ministry"
                  >
                    <Icon name="verified" size={15} />
                    <span>Ministry Assessments (40 Qs)</span>
                  </button>
                )}
              </div>
            </div>

            <figure className="l33-hero-img-card" style={{ margin: 0 }}>
              <img src={LESSON_43_META.heroImage.src} alt={LESSON_43_META.heroImage.altEn} />
              <figcaption className="l33-img-caption">
                <div>{LESSON_43_META.heroImage.captionEn}</div>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                    {LESSON_43_META.heroImage.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </header>

          {/* Objectives & Key Terms */}
          <div className="l33-objectives-card">
            <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.96rem' }}>
              🎯 Learning Objectives &amp; Key Terms
            </div>
            <div className="l33-objectives-grid">
              {LESSON_43_META.objectives.map((obj, idx) => (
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
              {LESSON_43_META.keyTerms.map((kt) => (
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

          {/* ==================== SECTION 1: QUALITATIVE VS QUANTITATIVE ==================== */}
          <section id="section-1" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 1</span>
                {qualVsQuant.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{qualVsQuant.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{qualVsQuant.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{qualVsQuant.introAr}</div>}

                <div className="l41-pause-box">
                  <div style={{ fontWeight: 800, color: '#b45309', fontSize: '0.86rem', marginBottom: '4px' }}>
                    💡 Pause &amp; Think
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#1e293b', marginBottom: '6px' }}>
                    {qualVsQuant.pauseAndThink.questionEn}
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
                      <div>{qualVsQuant.pauseAndThink.answerEn}</div>
                      {showArabic && <div className="l41-sc-item-ar">{qualVsQuant.pauseAndThink.answerAr}</div>}
                    </div>
                  )}
                </div>
              </div>

              <figure className="l33-figure-box">
                <img src={qualVsQuant.visualImage.src} alt={qualVsQuant.visualImage.altEn} />
                <figcaption className="l33-figure-caption">
                  <div>{qualVsQuant.visualImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {qualVsQuant.visualImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l33-cards-2">
              {qualVsQuant.methods.map((m) => (
                <div key={m.id} className={`l33-concept-card ${m.colorTheme}`}>
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">{m.nameEn}</h3>
                    <span className="l33-card-badge">{m.questionBadge}</span>
                  </div>
                  <p className="l33-card-def-en">{m.descriptionEn}</p>
                  {showArabic && <div className="l33-card-ar-box">{m.descriptionAr}</div>}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                    {m.techniques.map((t) => (
                      <div key={t.nameEn} className="l41-sc-item">
                        <div className="l41-sc-item-title" style={{ color: '#0b152f' }}>
                          • {t.nameEn} {showArabic ? `(${t.nameAr})` : ''}
                        </div>
                        <div className="l41-sc-item-en">{t.detailEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{t.detailAr}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ==================== SECTION 2: WEB ANALYTICS INDICATORS ==================== */}
          <section id="section-2" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 2</span>
                {webAnalytics.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{webAnalytics.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{webAnalytics.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{webAnalytics.introAr}</div>}
              </div>
              <figure className="l33-figure-box">
                <img src={webAnalytics.diagramImage.src} alt={webAnalytics.diagramImage.altEn} />
                <figcaption className="l33-figure-caption">
                  <div>{webAnalytics.diagramImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {webAnalytics.diagramImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l33-cards-3">
              {webAnalytics.indicators.map((ind) => (
                <div key={ind.id} className={`l33-concept-card ${ind.colorTheme}`}>
                  <div className="l33-card-top">
                    <h3 className="l33-card-title-en">{ind.nameEn}</h3>
                    <span className="l33-card-badge">{ind.code}</span>
                  </div>
                  <p className="l33-card-def-en"><strong>Meaning:</strong> {ind.meaningEn}</p>
                  {showArabic && <div className="l33-card-ar-box">{ind.meaningAr}</div>}
                  <p className="l33-card-def-en">{ind.descriptionEn}</p>
                  <div className="l33-analogy-tag">
                    {ind.constraintEn}
                    {showArabic && <div className="l41-sc-item-ar" style={{ color: '#7c2d12' }}>{ind.constraintAr}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ==================== SECTION 3: HEURISTIC EVALUATION ==================== */}
          <section id="section-3" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 3</span>
                {heuristicSection.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{heuristicSection.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{heuristicSection.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{heuristicSection.introAr}</div>}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {heuristicSection.heuristics.map((h) => (
                    <div key={h.num} className="l41-sc-item" style={{ borderLeft: '4px solid #0284c7' }}>
                      <div className="l41-sc-item-title" style={{ color: '#0369a1' }}>
                        {h.num} {h.nameEn} {showArabic ? `— ${h.nameAr}` : ''}
                      </div>
                      <div className="l41-sc-item-en">{h.detailEn}</div>
                      {showArabic && <div className="l41-sc-item-ar">{h.detailAr}</div>}
                    </div>
                  ))}
                </div>
              </div>

              <figure className="l33-figure-box">
                <img src={heuristicSection.diagramImage.src} alt={heuristicSection.diagramImage.altEn} />
                <figcaption className="l33-figure-caption">
                  <div>{heuristicSection.diagramImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {heuristicSection.diagramImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            {/* Worked Example */}
            <div className="l41-worked-box">
              <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.98rem', marginBottom: '10px' }}>
                ✎ Textbook Worked Example &amp; Solution
              </div>
              <div style={{ fontWeight: 700, color: '#334155', fontSize: '0.88rem', marginBottom: '8px' }}>
                {heuristicSection.workedExample.part1TitleEn}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px' }}>
                {heuristicSection.workedExample.part1Items.map((it) => (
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
                {heuristicSection.workedExample.part2TitleEn}
              </div>
              <div className="l33-cards-3" style={{ marginBottom: 0 }}>
                {heuristicSection.workedExample.part2Items.map((it) => (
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
                ⚙️ {heuristicSection.engineerCase.titleEn}
              </div>
              <p className="l33-card-def-en" style={{ marginBottom: showArabic ? '6px' : 0 }}>
                {heuristicSection.engineerCase.scenarioEn}
              </p>
              {showArabic && (
                <div className="l41-sc-item-ar" style={{ color: '#14532d' }}>
                  {heuristicSection.engineerCase.scenarioAr}
                </div>
              )}
            </div>
          </section>

          {/* ==================== SECTION 4: INTERACTIVE LAB ==================== */}
          <Lesson43InteractiveDemo showArabic={showArabic} />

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
                {LESSON_43_SUMMARY.takeawayEn}
              </p>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {LESSON_43_SUMMARY.takeawayAr}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {LESSON_43_SUMMARY.examTips.map((tip, idx) => (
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
        <Lesson43BookletSheets />
      </div>
    </div>
  );
}
