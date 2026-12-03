import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import { LESSON_32_MINISTRY_ASSESSMENTS } from '../../../data/lesson32CommunicationData.js';

/**
 * Lesson32MinistryAssessments
 * Official Ministry Assessments for Lesson 3-2 (Printed Pages 53 & 54).
 * Preserves all 4 original assessment groups strictly separated:
 *   1. First Period — A. Performance Tasks (2 Essay + 2 MCQ)
 *   2. First Period — B. Homework (2 Essay + 2 MCQ)
 *   3. Second Period — A. Performance Tasks (2 Essay + 2 MCQ)
 *   4. Second Period — B. Homework (2 Essay + 2 MCQ)
 * Total: 8 Essay + 8 MCQ = 16 Official Ministry Questions.
 */
export default function Lesson32MinistryAssessments({ showArabic = true }) {
  const { groups, totalMcq, totalEssay, totalQuestions, sourcePages } =
    LESSON_32_MINISTRY_ASSESSMENTS;

  const [activeGroupId, setActiveGroupId] = useState(groups[0].id);
  const [teacherMode, setTeacherMode] = useState(false);

  // Interactive Student Solve States
  const [mcqSelections, setMcqSelections] = useState({}); // { [mcqId]: 'A'|'B'|'C'|'D' }
  const [mcqSubmitted, setMcqSubmitted] = useState({}); // { [mcqId]: boolean }
  const [essayAnswers, setEssayAnswers] = useState({}); // { [essayId]: string }
  const [essayRevealed, setEssayRevealed] = useState({}); // { [essayId]: boolean }
  const [showArabicMap, setShowArabicMap] = useState({}); // per-question toggle in teacher mode

  const activeGroup = groups.find((g) => g.id === activeGroupId) || groups[0];

  // Overall Progress & Score Calculations across all 4 groups
  const allMcqs = groups.flatMap((g) => g.mcqs);
  const allEssays = groups.flatMap((g) => g.essays);

  const mcqAnsweredCount = allMcqs.filter((q) => mcqSubmitted[q.id]).length;
  const mcqScore = allMcqs.filter(
    (q) => mcqSubmitted[q.id] && mcqSelections[q.id] === q.correctAnswer
  ).length;
  const essayCompletedCount = allEssays.filter(
    (e) =>
      essayRevealed[e.id] ||
      (essayAnswers[e.id] && essayAnswers[e.id].trim().length > 0)
  ).length;

  const handleSelectMcq = (qId, optId) => {
    if (mcqSubmitted[qId]) return;
    setMcqSelections((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleSubmitMcq = (qId) => {
    if (!mcqSelections[qId]) return;
    setMcqSubmitted((prev) => ({ ...prev, [qId]: true }));
  };

  const handleRevealAllInGroup = (group) => {
    // Only used when Instructor clicks Teacher Reveal inside Presentation Mode
    const nextMcqSub = { ...mcqSubmitted };
    const nextMcqSel = { ...mcqSelections };
    group.mcqs.forEach((m) => {
      if (!nextMcqSel[m.id]) nextMcqSel[m.id] = m.correctAnswer;
      nextMcqSub[m.id] = true;
    });
    const nextEssayRev = { ...essayRevealed };
    group.essays.forEach((e) => {
      nextEssayRev[e.id] = true;
    });
    setMcqSelections(nextMcqSel);
    setMcqSubmitted(nextMcqSub);
    setEssayRevealed(nextEssayRev);
  };

  const handleResetAll = () => {
    setMcqSelections({});
    setMcqSubmitted({});
    setEssayAnswers({});
    setEssayRevealed({});
    setShowArabicMap({});
  };

  return (
    <div id="ministry-assessments" className="l32-section" data-testid="lesson32-ministry-assessments">
      <div className="l32-section-header">
        <h2 className="l32-section-heading-en">
          <span className="l32-section-num">Official Ministry</span>
          Ministry Assessments — Pages 53 &amp; 54 (16 Questions)
        </h2>
        {showArabic && (
          <span className="l32-section-heading-ar" dir="rtl">
            تقييمات الوزارة الرسمية — صفحتي ٥٣ و٥٤ (١٦ سؤالاً في ٤ مجموعات)
          </span>
        )}
      </div>

      {/* Top Status & Mode Bar */}
      <div
        className="l32-quiz-shell"
        style={{ background: '#f8fafc', borderColor: '#cbd5e1', padding: '14px 18px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
              Source: {sourcePages} • {totalQuestions} Official Questions ({totalEssay} Essay + {totalMcq} MCQ)
            </div>
            <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px' }}>
              All four official Ministry periods and sections are preserved separately below.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="l32-score-pill" data-testid="ministry-mcq-score">
              MCQ Score: {mcqScore} / {totalMcq} ({mcqAnsweredCount}/{totalMcq} answered)
            </span>
            <span
              className="l32-score-pill"
              style={{ background: '#eff6ff', color: '#1e40af', borderColor: '#bfdbfe' }}
              data-testid="ministry-essay-progress"
            >
              Essays: {essayCompletedCount} / {totalEssay}
            </span>

            <button
              type="button"
              onClick={() => setTeacherMode((v) => !v)}
              className="l32-action-btn secondary"
              style={{
                background: teacherMode ? '#0f172a' : '#ffffff',
                color: teacherMode ? '#fbbf24' : '#0f172a',
                borderColor: teacherMode ? '#0f172a' : '#cbd5e1',
                padding: '6px 12px',
              }}
              data-testid="ministry-teacher-mode-toggle"
            >
              <Icon name="co_present" size={16} />
              <span>{teacherMode ? 'Teacher Presentation: ON' : 'Teacher Presentation Mode'}</span>
            </button>

            {(mcqAnsweredCount > 0 || essayCompletedCount > 0) && (
              <button
                type="button"
                onClick={handleResetAll}
                className="l32-action-btn secondary"
                style={{ padding: '6px 10px' }}
              >
                <Icon name="refresh" size={15} />
                <span>Reset All</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4 Official Assessment Group Tabs */}
      <div className="l32-group-tabs" role="tablist" aria-label="Official Ministry Assessment Groups">
        {groups.map((grp) => {
          const isActive = grp.id === activeGroupId;
          const grpMcqDone = grp.mcqs.filter((m) => mcqSubmitted[m.id]).length;
          const grpEssayDone = grp.essays.filter(
            (e) => essayRevealed[e.id] || (essayAnswers[e.id] && essayAnswers[e.id].trim())
          ).length;
          const doneCount = grpMcqDone + grpEssayDone;
          const grpTotal = grp.mcqs.length + grp.essays.length;

          return (
            <button
              key={grp.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`l32-group-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActiveGroupId(grp.id)}
              data-testid={`ministry-group-tab-${grp.id}`}
            >
              <span className="l32-group-tab-period">{grp.periodEn}</span>
              <span className="l32-group-tab-type">{grp.typeEn}</span>
              <span className="l32-group-tab-meta">
                {grp.sourcePage} • {doneCount}/{grpTotal} done
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Assessment Group Content */}
      <div className="l32-quiz-shell" data-testid={`ministry-group-panel-${activeGroup.id}`}>
        <div className="l32-quiz-topbar">
          <div>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#3730a3', textTransform: 'uppercase' }}>
              {activeGroup.periodEn} ({activeGroup.sourcePage})
            </span>
            <h3 style={{ margin: '2px 0 0', fontSize: '1.15rem', fontWeight: 800, color: '#0f172a' }}>
              {activeGroup.typeEn}
            </h3>
            {showArabic && (
              <span dir="rtl" style={{ fontSize: '0.84rem', fontFamily: 'Cairo, sans-serif', color: '#475569' }}>
                {activeGroup.periodAr} — {activeGroup.typeAr}
              </span>
            )}
          </div>

          {teacherMode && (
            <button
              type="button"
              className="l32-action-btn emerald"
              onClick={() => handleRevealAllInGroup(activeGroup)}
              data-testid="ministry-teacher-reveal-group-btn"
            >
              <Icon name="visibility" size={16} />
              <span>Reveal All Answers in This Group</span>
            </button>
          )}
        </div>

        {/* SUB-SECTION 1: ESSAY QUESTIONS (2 per group) */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.98rem', fontWeight: 800, color: '#1e3a8a', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
            Essay Questions ({activeGroup.essays.length})
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {activeGroup.essays.map((eq) => {
              const typedVal = essayAnswers[eq.id] || '';
              const isRevealed = Boolean(essayRevealed[eq.id]);
              const showTrans = showArabic || Boolean(showArabicMap[eq.id]);

              return (
                <div
                  key={eq.id}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    background: '#fcfbf7',
                  }}
                  data-testid={`ministry-essay-${eq.id}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, background: '#eef2ff', color: '#3730a3', padding: '2px 8px', borderRadius: '4px' }}>
                      Essay Question {eq.order}
                    </span>

                    {teacherMode && (
                      <button
                        type="button"
                        className="l32-action-btn secondary"
                        style={{ padding: '3px 8px', fontSize: '0.74rem' }}
                        onClick={() =>
                          setShowArabicMap((prev) => ({ ...prev, [eq.id]: !prev[eq.id] }))
                        }
                      >
                        {showTrans ? 'Hide Translation' : 'Show Translation'}
                      </button>
                    )}
                  </div>

                  <p style={{ margin: '4px 0', fontSize: teacherMode ? '1.08rem' : '0.96rem', fontWeight: 700, color: '#0f172a' }}>
                    {eq.order}. {eq.questionEn}
                  </p>

                  {showTrans && (
                    <div className="l32-ar-note" dir="rtl">
                      {eq.questionAr}
                    </div>
                  )}

                  {!teacherMode && (
                    <textarea
                      className="l32-textarea"
                      placeholder="Write your essay answer here before revealing the official model answer..."
                      value={typedVal}
                      onChange={(e) =>
                        setEssayAnswers((prev) => ({ ...prev, [eq.id]: e.target.value }))
                      }
                      data-testid={`ministry-essay-input-${eq.id}`}
                    />
                  )}

                  <div className="l32-btn-row">
                    <button
                      type="button"
                      className="l32-action-btn emerald"
                      onClick={() =>
                        setEssayRevealed((prev) => ({ ...prev, [eq.id]: !prev[eq.id] }))
                      }
                      data-testid={`ministry-essay-reveal-${eq.id}`}
                    >
                      <Icon name={isRevealed ? 'visibility_off' : 'school'} size={16} />
                      <span>
                        {isRevealed
                          ? 'Hide Model Answer'
                          : typedVal.trim()
                          ? 'Submit & Reveal Model Answer'
                          : 'Reveal Model Answer'}
                      </span>
                    </button>
                  </div>

                  {isRevealed && (
                    <div className="l32-model-box" data-testid={`ministry-essay-model-${eq.id}`}>
                      <strong>Suggested Model Answer:</strong>
                      <p style={{ margin: '4px 0 6px' }}>{eq.modelAnswerEn}</p>

                      {showTrans && (
                        <p dir="rtl" style={{ margin: '4px 0 6px', fontFamily: 'Cairo, sans-serif', textAlign: 'right', color: '#065f46' }}>
                          <strong>الإجابة النموذجية:</strong> {eq.modelAnswerAr}
                        </p>
                      )}

                      {eq.hasDiagramPreview && (
                        <div style={{ marginTop: '8px', background: '#ffffff', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                          <img
                            src="/images/lesson-3-2/client-server-diagram.jpg"
                            alt="Client-Server Communication Reference Diagram"
                            style={{ maxWidth: '460px', width: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                          />
                        </div>
                      )}

                      <div>
                        <span style={{ fontSize: '0.76rem', fontWeight: 700, marginRight: '6px' }}>Rubric Keywords:</span>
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

        {/* SUB-SECTION 2: OBJECTIVE QUESTIONS (MULTIPLE CHOICE — 2 per group) */}
        <div>
          <h4 style={{ margin: '0 0 12px', fontSize: '0.98rem', fontWeight: 800, color: '#065f46', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
            Objective Questions — Multiple Choice ({activeGroup.mcqs.length})
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {activeGroup.mcqs.map((mq) => {
              const chosen = mcqSelections[mq.id] || '';
              const isSubmitted = Boolean(mcqSubmitted[mq.id]);
              const isCorrect = chosen === mq.correctAnswer;
              const showTrans = showArabic || Boolean(showArabicMap[mq.id]);

              return (
                <div
                  key={mq.id}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    background: '#fcfbf7',
                  }}
                  data-testid={`ministry-mcq-${mq.id}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, background: '#ecfdf5', color: '#065f46', padding: '2px 8px', borderRadius: '4px' }}>
                      MCQ {mq.order} • 1 Point
                    </span>
                  </div>

                  <p style={{ margin: '4px 0', fontSize: teacherMode ? '1.08rem' : '0.96rem', fontWeight: 700, color: '#0f172a' }}>
                    {mq.order}. {mq.questionEn}
                  </p>

                  {showTrans && (
                    <div className="l32-ar-note" dir="rtl">
                      {mq.questionAr}
                    </div>
                  )}

                  <div className="l32-options-list" role="radiogroup" aria-label={mq.questionEn}>
                    {mq.options.map((opt) => {
                      const isSel = chosen === opt.id;
                      const isRight = opt.id === mq.correctAnswer;
                      let cls = 'l32-option-btn';
                      if (isSubmitted) {
                        if (isRight) cls += ' correct';
                        else if (isSel) cls += ' wrong';
                      } else if (isSel) {
                        cls += ' selected';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={cls}
                          disabled={isSubmitted}
                          onClick={() => handleSelectMcq(mq.id, opt.id)}
                          data-testid={`ministry-mcq-opt-${mq.id}-${opt.id}`}
                        >
                          <span className="l32-opt-letter">
                            {isSubmitted && isRight ? '✓' : opt.id}
                          </span>
                          <span>{opt.textEn}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="l32-btn-row">
                    <button
                      type="button"
                      className="l32-action-btn primary"
                      disabled={!chosen || isSubmitted}
                      onClick={() => handleSubmitMcq(mq.id)}
                      data-testid={`ministry-mcq-submit-${mq.id}`}
                    >
                      <Icon name="check_circle" size={16} />
                      <span>{isSubmitted ? 'Answer Checked' : 'Submit Answer'}</span>
                    </button>
                  </div>

                  {isSubmitted && (
                    <div
                      className={`l32-feedback-box ${isCorrect ? 'ok' : 'err'}`}
                      data-testid={`ministry-mcq-feedback-${mq.id}`}
                    >
                      <strong>
                        {isCorrect
                          ? `Correct! (+1 Point) — Answer: ${mq.correctAnswer}`
                          : `Incorrect (0 Points) — Correct Answer: ${mq.correctAnswer}`}
                      </strong>
                      <p style={{ margin: '6px 0 0' }}>{mq.explanationEn}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Group Footer Switcher */}
        <div className="l32-section-nav-row" style={{ borderTop: '1px solid #e2e8f0', marginTop: '20px', paddingTop: '14px' }}>
          {(() => {
            const idx = groups.findIndex((g) => g.id === activeGroupId);
            const prevGrp = idx > 0 ? groups[idx - 1] : null;
            const nextGrp = idx < groups.length - 1 ? groups[idx + 1] : null;
            return (
              <>
                {prevGrp ? (
                  <button
                    type="button"
                    className="l32-jump-btn"
                    onClick={() => setActiveGroupId(prevGrp.id)}
                  >
                    ← {prevGrp.periodEn}: {prevGrp.typeEn}
                  </button>
                ) : (
                  <span />
                )}

                {nextGrp && (
                  <button
                    type="button"
                    className="l32-jump-btn primary"
                    onClick={() => setActiveGroupId(nextGrp.id)}
                  >
                    Next Group: {nextGrp.periodEn} — {nextGrp.typeEn} →
                  </button>
                )}
              </>
            );
          })()}
        </div>

        {/* Overall Completion Banner */}
        {mcqAnsweredCount === totalMcq && (
          <div
            style={{
              marginTop: '18px',
              padding: '14px 18px',
              borderRadius: '10px',
              background: '#ecfdf5',
              border: '1.5px solid #059669',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
            }}
            data-testid="ministry-final-summary"
          >
            <div>
              <strong style={{ fontSize: '1rem', color: '#065f46' }}>
                Official Ministry MCQs Final Score: {mcqScore} / {totalMcq} (
                {Math.round((mcqScore / totalMcq) * 100)}%)
              </strong>
              <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#047857' }}>
                You have completed all 8 official Ministry MCQs across Periods 1 &amp; 2 ({essayCompletedCount}/{totalEssay} Essays reviewed).
              </p>
            </div>
            <button type="button" className="l32-action-btn secondary" onClick={handleResetAll}>
              Retake Ministry Questions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
