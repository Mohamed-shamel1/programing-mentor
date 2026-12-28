import React from 'react';
import {
  LESSON_41_META,
  LESSON_41_SECTIONS,
  LESSON_41_SUMMARY,
} from '../../../../data/lesson41MediaData.js';

/**
 * Lesson41BookletSheets
 * 3-Page A4 Portrait (210mm x 297mm) Printable Booklet for Unit 4 — Lesson 4-1: Types and Characteristics of Media.
 * Uses exact .l33-a4-* classes from lesson33Booklet.css for guaranteed Cream/Navy A4 print fidelity.
 */
export default function Lesson41BookletSheets() {
  const { mediaComparison, websiteStrengthsConstraints, choosingAndCombining } = LESSON_41_SECTIONS;

  return (
    <>
      {/* ==================== PAGE 1: Media Comparison ==================== */}
      <section className="l33-a4-page" id="l41-booklet-page-1">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • WEB &amp; MEDIA DESIGN</span>
            <span>Official Textbook {LESSON_41_META.printedPagesEn}</span>
            <span className="l33-a4-badge blue">LESSON 4-1</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Types and Characteristics of Media</h1>
            <div className="l33-a4-title-ar">أنواع وخصائص الوسائط</div>
          </div>
          <p className="l33-a4-subtitle">{LESSON_41_META.keyFactEn}</p>
        </header>

        <div className="l33-a4-card highlight">
          <p className="l33-a4-text-en">
            <strong>Key Fact:</strong> {LESSON_41_META.keyFactEn}
          </p>
          <p className="l33-a4-text-ar">{LESSON_41_META.keyFactAr}</p>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">1. Comparison of the Characteristics of Different Media</span>
          <span className="l33-a4-sec-ar">١. مقارنة خصائص الوسائط المختلفة</span>
        </div>

        <table className="l33-a4-table">
          <thead>
            <tr>
              <th style={{ width: '16%' }}>Medium</th>
              <th style={{ width: '21%' }}>Info Conveyed</th>
              <th style={{ width: '17%' }}>Direction</th>
              <th>Official Characteristics</th>
            </tr>
          </thead>
          <tbody>
            {mediaComparison.mediaList.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.nameEn}</strong>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.8pt' }}>{m.nameAr}</div>
                </td>
                <td>{m.infoConveyedEn}</td>
                <td><strong>{m.directionEn}</strong></td>
                <td>
                  <div>{m.characteristicsEn}</div>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{m.characteristicsAr}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="l33-a4-grid-2">
          <div className="l33-a4-card cream">
            <div className="l33-a4-card-head">
              <span className="l33-a4-card-title">🔑 Key Terms</span>
              <span className="l33-a4-pill indigo">مصطلحات أساسية</span>
            </div>
            {LESSON_41_META.keyTerms.map((kt) => (
              <p key={kt.term} className="l33-a4-text-en" style={{ marginBottom: '1.2mm' }}>
                <strong>{kt.term}:</strong> {kt.defEn}
              </p>
            ))}
          </div>

          <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
            <img
              src={mediaComparison.sideBySideImage.src}
              alt={mediaComparison.sideBySideImage.altEn}
              style={{ width: '100%', maxHeight: '42mm', objectFit: 'cover', borderRadius: '4px' }}
            />
            <div className="l33-a4-diagram-caption">
              Traditional printed paper (offline) vs Digital screen (live updates)
            </div>
          </div>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-1</span>
          <span className="l33-a4-page-num">Page 1 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 2: Website Strengths & Constraints ==================== */}
      <section className="l33-a4-page" id="l41-booklet-page-2">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-1</span>
            <span>Official Textbook pp. 76–77</span>
            <span className="l33-a4-badge teal">STRENGTHS &amp; CONSTRAINTS</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Strengths and Constraints of Websites</h1>
            <div className="l33-a4-title-ar">نقاط القوة والقيود في مواقع الويب</div>
          </div>
        </header>

        <div className="l33-a4-diagram-box" style={{ textAlign: 'center' }}>
          <img
            src={websiteStrengthsConstraints.diagramImage.src}
            alt={websiteStrengthsConstraints.diagramImage.altEn}
            style={{ width: '100%', maxHeight: '46mm', objectFit: 'cover', borderRadius: '4px' }}
          />
          <div className="l33-a4-diagram-caption">
            {websiteStrengthsConstraints.diagramImage.captionEn}
          </div>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">2A. Five Main Strengths of Websites</span>
          <span className="l33-a4-sec-ar">٢أ. نقاط القوة الخمس لمواقع الويب</span>
        </div>

        {websiteStrengthsConstraints.strengths.map((s) => (
          <div key={s.num} className="l33-a4-card green" style={{ marginBottom: '0.8mm' }}>
            <p className="l33-a4-text-en">
              <strong>{s.num} {s.titleEn}:</strong> {s.detailEn}
            </p>
            <p className="l33-a4-text-ar">{s.detailAr}</p>
          </div>
        ))}

        <div className="l33-a4-sec-bar" style={{ marginTop: '1mm' }}>
          <span className="l33-a4-sec-en">2B. Three Constraints of Websites</span>
          <span className="l33-a4-sec-ar">٢ب. القيود الثلاثة لمواقع الويب</span>
        </div>

        {websiteStrengthsConstraints.constraints.map((c) => (
          <div key={c.num} className="l33-a4-card" style={{ borderLeft: '3px solid #dc2626', marginBottom: '0.8mm' }}>
            <p className="l33-a4-text-en">
              <strong>{c.num} {c.titleEn}:</strong> {c.detailEn}
            </p>
            <p className="l33-a4-text-ar">{c.detailAr}</p>
          </div>
        ))}

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-1</span>
          <span className="l33-a4-page-num">Page 2 of 3</span>
        </footer>
      </section>

      {/* ==================== PAGE 3: Choosing Media, Combining & Summary ==================== */}
      <section className="l33-a4-page" id="l41-booklet-page-3">
        <header className="l33-a4-header">
          <div className="l33-a4-meta-row">
            <span className="l33-a4-badge">UNIT 4 • LESSON 4-1</span>
            <span>Official Textbook pp. 77–80</span>
            <span className="l33-a4-badge blue">PURPOSE &amp; SUMMARY</span>
          </div>
          <div className="l33-a4-title-row">
            <h1 className="l33-a4-title-en">Choosing &amp; Combining Media + Exam Summary</h1>
            <div className="l33-a4-title-ar">اختيار ودمج الوسائط + خلاصة الامتحان</div>
          </div>
        </header>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">3. Choosing Media According to Purpose</span>
          <span className="l33-a4-sec-ar">٣. اختيار الوسيلة حسب الهدف</span>
        </div>

        <table className="l33-a4-table">
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Suitable Media</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {choosingAndCombining.purposeTable.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.purposeEn}</strong>
                  <div className="l33-a4-text-ar" style={{ fontSize: '7.6pt' }}>{row.purposeAr}</div>
                </td>
                <td><strong>{row.mediaEn}</strong></td>
                <td>{row.reasonEn}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="l33-a4-card highlight">
          <div className="l33-a4-card-head">
            <span className="l33-a4-card-title">🔗 Combining Multiple Media in Practice</span>
            <span className="l33-a4-pill sky">TV → Website → SNS</span>
          </div>
          <p className="l33-a4-text-en">{choosingAndCombining.combiningFlow.exampleEn}</p>
          <p className="l33-a4-text-ar">{choosingAndCombining.combiningFlow.exampleAr}</p>
        </div>

        <div className="l33-a4-sec-bar">
          <span className="l33-a4-sec-en">High-Yield Exam Checklist</span>
          <span className="l33-a4-sec-ar">نقاط الامتحان الذهبية</span>
        </div>

        {LESSON_41_SUMMARY.examTips.map((tip, idx) => (
          <div key={idx} className="l33-a4-card cream" style={{ marginBottom: '0.8mm' }}>
            <p className="l33-a4-text-en">• {tip.en}</p>
            <p className="l33-a4-text-ar">{tip.ar}</p>
          </div>
        ))}

        <div className="l33-a4-card" style={{ background: '#0f172a', color: '#ffffff', borderColor: '#0f172a' }}>
          <p className="l33-a4-text-en" style={{ color: '#ffffff' }}>
            <strong style={{ color: '#fbbf24' }}>⭐ Key Takeaway:</strong> {LESSON_41_SUMMARY.takeawayEn}
          </p>
          <p className="l33-a4-text-ar" style={{ color: '#e2e8f0' }}>{LESSON_41_SUMMARY.takeawayAr}</p>
        </div>

        <footer className="l33-a4-footer">
          <span>Programming &amp; AI — Secondary 2 (Languages) • Unit 4, Lesson 4-1</span>
          <span className="l33-a4-page-num">Page 3 of 3</span>
        </footer>
      </section>
    </>
  );
}
