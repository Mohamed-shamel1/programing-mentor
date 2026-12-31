import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';

const HEURISTIC_CASES = [
  {
    id: 'h1',
    issueEn: 'The "Submit" button stays silent for 8 seconds after clicking — users think the site froze and click 5 times.',
    issueAr: 'زر الإرسال لا يُظهر أي استجابة لمدة ٨ ثوانٍ بعد الضغط — فيظن المستخدم أن الموقع توقف ويضغط ٥ مرات.',
    answer: 'Visibility of system status',
    explanationEn: 'Showing a loading spinner / processing indicator informs users of system status immediately.',
    explanationAr: 'إظهار مؤشر تحميل/معالجة يوضح للمستخدم حالة النظام فورًا.',
  },
  {
    id: 'h2',
    issueEn: 'Clicking "Delete Account" permanently wipes the user’s data immediately with no confirmation warning.',
    issueAr: 'الضغط على "حذف الحساب" يمسح بيانات المستخدم فورًا دون رسالة تأكيد.',
    answer: 'Error prevention',
    explanationEn: 'Adding a confirmation dialog prevents accidental irreversible mistakes.',
    explanationAr: 'إضافة نافذة تأكيد تمنع وقوع المستخدم في أخطاء غير مقصودة.',
  },
  {
    id: 'h3',
    issueEn: 'On the Home page the Save button is blue on the right; on Profile it is red on the left and labeled "Store".',
    issueAr: 'في الصفحة الرئيسية زر الحفظ أزرق على اليمين، وفي الملف الشخصي أحمر على اليسار ومكتوب عليه اسم مختلف.',
    answer: 'Consistency',
    explanationEn: 'Unified design, labels, and button placement across all pages satisfy Consistency.',
    explanationAr: 'توحيد التصميم والألوان والتسميات في جميع الصفحات يحقق مبدأ الاتساق.',
  },
];

const HEURISTIC_OPTIONS = ['Consistency', 'Error prevention', 'Visibility of system status'];

/**
 * Lesson43InteractiveDemo
 * Live Web Analytics Calculator + Heuristic UI Inspector Sandbox
 */
