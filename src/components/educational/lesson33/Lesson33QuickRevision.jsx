import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Icon from '../../ui/Icon.jsx';
import { LESSON_33_QUICK_REVISION } from '../../../data/lesson33FrontendData.js';
import InteractiveQuestionStage from '../ministryAssessments/InteractiveQuestionStage.jsx';
import '../ministryAssessments/styles/ministryAssessments.css';

/**
 * Lesson33QuickRevision
 * Independent Quick Revision Component for Lesson 3-3 (10 Questions: 5 MCQ + 5 Essay).
 * Supports BOTH:
 *   1. Student Practice Mode (live MCQ scoring, Essay response + on-request Model Answer reveal)
 *   2. Teacher Presentation Mode (reusing InteractiveQuestionStage with single-question focus, auto-reset, & Fullscreen)
 */
export default function Lesson33QuickRevision({ showArabic = true, onBackToLesson }) {
  const [practiceTab, setPracticeTab] = useState('mcq'); // 'mcq' | 'essay' | 'all'
  const [teacherMode, setTeacherMode] = useState(false);

  // Student interactive state (strictly NO premature reveals!)
  const [mcqSelections, setMcqSelections] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState({});
  const [essayResponses, setEssayResponses] = useState({});
  const [essayRevealed, setEssayRevealed] = useState({});

  // Teacher Presentation Stage state
  const [stageFilter, setStageFilter] = useState('all'); // 'all' | 'mcq' | 'essay'
  const [stageIndex, setStageIndex] = useState(0);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [isTranslationRevealed, setIsTranslationRevealed] = useState(false);
  const [areKeywordsRevealed, setAreKeywordsRevealed] = useState(false);
  const [isModelAnswerRevealed, setIsModelAnswerRevealed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const mcqs = useMemo(
    () => LESSON_33_QUICK_REVISION.filter((q) => q.type === 'mcq'),
    []
  );
  const essays = useMemo(
    () => LESSON_33_QUICK_REVISION.filter((q) => q.type === 'essay'),
    []
  );

  const mcqAnsweredCount = mcqs.filter((q) => mcqSubmitted[q.id]).length;
  const mcqScore = mcqs.filter(
    (q) => mcqSubmitted[q.id] && mcqSelections[q.id] === q.correctAnswer
  ).length;
  const essayCompletedCount = essays.filter(
    (q) => essayRevealed[q.id] || (essayResponses[q.id] && essayResponses[q.id].trim().length > 0)
  ).length;

  // Stage filtered list
  const stageQuestions = useMemo(() => {
    if (stageFilter === 'mcq') return mcqs;
    if (stageFilter === 'essay') return essays;
    return LESSON_33_QUICK_REVISION;
  }, [stageFilter, mcqs, essays]);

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
    setEssayResponses({});
    setEssayRevealed({});
  };

  // Teacher Presentation View reusing shared InteractiveQuestionStage
  if (teacherMode) {
    return (
      <div data-testid="l33-qr-teacher-stage">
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
              titleAr: 'المراجعة السريعة',
            },
            periodOrModel: {
              titleAr: '10 أسئلة',
            },
          }}
        />
      </div>
    );
  }

  return (
    <div data-testid="lesson33-quick-revision-body">
      {/* Top Scoreboard & Mode Switcher */}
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
              MCQ Score
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#059669' }} data-testid="l33-qr-mcq-score">
              {mcqScore} / {mcqs.length}
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#475569', marginLeft: '6px' }}>
                ({mcqAnsweredCount} answered)
              </span>
            </div>
          </div>
          <div style={{ width: '1px', height: '28px', background: '#e2e8f0' }} />
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Essay Reviewed
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1e3a8a' }} data-testid="l33-qr-essay-count">
              {essayCompletedCount} / {essays.length}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="l33-btn-action"
            onClick={() => {
              resetStageReveals();
              setStageIndex(0);
              setTeacherMode(true);
            }}
            style={{ background: '#1e3a8a', borderColor: '#1e40af', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            data-testid="l33-qr-launch-teacher-btn"
          >
            <Icon name="present_to_all" size={16} />
            <span>Teacher Presentation Stage (عرض سؤالا بسؤال)</span>
          </button>

          <button
            type="button"
            className="l33-btn-action secondary"
            onClick={handleResetAll}
          >
            Reset Progress
          </button>
        </div>
      </div>

      {/* Category Switch Tabs */}
      <div className="l33-q-tabs">
        <button
          type="button"
          className={`l33-q-tab ${practiceTab === 'mcq' ? 'active' : ''}`}
          onClick={() => setPracticeTab('mcq')}
          data-testid="l33-qr-tab-mcq"
        >
          Multiple Choice ({mcqs.length} Qs)
        </button>
        <button
          type="button"
          className={`l33-q-tab ${practiceTab === 'essay' ? 'active' : ''}`}
          onClick={() => setPracticeTab('essay')}
          data-testid="l33-qr-tab-essay"
        >
          Short Answer / Essay ({essays.length} Qs)
        </button>
        <button
          type="button"
          className={`l33-q-tab ${practiceTab === 'all' ? 'active' : ''}`}
          onClick={() => setPracticeTab('all')}
          data-testid="l33-qr-tab-all"
        >
          All 10 Questions
        </button>
      </div>

      {/* MCQ List */}
      {(practiceTab === 'mcq' || practiceTab === 'all') && (
        <div style={{ marginBottom: '20px' }}>
          {mcqs.map((q) => {
            const selected = mcqSelections[q.id];
            const submitted = mcqSubmitted[q.id];
            const isCorrect = submitted && selected === q.correctAnswer;

            return (
              <div key={q.id} className="l33-question-card" data-testid={`qr-mcq-${q.id}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span className="l33-a4-pill indigo">Question {q.order} • MCQ</span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b' }}>
                    {q.sectionTag}
                  </span>
                </div>

                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', marginBottom: '4px' }}>
                  {q.questionEn}
                </div>
                {showArabic && (
                  <div
                    dir="rtl"
                    style={{
                      fontFamily: 'Cairo, sans-serif',
                      fontSize: '0.88rem',
                      color: '#1e3a8a',
                      marginBottom: '8px',
                    }}
                  >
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
                        <strong style={{ minWidth: '22px' }}>{opt.id})</strong>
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
                    data-testid={`submit-qr-mcq-${q.id}`}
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
      )}

      {/* Essay List */}
      {(practiceTab === 'essay' || practiceTab === 'all') && (
        <div>
          {essays.map((q) => {
            const revealed = essayRevealed[q.id];
            return (
              <div key={q.id} className="l33-question-card" data-testid={`qr-essay-${q.id}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span className="l33-a4-pill amber">Question {q.order} • {q.actionVerb || 'Essay'}</span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b' }}>
                    {q.sectionTag}
                  </span>
                </div>

                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', marginBottom: '4px' }}>
                  {q.questionEn}
                </div>
                {showArabic && (
                  <div
                    dir="rtl"
                    style={{
                      fontFamily: 'Cairo, sans-serif',
                      fontSize: '0.88rem',
                      color: '#1e3a8a',
                      marginBottom: '6px',
                    }}
                  >
                    {q.questionAr}
                  </div>
                )}

                <textarea
                  className="l33-essay-textarea"
                  placeholder="Write your English answer here before revealing the suggested model answer..."
                  value={essayResponses[q.id] || ''}
                  onChange={(e) =>
                    setEssayResponses((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                />

                <button
                  type="button"
                  className="l33-btn-action"
                  onClick={() =>
                    setEssayRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  data-testid={`reveal-qr-essay-${q.id}`}
                >
                  {revealed ? 'Hide Model Answer' : 'Show Suggested Model Answer & Keywords'}
                </button>

                {revealed && (
                  <div className="l33-model-answer-box">
                    <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#166534', marginBottom: '4px' }}>
                      Suggested Model Answer (Secondary 2 Level):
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
                        <strong>التوضيح بالعربي:</strong> {q.suggestedModelAnswerAr}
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
      )}
    </div>
  );
}
