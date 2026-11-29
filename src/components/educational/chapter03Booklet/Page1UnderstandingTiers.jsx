import React from 'react';
import { PAGE_1_DATA, CHAPTER_03_METADATA } from '../../../data/chapter03WebAppsData';
import ThreeTierArchitectureDiagram from './ThreeTierArchitectureDiagram';

export default function Page1UnderstandingTiers() {
  const { header, webAppIntro, architecturePhilosophy, tiers, comparisonTable } = PAGE_1_DATA;

  return (
    <article className="ch03-booklet-page a4-portrait" id="ch03-page-1" data-page-number="1" dir="ltr">
      {/* Page Header */}
      <header className="ch03-page-header">
        <div className="header-top-row">
          <div className="header-meta-left">
            <span className="subject-badge">Programming & AI</span>
            <span className="grade-badge">Sec 2 — Languages</span>
          </div>
          <div className="header-page-indicator">
            <span className="page-pill">Page 1 of 3</span>
            <span className="page-pill-ar" dir="rtl">الصفحة الأولى</span>
          </div>
          <div className="header-meta-right">
            <span className="chapter-badge">Chapter 3 • Lesson 1</span>
            <span className="curriculum-ref" dir="rtl">الطبقات الثلاث للويب</span>
          </div>
        </div>

        <div className="header-title-block">
          <h1 className="header-main-title">
            <span className="title-en">{header.titleEn}</span>
            <span className="title-sep">—</span>
            <span className="title-ar" dir="rtl">{header.titleAr}</span>
          </h1>
          <p className="header-subtitle">
            <span className="sub-en">{header.subtitleEn}</span>
            <span className="sub-sep">•</span>
            <span className="sub-ar" dir="rtl">{header.subtitleAr}</span>
          </p>
        </div>
      </header>

      {/* Page Content Body */}
      <main className="ch03-page-body">
        {/* Section A: What Is a Web Application? */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">A. {webAppIntro.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{webAppIntro.sectionTitleAr}</div>
          </div>

          <div className="p1-intro-container" dir="ltr">
            <div className="p1-def-row">
              <div className="def-col-en" dir="ltr">
                <p className="def-text-en">
                  <strong>Definition:</strong> {webAppIntro.officialDefinitionEn}
                </p>
              </div>
              <div className="def-col-ar text-ar" dir="rtl">
                <p className="def-text-ar">
                  <strong>الشرح المبسط:</strong> {webAppIntro.pedagogicalExplanationAr}
                </p>
              </div>
            </div>

            <div className="p1-chars-examples-row" dir="ltr">
              <div className="chars-strip" dir="ltr">
                <span className="char-badge">Browser-Based (بلا تثبيت محلي)</span>
                <span className="char-badge">Centralized Cloud Data</span>
                <span className="char-badge">Cross-Platform</span>
              </div>
              <div className="examples-pill-row" dir="ltr">
                <span className="font-bold text-muted" style={{ fontSize: '7.5pt' }}>Examples:</span>
                {webAppIntro.familiarExamples.map((ex, idx) => (
                  <span key={idx} className="example-pill">
                    <strong>{ex.name}</strong> <small>({ex.categoryEn})</small>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section B: Architecture Philosophy */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">B. {architecturePhilosophy.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{architecturePhilosophy.sectionTitleAr}</div>
          </div>

          <div className="philosophy-strip-3col" dir="ltr">
            {architecturePhilosophy.coreBenefits.map((b, idx) => (
              <div key={idx} className="phil-col" dir="ltr">
                <div className="phil-title" dir="ltr">
                  <span className="phil-num">{idx + 1}</span>
                  <span className="font-bold">{b.titleEn}</span>
                  <span className="phil-ar text-ar text-muted font-normal" dir="rtl">({b.titleAr})</span>
                </div>
                <div className="phil-text" dir="ltr">
                  <div className="phil-desc-en" dir="ltr">{b.descEn}</div>
                  <div className="phil-desc-ar text-ar text-muted" dir="rtl">{b.descAr}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Visual 1: Architectural Overview Diagram */}
        <section className="ch03-section">
          <ThreeTierArchitectureDiagram />
        </section>

        {/* Sections C, D, E: The Three Tiers Breakdown (Strict 3-Column Grid) */}
        <section className="ch03-section">
          <div className="tiers-grid-3col" dir="ltr">
            {tiers.map((t) => (
              <div key={t.id} className="tier-card" style={{ borderColor: t.borderLight }} dir="ltr">
                {/* Header with Clean Separation */}
                <div className="tier-card-header" style={{ backgroundColor: t.badgeColor }}>
                  <div className="t-header-top">
                    <span className="t-number-badge">Tier {t.number}</span>
                    <span className="t-name-ar text-ar" dir="rtl">{t.nameAr}</span>
                  </div>
                  <div className="t-name-en font-bold" dir="ltr">{t.nameEn}</div>
                </div>

                {/* Body */}
                <div className="tier-card-body" dir="ltr">
                  <div className="t-def-box">
                    <p className="t-def-en font-medium" dir="ltr">{t.definitionEn}</p>
                    <p className="t-def-ar text-ar text-muted" dir="rtl">{t.explanationAr}</p>
                  </div>

                  <ul className="t-resp-compact-list" dir="ltr">
                    {t.responsibilities.slice(0, 3).map((r, rIdx) => (
                      <li key={rIdx} className="t-resp-compact-item" dir="ltr">
                        <div className="r-en-row" dir="ltr">
                          <span className="t-bullet">▸</span>
                          <span className="r-en-text" dir="ltr">{r.en}</span>
                        </div>
                        <div className="r-ar-row text-ar text-muted" dir="rtl">{r.ar}</div>
                      </li>
                    ))}
                  </ul>

                  <div className="t-footer-pill-row" dir="ltr">
                    <div className="t-ex-box" dir="ltr">
                      <strong>Ex: </strong>
                      <span className="ex-text">{t.realWorldExampleEn}</span>
                    </div>
                    <div className="kw-strip" dir="ltr">
                      {t.keyTerms.slice(0, 3).join(' • ')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section F: Summary Comparative Table */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">F. {comparisonTable.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{comparisonTable.sectionTitleAr}</div>
          </div>

          <table className="ch03-compact-table p1-summary-table" dir="ltr">
            <thead>
              <tr>
                <th style={{ width: '18%' }}>Tier (الطبقة)</th>
                <th style={{ width: '22%' }}>Location & Visibility</th>
                <th style={{ width: '32%' }}>Primary Role (الدور الأساسي)</th>
                <th style={{ width: '16%' }}>Examples</th>
                <th style={{ width: '12%' }}>Keywords</th>
              </tr>
            </thead>
            <tbody>
              {comparisonTable.rows.map((row, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="tier-cell-stack">
                      <span className="font-bold text-primary" dir="ltr">{row.tierEn}</span>
                      <span className="text-ar text-muted" dir="rtl">{row.tierAr}</span>
                    </div>
                  </td>
                  <td>
                    <div className="tier-cell-stack">
                      <span dir="ltr">{row.locationEn}</span>
                      <span className="text-ar text-muted" dir="rtl">{row.locationAr}</span>
                    </div>
                  </td>
                  <td>
                    <div className="tier-cell-stack">
                      <span className="text-primary font-semibold" dir="ltr">{row.coreRoleEn}</span>
                      <span className="text-ar text-muted" dir="rtl">{row.coreRoleAr}</span>
                    </div>
                  </td>
                  <td dir="ltr">
                    <span>{row.examplesEn}</span>
                  </td>
                  <td dir="ltr">
                    <strong className="text-primary">{row.examKeywords}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      {/* Page Footer */}
      <footer className="ch03-page-footer">
        <div className="footer-left">
          <span>{CHAPTER_03_METADATA.subjectEn}</span>
          <span className="footer-sep">•</span>
          <span>{CHAPTER_03_METADATA.disclaimerEn}</span>
        </div>
        <div className="footer-center">
          <span className="page-indicator-pill">Page 1 of 3 (الصفحة الأولى)</span>
        </div>
        <div className="footer-right">
          <span dir="rtl">{CHAPTER_03_METADATA.subjectAr}</span>
          <span className="footer-sep">•</span>
          <span>2026/2027 Academic Year</span>
        </div>
      </footer>
    </article>
  );
}
