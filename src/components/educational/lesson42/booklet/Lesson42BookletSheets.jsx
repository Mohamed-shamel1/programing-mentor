import React from 'react';
import {
  LESSON_42_META,
  LESSON_42_SECTIONS,
  LESSON_42_SUMMARY,
} from '../../../../data/lesson42UxData.js';

/**
 * Lesson42BookletSheets
 * 3-Page A4 Portrait (210mm x 297mm) Printable Booklet for Unit 4 — Lesson 4-2.
 */
export default function Lesson42BookletSheets() {
  const { personaAndWireframe, crapPrinciples, ucdSection } = LESSON_42_SECTIONS;

  return (
    <>
      {/* ==================== PAGE 1: Persona & Wireframe ==================== */}
      <section className="l33-a4-page" id="l42-booklet-page-1">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • WEB &amp; MEDIA DESIGN</span>
            <span>Official Textbook {LESSON_42_META.printedPagesEn}</span>
            <span className="l33-a4-badge blue">LESSON 4-2</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Information Design &amp; User Experience</h1>
            <div className="l33-a4-title-ar">تصميم المعلومات وتجربة المستخدم للمواقع</div>
          </div>
          <p className="l33-a4-subtitle">{LESSON_42_META.keyFactEn}</p>
        </header>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">1. Persona (Who is the target user?)</span>
          <span className="l33-a4-sec-ar">١. الشخصية الافتراضية للمستخدم (Persona)</span>
        </div>

        <div className="l33-a4-grid-2">
          <div className="l33-a4-card highlight">
            <p className="l33-a4-text-en">
              <strong>Definition:</strong> {personaAndWireframe.personaDetails.definitionEn}
            </p>
            <p className="l33-a4-text-ar">{personaAndWireframe.personaDetails.definitionAr}</p>
            <p className="l33-a4-text-en" style={{ marginTop: '1.5mm' }}>
              <strong>Example:</strong> {personaAndWireframe.personaDetails.exampleEn}
            </p>
            <p className="l33-a4-text-en" style={{ marginTop: '1mm', color: '#b91c1c', fontWeight: 700 }}>
              ⚠️ {personaAndWireframe.personaDetails.notIncludedTipEn}
            </p>
          </div>
          <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
            <img
              src={personaAndWireframe.personaImage.src}
              alt={personaAndWireframe.personaImage.altEn}
              style={{ width: '100%', maxHeight: '44mm', objectFit: 'contain', borderRadius: '4px' }}
            />
            <div className="l33-a4-diagram-caption">A persona captures age, occupation, goals &amp; challenges</div>
          </div>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">2. Wireframe (Placement &amp; Priority Before Decoration)</span>
          <span className="l33-a4-sec-ar">٢. المخطط الهيكلي (Wireframe)</span>
        </div>

        <div className="l33-a4-card cream">
          <p className="l33-a4-text-en">
            <strong>Definition:</strong> {personaAndWireframe.wireframeDetails.definitionEn}
          </p>
          <p className="l33-a4-text-ar">{personaAndWireframe.wireframeDetails.definitionAr}</p>
          <p className="l33-a4-text-en" style={{ marginTop: '1.2mm' }}>
            <strong>Why before colors/fonts?</strong> {personaAndWireframe.wireframeDetails.whyBeforeVisualEn}
          </p>
        </div>

        <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
          <img
            src={personaAndWireframe.wireframeExampleImage.src}
            alt={personaAndWireframe.wireframeExampleImage.altEn}
            style={{ width: '100%', maxHeight: '56mm', objectFit: 'contain', borderRadius: '4px' }}
          />
          <div className="l33-a4-diagram-caption">
            Official Textbook Wireframe Example: Header, Navigation, Main Content, Sidebar, Footer
          </div>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-2</span>
          <span className="l33-a4-page-num">Page 1 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 2: The Four CRAP Principles ==================== */}
      <section className="l33-a4-page" id="l42-booklet-page-2">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-2</span>
            <span>Official Textbook p. 83</span>
            <span className="l33-a4-badge teal">CRAP PRINCIPLES</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">The Four Principles of Design (CRAP)</h1>
            <div className="l33-a4-title-ar">مبادئ التصميم الأربعة (CRAP)</div>
          </div>
        </header>

        <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
          <img
            src={crapPrinciples.diagramImage.src}
            alt={crapPrinciples.diagramImage.altEn}
            style={{ width: '100%', maxHeight: '78mm', objectFit: 'contain', borderRadius: '4px' }}
          />
          <div className="l33-a4-diagram-caption">
            Official Textbook Visual Guide: Bad vs Good CRAP Application
          </div>
        </div>

        <table className="l33-a4-table">
          <thead>
            <tr>
              <th style={{ width: '17%' }}>Principle</th>
              <th style={{ width: '38%' }}>Purpose (الوصف والهدف)</th>
              <th>Specific Techniques &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            {crapPrinciples.principles.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>({p.letter}) {p.nameEn}</strong>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{p.nameAr}</div>
                </td>
                <td>
                  <div>{p.purposeEn}</div>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{p.purposeAr}</div>
                </td>
                <td>
                  {p.techniquesEn.map((t, i) => (
                    <div key={i}>• {t}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-2</span>
          <span className="l33-a4-page-num">Page 2 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 3: UCD, Accessibility & Exam Checklist ==================== */}
      <section className="l33-a4-page" id="l42-booklet-page-3">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-2</span>
            <span>Official Textbook pp. 83–87</span>
            <span className="l33-a4-badge blue">UCD &amp; SUMMARY</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">User-Centered Design (UCD) &amp; Exam Summary</h1>
            <div className="l33-a4-title-ar">التصميم المتمحور حول المستخدم + خلاصة الامتحان</div>
          </div>
        </header>

        <div className="l33-a4-grid-2">
          <div className="l33-a4-card green">
            <div className="l33-a4-card-head">
              <span className="l33-a4-card-title">User-Centered Design (UCD)</span>
              <span className="l33-a4-pill teal">User-First</span>
            </div>
            <p className="l33-a4-text-en">{ucdSection.introEn}</p>
            <p className="l33-a4-text-ar">{ucdSection.introAr}</p>
          </div>
          <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
            <img
              src={ucdSection.loopImage.src}
              alt={ucdSection.loopImage.altEn}
              style={{ width: '100%', maxHeight: '38mm', objectFit: 'cover', borderRadius: '4px' }}
            />
            <div className="l33-a4-diagram-caption">UCD loops around the real user iteratively</div>
          </div>
        </div>

        <div className="l33-a4-grid-2">
          <div className="l33-a4-card highlight">
            <div className="l33-a4-card-title">Usability (سهولة الاستخدام)</div>
            <p className="l33-a4-text-en">{ucdSection.pillars[1].detailEn}</p>
            <p className="l33-a4-text-ar">{ucdSection.pillars[1].detailAr}</p>
          </div>
          <div className="l33-a4-card highlight">
            <div className="l33-a4-card-title">Accessibility (سهولة الوصول)</div>
            <p className="l33-a4-text-en">{ucdSection.pillars[2].detailEn}</p>
            <p className="l33-a4-text-ar">{ucdSection.pillars[2].detailAr}</p>
          </div>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">High-Yield Exam Checklist</span>
          <span className="l33-a4-sec-ar">نقاط الامتحان الذهبية</span>
        </div>

        {LESSON_42_SUMMARY.examTips.map((tip, idx) => (
          <div key={idx} className="l33-a4-card cream" style={{ marginBottom: '0.8mm' }}>
            <p className="l33-a4-text-en">• {tip.en}</p>
            <p className="l33-a4-text-ar">{tip.ar}</p>
          </div>
        ))}

        <div className="l33-a4-card" style={{ background: '#0f172a', color: '#ffffff', borderColor: '#0f172a' }}>
          <p className="l33-a4-text-en" style={{ color: '#ffffff' }}>
            <strong style={{ color: '#fbbf24' }}>⭐ Key Takeaway:</strong> {LESSON_42_SUMMARY.takeawayEn}
          </p>
          <p className="l33-a4-text-ar" style={{ color: '#e2e8f0' }}>{LESSON_42_SUMMARY.takeawayAr}</p>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-2</span>
          <span className="l33-a4-page-num">Page 3 of 3</span>
        </footer>
      </section>
    </>
  );
}
