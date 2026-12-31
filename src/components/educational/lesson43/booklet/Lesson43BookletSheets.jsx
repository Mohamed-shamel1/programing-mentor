import React from 'react';
import {
  LESSON_43_META,
  LESSON_43_SECTIONS,
  LESSON_43_SUMMARY,
} from '../../../../data/lesson43EvalData.js';

/**
 * Lesson43BookletSheets
 * 3-Page A4 Portrait (210mm x 297mm) Printable Booklet for Unit 4 — Lesson 4-3.
 */
export default function Lesson43BookletSheets() {
  const { qualVsQuant, webAnalytics, heuristicSection } = LESSON_43_SECTIONS;

  return (
    <>
      {/* ==================== PAGE 1: Qualitative vs Quantitative ==================== */}
      <section className="l33-a4-page" id="l43-booklet-page-1">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • WEB &amp; MEDIA DESIGN</span>
            <span>Official Textbook {LESSON_43_META.printedPagesEn}</span>
            <span className="l33-a4-badge blue">LESSON 4-3</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Methods for Evaluating Websites</h1>
            <div className="l33-a4-title-ar">طرق تقييم مواقع الويب</div>
          </div>
          <p className="l33-a4-subtitle">{LESSON_43_META.keyFactEn}</p>
        </header>

        <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
          <img
            src={qualVsQuant.visualImage.src}
            alt={qualVsQuant.visualImage.altEn}
            style={{ width: '100%', maxHeight: '48mm', objectFit: 'cover', borderRadius: '4px' }}
          />
          <div className="l33-a4-diagram-caption">
            Qualitative watches users ("why") + Quantitative reads numbers ("how much") = Complete Picture
          </div>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">1. Qualitative vs. Quantitative Evaluation</span>
          <span className="l33-a4-sec-ar">١. التقييم النوعي مقابل التقييم الكمي</span>
        </div>

        <table className="l33-a4-table">
          <thead>
            <tr>
              <th style={{ width: '20%' }}>Method</th>
              <th style={{ width: '36%' }}>Purpose &amp; Core Question</th>
              <th>Specific Techniques</th>
            </tr>
          </thead>
          <tbody>
            {qualVsQuant.methods.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.nameEn}</strong>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{m.nameAr}</div>
                  <div style={{ fontSize: '7.4pt', fontWeight: 800, color: '#1e3a8a', marginTop: '2px' }}>{m.questionBadge}</div>
                </td>
                <td>
                  <div>{m.descriptionEn}</div>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.5pt' }}>{m.descriptionAr}</div>
                </td>
                <td>
                  {m.techniques.map((t) => (
                    <div key={t.nameEn} style={{ marginBottom: '2px' }}>
                      <strong>• {t.nameEn}:</strong> {t.detailEn}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="l33-a4-card highlight">
          <p className="l33-a4-text-en">
            <strong>Why combine both?</strong> Quantitative evaluation shows overall trends ("how much"), while qualitative evaluation uncovers the reasons ("why"). Combining both gives the most accurate evaluation.
          </p>
          <p className="l33-a4-text-ar">
            التقييم الكمي يوضح الاتجاهات والأرقام ("كم؟")، والنوعي يكشف الأسباب ("لماذا؟")؛ ودمجهما معًا يعطي أدق تقييم.
          </p>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-3</span>
          <span className="l33-a4-page-num">Page 1 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 2: Web Analytics Indicators ==================== */}
      <section className="l33-a4-page" id="l43-booklet-page-2">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-3</span>
            <span>Official Textbook pp. 89–90</span>
            <span className="l33-a4-badge teal">WEB ANALYTICS</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Major Indicators in Web Analytics</h1>
            <div className="l33-a4-title-ar">المؤشرات الرئيسية في تحليلات الويب</div>
          </div>
        </header>

        <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
          <img
            src={webAnalytics.diagramImage.src}
            alt={webAnalytics.diagramImage.altEn}
            style={{ width: '100%', maxHeight: '52mm', objectFit: 'contain', borderRadius: '4px' }}
          />
          <div className="l33-a4-diagram-caption">PV (exposure) • Bounce Rate (single-page exits) • CVR (target actions)</div>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">2. The Three Core Web Analytics Metrics</span>
          <span className="l33-a4-sec-ar">٢. مؤشرات تحليلات الويب الثلاثة الرئيسية</span>
        </div>

        <table className="l33-a4-table">
          <thead>
            <tr>
              <th style={{ width: '19%' }}>Indicator</th>
              <th style={{ width: '36%' }}>Official Meaning</th>
              <th>What It Measures &amp; Diagnostic Tip</th>
            </tr>
          </thead>
          <tbody>
            {webAnalytics.indicators.map((ind) => (
              <tr key={ind.id}>
                <td>
                  <strong>{ind.nameEn}</strong>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{ind.nameAr}</div>
                </td>
                <td>
                  <div>{ind.meaningEn}</div>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.5pt' }}>{ind.meaningAr}</div>
                </td>
                <td>
                  <div>{ind.descriptionEn}</div>
                  <div style={{ fontSize: '7.6pt', color: '#92400e', fontWeight: 700, marginTop: '2px' }}>{ind.constraintEn}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="l33-a4-card cream">
          <div className="l33-a4-card-title">⚙️ Practical Diagnosis: High PV + Low CVR</div>
          <p className="l33-a4-text-en">{heuristicSection.engineerCase.scenarioEn}</p>
          <p className="l33-a4-text-ar">{heuristicSection.engineerCase.scenarioAr}</p>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-3</span>
          <span className="l33-a4-page-num">Page 2 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 3: Heuristic Evaluation & Exam Summary ==================== */}
      <section className="l33-a4-page" id="l43-booklet-page-3">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-3</span>
            <span>Official Textbook pp. 90–94</span>
            <span className="l33-a4-badge blue">HEURISTICS &amp; SUMMARY</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Heuristic Evaluation &amp; Exam Summary</h1>
            <div className="l33-a4-title-ar">التقييم الاستكشافي + خلاصة الامتحان</div>
          </div>
        </header>

        <div className="l33-a4-grid-2">
          <div className="l33-a4-card highlight">
            <div className="l33-a4-card-head">
              <span className="l33-a4-card-title">3. Heuristic Evaluation</span>
              <span className="l33-a4-pill indigo">Expert UI Check</span>
            </div>
            <p className="l33-a4-text-en">{heuristicSection.introEn}</p>
            <p className="l33-a4-text-ar">{heuristicSection.introAr}</p>
          </div>
          <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
            <img
              src={heuristicSection.diagramImage.src}
              alt={heuristicSection.diagramImage.altEn}
              style={{ width: '100%', maxHeight: '38mm', objectFit: 'cover', borderRadius: '4px' }}
            />
            <div className="l33-a4-diagram-caption">Experts check UI against usability rules of thumb</div>
          </div>
        </div>

        <div className="l33-a4-grid-3">
          {heuristicSection.heuristics.map((h) => (
            <div key={h.num} className="l33-a4-card green">
              <div className="l33-a4-card-title">{h.num} {h.nameEn}</div>
              <p className="l33-a4-text-en" style={{ marginTop: '1mm' }}>{h.detailEn}</p>
              <p className="l33-a4-text-ar">{h.detailAr}</p>
            </div>
          ))}
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">High-Yield Exam Checklist</span>
          <span className="l33-a4-sec-ar">نقاط الامتحان الذهبية</span>
        </div>

        {LESSON_43_SUMMARY.examTips.map((tip, idx) => (
          <div key={idx} className="l33-a4-card cream" style={{ marginBottom: '0.8mm' }}>
            <p className="l33-a4-text-en">• {tip.en}</p>
            <p className="l33-a4-text-ar">{tip.ar}</p>
          </div>
        ))}

        <div className="l33-a4-card" style={{ background: '#0f172a', color: '#ffffff', borderColor: '#0f172a' }}>
          <p className="l33-a4-text-en" style={{ color: '#ffffff' }}>
            <strong style={{ color: '#fbbf24' }}>⭐ Key Takeaway:</strong> {LESSON_43_SUMMARY.takeawayEn}
          </p>
          <p className="l33-a4-text-ar" style={{ color: '#e2e8f0' }}>{LESSON_43_SUMMARY.takeawayAr}</p>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-3</span>
          <span className="l33-a4-page-num">Page 3 of 3</span>
        </footer>
      </section>
    </>
  );
}
