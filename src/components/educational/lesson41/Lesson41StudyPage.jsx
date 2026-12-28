import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_41_META,
  LESSON_41_SECTIONS,
  LESSON_41_SUMMARY,
} from '../../../data/lesson41MediaData.js';
import Lesson41InteractiveDemo from './Lesson41InteractiveDemo.jsx';
import Lesson41BookletSheets from './booklet/Lesson41BookletSheets.jsx';
import '../lesson33/styles/lesson33.css';
import '../lesson33/booklet/styles/lesson33Booklet.css';
import './styles/lesson41.css';

const SECTION_STEPS = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'section-1', label: '1. Media Comparison' },
  { id: 'section-2', label: '2. Website Strengths' },
  { id: 'section-3', label: '3. Choosing & Mixing' },
  { id: 'interactive-demo', label: '4. Media Lab' },
  { id: 'summary', label: 'Summary' },
];

/**
 * Lesson41StudyPage
 * Complete Study Lesson Page for Unit 04 — Lesson 4-1: Types and Characteristics of Media.
 * Matches Lesson 3-3's Warm Cream + Deep Navy academic textbook layout pixel-for-pixel.
 */
export default function Lesson41StudyPage({
  onBackToToc,
  onOpenBooklet,
  onOpenQuickRevision,
  onOpenMinistryAssessments,
}) {
  const [activeStepId, setActiveStepId] = useState('objectives');
  const [showArabic, setShowArabic] = useState(true);
  const [showPauseAnswer, setShowPauseAnswer] = useState(false);

  const { mediaComparison, websiteStrengthsConstraints, choosingAndCombining } = LESSON_41_SECTIONS;

  const jumpToSection = (sectionId) => {
    setActiveStepId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="l33-page-wrapper" data-testid="lesson41-page-root">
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
                  data-testid="l41-back-toc-btn"
                >
                  <Icon name="menu_book" size={15} />
                  <span>Table of Contents</span>
                </button>
              )}
              <span className="l33-lesson-pill">Lesson 4-1 • Media Types</span>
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
                data-testid="l41-toggle-arabic"
              >
                <Icon name="translate" size={15} />
                <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
              </button>
              {onOpenBooklet && (
                <button
                  type="button"
                  className="l33-print-btn"
                  onClick={onOpenBooklet}
                  data-testid="l41-open-booklet-btn"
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
          {/* 2-Column Hero Banner (matches Lesson 3-3 exactly) */}
          <header id="objectives" className="l33-hero">
            <div>
              <div className="l33-breadcrumb-badges">
                <span className="l33-unit-badge">{LESSON_41_META.unitTitleEn}</span>
                <span className="l33-page-badge">
                  Textbook {LESSON_41_META.printedPagesEn} • Ministry Bank {LESSON_41_META.assessmentPagesEn}
                </span>
              </div>

              <h1 className="l33-hero-title">
                Lesson {LESSON_41_META.code}: {LESSON_41_META.titleEn}
              </h1>
              {showArabic && (
                <div className="l33-hero-title-ar">
                  الدرس {LESSON_41_META.code}: {LESSON_41_META.titleAr}
                </div>
              )}

              <div className="l33-keyfact-box">
                <div className="l33-keyfact-label">📌 Key Fact</div>
                <div style={{ fontSize: '0.92rem', color: '#0f172a', lineHeight: 1.55 }}>
                  {LESSON_41_META.keyFactEn}
                </div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#1e3a8a', marginTop: '4px' }}>
                    {LESSON_41_META.keyFactAr}
                  </div>
                )}
              </div>

              <div className="l33-guiding-box">
                <div>❓ <strong>Guiding Question:</strong> {LESSON_41_META.guidingQuestionEn}</div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: '#713f12', marginTop: '4px' }}>
                    {LESSON_41_META.guidingQuestionAr}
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
                    data-testid="l41-goto-quick-revision"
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
                    data-testid="l41-goto-ministry"
                  >
                    <Icon name="verified" size={15} />
                    <span>Ministry Assessments (40 Qs)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Hero Image Card */}
            <figure className="l33-hero-img-card" style={{ margin: 0 }}>
              <img src={LESSON_41_META.heroImage.src} alt={LESSON_41_META.heroImage.altEn} />
              <figcaption className="l33-img-caption">
                <div>{LESSON_41_META.heroImage.captionEn}</div>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                    {LESSON_41_META.heroImage.captionAr}
                  </div>
                )}
              </figcaption>
            </figure>
          </header>

          {/* Learning Objectives & Key Terms Card */}
          <div className="l33-objectives-card">
            <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.96rem' }}>
              🎯 Learning Objectives &amp; Key Terms
            </div>
            <div className="l33-objectives-grid">
              {LESSON_41_META.objectives.map((obj, idx) => (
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
              {LESSON_41_META.keyTerms.map((kt) => (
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

          {/* ==================== SECTION 1: MEDIA COMPARISON ==================== */}
          <section id="section-1" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 1</span>
                {mediaComparison.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{mediaComparison.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{mediaComparison.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{mediaComparison.introAr}</div>}
              </div>
              <figure className="l33-figure-box">
                <img
                  src={mediaComparison.sideBySideImage.src}
                  alt={mediaComparison.sideBySideImage.altEn}
                />
                <figcaption className="l33-figure-caption">
                  <div>{mediaComparison.sideBySideImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {mediaComparison.sideBySideImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l33-table-wrap">
              <table className="l33-table">
                <thead>
                  <tr>
                    <th style={{ width: '17%' }}>Medium</th>
                    <th style={{ width: '21%' }}>Information Conveyed</th>
                    <th style={{ width: '17%' }}>Direction</th>
                    <th>Official Characteristics</th>
                  </tr>
                </thead>
                <tbody>
                  {mediaComparison.mediaList.map((m) => (
                    <tr key={m.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: '#0b152f' }}>
                          <Icon name={m.icon} size={17} />
                          <span>{m.nameEn}</span>
                        </div>
                        {showArabic && <div className="l41-sc-item-ar">{m.nameAr}</div>}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{m.infoConveyedEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{m.infoConveyedAr}</div>}
                      </td>
                      <td>
                        <span className={`l41-dir-pill ${m.directionType}`}>{m.directionEn}</span>
                      </td>
                      <td>
                        <div>{m.characteristicsEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{m.characteristicsAr}</div>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ==================== SECTION 2: WEBSITE STRENGTHS & CONSTRAINTS ==================== */}
          <section id="section-2" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 2</span>
                {websiteStrengthsConstraints.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{websiteStrengthsConstraints.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{websiteStrengthsConstraints.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{websiteStrengthsConstraints.introAr}</div>}
              </div>
              <figure className="l33-figure-box">
                <img
                  src={websiteStrengthsConstraints.diagramImage.src}
                  alt={websiteStrengthsConstraints.diagramImage.altEn}
                />
                <figcaption className="l33-figure-caption">
                  <div>{websiteStrengthsConstraints.diagramImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {websiteStrengthsConstraints.diagramImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l41-sc-grid">
              {/* Strengths */}
              <div className="l41-sc-panel strengths">
                <h3 className="l41-sc-title">✅ (1) Strengths of Websites (5 Core Strengths)</h3>
                {websiteStrengthsConstraints.strengths.map((s) => (
                  <div key={s.num} className="l41-sc-item">
                    <div className="l41-sc-item-title">{s.num} {s.titleEn}</div>
                    <div className="l41-sc-item-en">{s.detailEn}</div>
                    {showArabic && <div className="l41-sc-item-ar">{s.detailAr}</div>}
                  </div>
                ))}
              </div>

              {/* Constraints + Pause & Think */}
              <div className="l41-sc-panel constraints">
                <h3 className="l41-sc-title">⚠️ (2) Constraints of Websites (3 Key Constraints)</h3>
                {websiteStrengthsConstraints.constraints.map((c) => (
                  <div key={c.num} className="l41-sc-item">
                    <div className="l41-sc-item-title">{c.num} {c.titleEn}</div>
                    <div className="l41-sc-item-en">{c.detailEn}</div>
                    {showArabic && <div className="l41-sc-item-ar">{c.detailAr}</div>}
                  </div>
                ))}

                <div className="l41-pause-box">
                  <div style={{ fontWeight: 800, color: '#b45309', fontSize: '0.88rem', marginBottom: '4px' }}>
                    💡 Pause &amp; Think
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#1e293b', marginBottom: '6px' }}>
                    {websiteStrengthsConstraints.pauseAndThink.questionEn}
                  </div>
                  {showArabic && (
                    <div className="l41-sc-item-ar" style={{ color: '#78350f', marginBottom: '8px' }}>
                      {websiteStrengthsConstraints.pauseAndThink.questionAr}
                    </div>
                  )}
                  <button
                    type="button"
                    className="l41-pause-btn"
                    onClick={() => setShowPauseAnswer((v) => !v)}
                  >
                    {showPauseAnswer ? 'Hide Suggested Answer' : 'Show Suggested Answer'}
                  </button>
                  {showPauseAnswer && (
                    <div style={{ marginTop: '8px', fontSize: '0.85rem', color: '#0f172a' }}>
                      <div>{websiteStrengthsConstraints.pauseAndThink.answerEn}</div>
                      {showArabic && (
                        <div className="l41-sc-item-ar">{websiteStrengthsConstraints.pauseAndThink.answerAr}</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ==================== SECTION 3: CHOOSING & COMBINING MEDIA ==================== */}
          <section id="section-3" className="l33-section">
            <div className="l33-section-header">
              <h2 className="l33-section-heading-en">
                <span className="l33-section-num">Section 3</span>
                {choosingAndCombining.titleEn}
              </h2>
              {showArabic && (
                <div className="l33-section-heading-ar">{choosingAndCombining.titleAr}</div>
              )}
            </div>

            <div className="l33-visual-grid">
              <div>
                <p className="l33-lead-text">{choosingAndCombining.introEn}</p>
                {showArabic && <div className="l33-ar-lead">{choosingAndCombining.introAr}</div>}
              </div>
              <figure className="l33-figure-box">
                <img
                  src={choosingAndCombining.audienceImage.src}
                  alt={choosingAndCombining.audienceImage.altEn}
                />
                <figcaption className="l33-figure-caption">
                  <div>{choosingAndCombining.audienceImage.captionEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                      {choosingAndCombining.audienceImage.captionAr}
                    </div>
                  )}
                </figcaption>
              </figure>
            </div>

            <div className="l33-table-wrap">
              <table className="l33-table">
                <thead>
                  <tr>
                    <th>Purpose</th>
                    <th>Examples of Suitable Media</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {choosingAndCombining.purposeTable.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <div style={{ fontWeight: 700, color: '#0b152f' }}>{row.purposeEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{row.purposeAr}</div>}
                      </td>
                      <td>
                        <div style={{ fontWeight: 800, color: '#0369a1' }}>{row.mediaEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{row.mediaAr}</div>}
                      </td>
                      <td>
                        <div>{row.reasonEn}</div>
                        {showArabic && <div className="l41-sc-item-ar">{row.reasonAr}</div>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Combining Media Flow */}
            <div className="l41-mix-box">
              <div style={{ fontWeight: 900, color: '#1e3a8a', fontSize: '0.98rem' }}>
                🔗 {choosingAndCombining.combiningFlow.titleEn}
              </div>
              {showArabic && (
                <div className="l41-sc-item-ar" style={{ color: '#1d4ed8' }}>
                  {choosingAndCombining.combiningFlow.titleAr}
                </div>
              )}
              <div className="l41-mix-steps">
                {choosingAndCombining.combiningFlow.steps.map((st) => (
                  <div key={st.step} className="l41-mix-card">
                    <div style={{ fontWeight: 800, color: '#1d4ed8', fontSize: '0.88rem', marginBottom: '3px' }}>
                      Step {st.step}: {st.medium}
                    </div>
                    {showArabic && (
                      <div className="l41-sc-item-ar" style={{ color: '#0f172a', fontWeight: 700, marginBottom: '4px' }}>
                        {st.mediumAr}
                      </div>
                    )}
                    <div style={{ fontSize: '0.85rem', color: '#334155', lineHeight: 1.48 }}>{st.roleEn}</div>
                    {showArabic && <div className="l41-sc-item-ar">{st.roleAr}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Worked Example */}
            <div className="l41-worked-box">
              <div style={{ fontWeight: 900, color: '#0b152f', fontSize: '0.98rem', marginBottom: '10px' }}>
                ✎ Textbook Worked Example &amp; Solution
              </div>
              <div style={{ fontWeight: 700, color: '#334155', fontSize: '0.88rem', marginBottom: '8px' }}>
                {choosingAndCombining.workedExample.part1TitleEn}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px' }}>
                {choosingAndCombining.workedExample.part1Items.map((it) => (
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
                {choosingAndCombining.workedExample.part2TitleEn}
              </div>
              <div className="l33-cards-3" style={{ marginBottom: 0 }}>
                {choosingAndCombining.workedExample.part2Items.map((it) => (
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
                ⚙️ {choosingAndCombining.engineerCase.titleEn}
              </div>
              <p className="l33-card-def-en" style={{ marginBottom: showArabic ? '6px' : 0 }}>
                {choosingAndCombining.engineerCase.scenarioEn}
              </p>
              {showArabic && (
                <div className="l41-sc-item-ar" style={{ color: '#14532d' }}>
                  {choosingAndCombining.engineerCase.scenarioAr}
                </div>
              )}
            </div>
          </section>

          {/* ==================== SECTION 4: INTERACTIVE LAB ==================== */}
          <Lesson41InteractiveDemo showArabic={showArabic} />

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
                {LESSON_41_SUMMARY.takeawayEn}
              </p>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {LESSON_41_SUMMARY.takeawayAr}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {LESSON_41_SUMMARY.examTips.map((tip, idx) => (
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

      {/* Print-Only A4 Booklet (hidden on screen via .l33-print-booklet-embedded!) */}
      <div className="l33-print-booklet-embedded">
        <Lesson41BookletSheets />
      </div>
    </div>
  );
}
