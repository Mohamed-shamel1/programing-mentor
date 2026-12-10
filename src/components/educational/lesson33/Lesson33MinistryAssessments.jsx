import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_33_MINISTRY_GROUPS,
  LESSON_33_MINISTRY_ALL_QUESTIONS,
  LESSON_33_MINISTRY_STATS,
} from '../../../data/lesson33FrontendData.js';
import InteractiveQuestionStage from '../ministryAssessments/InteractiveQuestionStage.jsx';
import '../ministryAssessments/styles/ministryAssessments.css';

/**
 * Lesson33MinistryAssessments
 * Official Ministry Assessments for Unit 3 — Lesson 3-3 (Printed Pages 58–62, 40 Official Questions).
 * Strictly preserves all 7 official sections without mixing Periods or Models:
 *   - First Period: Performance Tasks (4 Qs) + Homework (4 Qs) = 8 Qs
 *   - Second Period: Performance Tasks (4 Qs) + Homework (4 Qs) = 8 Qs
 *   - Third Period Weekly Assessments: Model A (8 Qs) + Model B (8 Qs) + Model C (8 Qs) = 24 Qs
 * Supports:
 *   - Student Interactive Practice Mode (MCQ check & score, Essay draft & Suggested Model Answer)
 *   - Teacher Presentation Mode (reusing shared InteractiveQuestionStage with single-question focus,
 *     auto-hide on question change, Arabic toggle, Keywords toggle, Model Answer toggle, Fullscreen, shortcuts)
 */
