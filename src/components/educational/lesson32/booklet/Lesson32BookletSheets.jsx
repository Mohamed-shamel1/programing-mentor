import React from 'react';
import {
  LESSON_32_META,
  LESSON_32_SECTIONS,
  LESSON_32_SUMMARY,
} from '../../../../data/lesson32CommunicationData.js';

/**
 * Lesson32BookletSheets
 * Strictly formatted 3-Page A4 Portrait Booklet (210mm × 297mm):
 *   Page 1: Client–Server & HTTPS
 *   Page 2: HTTP Methods & Status Codes
 *   Page 3: API, JSON & Final Summary
 */
export default function Lesson32BookletSheets() {
  const { clientServer, httpHttps, httpMethods, statusCodes, apiJson } =
    LESSON_32_SECTIONS;

  const clientRole = clientServer.coreRoles[0];
  const serverRole = clientServer.coreRoles[1];
  const httpProto = httpHttps.protocols[0];
  const httpsProto = httpHttps.protocols[1];
  const getMethod = httpMethods.methods[0];
  const postMethod = httpMethods.methods[1];

  return (
    <>
      {/* =====================================================================
          PAGE 1 — CLIENT–SERVER & HTTPS
          ===================================================================== */}
      <article
        className="l32-a4-page"
        id="l32-booklet-page-1"
        data-page-number="1"
        dir="ltr"
      >
        <header className="l32-a4-header">
          <div className="l32-a4-meta-row">
            <span>PROGRAMMING &amp; AI • SECONDARY 2 (LANGUAGES)</span>
            <span className="l32-a4-badge">Unit 3 • Lesson 3-2 • Page 1 of 3</span>
            <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
              الوحدة الثالثة • الدرس 3-2 (ص ٦٢–٦٧)
            </span>
          </div>
          <div className="l32-a4-title-row">
            <h1 className="l32-a4-title-en">
              {LESSON_32_META.titleEn} — Client, Server &amp; HTTPS
            </h1>
            <span className="l32-a4-title-ar" dir="rtl">
              العميل والخادم وبروتوكول HTTPS
            </span>
          </div>
          <p className="l32-a4-subtitle">
            <span>
              <strong>Key Fact:</strong> {LESSON_32_META.keyFactEn}
            </span>
          </p>
        </header>

        <main className="l32-a4-body">
          {/* 1. Client & Server + Request & Response */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">
                1. Client–Server Model (Request &amp; Response)
              </span>
              <span className="l32-a4-sec-ar" dir="rtl">
                نموذج العميل والخادم (الطلب والاستجابة)
              </span>
            </div>

            <div className="l32-a4-grid-2" style={{ marginBottom: '2mm' }}>
              <div className="l32-a4-card emerald">
                <div className="l32-a4-card-head">
                  <span>Client (العميل)</span>
                  <span className="l32-a4-pill emerald">Requester Side</span>
                </div>
                <div>{clientRole.definitionEn}</div>
                <ul className="l32-a4-list">
                  <li>Web browsers (Chrome, Edge, Safari)</li>
                  <li>Smartphone applications &amp; websites requesting data</li>
                </ul>
                <div className="l32-a4-ar" dir="rtl">
                  {clientRole.explanationAr}
                </div>
              </div>

              <div className="l32-a4-card">
                <div className="l32-a4-card-head">
                  <span>Server (الخادم)</span>
                  <span className="l32-a4-pill">Responder Side</span>
                </div>
                <div>{serverRole.definitionEn}</div>
                <ul className="l32-a4-list">
                  <li>Processes requests &amp; runs server logic</li>
                  <li>
                    <strong>Core Rule:</strong> {clientServer.keyRuleEn}
                  </li>
                </ul>
                <div className="l32-a4-ar" dir="rtl">
                  {serverRole.explanationAr} — العديد من العملاء يطلبون وخادم واحد يستجيب.
                </div>
              </div>
            </div>

            <div className="l32-a4-grid-2">
              <div className="l32-a4-card" style={{ borderTopColor: '#1d4ed8' }}>
                <div className="l32-a4-card-head">
                  <span>Request (الطلب)</span>
                </div>
                <div>{clientServer.cycleSteps[0].descEn}</div>
                <div className="l32-a4-ar" dir="rtl">
                  {clientServer.cycleSteps[0].descAr}
                </div>
              </div>
              <div className="l32-a4-card emerald">
                <div className="l32-a4-card-head">
                  <span>Response (الاستجابة)</span>
                </div>
                <div>{clientServer.cycleSteps[1].descEn}</div>
                <div className="l32-a4-ar" dir="rtl">
                  {clientServer.cycleSteps[1].descAr}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Original Textbook Client-Server Diagram */}
          <section className="l32-a4-diagram-box">
            <img
              src={clientServer.textbookDiagram.src}
              alt={clientServer.textbookDiagram.altEn}
            />
            <div className="l32-a4-caption">
              {clientServer.textbookDiagram.captionEn} —{' '}
              <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
                {clientServer.textbookDiagram.captionAr}
              </span>
            </div>
          </section>

          {/* 3. HTTP & HTTPS Definitions + Comparison */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">2. HTTP vs. HTTPS (Protocols &amp; TLS)</span>
              <span className="l32-a4-sec-ar" dir="rtl">
                بروتوكول HTTP وبروتوكول HTTPS الآمن
              </span>
            </div>

            <div className="l32-a4-grid-2" style={{ marginBottom: '2mm' }}>
              <div className="l32-a4-card amber">
                <div className="l32-a4-card-head">
                  <span>{httpProto.nameEn}</span>
                  <span className="l32-a4-pill amber">http://</span>
                </div>
                <div>{httpProto.definitionEn}</div>
                <div className="l32-a4-ar" dir="rtl">
                  {httpProto.explanationAr}
                </div>
              </div>

              <div className="l32-a4-card emerald">
                <div className="l32-a4-card-head">
                  <span>{httpsProto.nameEn}</span>
                  <span className="l32-a4-pill emerald">https:// + TLS</span>
                </div>
                <div>{httpsProto.definitionEn}</div>
                <div className="l32-a4-ar" dir="rtl">
                  {httpsProto.explanationAr}
                </div>
              </div>
            </div>

            <table className="l32-a4-table">
              <thead>
                <tr>
                  <th style={{ width: '24%' }}>Comparison Point</th>
                  <th style={{ width: '36%' }}>HTTP (http://)</th>
                  <th style={{ width: '40%' }}>HTTPS (https://)</th>
                </tr>
              </thead>
              <tbody>
                {httpHttps.comparisonTable.slice(0, 4).map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong>{row.aspectEn}</strong>
                    </td>
                    <td>{row.http}</td>
                    <td style={{ color: '#065f46', fontWeight: 600 }}>{row.https}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="l32-a4-callout" style={{ marginTop: '1.5mm' }}>
              <strong>Security Importance (Login Pages):</strong>{' '}
              {httpHttps.pauseAndThink.answerEn}
            </div>
          </section>
        </main>

        <footer className="l32-a4-footer">
          <span>The Mentor • Unit 3: Web Applications (Lesson 3-2)</span>
          <span className="l32-a4-page-num">Page 1 of 3</span>
          <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
            البرمجة والذكاء الاصطناعي • الصف الثاني الثانوي
          </span>
        </footer>
      </article>

      {/* =====================================================================
          PAGE 2 — HTTP METHODS & STATUS CODES
          ===================================================================== */}
      <article
        className="l32-a4-page"
        id="l32-booklet-page-2"
        data-page-number="2"
        dir="ltr"
      >
        <header className="l32-a4-header">
          <div className="l32-a4-meta-row">
            <span>PROGRAMMING &amp; AI • SECONDARY 2 (LANGUAGES)</span>
            <span className="l32-a4-badge blue">Unit 3 • Lesson 3-2 • Page 2 of 3</span>
            <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
              طرق الطلب ورموز الحالة (ص ٦٤–٦٥)
            </span>
          </div>
          <div className="l32-a4-title-row">
            <h1 className="l32-a4-title-en">
              HTTP Requests, Methods (GET/POST) &amp; Status Codes
            </h1>
            <span className="l32-a4-title-ar" dir="rtl">
              طلبات HTTP وطرق GET / POST ورموز الحالة
            </span>
          </div>
          <p className="l32-a4-subtitle">
            <span>
              <strong>Core Rule:</strong> {httpMethods.goldenRuleEn}
            </span>
            <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
              {httpMethods.goldenRuleAr}
            </span>
          </p>
        </header>

        <main className="l32-a4-body">
          {/* 1. HTTP Request & Response Relationship */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">
                3. HTTP Requests &amp; Responses (GET vs. POST)
              </span>
              <span className="l32-a4-sec-ar" dir="rtl">
                طلبات واستجابات HTTP وطرق الإرسال والجلب
              </span>
            </div>

            <div className="l32-a4-callout" style={{ marginBottom: '2mm', borderLeftColor: '#1d4ed8' }}>
              <strong>Request &amp; Response Relationship:</strong>{' '}
              {httpMethods.relationshipNoteEn}
              <div className="l32-a4-ar" dir="rtl">
                {httpMethods.relationshipNoteAr}
              </div>
            </div>

            <div className="l32-a4-grid-2" style={{ marginBottom: '2mm' }}>
              <div className="l32-a4-card emerald">
                <div className="l32-a4-card-head">
                  <span>GET Method</span>
                  <span className="l32-a4-pill emerald">Retrieve Data</span>
                </div>
                <div>{getMethod.definitionEn}</div>
                <ul className="l32-a4-list">
                  {getMethod.examples.slice(0, 2).map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
                <div className="l32-a4-ar" dir="rtl">
                  <strong>{getMethod.purposeAr}:</strong> {getMethod.explanationAr}
                </div>
              </div>

              <div className="l32-a4-card indigo">
                <div className="l32-a4-card-head">
                  <span>POST Method</span>
                  <span className="l32-a4-pill">Send Data</span>
                </div>
                <div>{postMethod.definitionEn}</div>
                <ul className="l32-a4-list">
                  {postMethod.examples.slice(0, 2).map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
                <div className="l32-a4-ar" dir="rtl">
                  <strong>{postMethod.purposeAr}:</strong> {postMethod.explanationAr}
                </div>
              </div>
            </div>

            <table className="l32-a4-table">
              <thead>
                <tr>
                  <th style={{ width: '24%' }}>Comparison</th>
                  <th style={{ width: '38%' }}>GET Method</th>
                  <th style={{ width: '38%' }}>POST Method</th>
                </tr>
              </thead>
              <tbody>
                {httpMethods.comparisonTable.map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong>{row.featureEn}</strong>
                    </td>
                    <td style={{ color: '#065f46', fontWeight: 600 }}>{row.get}</td>
                    <td style={{ color: '#3730a3', fontWeight: 600 }}>{row.post}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 2. Request-Response Flow Diagram (SVG) */}
          <section className="l32-a4-diagram-box">
            <svg viewBox="0 0 760 92" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="756" height="88" rx="5" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="16" y="16" width="165" height="60" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
              <text x="98.5" y="38" fill="#065f46" fontSize="10.5" fontWeight="800" textAnchor="middle">Client (Browser / App)</text>
              <text x="98.5" y="54" fill="#047857" fontSize="8.8" textAnchor="middle">Sends HTTP Request</text>
              <text x="98.5" y="66" fill="#047857" fontSize="8.5" textAnchor="middle">(GET or POST + URL)</text>

              <line x1="186" y1="34" x2="554" y2="34" stroke="#1d4ed8" strokeWidth="2" />
              <polygon points="552,29 563,34 552,39" fill="#1d4ed8" />
              <rect x="260" y="18" width="230" height="19" rx="3" fill="#eff6ff" stroke="#93c5fd" />
              <text x="375" y="31" fill="#1e40af" fontSize="9.2" fontWeight="800" textAnchor="middle">HTTP Request: Method (GET / POST)</text>

              <line x1="560" y1="60" x2="196" y2="60" stroke="#059669" strokeWidth="2" />
              <polygon points="198,55 187,60 198,65" fill="#059669" />
              <rect x="248" y="63" width="256" height="19" rx="3" fill="#ecfdf5" stroke="#6ee7b7" />
              <text x="376" y="76" fill="#065f46" fontSize="9.2" fontWeight="800" textAnchor="middle">HTTP Response: Status (200 / 404 / 500) + Data</text>

              <rect x="570" y="16" width="174" height="60" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.4" />
              <text x="657" y="38" fill="#1e3a8a" fontSize="10.5" fontWeight="800" textAnchor="middle">Web / App Server</text>
              <text x="657" y="54" fill="#1d4ed8" fontSize="8.8" textAnchor="middle">Processes Request &amp;</text>
              <text x="657" y="66" fill="#1d4ed8" fontSize="8.5" textAnchor="middle">Returns Status + Payload</text>
            </svg>
            <div className="l32-a4-caption">
              Request–Response Lifecycle: Every HTTP Request receives a matching HTTP Response with a Status Code.
            </div>
          </section>

          {/* 3. HTTP Status Codes */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">4. HTTP Status Codes (200 • 404 • 500)</span>
              <span className="l32-a4-sec-ar" dir="rtl">
                رموز حالة استجابة الخادم
              </span>
            </div>

            <div className="l32-a4-grid-3">
              {statusCodes.codes.map((sc) => (
                <div
                  key={sc.code}
                  className={`l32-a4-card ${
                    sc.tone === 'warning'
                      ? 'amber'
                      : sc.tone === 'danger'
                      ? 'danger'
                      : 'emerald'
                  }`}
                >
                  <div className="l32-a4-card-head">
                    <span style={{ fontFamily: 'monospace', fontSize: '12pt', fontWeight: 900 }}>
                      {sc.code}
                    </span>
                    <span
                      className={`l32-a4-pill ${
                        sc.tone === 'warning'
                          ? 'amber'
                          : sc.tone === 'danger'
                          ? 'danger'
                          : 'emerald'
                      }`}
                    >
                      {sc.labelEn}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: '0.6mm' }}>
                    {sc.meaningEn}
                  </div>
                  <div style={{ fontSize: '7.5pt', color: '#334155' }}>
                    <strong>Example:</strong> {sc.practicalExampleEn}
                  </div>
                  <div className="l32-a4-ar" dir="rtl">
                    <strong>{sc.labelAr}:</strong> {sc.meaningAr}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="l32-a4-footer">
          <span>The Mentor • Unit 3: Web Applications (Lesson 3-2)</span>
          <span className="l32-a4-page-num">Page 2 of 3</span>
          <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
            البرمجة والذكاء الاصطناعي • الصف الثاني الثانوي
          </span>
        </footer>
      </article>

      {/* =====================================================================
          PAGE 3 — API, JSON & FINAL SUMMARY
          ===================================================================== */}
      <article
        className="l32-a4-page"
        id="l32-booklet-page-3"
        data-page-number="3"
        dir="ltr"
      >
        <header className="l32-a4-header">
          <div className="l32-a4-meta-row">
            <span>PROGRAMMING &amp; AI • SECONDARY 2 (LANGUAGES)</span>
            <span className="l32-a4-badge indigo">Unit 3 • Lesson 3-2 • Page 3 of 3</span>
            <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
              واجهات البرمجة وملخص الدرس (ص ٦٤–٦٧)
            </span>
          </div>
          <div className="l32-a4-title-row">
            <h1 className="l32-a4-title-en">
              API, JSON, Important Differences &amp; Lesson Summary
            </h1>
            <span className="l32-a4-title-ar" dir="rtl">
              واجهة API وصيغة JSON والفروق والملخص النهائي
            </span>
          </div>
        </header>

        <main className="l32-a4-body">
          {/* 1. API & JSON Definitions + Examples */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">
                5. API &amp; JSON (Exchanging Structured Data)
              </span>
              <span className="l32-a4-sec-ar" dir="rtl">
                واجهة برمجة التطبيقات API وصيغة JSON
              </span>
            </div>

            <div className="l32-a4-grid-2">
              <div className="l32-a4-card indigo">
                <div className="l32-a4-card-head">
                  <span>API (Application Programming Interface)</span>
                  <span className="l32-a4-pill">Contract</span>
                </div>
                <div>
                  <strong>Definition:</strong> {apiJson.apiSection.definitionEn}
                </div>
                <div style={{ marginTop: '0.8mm', fontSize: '7.6pt' }}>
                  <strong>Practical Example:</strong> {apiJson.apiSection.frontendBackendFlowEn}
                </div>
                <div className="l32-a4-ar" dir="rtl">
                  {apiJson.apiSection.explanationAr}
                </div>
              </div>

              <div className="l32-a4-card emerald">
                <div className="l32-a4-card-head">
                  <span>JSON (JavaScript Object Notation)</span>
                  <span className="l32-a4-pill emerald">Data Format</span>
                </div>
                <div>
                  <strong>Definition:</strong> {apiJson.jsonSection.definitionEn} {apiJson.jsonSection.whyUsefulEn}
                </div>
                <pre className="l32-a4-code">{`{"lesson": "3-2", "status": 200, "items": ["API", "JSON"]}`}</pre>
                <div className="l32-a4-ar" dir="rtl">
                  {apiJson.jsonSection.whyUsefulAr}
                </div>
              </div>
            </div>
          </section>

          {/* 2. API-JSON Communication Diagram + Weather App Example */}
          <section className="l32-a4-grid-2" style={{ alignItems: 'stretch' }}>
            <div className="l32-a4-diagram-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <svg viewBox="0 0 360 118" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="356" height="114" rx="5" fill="#ffffff" stroke="#e2e8f0" />
                <rect x="110" y="8" width="140" height="24" rx="4" fill="#ecfdf5" stroke="#059669" strokeWidth="1.2" />
                <text x="180" y="23" fill="#065f46" fontSize="9.5" fontWeight="800" textAnchor="middle">Client / Frontend</text>

                <line x1="180" y1="32" x2="180" y2="49" stroke="#1d4ed8" strokeWidth="1.8" />
                <polygon points="176,47 180,53 184,47" fill="#1d4ed8" />
                <text x="242" y="45" fill="#1e40af" fontSize="8.2" fontWeight="700">API Request</text>

                <rect x="110" y="54" width="140" height="24" rx="4" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.2" />
                <text x="180" y="69" fill="#1e3a8a" fontSize="9.5" fontWeight="800" textAnchor="middle">Backend / Server</text>

                <line x1="180" y1="78" x2="180" y2="95" stroke="#059669" strokeWidth="1.8" />
                <polygon points="176,93 180,99 184,93" fill="#059669" />
                <text x="242" y="91" fill="#065f46" fontSize="8.2" fontWeight="700">JSON Response</text>

                <rect x="110" y="99" width="140" height="14" rx="3" fill="#ecfdf5" stroke="#059669" />
                <text x="180" y="109" fill="#065f46" fontSize="8" fontWeight="700" textAnchor="middle">Client Displays Data</text>
              </svg>
              <div className="l32-a4-caption">API–JSON Communication Diagram</div>
            </div>

            <div className="l32-a4-card amber">
              <div className="l32-a4-card-head">
                <span>{apiJson.weatherAppExample.titleEn}</span>
                <span className="l32-a4-pill amber">Textbook Case</span>
              </div>
              <div style={{ fontSize: '7.6pt' }}>
                {apiJson.weatherAppExample.scenarioEn}
              </div>
              <ul className="l32-a4-list">
                {apiJson.weatherAppExample.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
              <div className="l32-a4-ar" dir="rtl">
                {apiJson.weatherAppExample.scenarioAr}
              </div>
            </div>
          </section>

          {/* 3. Important Differences Table */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">
                6. Important Differences (Do Not Confuse Concepts)
              </span>
              <span className="l32-a4-sec-ar" dir="rtl">
                فروق جوهرية يجب التمييز بينها
              </span>
            </div>

            <table className="l32-a4-table">
              <thead>
                <tr>
                  <th style={{ width: '18%' }}>Concept</th>
                  <th style={{ width: '18%' }}>Category</th>
                  <th style={{ width: '64%' }}>Specific Role in Web Communication</th>
                </tr>
              </thead>
              <tbody>
                {apiJson.differentiationGuide.map((row) => (
                  <tr key={row.concept}>
                    <td>
                      <strong>{row.concept}</strong>
                    </td>
                    <td style={{ color: '#3730a3', fontWeight: 700 }}>{row.category}</td>
                    <td>
                      {row.roleEn}{' '}
                      <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#475569' }}>
                        ({row.roleAr})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 4. Final Lesson Summary */}
          <section>
            <div className="l32-a4-sec-bar">
              <span className="l32-a4-sec-en">7. Final Lesson Summary</span>
              <span className="l32-a4-sec-ar" dir="rtl">
                الملخص النهائي للدرس
              </span>
            </div>
            <div className="l32-a4-callout" style={{ borderLeftColor: '#059669', background: '#f0fdf4' }}>
              <strong>Key Takeaway:</strong> {LESSON_32_SUMMARY.takeawayEn}
              <div className="l32-a4-ar" dir="rtl" style={{ borderTopColor: '#bbf7d0' }}>
                {LESSON_32_SUMMARY.takeawayAr}
              </div>
            </div>
          </section>
        </main>

        <footer className="l32-a4-footer">
          <span>The Mentor • Unit 3: Web Applications (Lesson 3-2)</span>
          <span className="l32-a4-page-num">Page 3 of 3</span>
          <span dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
            البرمجة والذكاء الاصطناعي • الصف الثاني الثانوي
          </span>
        </footer>
      </article>
    </>
  );
}

