import React from 'react';
import { PAGE_3_DATA, CHAPTER_03_METADATA } from '../../../data/chapter03WebAppsData';

export default function Page3ExamPrepAndPractice() {
  const { header, scenariosTable, keyDistinctions, essayQuestions, commonPitfalls, quickCapsule } = PAGE_3_DATA;

  return (
    <article className="ch03-booklet-page a4-portrait" id="ch03-page-3" data-page-number="3" dir="ltr">
      {/* Page Header */}
      <header className="ch03-page-header">
        <div className="header-top-row">
          <div className="header-meta-left">
            <span className="subject-badge">Programming & AI</span>
            <span className="grade-badge">Sec 2 — Languages</span>
          </div>
          <div className="header-page-indicator">
            <span className="page-pill accent-purple">Page 3 of 3</span>
            <span className="page-pill-ar" dir="rtl">الصفحة الثالثة والأخيرة</span>
          </div>
          <div className="header-meta-right">
            <span className="chapter-badge">Chapter 3 • Lesson 1</span>
            <span className="curriculum-ref" dir="rtl">بنك الأسئلة والتدريب الامتحاني</span>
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
        {/* Priority 1: Which Tier is Responsible Scenario Table (10 items in 2 balanced columns) */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">1. Which Tier Is Responsible? (Scenario Mapping Table)</div>
            <div className="section-title-ar" dir="rtl">تحديد الطبقة المسؤولة عن العمليات (10 سيناريوهات امتحانية)</div>
          </div>

          <div className="scenarios-grid-2col">
            <table className="ch03-compact-table scenario-table" dir="ltr">
              <thead>
                <tr>
                  <th style={{ width: '56%' }}>Task / Operation (1–5)</th>
                  <th style={{ width: '18%', textAlign: 'center' }}>Tier</th>
                  <th style={{ width: '26%' }}>Rationale / التعليل</th>
                </tr>
              </thead>
              <tbody>
                {scenariosTable.items.slice(0, 5).map((it, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="task-cell-stack">
                        <div className="task-en-line" dir="ltr">
                          <span className="font-bold text-primary">{idx + 1}. </span>
                          <span className="task-en-text font-semibold">{it.taskEn}</span>
                        </div>
                        <div className="task-ar-line text-ar text-muted" dir="rtl">{it.taskAr}</div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                      <span className="badge-tier-sm" style={{ backgroundColor: it.color }}>
                        {it.tierEn}
                      </span>
                    </td>
                    <td style={{ verticalAlign: 'middle' }}>
                      <div className="rationale-text font-medium" dir="ltr">{it.rationaleEn}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <table className="ch03-compact-table scenario-table" dir="ltr">
              <thead>
                <tr>
                  <th style={{ width: '56%' }}>Task / Operation (6–10)</th>
                  <th style={{ width: '18%', textAlign: 'center' }}>Tier</th>
                  <th style={{ width: '26%' }}>Rationale / التعليل</th>
                </tr>
              </thead>
              <tbody>
                {scenariosTable.items.slice(5, 10).map((it, idx) => (
                  <tr key={idx + 5}>
                    <td>
                      <div className="task-cell-stack">
                        <div className="task-en-line" dir="ltr">
                          <span className="font-bold text-primary">{idx + 6}. </span>
                          <span className="task-en-text font-semibold">{it.taskEn}</span>
                        </div>
                        <div className="task-ar-line text-ar text-muted" dir="rtl">{it.taskAr}</div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                      <span className="badge-tier-sm" style={{ backgroundColor: it.color }}>
                        {it.tierEn}
                      </span>
                    </td>
                    <td style={{ verticalAlign: 'middle' }}>
                      <div className="rationale-text font-medium" dir="ltr">{it.rationaleEn}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Priority 2: Key Conceptual Distinctions */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">2. Critical Conceptual Distinctions (Key Exam Comparisons)</div>
            <div className="section-title-ar" dir="rtl">فروق امتحانية دقيقة وجوهرية بين الطبقات</div>
          </div>

          <div className="distinctions-strip-3col" dir="ltr">
            {keyDistinctions.items.map((d, idx) => (
              <div key={idx} className="dist-box" dir="ltr">
                <div className="dist-h" dir="ltr">⚡ {d.titleEn}</div>
                <div className="dist-en-t" dir="ltr">{d.descEn}</div>
                <div className="dist-ar-t text-ar text-muted" dir="rtl">{d.descAr}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Priority 3: 4 Essential Essay Questions with Suggested Model Answers (2x2 Grid) */}
        <section className="ch03-section">
          <div className="section-header-bar compact">
            <div className="section-title-en">3. Essential Essay Questions & Suggested Model Answers</div>
            <div className="section-title-ar" dir="rtl">الأسئلة المقالية الأربعة ونماذج الإجابة المقترحة</div>
          </div>

          <div className="essay-grid-2x2" dir="ltr">
            {essayQuestions.questions.map((q) => (
              <div key={q.id} className="essay-item-card" dir="ltr">
                <div className="eq-q-row">
                  <span className="eq-tag">{q.directiveEn}</span>
                  <div className="eq-q-title">
                    <div className="eq-q-en font-bold" dir="ltr">{q.questionEn}</div>
                    <div className="eq-q-ar text-ar text-muted" dir="rtl">{q.questionAr}</div>
                  </div>
                </div>

                <div className="model-ans-box" dir="ltr">
                  <div className="model-label-row">
                    <span className="model-label-en">SUGGESTED MODEL ANSWER</span>
                    <span className="model-label-ar text-ar" dir="rtl">(إجابة نموذجية مقترحة):</span>
                  </div>
                  <p className="model-ans-text font-medium" dir="ltr">{q.suggestedAnswerEn}</p>
                </div>

                <div className="eq-meta-strip">
                  <div className="eq-keys" dir="ltr">
                    <strong>Keys: </strong>
                    <span>{q.keyKeywordsEn.slice(0, 3).join(' • ')}</span>
                  </div>
                  <div className="eq-tip text-ar" dir="rtl">
                    💡 {q.examTipAr}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Priority 4: Top 5 Common Pitfalls & Traps */}
        <section className="ch03-section">
          <div className="section-header-bar compact warning-bar">
            <div className="section-title-en">4. Top 5 Common Exam Pitfalls & Misconceptions</div>
            <div className="section-title-ar" dir="rtl">أشهر 5 أخطاء يقع فيها الطلاب في الامتحانات</div>
          </div>

          <div className="pitfalls-strip-5col" dir="ltr">
            {commonPitfalls.pitfalls.map((p) => (
              <div key={p.number} className="pf-card" dir="ltr">
                <div className="pf-header" dir="ltr">
                  <strong className="pf-tag">⚠️ Trap #{p.number}</strong>
                </div>
                <div className="pf-corr-en font-semibold" dir="ltr">{p.correctionEn}</div>
                <div className="pf-corr-ar text-ar text-muted" dir="rtl">{p.correctionAr}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Priority 5: Quick Revision Capsule (Golden Summary) */}
        <section className="ch03-section">
          <div className="section-header-bar compact capsule-bar">
            <div className="section-title-en">5. 'Remember Before Your Exam' Quick Summary Capsule</div>
            <div className="section-title-ar" dir="rtl">كبسولة التذكر السريع قبل اللجنة (ملخص ذهبي)</div>
          </div>

          <div className="capsule-ribbon" dir="ltr">
            {quickCapsule.summaryLines.map((line, idx) => (
              <div key={idx} className="cap-col" dir="ltr">
                <div className="cap-header font-bold text-primary">
                  <span dir="ltr">{line.tierEn}</span>{' '}
                  <span className="text-ar text-muted font-normal" dir="rtl">({line.tierAr})</span>
                </div>
                <div className="cap-en-text font-medium" dir="ltr">{line.capsuleEn}</div>
                <div className="cap-ar-text text-ar text-muted" dir="rtl">{line.capsuleAr}</div>
              </div>
            ))}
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
          <span className="page-indicator-pill">Page 3 of 3 (الصفحة الثالثة والأخيرة)</span>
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
