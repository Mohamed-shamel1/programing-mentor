import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  MINISTRY_ASSESSMENTS_HIERARCHY,
  getQuestionsByFilter,
  getAssessmentMeta,
} from '../../../data/ministryUnit02AssessmentsData.js';
import AssessmentSelector from './AssessmentSelector.jsx';
import InteractiveQuestionStage from './InteractiveQuestionStage.jsx';
import './styles/ministryAssessments.css';

/**
 * MinistryAssessmentPortal
 * Main orchestrator for Ministry Official Assessments (Teacher Classroom Mode).
 * Supports:
 *   - Hierarchical assessment selector (Lesson -> Type -> Model)
 *   - Single question presentation stage
 *   - Automatic hide-state reset on question changes
 *   - Question filtering (All, Essay, MCQ)
 *   - HTML5 Fullscreen API
 *   - Keyboard shortcuts for clickers and instructors
 *   - Seamless state preservation when jumping to/from the A4 revision sheet
 */
export default function MinistryAssessmentPortal({
  onBackToApp,
  onNavigateToRevisionSheet,
  initialState = null,
}) {
  // Navigation & Selection State
  const [viewMode, setViewMode] = useState(() => (initialState ? 'stage' : 'selector'));
  const [selectedLessonId, setSelectedLessonId] = useState(
    () => initialState?.lessonId || 'lesson-2-1'
  );
  const [selectedTypeId, setSelectedTypeId] = useState(
    () => initialState?.assessmentTypeId || 'weekly_assessment'
  );
  const [selectedModelId, setSelectedModelId] = useState(
    () => initialState?.periodOrModelId || 'model_a'
  );
  const [filterType, setFilterType] = useState(
    () => initialState?.filterType || 'all'
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(
    () => initialState?.questionIndex || 0
  );

  // Per-Question Reveal States (must reset when question changes!)
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [isTranslationRevealed, setIsTranslationRevealed] = useState(false);
  const [areKeywordsRevealed, setAreKeywordsRevealed] = useState(false);
  const [isModelAnswerRevealed, setIsModelAnswerRevealed] = useState(false);

  // Fullscreen State
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Retrieve current questions based on selection and filter
  const questionsList = useMemo(() => {
    return getQuestionsByFilter({
      lessonId: selectedLessonId,
      assessmentTypeId: selectedTypeId,
      periodOrModelId: selectedModelId,
      filterType,
    });
  }, [selectedLessonId, selectedTypeId, selectedModelId, filterType]);

  // Current question object
  const currentQuestion = questionsList[currentQuestionIndex] || questionsList[0] || null;

  // Metadata
  const assessmentMeta = useMemo(() => {
    return getAssessmentMeta(selectedLessonId, selectedTypeId, selectedModelId);
  }, [selectedLessonId, selectedTypeId, selectedModelId]);

  // Reset all revealed states (Crucial requirement: clean slate for new questions)
  const resetRevealStates = useCallback(() => {
    setIsAnswerRevealed(false);
    setIsTranslationRevealed(false);
    setAreKeywordsRevealed(false);
    setIsModelAnswerRevealed(false);
  }, []);

  // Safe navigation handlers
  const handlePrevQuestion = useCallback(() => {
    setCurrentQuestionIndex((prev) => {
      if (prev > 0) {
        resetRevealStates();
        return prev - 1;
      }
      return prev;
    });
  }, [resetRevealStates]);

  const handleNextQuestion = useCallback(() => {
    setCurrentQuestionIndex((prev) => {
      if (prev < questionsList.length - 1) {
        resetRevealStates();
        return prev + 1;
      }
      return prev;
    });
  }, [questionsList.length, resetRevealStates]);

  const handleSelectQuestionIndex = useCallback(
    (idx) => {
      if (idx >= 0 && idx < questionsList.length && idx !== currentQuestionIndex) {
        resetRevealStates();
        setCurrentQuestionIndex(idx);
      }
    },
    [questionsList.length, currentQuestionIndex, resetRevealStates]
  );

  const handleFilterChange = useCallback(
    (newFilter) => {
      setFilterType(newFilter);
      setCurrentQuestionIndex(0);
      resetRevealStates();
    },
    [resetRevealStates]
  );

  // Fullscreen Handler
  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => console.warn('Fullscreen request failed:', err));
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((err) => console.warn('Exit fullscreen failed:', err));
    }
  }, []);

  // Fullscreen change event listener
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    if (viewMode !== 'stage') return;

    const handleKeyDown = (e) => {
      // Don't intercept if user is typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      switch (e.key) {
        // RTL aware navigation: in Arabic, ArrowLeft is forward/next, ArrowRight is backward/prev
        case 'ArrowLeft':
          e.preventDefault();
          handleNextQuestion();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handlePrevQuestion();
          break;
        case ' ': // Space: toggle answer or model answer
          e.preventDefault();
          if (currentQuestion?.type === 'mcq') {
            setIsAnswerRevealed((prev) => !prev);
          } else if (currentQuestion?.type === 'essay') {
            setIsModelAnswerRevealed((prev) => !prev);
          }
          break;
        case 't':
        case 'T':
        case 'ف': // Arabic keyboard equivalent
          e.preventDefault();
          setIsTranslationRevealed((prev) => !prev);
          break;
        case 'k':
        case 'K':
        case 'ن': // Arabic keyboard equivalent
          if (currentQuestion?.type === 'essay') {
            e.preventDefault();
            setAreKeywordsRevealed((prev) => !prev);
          }
          break;
        case 'f':
        case 'F':
        case 'ب': // Arabic keyboard equivalent
          e.preventDefault();
          handleToggleFullscreen();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    viewMode,
    currentQuestion,
    handleNextQuestion,
    handlePrevQuestion,
    handleToggleFullscreen,
  ]);

  // Review Concept: Jump to Unit 2 Revision Sheet with state preserved
  const handleReviewConcept = useCallback(() => {
    if (onNavigateToRevisionSheet) {
      onNavigateToRevisionSheet({
        lessonId: selectedLessonId,
        assessmentTypeId: selectedTypeId,
        periodOrModelId: selectedModelId,
        questionIndex: currentQuestionIndex,
        filterType,
        conceptRef: currentQuestion?.conceptRef || null,
      });
    }
  }, [
    onNavigateToRevisionSheet,
    selectedLessonId,
    selectedTypeId,
    selectedModelId,
    currentQuestionIndex,
    filterType,
    currentQuestion,
  ]);

  // Step selection handlers
  const handleSelectLesson = (lessonId) => {
    setSelectedLessonId(lessonId);
    // Auto-adjust type and model to first valid if needed
    const lesson = MINISTRY_ASSESSMENTS_HIERARCHY.lessons.find((l) => l.id === lessonId);
    if (lesson && lesson.assessmentTypes.length > 0) {
      const type = lesson.assessmentTypes[0];
      setSelectedTypeId(type.id);
      if (type.periodsOrModels.length > 0) {
        setSelectedModelId(type.periodsOrModels[0].id);
      }
    }
  };

  const handleSelectType = (typeId) => {
    setSelectedTypeId(typeId);
    const lesson = MINISTRY_ASSESSMENTS_HIERARCHY.lessons.find((l) => l.id === selectedLessonId);
    const type = lesson?.assessmentTypes.find((t) => t.id === typeId);
    if (type && type.periodsOrModels.length > 0) {
      setSelectedModelId(type.periodsOrModels[0].id);
    }
  };

  const handleSelectModel = (modelId) => {
    setSelectedModelId(modelId);
  };

  const handleLaunchSession = () => {
    setCurrentQuestionIndex(0);
    resetRevealStates();
    setViewMode('stage');
  };

  const handleBackToSelector = () => {
    resetRevealStates();
    setViewMode('selector');
  };

  // Render view mode
  if (viewMode === 'selector') {
    return (
      <AssessmentSelector
        hierarchy={MINISTRY_ASSESSMENTS_HIERARCHY}
        selectedLessonId={selectedLessonId}
        onSelectLesson={handleSelectLesson}
        selectedTypeId={selectedTypeId}
        onSelectType={handleSelectType}
        selectedModelId={selectedModelId}
        onSelectModel={handleSelectModel}
        onLaunchSession={handleLaunchSession}
        onBackToApp={onBackToApp}
        onOpenRevisionSheet={handleReviewConcept}
      />
    );
  }

  return (
    <InteractiveQuestionStage
      question={currentQuestion}
      questionIndex={currentQuestionIndex}
      totalQuestions={questionsList.length}
      filterType={filterType}
      onFilterChange={handleFilterChange}
      onPrev={handlePrevQuestion}
      onNext={handleNextQuestion}
      onSelectIndex={handleSelectQuestionIndex}
      isAnswerRevealed={isAnswerRevealed}
      onToggleAnswer={() => setIsAnswerRevealed((prev) => !prev)}
      isTranslationRevealed={isTranslationRevealed}
      onToggleTranslation={() => setIsTranslationRevealed((prev) => !prev)}
      areKeywordsRevealed={areKeywordsRevealed}
      onToggleKeywords={() => setAreKeywordsRevealed((prev) => !prev)}
      isModelAnswerRevealed={isModelAnswerRevealed}
      onToggleModelAnswer={() => setIsModelAnswerRevealed((prev) => !prev)}
      onBackToSelector={handleBackToSelector}
      onReviewConcept={handleReviewConcept}
      isFullscreen={isFullscreen}
      onToggleFullscreen={handleToggleFullscreen}
      assessmentMeta={assessmentMeta}
    />
  );
}
