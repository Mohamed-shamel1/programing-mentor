import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import { LESSON_32_QUICK_REVISION } from '../../../data/lesson32CommunicationData.js';

/**
 * Lesson32QuickRevision
 * Interactive 10-question Quick Revision section (5 MCQs + 5 Short Answer / Essay Questions)
 * covering all five sections of Lesson 3-2.
 */
export default function Lesson32QuickRevision({ showArabic = true }) {
  const { mcqs, essays } = LESSON_32_QUICK_REVISION;

  // Part 1: MCQ Stepper State (one question at a time)
  const [activeMcqIdx, setActiveMcqIdx] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState({}); // { [qId]: 'A'|'B'|'C'|'D' }
  const [submittedMcqs, setSubmittedMcqs] = useState({}); // { [qId]: boolean }

  // Part 2: Essay Writing & Reveal State
  const [essayTexts, setEssayTexts] = useState({}); // { [qId]: string }
  const [attemptedEssays, setAttemptedEssays] = useState({}); // { [qId]: boolean }
  const [revealedEssays, setRevealedEssays] = useState({}); // { [qId]: boolean }

  const currentMcq = mcqs[activeMcqIdx];
  const selectedOpt = selectedChoices[currentMcq.id] || '';
  const isCurrentSubmitted = Boolean(submittedMcqs[currentMcq.id]);

  // Score calculation
  const submittedCount = mcqs.filter((q) => submittedMcqs[q.id]).length;
  const correctCount = mcqs.filter(
    (q) => submittedMcqs[q.id] && selectedChoices[q.id] === q.correctAnswer
  ).length;
  const allMcqsCompleted = submittedCount === mcqs.length;

  const handleSelectOption = (qId, optId) => {
    if (submittedMcqs[qId]) return;
    setSelectedChoices((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleSubmitMcq = (qId) => {
    if (!selectedChoices[qId]) return;
    setSubmittedMcqs((prev) => ({ ...prev, [qId]: true }));
  };

  const handleResetMcqs = () => {
    setSelectedChoices({});
    setSubmittedMcqs({});
    setActiveMcqIdx(0);
  };

  const handleAttemptEssay = (qId) => {
    setAttemptedEssays((prev) => ({ ...prev, [qId]: true }));
    setRevealedEssays((prev) => ({ ...prev, [qId]: true }));
  };

  const toggleRevealEssay = (qId) => {
    setRevealedEssays((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const attemptedEssaysCount = essays.filter(
    (e) => attemptedEssays[e.id] || (essayTexts[e.id] && essayTexts[e.id].trim().length > 0)
  ).length;

  return (
    <div id="quick-revision" className="l32-section" data-testid="lesson32-quick-revision">
      <div className="l32-section-header">
        <h2 className="l32-section-heading-en">
          <span className="l32-section-num">Quick Revision</span>
          Practice Check — 10 Questions (5 MCQ + 5 Essay)
        </h2>
        {showArabic && (
          <span className="l32-section-heading-ar" dir="rtl">
            المراجعة السريعة — 10 أسئلة شاملة لأقسام الدرس الخمسة
          </span>
        )}
      </div>

      {/* Part 1: Interactive Multiple Choice Questions (1 at a time) */}
      <div className="l32-quiz-shell" data-testid="qr-mcq-container">
        <div className="l32-quiz-topbar">
          <div>
            <strong style={{ fontSize: '1rem', color: '#0f172a', display: 'block' }}>
              Part A: Multiple Choice Questions (Questions 1–5 • 1 pt each)
            </strong>
            <span style={{ fontSize: '0.8rem', color: '#475569' }}>
              Select an answer, click Submit Answer to check your result, and track your score.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="l32-score-pill" data-testid="qr-mcq-score">
              Score: {correctCount} / {mcqs.length} ({submittedCount}/{mcqs.length} submitted)
            </span>
            {submittedCount > 0 && (
              <button
                type="button"
                className="l32-action-btn secondary"
                onClick={handleResetMcqs}
                style={{ padding: '5px 10px', fontSize: '0.76rem' }}
              >
                <Icon name="refresh" size={14} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Stepper Pills (1–5) */}
        <div className="l32-q-stepper" role="tablist" aria-label="Quick Revision MCQ Navigation">
          {mcqs.map((q, idx) => {
            const sub = submittedMcqs[q.id];
            const ok = sub && selectedChoices[q.id] === q.correctAnswer;
            let stateClass = idx === activeMcqIdx ? 'current' : '';
            if (sub) {
              stateClass += ok ? ' correct' : ' incorrect';
            }
            return (
              <button
                key={q.id}
                type="button"
                className={`l32-q-dot ${stateClass}`}
                onClick={() => setActiveMcqIdx(idx)}
                data-testid={`qr-mcq-step-${q.number}`}
              >
                Q{q.number}
              </button>
            );
          })}
        </div>

        {/* Active MCQ Card */}
        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#3730a3', background: '#eef2ff', padding: '2px 8px', borderRadius: '4px' }}>
              Question {currentMcq.number} of {mcqs.length} • {currentMcq.sectionRef}
            </span>
            <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>
              1 Point
            </span>
          </div>

          <p style={{ margin: '6px 0 4px', fontSize: '1.02rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.5 }} data-testid="qr-mcq-prompt">
            {currentMcq.questionEn}
          </p>

          {showArabic && (
            <div className="l32-ar-note" dir="rtl">
              {currentMcq.questionAr}
            </div>
          )}

          {/* Options */}
          <div className="l32-options-list" role="radiogroup" aria-label={`Question ${currentMcq.number} choices`}>
            {currentMcq.options.map((opt) => {
              const isSelected = selectedOpt === opt.id;
              const isCorrectChoice = opt.id === currentMcq.correctAnswer;
              let btnClass = 'l32-option-btn';
              if (isCurrentSubmitted) {
                if (isCorrectChoice) btnClass += ' correct';
                else if (isSelected) btnClass += ' wrong';
              } else if (isSelected) {
                btnClass += ' selected';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  className={btnClass}
                  disabled={isCurrentSubmitted}
                  onClick={() => handleSelectOption(currentMcq.id, opt.id)}
                  data-testid={`qr-mcq-opt-${opt.id}`}
                >
                  <span className="l32-opt-letter">
                    {isCurrentSubmitted && isCorrectChoice ? '✓' : opt.id}
                  </span>
                  <span>{opt.textEn}</span>
                </button>
              );
            })}
          </div>

          {/* Submit & Prev/Next Row */}
          <div className="l32-btn-row">
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="l32-action-btn primary"
                disabled={!selectedOpt || isCurrentSubmitted}
                onClick={() => handleSubmitMcq(currentMcq.id)}
                data-testid="qr-mcq-submit-btn"
              >
                <Icon name="check_circle" size={16} />
                <span>{isCurrentSubmitted ? 'Submitted' : 'Submit Answer'}</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="l32-action-btn secondary"
                disabled={activeMcqIdx === 0}
                onClick={() => setActiveMcqIdx((i) => Math.max(0, i - 1))}
              >
                Previous
              </button>
              <button
                type="button"
                className="l32-action-btn secondary"
                disabled={activeMcqIdx === mcqs.length - 1}
                onClick={() => setActiveMcqIdx((i) => Math.min(mcqs.length - 1, i + 1))}
                data-testid="qr-mcq-next-btn"
              >
                Next Question
              </button>
            </div>
          </div>

          {/* Feedback & Explanation */}
          {isCurrentSubmitted && (
            <div
              className={`l32-feedback-box ${
                selectedOpt === currentMcq.correctAnswer ? 'ok' : 'err'
              }`}
              data-testid="qr-mcq-feedback"
            >
              <strong>
                {selectedOpt === currentMcq.correctAnswer
                  ? `Correct! (+1 Point) — Answer: ${currentMcq.correctAnswer}`
                  : `Incorrect (0 Points) — Correct Answer: ${currentMcq.correctAnswer}`}
              </strong>
              <p style={{ margin: '6px 0 0' }}>{currentMcq.explanationEn}</p>
            </div>
          )}

          {/* Final Result Summary once all 5 MCQs are completed */}
          {allMcqsCompleted && (
            <div
              style={{
                marginTop: '14px',
                padding: '12px 16px',
                borderRadius: '8px',
                background: '#eef2ff',
                border: '1.5px solid #818cf8',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
              }}
              data-testid="qr-mcq-final-summary"
            >
              <div>
                <strong style={{ color: '#1e1b4b', fontSize: '0.95rem' }}>
                  Quick Revision MCQ Result: {correctCount} / {mcqs.length} (
                  {Math.round((correctCount / mcqs.length) * 100)}%)
                </strong>
                <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: '#3730a3' }}>
                  {correctCount === mcqs.length
                    ? 'Excellent mastery across all five Lesson 3-2 sections!'
                    : 'Review any missed explanations above before continuing to the Essay questions and Ministry Bank.'}
                </p>
              </div>
              <button type="button" className="l32-action-btn secondary" onClick={handleResetMcqs}>
                Try MCQs Again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Part 2: 5 Short Answer / Essay Questions */}
      <div className="l32-quiz-shell" data-testid="qr-essay-container">
        <div className="l32-quiz-topbar">
          <div>
            <strong style={{ fontSize: '1rem', color: '#0f172a', display: 'block' }}>
              Part B: Short Answer &amp; Essay Questions (Questions 6–10)
            </strong>
            <span style={{ fontSize: '0.8rem', color: '#475569' }}>
              Write your answer in the space provided, then submit or reveal the model answer to check your understanding.
            </span>
          </div>
          <span className="l32-score-pill" style={{ background: '#eff6ff', color: '#1e40af', borderColor: '#bfdbfe' }}>
            Attempted: {attemptedEssaysCount} / {essays.length}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {essays.map((eq) => {
            const val = essayTexts[eq.id] || '';
            const isRevealed = Boolean(revealedEssays[eq.id]);
            const hasTyped = val.trim().length > 0;

            return (
              <div
                key={eq.id}
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  background: '#fcfbf7',
                }}
                data-testid={`qr-essay-card-${eq.number}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a', background: '#e2e8f0', padding: '2px 8px', borderRadius: '4px' }}>
                    Question {eq.number} • {eq.sectionRef}
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>
                    Short Answer / Essay (2 pts self-check)
                  </span>
                </div>

                <p style={{ margin: '4px 0', fontWeight: 700, fontSize: '0.96rem', color: '#0f172a' }}>
                  {eq.questionEn}
                </p>

                {showArabic && (
                  <div className="l32-ar-note" dir="rtl">
                    {eq.questionAr}
                  </div>
                )}

                <textarea
                  className="l32-textarea"
                  placeholder="Write your answer here before checking the model answer..."
                  value={val}
                  onChange={(e) =>
                    setEssayTexts((prev) => ({ ...prev, [eq.id]: e.target.value }))
                  }
                  data-testid={`qr-essay-input-${eq.number}`}
                />

                <div className="l32-btn-row">
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="l32-action-btn emerald"
                      onClick={() => handleAttemptEssay(eq.id)}
                      data-testid={`qr-essay-submit-${eq.number}`}
                    >
                      <Icon name="fact_check" size={16} />
                      <span>{hasTyped ? 'Submit & Reveal Model Answer' : 'Reveal Model Answer'}</span>
                    </button>

                    {isRevealed && (
                      <button
                        type="button"
                        className="l32-action-btn secondary"
                        onClick={() => toggleRevealEssay(eq.id)}
                      >
                        Hide Model Answer
                      </button>
                    )}
                  </div>
                </div>

                {isRevealed && (
                  <div className="l32-model-box" data-testid={`qr-essay-model-${eq.number}`}>
                    <strong>Model Answer:</strong>
                    <p style={{ margin: '4px 0 6px' }}>{eq.modelAnswerEn}</p>
                    {showArabic && (
                      <p dir="rtl" style={{ margin: '4px 0 6px', fontFamily: 'Cairo, sans-serif', textAlign: 'right', color: '#065f46' }}>
                        <strong>الإجابة النموذجية بالعربية:</strong> {eq.modelAnswerAr}
                      </p>
                    )}
                    <div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, marginRight: '6px' }}>Key Points:</span>
                      {eq.keywords.map((kw, kIdx) => (
                        <span key={kIdx} className="l32-kw-chip">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
