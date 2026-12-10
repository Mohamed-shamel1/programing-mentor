import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';

/**
 * Lesson33InteractiveDemo
 * Core Classroom Interactive Demonstration requested in Lesson 3-3 Section 5:
 *   Single continuous example: "Student Registration Page" across 3 stages:
 *     Stage 1 — HTML (Structure: Heading, Name Input, Email Input, Register Button + live preview)
 *     Stage 2 — CSS (Appearance: Before/After CSS toggle showing colors, spacing, borders, typography)
 *     Stage 3 — JavaScript (Behavior: Click event, form validation, success message, dynamic counter update)
 * Works 100% locally in-browser without any backend or network calls.
 */
export default function Lesson33InteractiveDemo({ showArabic = true }) {
  const [stage, setStage] = useState(1); // 1 | 2 | 3
  const [cssBeforeAfter, setCssBeforeAfter] = useState('after'); // used on Stage 2 ('before' | 'after')
  const [studentName, setStudentName] = useState('Omar Hassan');
  const [studentEmail, setStudentEmail] = useState('omar@school.edu.eg');
  const [registeredList, setRegisteredList] = useState(['Sara Ahmed']);
  const [statusMessage, setStatusMessage] = useState(null); // { type: 'ok'|'error'|'info', textEn, textAr }

  const isCssApplied = stage === 3 || (stage === 2 && cssBeforeAfter === 'after');
  const isJsActive = stage === 3;

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!isJsActive) {
      setStatusMessage({
        type: 'info',
        textEn: 'Static stage: Switch to Stage 3 (JavaScript) to activate validation & dynamic click behavior.',
        textAr: 'هذه مرحلة ثابتة بدون برمجة — انتقل إلى المرحلة ٣ (JavaScript) لتفعيل التحقق من البيانات والتفاعل.',
      });
      return;
    }

    const cleanName = studentName.trim();
    const cleanEmail = studentEmail.trim();

    if (!cleanName || cleanName.length < 2) {
      setStatusMessage({
        type: 'error',
        textEn: 'Validation Error: Please enter the student name (at least 2 characters).',
        textAr: 'خطأ تحقق: يرجى إدخال اسم الطالب أولًا (حرفان على الأقل).',
      });
      return;
    }

    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setStatusMessage({
        type: 'error',
        textEn: 'Validation Error: Please enter a valid email address containing "@" and ".".',
        textAr: 'خطأ تحقق: يرجى إدخال بريد إلكتروني صحيح يحتوي على علامة @.',
      });
      return;
    }

    setRegisteredList((prev) => [...prev, cleanName]);
    setStatusMessage({
      type: 'ok',
      textEn: `Registration Successful! Welcome, ${cleanName} (${cleanEmail}). Total registered updated dynamically!`,
      textAr: `تم التسجيل بنجاح! أهلاً بك يا ${cleanName} — تم تحديث العداد والقائمة ديناميكيًا دون إعادة تحميل الصفحة.`,
    });
  };

  const resetDemo = () => {
    setStudentName('Omar Hassan');
    setStudentEmail('omar@school.edu.eg');
    setRegisteredList(['Sara Ahmed']);
    setStatusMessage(null);
  };

  const codeSnippets = {
    1: `<!-- Stage 1: HTML ONLY (Structure / Skeleton) -->
<h1>Student Registration</h1>
<form>
  <label>Student Name:</label>
  <input type="text" placeholder="Enter name" />

  <label>Email:</label>
  <input type="email" placeholder="student@school.edu" />

  <button type="submit">Register</button>
</form>
<!-- Defines elements on page, no colors or behavior yet -->`,
    2:
      cssBeforeAfter === 'before'
        ? `<!-- Stage 2 (Before CSS Toggle): Plain HTML without styling -->
<!-- Toggle "Apply CSS Styling" to see appearance transform! -->
<div class="plain-box">
  <h1>Student Registration</h1>
  <input type="text" />
  <button>Register</button>
</div>`
        : `/* Stage 2: + CSS (Appearance & Styling) */
.reg-card {
  background: #ffffff;
  border: 2px solid #0284c7;
  border-radius: 12px;
  padding: 20px;
  font-family: 'Outfit', sans-serif;
}
.reg-btn {
  background: #0284c7;
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 8px;
}`,
    3: `// Stage 3: + JavaScript (Behavior & Interactivity)
registerBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (!nameInput.value.trim() || !emailInput.value.includes('@')) {
    statusBox.textContent = 'Validation Error: Check name & email!';
    return;
  }
  totalCount += 1; // Updates ONLY part of screen!
  statusBox.textContent = 'Welcome ' + nameInput.value + '!';
});`,
  };

  return (
    <section
      id="interactive-demo"
      className="l33-section"
      data-testid="l33-interactive-demo"
    >
      <div className="l33-section-header">
        <h2 className="l33-section-heading-en">
          <span className="l33-section-num">Classroom Lab</span>
          Interactive Demo — Building a Student Registration Page
        </h2>
        {showArabic && (
          <span className="l33-section-heading-ar" dir="rtl">
            تجربة عملية تفاعلية: بناء صفحة تسجيل طالب على ٣ مراحل
          </span>
        )}
      </div>

      <p className="l33-lead-text">
        Switch through the three stages below during class explanation to see how one{' '}
        <strong>Student Registration Page</strong> evolves from raw <strong>HTML structure</strong>, to styled{' '}
        <strong>CSS appearance</strong>, to interactive <strong>JavaScript behavior</strong>.
      </p>
      {showArabic && (
        <div className="l33-ar-lead" dir="rtl">
          انتقل بين المراحل الثلاث لمشاهدة تطور نفس الصفحة: من هيكل <strong>HTML</strong> الخام، إلى تنسيق{' '}
          <strong>CSS</strong> البصري، ثم تفاعل <strong>JavaScript</strong> والتحقق الفوري من البيانات.
        </div>
      )}

      <div className="l33-demo-shell">
        <div className="l33-demo-topbar">
          <div>
            <strong style={{ fontSize: '0.96rem' }}>
              Live Classroom Sandbox: Student Registration Page
            </strong>
            <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
              {stage === 1 && 'Stage 1 focus: HTML is responsible for Structure'}
              {stage === 2 && 'Stage 2 focus: CSS is responsible for Appearance'}
              {stage === 3 && 'Stage 3 focus: JavaScript is responsible for Behavior & Interactivity'}
            </div>
          </div>

          <div className="l33-demo-stage-tabs" role="tablist" aria-label="Frontend Technology Stages">
            <button
              type="button"
              className={`l33-stage-btn ${stage === 1 ? 'active' : ''}`}
              onClick={() => {
                setStage(1);
                setStatusMessage(null);
              }}
              data-testid="demo-stage-1-btn"
            >
              1. HTML (Structure)
            </button>
            <button
              type="button"
              className={`l33-stage-btn ${stage === 2 ? 'active' : ''}`}
              onClick={() => {
                setStage(2);
                setCssBeforeAfter('after');
                setStatusMessage(null);
              }}
              data-testid="demo-stage-2-btn"
            >
              2. + CSS (Appearance)
            </button>
            <button
              type="button"
              className={`l33-stage-btn ${stage === 3 ? 'active' : ''}`}
              onClick={() => {
                setStage(3);
                setStatusMessage(null);
              }}
              data-testid="demo-stage-3-btn"
            >
              3. + JavaScript (Behavior)
            </button>
          </div>
        </div>

        {/* Before/After Switch Bar strictly visible on Stage 2 */}
        {stage === 2 && (
          <div
            style={{
              background: '#e0f2fe',
              borderBottom: '1px solid #bae6fd',
              padding: '8px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0369a1' }}>
              CSS Before / After Comparison Toggle (مقارنة قبل وبعد CSS):
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className={`l33-btn-action ${cssBeforeAfter === 'before' ? '' : 'secondary'}`}
                onClick={() => setCssBeforeAfter('before')}
                data-testid="demo-css-before-btn"
              >
                Before CSS (Unstyled HTML)
              </button>
              <button
                type="button"
                className={`l33-btn-action ${cssBeforeAfter === 'after' ? '' : 'secondary'}`}
                onClick={() => setCssBeforeAfter('after')}
                data-testid="demo-css-after-btn"
              >
                After CSS (Styled)
              </button>
            </div>
          </div>
        )}

        <div className="l33-demo-body">
          {/* Code Pane */}
          <div className="l33-code-pane">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderBottom: '1px solid #334155',
                paddingBottom: '6px',
                marginBottom: '10px',
                fontSize: '0.75rem',
                color: '#93c5fd',
                fontWeight: 700,
              }}
            >
              <span>
                {stage === 1 && 'index.html'}
                {stage === 2 && 'styles.css'}
                {stage === 3 && 'app.js'}
              </span>
              <span>
                {stage === 1 && 'Role: Structure'}
                {stage === 2 && 'Role: Appearance'}
                {stage === 3 && 'Role: Interactivity'}
              </span>
            </div>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{codeSnippets[stage]}</pre>
            {showArabic && (
              <div
                dir="rtl"
                style={{
                  marginTop: 'auto',
                  paddingTop: '10px',
                  borderTop: '1px dashed #334155',
                  fontFamily: 'Cairo, sans-serif',
                  fontSize: '0.8rem',
                  color: '#fde68a',
                }}
              >
                {stage === 1 && 'في المرحلة الأولى: تبني HTML العنوان وحقول الإدخال والزر فقط دون ألوان أو أحداث.'}
                {stage === 2 && 'في المرحلة الثانية: تضيف CSS الألوان والخلفيات والخطوط والحدود والمسافات.'}
                {stage === 3 && 'في المرحلة الثالثة: تضيف JavaScript حدث النقر والتحقق من البريد وتحديث الرسالة والعداد فورًا.'}
              </div>
            )}
          </div>

          {/* Live Rendered Result Pane */}
          <div className="l33-preview-pane">
            <div>
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  color: '#475569',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>LIVE BROWSER OUTPUT</span>
                {isJsActive && (
                  <span style={{ color: '#0f766e' }} data-testid="demo-registered-count">
                    Registered Students: {registeredList.length}
                  </span>
                )}
              </div>

              <form
                onSubmit={handleRegisterSubmit}
                style={
                  isCssApplied
                    ? {
                        background: '#ffffff',
                        border: '2px solid #0284c7',
                        borderRadius: '12px',
                        padding: '18px',
                        boxShadow: '0 6px 18px rgba(2, 132, 199, 0.1)',
                      }
                    : {
                        background: '#ffffff',
                        border: '1px solid #9ca3af',
                        padding: '8px',
                        fontFamily: 'Times New Roman, serif',
                      }
                }
              >
                <h3
                  style={
                    isCssApplied
                      ? {
                          margin: '0 0 12px',
                          fontSize: '1.15rem',
                          color: '#0369a1',
                          fontWeight: 800,
                        }
                      : { margin: '0 0 8px', fontSize: '1.15rem', color: '#000000' }
                  }
                >
                  Student Registration
                </h3>

                <div style={{ marginBottom: isCssApplied ? '10px' : '6px' }}>
                  <label
                    htmlFor="l33-demo-name"
                    style={{
                      display: 'block',
                      fontSize: isCssApplied ? '0.8rem' : '0.85rem',
                      fontWeight: isCssApplied ? 700 : 400,
                      marginBottom: '3px',
                      color: isCssApplied ? '#334155' : '#000000',
                    }}
                  >
                    Student Name:
                  </label>
                  <input
                    id="l33-demo-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter full name"
                    data-testid="demo-input-name"
                    style={
                      isCssApplied
                        ? {
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '8px 10px',
                            border: '1.5px solid #93c5fd',
                            borderRadius: '7px',
                            fontSize: '0.88rem',
                          }
                        : { border: '1px solid #6b7280', padding: '2px 4px', width: '90%' }
                    }
                  />
                </div>

                <div style={{ marginBottom: isCssApplied ? '14px' : '8px' }}>
                  <label
                    htmlFor="l33-demo-email"
                    style={{
                      display: 'block',
                      fontSize: isCssApplied ? '0.8rem' : '0.85rem',
                      fontWeight: isCssApplied ? 700 : 400,
                      marginBottom: '3px',
                      color: isCssApplied ? '#334155' : '#000000',
                    }}
                  >
                    Email Address:
                  </label>
                  <input
                    id="l33-demo-email"
                    type="text"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="student@school.edu"
                    data-testid="demo-input-email"
                    style={
                      isCssApplied
                        ? {
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '8px 10px',
                            border: '1.5px solid #93c5fd',
                            borderRadius: '7px',
                            fontSize: '0.88rem',
                          }
                        : { border: '1px solid #6b7280', padding: '2px 4px', width: '90%' }
                    }
                  />
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    data-testid="demo-register-submit"
                    style={
                      isCssApplied
                        ? {
                            background: isJsActive ? '#d97706' : '#0284c7',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '7px',
                            padding: '8px 16px',
                            fontWeight: 800,
                            fontSize: '0.86rem',
                            cursor: 'pointer',
                          }
                        : {
                            background: '#e5e7eb',
                            color: '#000000',
                            border: '1px solid #6b7280',
                            padding: '2px 8px',
                            fontFamily: 'inherit',
                            cursor: 'pointer',
                          }
                    }
                  >
                    Register
                  </button>

                  {isJsActive && (
                    <button
                      type="button"
                      onClick={resetDemo}
                      className="l33-btn-action secondary"
                      style={{ fontSize: '0.76rem', padding: '6px 10px' }}
                    >
                      Reset List
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Feedback & Dynamic Update Display */}
            <div style={{ marginTop: '12px' }}>
              {statusMessage && (
                <div
                  data-testid="demo-status-message"
                  className={`l33-feedback-box ${
                    statusMessage.type === 'error'
                      ? 'err'
                      : statusMessage.type === 'ok'
                        ? 'ok'
                        : ''
                  }`}
                  style={
                    statusMessage.type === 'info'
                      ? {
                          background: '#eff6ff',
                          border: '1px solid #93c5fd',
                          color: '#1e3a8a',
                        }
                      : undefined
                  }
                >
                  <div>
                    <strong>{statusMessage.textEn}</strong>
                  </div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '3px' }}>
                      {statusMessage.textAr}
                    </div>
                  )}
                </div>
              )}

              {isJsActive && (
                <div
                  style={{
                    marginTop: '10px',
                    background: '#fffbeb',
                    border: '1px solid #fcd34d',
                    borderRadius: '7px',
                    padding: '8px 10px',
                    fontSize: '0.8rem',
                  }}
                >
                  <strong style={{ color: '#92400e' }}>
                    Dynamic Roster (Updated without page reload):
                  </strong>{' '}
                  <span style={{ color: '#1e293b' }}>{registeredList.join(' • ')}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
