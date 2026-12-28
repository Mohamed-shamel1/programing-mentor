import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  COMPREHENSIVE_EXAM_META,
  EXAM_BLUEPRINT_ROWS,
  COMPREHENSIVE_EXAM_MCQS,
  COMPREHENSIVE_EXAM_ESSAYS,
} from '../../../data/comprehensiveExamUnits12Data.js';
import './styles/comprehensiveExam.css';

/**
 * ComprehensiveExamUnits12Page
 * Integrated Platform Experience for the 25-Question (30 Marks) Comprehensive Exam (Units 1 & 2):
 *   1. "Solve Full Exam (One-Shot)": Solve all 25 questions in one session, click "Submit Full Exam"
 *      to auto-grade all 20 MCQs + reveal all 5 Essay Suggested Model Answers & Rubrics + self-grade Essays for Total / 30.
 *   2. "Full Answer Key & Blueprint": Instant view of MCQ Answer Key, Essay Rubrics, Sources, & Official Page Verification.
 *   3. Print Support: Isolated B&W A4 Portrait printing for EITHER Student Copy OR Teacher Answer Key.
 */
export default function ComprehensiveExamUnits12Page({
  onBackToToc,
  initialMode = 'solve', // 'solve' | 'key'
}) {
  const [viewMode, setViewMode] = useState(initialMode); // 'solve' | 'key'
  const [showArabic, setShowArabic] = useState(true);
  const [printTarget, setPrintTarget] = useState('student'); // 'student' | 'teacher'

  // Optional 45-min Classroom Timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);

  // Full One-Shot Solve States
  const [mcqAnswers, setMcqAnswers] = useState({}); // { [num]: 'A'|'B'|'C'|'D' }
  const [essayTexts, setEssayTexts] = useState({}); // { [num]: string }
  const [essaySelfMarks, setEssaySelfMarks] = useState({}); // { [num]: 0 | 1 | 2 }
  const [examSubmitted, setExamSubmitted] = useState(false);

  useEffect(() => {
    if (initialMode === 'key' || initialMode === 'solve') {
      setViewMode(initialMode);
    }
  }, [initialMode]);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Calculations
  const answeredMcqCount = useMemo(
    () => COMPREHENSIVE_EXAM_MCQS.filter((q) => Boolean(mcqAnswers[q.num])).length,
    [mcqAnswers]
  );

  const writtenEssayCount = useMemo(
    () =>
      COMPREHENSIVE_EXAM_ESSAYS.filter(
        (q) => essayTexts[q.num] && essayTexts[q.num].trim().length > 0
      ).length,
    [essayTexts]
  );

  const mcqScore = useMemo(() => {
    if (!examSubmitted) return 0;
    return COMPREHENSIVE_EXAM_MCQS.filter(
      (q) => mcqAnswers[q.num] === q.correctAnswer
    ).length;
  }, [examSubmitted, mcqAnswers]);

  const essayScore = useMemo(() => {
    if (!examSubmitted) return 0;
    return COMPREHENSIVE_EXAM_ESSAYS.reduce(
      (sum, q) => sum + (Number(essaySelfMarks[q.num]) || 0),
      0
    );
  }, [examSubmitted, essaySelfMarks]);

  const totalScore = mcqScore + essayScore;
  const totalAnswered = answeredMcqCount + writtenEssayCount;

  const handleSelectMcq = (qNum, optId) => {
    if (examSubmitted) return;
    setMcqAnswers((prev) => ({ ...prev, [qNum]: optId }));
  };

  const handleSubmitFullExam = () => {
    setExamSubmitted(true);
    setTimerRunning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetExam = () => {
    setMcqAnswers({});
    setEssayTexts({});
    setEssaySelfMarks({});
    setExamSubmitted(false);
    setTimerRunning(false);
    setSecondsLeft(45 * 60);
  };

  const triggerPrint = (target) => {
    setPrintTarget(target);
    setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <div className="ce-wrapper" data-testid="comprehensive-exam-root">
      {/* Screen-Only UI */}
      <div className="ce-screen-only">
        {/* Top Action Ribbon */}
        <div className="ce-topbar">
          <div className="ce-topbar-inner">
            <div className="ce-nav-group">
              {onBackToToc && (
                <button
                  type="button"
                  className="ce-btn"
                  onClick={onBackToToc}
                  data-testid="ce-back-toc-btn"
                >
                  <Icon name="menu_book" size={15} />
                  <span>Table of Contents</span>
                </button>
              )}

              <button
                type="button"
                className={`ce-btn ${viewMode === 'solve' ? 'active' : ''}`}
                onClick={() => setViewMode('solve')}
                data-testid="ce-mode-solve-btn"
              >
                <Icon name="edit_note" size={16} />
                <span>Solve Full Exam (25 Qs)</span>
              </button>

              <button
                type="button"
                className={`ce-btn ${viewMode === 'key' ? 'active' : ''}`}
                onClick={() => setViewMode('key')}
                data-testid="ce-mode-key-btn"
              >
                <Icon name="fact_check" size={16} />
                <span>Full Model Answer Key (نموذج الحل)</span>
              </button>
            </div>

            <div className="ce-nav-group">
              <button
                type="button"
                className="ce-btn"
                onClick={() => setShowArabic((v) => !v)}
                style={{ background: showArabic ? '#0f766e' : '#1e293b' }}
              >
                <Icon name="translate" size={14} />
                <span>{showArabic ? 'Arabic Aid: ON' : 'Arabic Aid: OFF'}</span>
              </button>

              <button
                type="button"
                className="ce-btn emerald"
                onClick={() => triggerPrint('student')}
                data-testid="ce-print-student-btn"
              >
                <Icon name="print" size={14} />
                <span>Print Student Paper</span>
              </button>

              <button
                type="button"
                className="ce-btn indigo"
                onClick={() => triggerPrint('teacher')}
                data-testid="ce-print-teacher-btn"
              >
                <Icon name="verified" size={14} />
                <span>Print Answer Key</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Cream Paper Container */}
        <article className="ce-paper">
          {/* Exam Title Header */}
          <header className="ce-exam-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', borderBottom: '1.5px solid #0b152f', paddingBottom: '10px', marginBottom: '10px' }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e3a8a', textTransform: 'uppercase' }}>
                  THE MENTOR • {COMPREHENSIVE_EXAM_META.subjectEn}
                </div>
                <h1 style={{ margin: '2px 0', fontSize: '1.45rem', fontWeight: 900, color: '#0b152f' }}>
                  {COMPREHENSIVE_EXAM_META.titleEn}
                </h1>
                {showArabic && (
                  <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, color: '#1e3a8a', fontSize: '1rem' }}>
                    {COMPREHENSIVE_EXAM_META.titleAr} (الوحدة الأولى + الوحدة الثانية)
                  </div>
                )}
              </div>

              <div style={{ textAlign: 'right', fontSize: '0.84rem', fontWeight: 700, color: '#334155' }}>
                <div>{COMPREHENSIVE_EXAM_META.gradeEn}</div>
                <div>Duration: {COMPREHENSIVE_EXAM_META.durationMinutes} Minutes</div>
                <div style={{ color: '#0b152f', fontWeight: 900 }}>
                  Total: {COMPREHENSIVE_EXAM_META.totalMarks} Marks ({COMPREHENSIVE_EXAM_META.totalQuestions} Questions)
                </div>
              </div>
            </div>

            {/* Classroom Toolbar Info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '0.84rem', color: '#475569' }}>
              <span>
                <strong>Structure:</strong> Section A: 20 MCQ (20 Marks) + Section B: 5 Essay (10 Marks)
              </span>
              <span>
                <strong>Sources:</strong> 15 Official Ministry + 10 Textbook-Based
              </span>
              <span>
                <strong>Balance:</strong> 8 Easy • 12 Medium • 5 Hard
              </span>
            </div>
          </header>

          {/* ===============================================================
              MODE 1: ONE-SHOT FULL EXAM SOLVE & GRADING
             =============================================================== */}
          {viewMode === 'solve' && (
            <div data-testid="ce-solve-container">
              {/* Live Progress & Optional 45-Min Timer Bar */}
              <div className="ce-status-banner">
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                      Progress
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b152f' }} data-testid="ce-progress-text">
                      {totalAnswered} / {COMPREHENSIVE_EXAM_META.totalQuestions} Answered
                    </div>
                  </div>

                  <div style={{ width: '1px', height: '30px', background: '#cbd5e1' }} />

                  {!examSubmitted ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                          Exam Timer (Optional)
                        </div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 900, color: timerRunning ? '#b45309' : '#334155', fontFamily: 'monospace' }}>
                          {formatTime(secondsLeft)}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="ce-btn"
                        style={{ background: timerRunning ? '#b45309' : '#0b152f' }}
                        onClick={() => setTimerRunning((v) => !v)}
                      >
                        {timerRunning ? 'Pause' : 'Start 45m Timer'}
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                          Section A (Auto-Graded)
                        </div>
                        <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#059669' }} data-testid="ce-mcq-score">
                          {mcqScore} / 20
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                          Section B (Self-Scored)
                        </div>
                        <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#1e3a8a' }} data-testid="ce-essay-score">
                          {essayScore} / 10
                        </div>
                      </div>
                      <div style={{ background: '#059669', color: '#ffffff', padding: '6px 14px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.9 }}>TOTAL SCORE</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 900 }} data-testid="ce-total-score">
                          {totalScore} / 30 ({Math.round((totalScore / 30) * 100)}%)
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {!examSubmitted ? (
                    <button
                      type="button"
                      className="ce-btn emerald"
                      onClick={handleSubmitFullExam}
                      data-testid="ce-top-submit-btn"
                    >
                      <Icon name="check_circle" size={16} />
                      <span>Submit &amp; Grade Full Exam</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="ce-btn"
                      onClick={handleResetExam}
                      data-testid="ce-retake-btn"
                    >
                      <Icon name="refresh" size={15} />
                      <span>Retake / Clear Exam</span>
                    </button>
                  )}
                </div>
              </div>

              {/* SECTION A: 20 MCQs */}
              <div className="ce-section-strip">
                <strong style={{ fontSize: '1.04rem' }}>Section A — Multiple Choice Questions (20 Questions)</strong>
                <span style={{ fontWeight: 800 }}>20 × 1 = 20 Marks</span>
              </div>

              {COMPREHENSIVE_EXAM_MCQS.map((q) => {
                const picked = mcqAnswers[q.num];
                const isCorrect = examSubmitted && picked === q.correctAnswer;
                const isWrong = examSubmitted && picked !== q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className={`ce-q-card ${isCorrect ? 'correct-card' : isWrong ? 'wrong-card' : ''}`}
                    data-testid={`ce-mcq-${q.num}`}
                  >
                    <div className="ce-q-meta">
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <span className="ce-pill">Q{q.num} • Lesson {q.lesson}</span>
                        <span className={`ce-pill ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                        {examSubmitted && (
                          <span className="ce-pill" style={{ background: '#f8fafc', color: '#475569' }}>
                            {q.sourceType}
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569' }}>
                        [1 Mark]
                      </span>
                    </div>

                    <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', lineHeight: 1.45 }}>
                      {q.num}. {q.questionEn}
                    </div>
                    {showArabic && (
                      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', color: '#1e3a8a', marginTop: '4px' }}>
                        {q.questionAr}
                      </div>
                    )}

                    <div className="ce-opts-grid">
                      {q.options.map((opt) => {
                        let cls = 'ce-opt-btn';
                        if (examSubmitted) {
                          if (opt.id === q.correctAnswer) cls += ' correct';
                          else if (opt.id === picked) cls += ' wrong';
                        } else if (opt.id === picked) {
                          cls += ' selected';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={cls}
                            onClick={() => handleSelectMcq(q.num, opt.id)}
                            disabled={examSubmitted}
                            data-testid={`ce-q${q.num}-opt-${opt.id}`}
                          >
                            <span className="ce-opt-badge">
                              {examSubmitted && opt.id === q.correctAnswer ? '✓' : opt.id}
                            </span>
                            <span>{opt.textEn}</span>
                          </button>
                        );
                      })}
                    </div>

                    {examSubmitted && (
                      <div
                        style={{
                          marginTop: '10px',
                          padding: '9px 12px',
                          borderRadius: '7px',
                          background: '#ffffff',
                          border: `1px solid ${isCorrect ? '#86efac' : '#fca5a5'}`,
                          fontSize: '0.85rem',
                        }}
                      >
                        <div>
                          <strong style={{ color: isCorrect ? '#166534' : '#991b1b' }}>
                            {isCorrect
                              ? `✓ Correct (${q.correctAnswer}) • +1 Mark`
                              : picked
                                ? `✗ Your choice: (${picked}) — Correct Answer: (${q.correctAnswer})`
                                : `✗ Unanswered — Correct Answer: (${q.correctAnswer})`}
                          </strong>
                        </div>
                        <div style={{ marginTop: '3px', color: '#1e293b' }}>{q.explanationEn}</div>
                        {showArabic && (
                          <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '3px' }}>
                            {q.explanationAr}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* SECTION B: 5 ESSAY QUESTIONS */}
              <div className="ce-section-strip">
                <strong style={{ fontSize: '1.04rem' }}>Section B — Short Essay Questions (5 Questions)</strong>
                <span style={{ fontWeight: 800 }}>5 × 2 = 10 Marks</span>
              </div>

              {COMPREHENSIVE_EXAM_ESSAYS.map((q) => (
                <div key={q.id} className="ce-q-card" data-testid={`ce-essay-${q.num}`}>
                  <div className="ce-q-meta">
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="ce-pill">Q{q.num} • Lesson {q.lesson}</span>
                      <span className={`ce-pill ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                      <span className="ce-pill" style={{ background: '#f1f5f9', color: '#334155' }}>
                        {q.promptType}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0b152f' }}>
                      [2 Marks]
                    </span>
                  </div>

                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a', lineHeight: 1.45 }}>
                    {q.num}. {q.questionEn}
                  </div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', color: '#1e3a8a', marginTop: '4px' }}>
                      {q.questionAr}
                    </div>
                  )}

                  <textarea
                    className="ce-essay-input"
                    disabled={examSubmitted}
                    placeholder="Write your clear, concise English answer here..."
                    value={essayTexts[q.num] || ''}
                    onChange={(e) =>
                      setEssayTexts((prev) => ({ ...prev, [q.num]: e.target.value }))
                    }
                    data-testid={`ce-essay-input-${q.num}`}
                  />

                  {examSubmitted && (
                    <div
                      style={{
                        marginTop: '12px',
                        background: '#f0fdf4',
                        border: '1.5px solid #86efac',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        fontSize: '0.88rem',
                      }}
                      data-testid={`ce-essay-model-${q.num}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                        <strong style={{ color: '#166534' }}>
                          Suggested Model Answer &amp; 2-Mark Rubric ({q.sourceRef})
                        </strong>

                        {/* Self-Grading Mark Picker (0 / 1 / 2) */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.78rem', color: '#334155' }}>
                            Self-Grade Essay:
                          </span>
                          {[0, 1, 2].map((mk) => (
                            <button
                              key={mk}
                              type="button"
                              onClick={() =>
                                setEssaySelfMarks((prev) => ({ ...prev, [q.num]: mk }))
                              }
                              data-testid={`ce-essay-${q.num}-mark-${mk}`}
                              style={{
                                padding: '3px 9px',
                                borderRadius: '6px',
                                border: '1px solid #059669',
                                background:
                                  (essaySelfMarks[q.num] ?? -1) === mk ? '#059669' : '#ffffff',
                                color:
                                  (essaySelfMarks[q.num] ?? -1) === mk ? '#ffffff' : '#059669',
                                fontWeight: 800,
                                fontSize: '0.78rem',
                                cursor: 'pointer',
                              }}
                            >
                              {mk} / 2
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ color: '#0f172a', fontWeight: 600, lineHeight: 1.5 }}>
                        {q.suggestedModelAnswerEn}
                      </div>
                      {showArabic && (
                        <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '5px' }}>
                          <strong>التوضيح بالعربي:</strong> {q.suggestedModelAnswerAr}
                        </div>
                      )}
                      <ul style={{ margin: '8px 0 0 18px', padding: 0, fontSize: '0.83rem', color: '#14532d' }}>
                        <li>{q.rubric[0]}</li>
                        <li>{q.rubric[1]}</li>
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Bottom One-Shot Submit Action */}
              <div className="ce-submit-footer">
                <div>
                  <strong style={{ fontSize: '1.05rem', color: '#0b152f' }}>
                    {examSubmitted
                      ? `Exam Graded! Total Score: ${totalScore} / 30 Marks (${mcqScore}/20 MCQ + ${essayScore}/10 Essay)`
                      : `Ready to grade the whole exam at once? (${totalAnswered} / 25 answered)`}
                  </strong>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.86rem', color: '#475569', marginTop: '2px' }}>
                      {examSubmitted
                        ? 'تم تصحيح الأسئلة الاختيارية تلقائيًا وإظهار نماذج الإجابة المقالية وتوزيع الدرجات لتقييم إجاباتك.'
                        : 'اضغط تسليم لتصحيح أسئلة الاختيار الـ20 دفعة واحدة وإظهار نموذج الإجابة الكامل للأسئلة المقالية.'}
                    </div>
                  )}
                </div>

                {!examSubmitted ? (
                  <button
                    type="button"
                    className="ce-big-submit-btn"
                    onClick={handleSubmitFullExam}
                    data-testid="ce-submit-full-exam-btn"
                  >
                    <Icon name="done_all" size={20} />
                    <span>تسليم وتصحيح الامتحان بالكامل (Submit Full Exam)</span>
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="ce-btn indigo"
                      onClick={() => setViewMode('key')}
                    >
                      View Complete Blueprint &amp; Key Table
                    </button>
                    <button
                      type="button"
                      className="ce-btn"
                      onClick={handleResetExam}
                    >
                      Retake Exam
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===============================================================
              MODE 2: TEACHER FULL MODEL ANSWER KEY & BLUEPRINT
             =============================================================== */}
          {viewMode === 'key' && (
            <div data-testid="ce-key-container">
              <div className="ce-section-strip" style={{ marginTop: 0 }}>
                <strong>1. Exam Blueprint &amp; Source Audit Matrix (Units 1 &amp; 2)</strong>
                <span>8 Easy • 12 Medium • 5 Hard | 15 Official • 10 Textbook</span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="ce-key-table">
                  <thead>
                    <tr>
                      <th>Lesson</th>
                      <th>MCQs (1 Mark ea.)</th>
                      <th>Essay (2 Marks ea.)</th>
                      <th>Total &amp; Marks</th>
                      <th>Source Split</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXAM_BLUEPRINT_ROWS.map((r) => (
                      <tr key={r.lesson}>
                        <td><strong>{r.lesson}</strong></td>
                        <td>{r.mcqs}</td>
                        <td>{r.essays}</td>
                        <td>{r.totalText}</td>
                        <td>{r.sources}</td>
                      </tr>
                    ))}
                    <tr style={{ background: '#eff6ff', fontWeight: 900 }}>
                      <td>TOTALS (Units 1 &amp; 2)</td>
                      <td>20 MCQs (5 A / 5 B / 5 C / 5 D)</td>
                      <td>5 Essays</td>
                      <td>25 Qs / 30 Marks</td>
                      <td>15 Official + 10 Textbook</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="ce-section-strip">
                <strong>2. Section A — Complete MCQ Answer Key &amp; Source Verification (Q1–Q20)</strong>
                <span>20 Marks</span>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table className="ce-key-table">
                  <thead>
                    <tr>
                      <th style={{ width: '6%' }}>Q#</th>
                      <th style={{ width: '7%' }}>Ans</th>
                      <th style={{ width: '8%' }}>Lesson</th>
                      <th style={{ width: '9%' }}>Level</th>
                      <th style={{ width: '32%' }}>Source &amp; Printed Page</th>
                      <th style={{ width: '38%' }}>Key Rationale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPREHENSIVE_EXAM_MCQS.map((q) => (
                      <tr key={q.id}>
                        <td><strong>Q{q.num}</strong></td>
                        <td>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '2px 8px',
                              borderRadius: '5px',
                              background: '#0b152f',
                              color: '#ffffff',
                              fontWeight: 900,
                            }}
                          >
                            {q.correctAnswer}
                          </span>
                        </td>
                        <td>{q.lesson}</td>
                        <td>{q.difficulty}</td>
                        <td>
                          <strong>{q.sourceType}</strong>
                          <div style={{ fontSize: '0.76rem', color: '#475569' }}>{q.sourceRef}</div>
                        </td>
                        <td>
                          <div>{q.explanationEn}</div>
                          {showArabic && (
                            <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.78rem', color: '#1e3a8a', marginTop: '2px' }}>
                              {q.explanationAr}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="ce-section-strip">
                <strong>3. Section B — Complete Suggested Essay Model Answers &amp; Rubrics (Q21–Q25)</strong>
                <span>10 Marks</span>
              </div>

              {COMPREHENSIVE_EXAM_ESSAYS.map((q) => (
                <div key={q.id} className="ce-q-card">
                  <div className="ce-q-meta">
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="ce-pill">Q{q.num} • Lesson {q.lesson}</span>
                      <span className={`ce-pill ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                      <span className="ce-pill" style={{ background: '#f8fafc', color: '#334155' }}>
                        {q.sourceType}: {q.sourceRef}
                      </span>
                    </div>
                    <strong style={{ fontSize: '0.82rem' }}>[2 Marks]</strong>
                  </div>

                  <div style={{ fontWeight: 800, marginBottom: '6px' }}>
                    {q.num}. {q.questionEn}
                  </div>
                  <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '7px', padding: '10px 12px', fontSize: '0.88rem' }}>
                    <strong style={{ color: '#166534' }}>Suggested Model Answer: </strong>
                    <span>{q.suggestedModelAnswerEn}</span>
                    {showArabic && (
                      <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', color: '#1e3a8a', marginTop: '4px' }}>
                        {q.suggestedModelAnswerAr}
                      </div>
                    )}
                    <div style={{ marginTop: '6px', borderTop: '1px dashed #86efac', paddingTop: '5px', fontSize: '0.82rem', color: '#14532d' }}>
                      <strong>Rubric:</strong> {q.rubric[0]} | {q.rubric[1]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>

      {/* ===================================================================
          PRINT-ONLY B&W A4 PORTRAIT AREA (STUDENT COPY OR TEACHER KEY)
         =================================================================== */}
      <div className="ce-print-area" aria-hidden="true">
        {printTarget === 'student' ? (
          <>
            {[
              { slice: [0, 6], label: 'Page 1 of 4', isFirst: true },
              { slice: [6, 13], label: 'Page 2 of 4', range: 'Questions 7 – 13' },
              { slice: [13, 20], label: 'Page 3 of 4', range: 'Questions 14 – 20' },
            ].map((pg, idx) => (
              <section key={idx} className="ce-pw-sheet">
                {pg.isFirst ? (
                  <header style={{ border: '2px solid #000', padding: '7px 11px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #000', paddingBottom: '5px', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '13pt' }}>THE MENTOR</strong>
                      <div style={{ textAlign: 'right', fontSize: '8.8pt', fontWeight: 700 }}>
                        Programming &amp; AI • Second Secondary (Languages)
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', fontWeight: 900, fontSize: '12pt', marginBottom: '6px' }}>
                      COMPREHENSIVE CLASSROOM EXAM — UNITS 1 &amp; 2
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8.8pt', fontWeight: 700 }}>
                      <span>Student Name: ___________________________</span>
                      <span>Class: ________</span>
                      <span>Date: ___/___/2026</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8.5pt', fontWeight: 700, marginTop: '4px', borderTop: '1px dotted #666', paddingTop: '4px' }}>
                      <span>Duration: 45 Minutes</span>
                      <span>Scope: Unit 1 &amp; Unit 2</span>
                      <span>Total Marks: 30 Marks</span>
                    </div>
                  </header>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #666', paddingBottom: '4px', marginBottom: '8px', fontSize: '8.5pt', fontWeight: 700 }}>
                    <span>Section A — Multiple Choice Questions (Continued)</span>
                    <span>{pg.range}</span>
                  </div>
                )}

                {pg.isFirst && (
                  <div style={{ background: '#f3f4f6', borderTop: '2px solid #000', borderBottom: '1.5px solid #000', padding: '4px 8px', display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '9.8pt', marginBottom: '8px' }}>
                    <span>SECTION A — MULTIPLE CHOICE QUESTIONS (20 QUESTIONS)</span>
                    <span>20 × 1 = 20 Marks</span>
                  </div>
                )}

                {COMPREHENSIVE_EXAM_MCQS.slice(pg.slice[0], pg.slice[1]).map((q) => (
                  <div key={q.id} style={{ marginBottom: '9px', paddingBottom: '6px', borderBottom: '1px dotted #ccc' }}>
                    <div style={{ fontWeight: 700, fontSize: '9.6pt', marginBottom: '4px' }}>
                      {q.num}. {q.questionEn}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px 14px', paddingLeft: '16px', fontSize: '9pt' }}>
                      {q.options.map((opt) => (
                        <div key={opt.id}>
                          <strong>({opt.id})</strong> {opt.textEn}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <footer style={{ marginTop: 'auto', borderTop: '1px solid #000', paddingTop: '4px', display: 'flex', justifyContent: 'space-between', fontSize: '8pt' }}>
                  <span>THE MENTOR • Programming &amp; AI</span>
                  <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
                  <span>{pg.label}</span>
                </footer>
              </section>
            ))}

            {/* Page 4: Essays */}
            <section className="ce-pw-sheet">
              <div style={{ background: '#f3f4f6', borderTop: '2px solid #000', borderBottom: '1.5px solid #000', padding: '4px 8px', display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '9.8pt', marginBottom: '10px' }}>
                <span>SECTION B — SHORT ESSAY QUESTIONS (5 QUESTIONS)</span>
                <span>5 × 2 = 10 Marks</span>
              </div>

              {COMPREHENSIVE_EXAM_ESSAYS.map((q) => (
                <div key={q.id} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontWeight: 700, fontSize: '9.6pt' }}>
                    <span>{q.num}. {q.questionEn}</span>
                    <span style={{ border: '1px solid #000', padding: '0 5px', fontSize: '8pt', whiteSpace: 'nowrap', height: 'fit-content' }}>[2 Marks]</span>
                  </div>
                  {[0, 1, 2, 3, 4].map((ln) => (
                    <div key={ln} style={{ borderBottom: '1px dashed #666', height: '21px' }} />
                  ))}
                </div>
              ))}

              <div style={{ border: '1.5px solid #000', padding: '6px 10px', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '9pt', marginTop: '6px' }}>
                <span>*** End of Questions ***</span>
                <span>Score: Sec A: ___/20 | Sec B: ___/10 | Total: ___/30</span>
              </div>

              <footer style={{ marginTop: 'auto', borderTop: '1px solid #000', paddingTop: '4px', display: 'flex', justifyContent: 'space-between', fontSize: '8pt' }}>
                <span>THE MENTOR • Programming &amp; AI</span>
                <span>Student Copy — Comprehensive Exam (Units 1 &amp; 2)</span>
                <span>Page 4 of 4</span>
              </footer>
            </section>
          </>
        ) : (
          /* Teacher Key B&W Print Pages */
          <>
            <section className="ce-pw-sheet">
              <div style={{ border: '2px solid #000', padding: '7px 10px', marginBottom: '8px', fontWeight: 900, fontSize: '11pt', display: 'flex', justifyContent: 'space-between' }}>
                <span>THE MENTOR — TEACHER ANSWER KEY (UNITS 1 &amp; 2)</span>
                <span>20 MCQ + 5 Essay = 30 Marks</span>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '8pt' }}>
                <thead>
                  <tr style={{ background: '#e5e7eb' }}>
                    <th style={{ border: '1px solid #000', padding: '4px', textAlign: 'left' }}>Q#</th>
                    <th style={{ border: '1px solid #000', padding: '4px', textAlign: 'left' }}>Ans</th>
                    <th style={{ border: '1px solid #000', padding: '4px', textAlign: 'left' }}>Lesson / Diff</th>
                    <th style={{ border: '1px solid #000', padding: '4px', textAlign: 'left' }}>Source &amp; Rationale</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPREHENSIVE_EXAM_MCQS.map((q) => (
                    <tr key={q.id}>
                      <td style={{ border: '1px solid #444', padding: '3px 4px', fontWeight: 800 }}>Q{q.num}</td>
                      <td style={{ border: '1px solid #444', padding: '3px 4px', fontWeight: 900 }}>{q.correctAnswer}</td>
                      <td style={{ border: '1px solid #444', padding: '3px 4px' }}>{q.lesson} ({q.difficulty})</td>
                      <td style={{ border: '1px solid #444', padding: '3px 4px' }}>
                        <strong>{q.sourceType}</strong> ({q.sourceRef}) — {q.explanationEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <footer style={{ marginTop: 'auto', borderTop: '1px solid #000', paddingTop: '4px', display: 'flex', justifyContent: 'space-between', fontSize: '8pt' }}>
                <span>THE MENTOR • Teacher Answer Key</span>
                <span>DO NOT DISTRIBUTE TO STUDENTS</span>
                <span>Page 1 of 2</span>
              </footer>
            </section>

            <section className="ce-pw-sheet">
              <div style={{ background: '#e5e7eb', border: '1.5px solid #000', padding: '5px 8px', fontWeight: 900, fontSize: '10pt', marginBottom: '8px' }}>
                SECTION B — SUGGESTED ESSAY MODEL ANSWERS &amp; RUBRICS (Q21–Q25)
              </div>
              {COMPREHENSIVE_EXAM_ESSAYS.map((q) => (
                <div key={q.id} style={{ border: '1px solid #000', padding: '7px 9px', marginBottom: '8px', fontSize: '8.6pt' }}>
                  <div style={{ fontWeight: 800, marginBottom: '3px' }}>
                    Q{q.num} (Lesson {q.lesson} • {q.difficulty} • {q.sourceRef}): {q.questionEn}
                  </div>
                  <div style={{ marginBottom: '4px' }}>
                    <strong>Suggested Answer:</strong> {q.suggestedModelAnswerEn}
                  </div>
                  <div style={{ borderTop: '1px dashed #666', paddingTop: '3px', fontSize: '8.2pt' }}>
                    <strong>Rubric (2 Marks):</strong> {q.rubric[0]} | {q.rubric[1]}
                  </div>
                </div>
              ))}
              <footer style={{ marginTop: 'auto', borderTop: '1px solid #000', paddingTop: '4px', display: 'flex', justifyContent: 'space-between', fontSize: '8pt' }}>
                <span>THE MENTOR • Teacher Answer Key</span>
                <span>Note: Suggested answers are teacher guides, not official keys.</span>
                <span>Page 2 of 2</span>
              </footer>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
