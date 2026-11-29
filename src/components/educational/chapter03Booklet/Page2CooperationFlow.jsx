import React from 'react';
import { PAGE_2_DATA, CHAPTER_03_METADATA } from '../../../data/chapter03WebAppsData';
import RequestResponseFlowDiagram from './RequestResponseFlowDiagram';

export default function Page2CooperationFlow() {
  const { header, cooperationFlow, searchEngineNote, realWorldMatrix, weatherAppScenario } = PAGE_2_DATA;

  return (
    <article className="ch03-booklet-page a4-portrait" id="ch03-page-2" data-page-number="2" dir="ltr">
      {/* Page Header */}
      <header className="ch03-page-header">
        <div className="header-top-row">
          <div className="header-meta-left">
            <span className="subject-badge">Programming & AI</span>
            <span className="grade-badge">Sec 2 — Languages</span>
          </div>
          <div className="header-page-indicator">
            <span className="page-pill accent-blue">Page 2 of 3</span>
            <span className="page-pill-ar" dir="rtl">الصفحة الثانية</span>
          </div>
          <div className="header-meta-right">
            <span className="chapter-badge">Chapter 3 • Lesson 1</span>
            <span className="curriculum-ref" dir="rtl">تكامل الطبقات ودورة الطلب</span>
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
        {/* Section A: The 8-Step Cooperation Flow Table */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">A. {cooperationFlow.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{cooperationFlow.sectionTitleAr}</div>
          </div>

          <table className="ch03-compact-table" dir="ltr">
            <thead>
              <tr>
                <th style={{ width: '7%', textAlign: 'center' }}>Step</th>
                <th style={{ width: '18%' }}>Responsible Tier</th>
                <th style={{ width: '47%' }}>Action Performed (العملية المنفذة بالترتيب)</th>
                <th style={{ width: '28%' }}>Transferred Data / Result</th>
              </tr>
            </thead>
            <tbody>
              {cooperationFlow.steps.map((st) => (
                <tr key={st.stepNumber} style={{ backgroundColor: st.phase === 'response' ? '#f0fdf4' : '#ffffff' }}>
                  <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                    <span className={`step-circle ${st.phase}`}>
                      {st.stepNumber}
                    </span>
                  </td>
                  <td style={{ verticalAlign: 'middle' }}>
                    <div className="font-bold text-primary" dir="ltr">{st.tierEn}</div>
                    <div className="text-ar text-muted" dir="rtl">{st.tierAr}</div>
                  </td>
                  <td>
                    <div className="cell-bilingual-stack">
                      <div className="action-line-en" dir="ltr">{st.actionEn}</div>
                      <div className="action-line-ar text-ar text-muted" dir="rtl">{st.actionAr}</div>
                    </div>
                  </td>
                  <td>
                    <div className="cell-bilingual-stack">
                      <div className="data-line-en font-mono" dir="ltr">{st.dataTransferredEn}</div>
                      <div className="data-line-ar text-ar text-muted" dir="rtl">{st.dataTransferredAr}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Visual 2: The Master 8-Step Cooperation Lifecycle Diagram */}
        <section className="ch03-section">
          <RequestResponseFlowDiagram />
        </section>

        {/* Section B: Search Engine Working Mechanism */}
        <section className="ch03-section">
          <div className="search-engine-compact-box" dir="ltr">
            <div className="se-en-row" dir="ltr">
              <span className="se-label">🔍 {searchEngineNote.sectionTitleEn}: </span>
              <span className="se-body-en">{searchEngineNote.summaryEn}</span>
            </div>
            <div className="se-ar-row text-ar" dir="rtl">
              <span className="se-label-ar">آلية عمل محركات البحث: </span>
              <span className="se-body-ar">{searchEngineNote.summaryAr}</span>
            </div>
          </div>
        </section>

        {/* Section C: Real-World Applications Matrix */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">C. {realWorldMatrix.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{realWorldMatrix.sectionTitleAr}</div>
          </div>

          <table className="ch03-compact-table services-matrix" dir="ltr">
            <thead>
              <tr>
                <th style={{ width: '22%' }}>Service (نوع النظام)</th>
                <th style={{ width: '26%' }}>Frontend (Display & Interaction)</th>
                <th style={{ width: '26%' }}>Backend (Processing & Decisions)</th>
                <th style={{ width: '26%' }}>Database (Persistent Storage)</th>
              </tr>
            </thead>
            <tbody>
              {realWorldMatrix.services.map((srv, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="srv-name-stack">
                      <div className="font-bold text-primary" dir="ltr">{srv.serviceEn}</div>
                      <div className="text-ar text-muted" dir="rtl">{srv.serviceAr}</div>
                    </div>
                  </td>
                  <td>
                    <div className="matrix-cell-stack">
                      <div className="srv-en" dir="ltr">{srv.frontendEn}</div>
                      <div className="srv-ar text-ar text-muted" dir="rtl">{srv.frontendAr}</div>
                    </div>
                  </td>
                  <td>
                    <div className="matrix-cell-stack">
                      <div className="srv-en" dir="ltr">{srv.backendEn}</div>
                      <div className="srv-ar text-ar text-muted" dir="rtl">{srv.backendAr}</div>
                    </div>
                  </td>
                  <td>
                    <div className="matrix-cell-stack">
                      <div className="srv-en" dir="ltr">{srv.databaseEn}</div>
                      <div className="srv-ar text-ar text-muted" dir="rtl">{srv.databaseAr}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Section D: Weather App Scenario (External APIs) */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">D. {weatherAppScenario.sectionTitleEn}</div>
            <div className="section-title-ar" dir="rtl">{weatherAppScenario.sectionTitleAr}</div>
          </div>

          <div className="weather-compact-bar" dir="ltr">
            <div className="w-left">
              <div className="w-en-line" dir="ltr">
                <strong>Scenario: </strong>
                <span>{weatherAppScenario.scenarioEn}</span>
              </div>
              <div className="w-ar-line text-ar text-muted" dir="rtl">
                <span>{weatherAppScenario.scenarioAr}</span>
              </div>
            </div>
            <div className="w-right" dir="rtl">
              <strong>الفائدة الهندسية: </strong>
              <span className="text-ar">{weatherAppScenario.pedagogicalTakeawayAr}</span>
            </div>
          </div>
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
          <span className="page-indicator-pill">Page 2 of 3 (الصفحة الثانية)</span>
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