export default function Lesson33MinistryAssessments({
  showArabic = true,
  initialGroupId = 'first_period_pt',
  onBackToLesson,
}) {
  const [activeGroupId, setActiveGroupId] = useState(initialGroupId);
  const [teacherMode, setTeacherMode] = useState(false);

  // Sync initial group jump when navigated from TOC
  useEffect(() => {
    if (initialGroupId) {
      setActiveGroupId(initialGroupId);
    }
  }, [initialGroupId]);

  // Student Interactive Solve States
  const [mcqSelections, setMcqSelections] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState({});
  const [essayAnswers, setEssayAnswers] = useState({});
  const [essayRevealed, setEssayRevealed] = useState({});

  // Teacher Presentation Stage States
  const [stageFilter, setStageFilter] = useState('all'); // 'all' | 'essay' | 'mcq'
  const [stageIndex, setStageIndex] = useState(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [isTranslationRevealed, setIsTranslationRevealed] = useState(false);
  const [areKeywordsRevealed, setAreKeywordsRevealed] = useState(false);
  const [isModelAnswerRevealed, setIsModelAnswerRevealed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeGroup = useMemo(
    () =>
      LESSON_33_MINISTRY_GROUPS.find((g) => g.id === activeGroupId) ||
      LESSON_33_MINISTRY_GROUPS[0],
    [activeGroupId]
  );

  // Global progress counts across all 40 official questions
  const allMcqs = useMemo(
    () => LESSON_33_MINISTRY_ALL_QUESTIONS.filter((q) => q.type === 'mcq'),
    []
  );
  const allEssays = useMemo(
    () => LESSON_33_MINISTRY_ALL_QUESTIONS.filter((q) => q.type === 'essay'),
    []
  );

  const mcqAnsweredCount = allMcqs.filter((q) => mcqSubmitted[q.id]).length;
  const mcqScore = allMcqs.filter(
    (q) => mcqSubmitted[q.id] && mcqSelections[q.id] === q.correctAnswer
  ).length;
  const essayCompletedCount = allEssays.filter(
    (q) =>
      essayRevealed[q.id] ||
      (essayAnswers[q.id] && essayAnswers[q.id].trim().length > 0)
  ).length;

  // Stage question slice for active group
  const stageQuestions = useMemo(() => {
    const qs = activeGroup.questions;
    if (stageFilter === 'essay') return qs.filter((q) => q.type === 'essay');
    if (stageFilter === 'mcq') return qs.filter((q) => q.type === 'mcq');
    return qs;
  }, [activeGroup, stageFilter]);

  const currentStageQuestion = stageQuestions[stageIndex] || stageQuestions[0] || null;

  const resetStageReveals = useCallback(() => {
    setIsAnswerRevealed(false);
    setIsTranslationRevealed(false);
    setAreKeywordsRevealed(false);
    setIsModelAnswerRevealed(false);
  }, []);

  const handleStagePrev = useCallback(() => {
    setStageIndex((prev) => {
      if (prev > 0) {
        resetStageReveals();
        return prev - 1;
      }
      return prev;
    });
  }, [resetStageReveals]);

  const handleStageNext = useCallback(() => {
    setStageIndex((prev) => {
      if (prev < stageQuestions.length - 1) {
        resetStageReveals();
        return prev + 1;
      }
      return prev;
    });
  }, [stageQuestions.length, resetStageReveals]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!teacherMode) return;
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          handleStageNext();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleStagePrev();
          break;
        case ' ':
          e.preventDefault();
          if (currentStageQuestion?.type === 'mcq') setIsAnswerRevealed((v) => !v);
          if (currentStageQuestion?.type === 'essay') setIsModelAnswerRevealed((v) => !v);
          break;
        case 't':
        case 'T':
          e.preventDefault();
          setIsTranslationRevealed((v) => !v);
          break;
        case 'k':
        case 'K':
          if (currentStageQuestion?.type === 'essay') {
            e.preventDefault();
            setAreKeywordsRevealed((v) => !v);
          }
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          handleToggleFullscreen();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [teacherMode, currentStageQuestion, handleStageNext, handleStagePrev, handleToggleFullscreen]);

  const handleSelectMcq = (qId, optId) => {
    if (mcqSubmitted[qId]) return;
    setMcqSelections((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleSubmitMcq = (qId) => {
    if (!mcqSelections[qId]) return;
    setMcqSubmitted((prev) => ({ ...prev, [qId]: true }));
  };

  const handleResetAll = () => {
    setMcqSelections({});
    setMcqSubmitted({});
    setEssayAnswers({});
    setEssayRevealed({});
  };

  // Teacher Presentation Stage Mode (reusing shared InteractiveQuestionStage)
  if (teacherMode) {
    return (
      <div data-testid="l33-ministry-teacher-stage">
        <InteractiveQuestionStage
          question={currentStageQuestion}
          questionIndex={stageIndex}
          totalQuestions={stageQuestions.length}
          filterType={stageFilter}
          onFilterChange={(nextFilter) => {
            setStageFilter(nextFilter);
            setStageIndex(0);
            resetStageReveals();
          }}
          onPrev={handleStagePrev}
          onNext={handleStageNext}
          onSelectIndex={(idx) => {
            setStageIndex(idx);
            resetStageReveals();
          }}
          isAnswerRevealed={isAnswerRevealed}
          onToggleAnswer={() => setIsAnswerRevealed((v) => !v)}
          isTranslationRevealed={isTranslationRevealed}
          onToggleTranslation={() => setIsTranslationRevealed((v) => !v)}
          areKeywordsRevealed={areKeywordsRevealed}
          onToggleKeywords={() => setAreKeywordsRevealed((v) => !v)}
          isModelAnswerRevealed={isModelAnswerRevealed}
          onToggleModelAnswer={() => setIsModelAnswerRevealed((v) => !v)}
          onBackToSelector={() => setTeacherMode(false)}
          onReviewConcept={onBackToLesson}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          assessmentMeta={{
            lesson: {
              shortTitleAr: 'الدرس 3-3',
            },
            assessmentType: {
              titleAr: activeGroup.periodId === 'first_period' ? 'الحصة الأولى' : activeGroup.periodId === 'second_period' ? 'الحصة الثانية' : 'الحصة الثالثة',
            },
            periodOrModel: {
              titleAr:
                activeGroup.typeId === 'performance_tasks'
                  ? 'مهام الأداء'
                  : activeGroup.typeId === 'homework'
                    ? 'الواجب المنزلي'
                    : activeGroup.id === 'third_period_model_a'
                      ? 'نموذج (A)'
                      : activeGroup.id === 'third_period_model_b'
                        ? 'نموذج (B)'
                        : 'نموذج (C)',
            },
          }}
        />
      </div>
    );
  }

  const activeEssays = activeGroup.questions.filter((q) => q.type === 'essay');
  const activeMcqs = activeGroup.questions.filter((q) => q.type === 'mcq');

  return (
    <div data-testid="lesson33-ministry-body">
      {/* Status & Mode Bar */}
      <div
        style={{
          background: '#ffffff',
          border: '1.5px solid #cbd5e1',
          borderRadius: '10px',
          padding: '14px 18px',
          marginBottom: '18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Official Bank Total
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b152f' }}>
              {LESSON_33_MINISTRY_STATS.totalQuestions} Questions ({LESSON_33_MINISTRY_STATS.totalEssay} Essay + {LESSON_33_MINISTRY_STATS.totalMcq} MCQ)
            </div>
          </div>
          <div style={{ width: '1px', height: '28px', background: '#e2e8f0' }} />
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              MCQ Score
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#059669' }} data-testid="l33-ministry-mcq-score">
              {mcqScore} / {allMcqs.length} ({mcqAnsweredCount} checked)
            </div>
          </div>
          <div style={{ width: '1px', height: '28px', background: '#e2e8f0' }} />
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Essays Reviewed
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1e3a8a' }}>
              {essayCompletedCount} / {allEssays.length}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="l33-btn-action"
            onClick={() => {
              setStageFilter('all');
              setStageIndex(0);
              resetStageReveals();
              setTeacherMode(true);
            }}
            style={{ background: '#1e3a8a', borderColor: '#1e40af', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            data-testid="l33-ministry-teacher-btn"
          >
            <Icon name="present_to_all" size={16} />
            <span>Teacher Presentation Mode (عرض سبورة ذكية)</span>
          </button>

          <button
            type="button"
            className="l33-btn-action secondary"
            onClick={handleResetAll}
          >
            Reset All
          </button>
        </div>
      </div>

      {/* Period & Section Hierarchy Picker (Strictly preserving First Period, Second Period, Third Period Models A/B/C) */}
      <div
        style={{
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '10px',
          padding: '14px 16px',
          marginBottom: '20px',
        }}
      >
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '10px', textTransform: 'uppercase' }}>
          Select Assessment Group (توزيع كراسة الوزارة الرسمي — صفحات ٥٨–٦٢):
        </div>

        <div className="l33-q-tabs" style={{ marginBottom: 0 }}>
          {LESSON_33_MINISTRY_GROUPS.map((grp) => (
            <button
              key={grp.id}
              type="button"
              className={`l33-q-tab ${activeGroupId === grp.id ? 'active' : ''}`}
              onClick={() => {
                setActiveGroupId(grp.id);
                setStageIndex(0);
                resetStageReveals();
              }}
              data-testid={`ministry-tab-${grp.id}`}
            >
              {grp.titleEn} ({grp.questions.length} Qs)
            </button>
          ))}
        </div>
      </div>

      {/* Active Group Banner */}
      <div
        style={{
          background: '#eff6ff',
          borderLeft: '5px solid #1e3a8a',
          borderRadius: '0 8px 8px 0',
          padding: '12px 16px',
          marginBottom: '18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div>
          <strong style={{ fontSize: '1.05rem', color: '#0b152f' }}>{activeGroup.titleEn}</strong>
          <div style={{ fontSize: '0.84rem', color: '#334155', marginTop: '2px' }}>
            {activeGroup.descriptionEn}
          </div>
          {showArabic && (
            <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.84rem', color: '#1e3a8a', marginTop: '2px' }}>
              {activeGroup.titleAr}
            </div>
          )}
        </div>
        <span className="l33-a4-pill indigo">
          Official Booklet: {activeGroup.sourcePage}
        </span>
      </div>

      {/* Essay Section inside Active Group */}
      <div style={{ marginBottom: '22px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b152f', borderBottom: '1px solid #cbd5e1', paddingBottom: '6px', marginBottom: '12px' }}>
          Part 1: Essay Questions ({activeEssays.length} Questions)
        </h3>

        {activeEssays.map((q) => {
          const revealed = essayRevealed[q.id];
          return (
            <div key={q.id} className="l33-question-card" data-testid={`ministry-essay-${q.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="l33-a4-pill amber">Official Essay • {q.sourcePage}</span>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b' }}>
                  {q.periodOrModelLabelEn} • {q.assessmentTypeLabelEn}
                </span>
              </div>

              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', marginBottom: '4px' }}>
                {q.questionEn}
              </div>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', color: '#1e3a8a', marginBottom: '6px' }}>
                  {q.questionAr}
                </div>
              )}

              <textarea
                className="l33-essay-textarea"
                placeholder="Write your answer before checking the suggested model answer..."
                value={essayAnswers[q.id] || ''}
                onChange={(e) =>
                  setEssayAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                }
              />

              <button
                type="button"
                className="l33-btn-action"
                onClick={() =>
                  setEssayRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                data-testid={`reveal-ministry-essay-${q.id}`}
              >
                {revealed ? 'Hide Suggested Answer' : 'Show Suggested Model Answer & Keywords'}
              </button>

              {revealed && (
                <div className="l33-model-answer-box">
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#166534', marginBottom: '4px' }}>
                    Suggested Model Answer (Secondary 2 Level — Not an official answer key):
                  </div>
                  <div style={{ whiteSpace: 'pre-line', color: '#0f172a', fontWeight: 600 }}>
                    {q.suggestedModelAnswerEn}
                  </div>
                  {showArabic && (
                    <div
                      dir="rtl"
                      style={{
                        fontFamily: 'Cairo, sans-serif',
                        color: '#1e3a8a',
                        marginTop: '6px',
                        paddingTop: '6px',
                        borderTop: '1px dashed #86efac',
                      }}
                    >
                      <strong>الشرح بالعربي:</strong> {q.suggestedModelAnswerAr}
                    </div>
                  )}
                  <div style={{ marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {q.keywords.map((kw, idx) => (
                      <span key={idx} className="l33-a4-pill teal">
                        🔑 {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* MCQ Section inside Active Group */}
      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b152f', borderBottom: '1px solid #cbd5e1', paddingBottom: '6px', marginBottom: '12px' }}>
          Part 2: Objective Questions — Multiple Choice ({activeMcqs.length} Questions)
        </h3>

        {activeMcqs.map((q) => {
          const selected = mcqSelections[q.id];
          const submitted = mcqSubmitted[q.id];
          const isCorrect = submitted && selected === q.correctAnswer;

          return (
            <div key={q.id} className="l33-question-card" data-testid={`ministry-mcq-${q.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="l33-a4-pill indigo">Official MCQ • {q.sourcePage}</span>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b' }}>
                  {q.periodOrModelLabelEn} • {q.assessmentTypeLabelEn}
                </span>
              </div>

              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', marginBottom: '4px' }}>
                {q.questionEn}
              </div>
              {showArabic && (
                <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', color: '#1e3a8a', marginBottom: '8px' }}>
                  {q.questionAr}
                </div>
              )}

              <div className="l33-mcq-options">
                {q.options.map((opt) => {
                  let cls = 'l33-mcq-opt';
                  if (submitted) {
                    if (opt.id === q.correctAnswer) cls += ' correct';
                    else if (opt.id === selected) cls += ' wrong';
                  } else if (opt.id === selected) {
                    cls += ' selected';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={cls}
                      onClick={() => handleSelectMcq(q.id, opt.id)}
                      disabled={submitted}
                    >
                      <strong style={{ minWidth: '22px' }}>{opt.id}.</strong>
                      <div>
                        <div>{opt.textEn}</div>
                        {showArabic && opt.textAr !== opt.textEn && (
                          <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.76rem', color: '#475569' }}>
                            {opt.textAr}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {!submitted && (
                <button
                  type="button"
                  className="l33-btn-action"
                  disabled={!selected}
                  onClick={() => handleSubmitMcq(q.id)}
                  data-testid={`submit-ministry-mcq-${q.id}`}
                  style={{ opacity: selected ? 1 : 0.5 }}
                >
                  Check Answer
                </button>
              )}

              {submitted && (
                <div className={`l33-feedback-box ${isCorrect ? 'ok' : 'err'}`}>
                  <div>
                    <strong>
                      {isCorrect
                        ? `✓ Correct (${q.correctAnswer})!`
                        : `✗ Incorrect — Correct Answer: (${q.correctAnswer})`}
                    </strong>
                  </div>
                  <div style={{ marginTop: '3px' }}>{q.explanationEn}</div>
                  {showArabic && (
                    <div dir="rtl" style={{ fontFamily: 'Cairo, sans-serif', marginTop: '3px' }}>
                      {q.explanationAr}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