export default function Lesson43InteractiveDemo({ showArabic = true }) {
  const [labTab, setLabTab] = useState('analytics'); // 'analytics' | 'heuristic'
  const [visits, setVisits] = useState(1000);
  const [avgPages, setAvgPages] = useState(3);
  const [singlePageExits, setSinglePageExits] = useState(550);
  const [conversions, setConversions] = useState(15);

  const [picks, setPicks] = useState({});

  const pv = visits * avgPages;
  const bounceRate = ((Math.min(singlePageExits, visits) / visits) * 100).toFixed(1);
  const cvr = ((Math.min(conversions, visits) / visits) * 100).toFixed(1);

  const diagnosis =
    Number(cvr) < 3 && pv >= 2000
      ? {
          tone: 'warn',
          en: '⚠️ High PV + Low CVR Signal! Many visitors arrive, yet very few complete the target action. Run a Usability Test or Interview (Qualitative) to discover WHY they drop off!',
          ar: '⚠️ إشارة PV مرتفع + CVR منخفض! يصل زوار كثيرون لكن قليلين جدًا يكملون الهدف. نفّذ اختبار قابلية استخدام أو مقابلات (تقييم نوعي) لمعرفة السبب!',
        }
      : Number(bounceRate) >= 60
      ? {
          tone: 'warn',
          en: '⚠️ High Bounce Rate! Most visitors leave after only the first page. Check whether the landing page matches user expectations and test qualitatively.',
          ar: '⚠️ معدل ارتداد مرتفع! أغلب الزوار يغادرون بعد الصفحة الأولى فقط. تحقق من تطابق الصفحة مع توقعات المستخدمين عبر التقييم النوعي.',
        }
      : {
          tone: 'good',
          en: '✅ Healthy Quantitative Balance! Continue tracking with Web Analytics and validate future UI tweaks with A/B Testing.',
          ar: '✅ توازن كمي جيد! واصل المتابعة بتحليلات الويب وتحقق من التحسينات المستقبلية عبر اختبار A/B.',
        };

  return (
    <section id="interactive-demo" className="l33-section" data-testid="l43-interactive-demo">
      <div className="l33-section-header">
        <h2 className="l33-section-heading-en">
          <span className="l33-section-num">Section 4</span>
          Live Web Analytics Simulator &amp; Heuristic Inspector
        </h2>
        {showArabic && (
          <div className="l33-section-heading-ar">
            المختبر التفاعلي: محاكي مؤشرات تحليلات الويب (PV / Bounce / CVR) وفحص Heuristics
          </div>
        )}
      </div>

      <div className="l33-demo-shell">
        <div className="l33-demo-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.92rem' }}>
            <Icon name="analytics" size={18} />
            <span>Website Evaluation Sandbox</span>
          </div>
          <div className="l33-demo-stage-tabs">
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setLabTab('analytics')}
            >
              1. Web Analytics Simulator
            </button>
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'heuristic' ? 'active' : ''}`}
              onClick={() => setLabTab('heuristic')}
            >
              2. Heuristic UI Inspector
            </button>
          </div>
        </div>

        <div className="l41-lab-body">
          {labTab === 'analytics' ? (
            <div>
              {/* Live KPI Cards */}
              <div className="l33-cards-3" style={{ marginBottom: '16px' }}>
                <div className="l33-concept-card indigo" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#4338ca' }}>PV (Page Views)</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b152f' }}>{pv.toLocaleString()}</div>
                  <div style={{ fontSize: '0.76rem', color: '#475569' }}>Visits × Avg Pages</div>
                </div>
                <div className="l33-concept-card amber" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#b45309' }}>Bounce Rate</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b152f' }}>{bounceRate}%</div>
                  <div style={{ fontSize: '0.76rem', color: '#475569' }}>Single-Page Exits ÷ Visits</div>
                </div>
                <div className="l33-concept-card teal" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f766e' }}>CVR (Conversion Rate)</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b152f' }}>{cvr}%</div>
                  <div style={{ fontSize: '0.76rem', color: '#475569' }}>Target Actions ÷ Visits</div>
                </div>
              </div>

              {/* Sliders */}
              <div className="l33-cards-2" style={{ marginBottom: '14px' }}>
                <div className="l41-sc-item">
                  <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem' }}>
                    <span>Total Visits</span>
                    <span>{visits}</span>
                  </label>
                  <input
                    type="range"
                    min="200"
                    max="5000"
                    step="100"
                    value={visits}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setVisits(v);
                      if (singlePageExits > v) setSinglePageExits(Math.round(v * 0.5));
                      if (conversions > v) setConversions(Math.round(v * 0.05));
                    }}
                    style={{ width: '100%', marginTop: '6px' }}
                  />
                </div>

                <div className="l41-sc-item">
                  <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem' }}>
                    <span>Average Pages Viewed / Visit</span>
                    <span>{avgPages}</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    step="1"
                    value={avgPages}
                    onChange={(e) => setAvgPages(Number(e.target.value))}
                    style={{ width: '100%', marginTop: '6px' }}
                  />
                </div>

                <div className="l41-sc-item">
                  <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem' }}>
                    <span>Left After 1st Page Only (Bounces)</span>
                    <span>{Math.min(singlePageExits, visits)}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={visits}
                    step="50"
                    value={Math.min(singlePageExits, visits)}
                    onChange={(e) => setSinglePageExits(Number(e.target.value))}
                    style={{ width: '100%', marginTop: '6px' }}
                  />
                </div>

                <div className="l41-sc-item">
                  <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem' }}>
                    <span>Completed Target Actions (Purchases)</span>
                    <span>{Math.min(conversions, visits)}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={Math.round(visits * 0.25)}
                    step="5"
                    value={Math.min(conversions, Math.round(visits * 0.25))}
                    onChange={(e) => setConversions(Number(e.target.value))}
                    style={{ width: '100%', marginTop: '6px' }}
                  />
                </div>
              </div>

              {/* Diagnostic Alert */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: diagnosis.tone === 'good' ? '1.5px solid #10b981' : '1.5px solid #f59e0b',
                  background: diagnosis.tone === 'good' ? '#ecfdf5' : '#fffbeb',
                }}
              >
                <div style={{ fontWeight: 800, color: diagnosis.tone === 'good' ? '#065f46' : '#92400e', fontSize: '0.9rem' }}>
                  {diagnosis.en}
                </div>
                {showArabic && (
                  <div className="l41-sc-item-ar" style={{ color: diagnosis.tone === 'good' ? '#065f46' : '#78350f' }}>
                    {diagnosis.ar}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                Act as a UI Expert: match each real interface problem below to the violated heuristic!
              </div>
              {HEURISTIC_CASES.map((hc, idx) => {
                const picked = picks[hc.id];
                const isCorrect = picked === hc.answer;
                return (
                  <div key={hc.id} className="l33-concept-card sky">
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>
                      Case {idx + 1}: {hc.issueEn}
                    </div>
                    {showArabic && <div className="l33-card-ar-box">{hc.issueAr}</div>}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                      {HEURISTIC_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`l41-scenario-pill ${picked === opt ? 'active' : ''}`}
                          onClick={() => setPicks((prev) => ({ ...prev, [hc.id]: opt }))}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <div
                        style={{
                          marginTop: '6px',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: isCorrect ? '#ecfdf5' : '#fef2f2',
                          border: isCorrect ? '1px solid #10b981' : '1px solid #ef4444',
                          fontSize: '0.84rem',
                        }}
                      >
                        <strong>{isCorrect ? '✅ Correct!' : `❌ Correct heuristic: ${hc.answer}`}</strong> — {hc.explanationEn}
                        {showArabic && <div className="l41-sc-item-ar">{hc.explanationAr}</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
