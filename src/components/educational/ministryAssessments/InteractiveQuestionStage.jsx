import React from 'react';
import Icon from '../../ui/Icon.jsx';
import MinistryMcqCard from './MinistryMcqCard.jsx';
import MinistryEssayCard from './MinistryEssayCard.jsx';

/**
 * InteractiveQuestionStage
 * Presentation stage showing exactly ONE question at a time.
 * Optimized for big screens, projectors, and interactive whiteboards.
 */
export default function InteractiveQuestionStage({
  question,
  questionIndex,
  totalQuestions,
  filterType = 'all',
  onFilterChange,
  onPrev,
  onNext,
  onSelectIndex,
  isAnswerRevealed = false,
  onToggleAnswer,
  isTranslationRevealed = false,
  onToggleTranslation,
  areKeywordsRevealed = false,
  onToggleKeywords,
  isModelAnswerRevealed = false,
  onToggleModelAnswer,
  onBackToSelector,
  onReviewConcept,
  isFullscreen = false,
  onToggleFullscreen,
  assessmentMeta,
}) {
  if (!question) {
    return (
      <div className="stage-view-container" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>لا توجد أسئلة تطابق الفلتر الحالي</h2>
        <button
          type="button"
          onClick={() => onFilterChange('all')}
          className="ministry-btn ministry-btn-launch"
          style={{ marginTop: '16px' }}
        >
          عرض جميع الأسئلة
        </button>
      </div>
    );
  }

  const isFirst = questionIndex === 0;
  const isLast = questionIndex === totalQuestions - 1;

  return (
    <div className="ministry-portal-container" data-testid="interactive-stage-container">
      {/* Top Header Navigation */}
      <header className="ministry-portal-header">
        {/* Left / Start Controls */}
        <div className="ministry-header-left">
          <button
            type="button"
            onClick={onBackToSelector}
            className="ministry-btn ministry-btn-back"
            title="الرجوع لاختيار الدرس والتقييم"
            data-testid="back-to-selector-btn"
          >
            <Icon name="arrow_forward" size={18} />
            <span>قائمة التقييمات</span>
          </button>

          {/* Breadcrumb Path */}
          {assessmentMeta && (
            <div className="ministry-breadcrumb-pill">
              <span>{assessmentMeta.lesson.shortTitleAr}</span>
              <span className="crumb-sep">/</span>
              <span>{assessmentMeta.assessmentType.titleAr}</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-active">{assessmentMeta.periodOrModel.titleAr}</span>
            </div>
          )}
        </div>

        {/* Center: Question Counter & Filters */}
        <div className="ministry-header-center">
          {/* Question Counter */}
          <div className="ministry-counter-pill" data-testid="question-counter-badge">
            سؤال {questionIndex + 1} من {totalQuestions}
            {filterType !== 'all' && (
              <span style={{ fontSize: '0.8rem', opacity: 0.8, marginRight: '4px' }}>
                ({filterType === 'essay' ? 'مقالي' : 'MCQ'})
              </span>
            )}
          </div>

          {/* Filter Switcher */}
          <div className="ministry-filter-group" role="group" aria-label="Question Type Filter">
            <button
              type="button"
              className={`ministry-filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => onFilterChange('all')}
              data-testid="filter-all-btn"
            >
              الكل
            </button>
            <button
              type="button"
              className={`ministry-filter-btn ${filterType === 'essay' ? 'active' : ''}`}
              onClick={() => onFilterChange('essay')}
              data-testid="filter-essay-btn"
            >
              مقالي
            </button>
            <button
              type="button"
              className={`ministry-filter-btn ${filterType === 'mcq' ? 'active' : ''}`}
              onClick={() => onFilterChange('mcq')}
              data-testid="filter-mcq-btn"
            >
              MCQ
            </button>
          </div>
        </div>

        {/* Right / End Controls */}
        <div className="ministry-header-right">
          {/* Review Concept Button (Navigates to Unit 2 Master Revision Sheet) */}
          <button
            type="button"
            onClick={onReviewConcept}
            className="ministry-btn ministry-btn-concept"
            title="الانتقال إلى ورقة المراجعة النهائية لمراجعة هذا المفهوم"
            data-testid="review-concept-btn"
          >
            <Icon name="description" size={18} />
            <span>مراجعة المفهوم (A4)</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className={`ministry-btn ministry-btn-fullscreen ${isFullscreen ? 'active' : ''}`}
            title="ملء الشاشة للعرض على البروجيكتور (F)"
            data-testid="fullscreen-toggle-btn"
          >
            <Icon name={isFullscreen ? 'fullscreen_exit' : 'fullscreen'} size={20} />
            <span>{isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}</span>
          </button>
        </div>
      </header>

      {/* Main Single Question Stage Canvas */}
      <main className="stage-view-container">
        <div className="question-stage-card" data-testid="question-stage-card">
          {/* Meta Bar: Question Type + Source Page */}
          <div className="question-meta-row">
            <div className="meta-left" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className={`question-kind-badge ${question.type}`}>
                <Icon name={question.type === 'essay' ? 'edit_note' : 'check_circle'} size={18} />
                <span>
                  {question.type === 'essay'
                    ? 'سؤال مقالي تحليلي (Essay Question)'
                    : 'سؤال اختيار من متعدد (Multiple Choice)'}
                </span>
              </span>

              {/* Action Verb Pill for Essay */}
              {question.type === 'essay' && question.actionVerb && (
                <span className="action-verb-pill" title={question.actionVerbAr}>
                  🎯 المطلوب: {question.actionVerb} ({question.actionVerbAr})
                </span>
              )}
            </div>

            <div className="meta-right">
              <span className="source-page-tag">
                <Icon name="menu_book" size={16} />
                <span>المصدر: كراسة تقييمات الوزارة — {question.sourcePageAr || question.sourcePage}</span>
              </span>
            </div>
          </div>

          {/* Question Text Box */}
          <div className="question-prompt-box">
            <h2 className="question-prompt-en" data-testid="question-prompt-en">
              {question.questionEn}
            </h2>

            {/* Translation Toggle Button */}
            <div className="translation-toggle-bar">
              <button
                type="button"
                onClick={onToggleTranslation}
                className={`ministry-btn ministry-btn-toggle ${isTranslationRevealed ? 'active' : ''}`}
                data-testid="toggle-translation-btn"
              >
                <Icon name={isTranslationRevealed ? 'visibility_off' : 'translate'} size={18} />
                <span>
                  {isTranslationRevealed
                    ? 'إخفاء الترجمة العربية (Hide Translation)'
                    : 'إظهار الترجمة العربية للسؤال (Show Arabic Translation)'}
                </span>
              </button>
            </div>

            {/* Revealed Arabic Translation */}
            {isTranslationRevealed && (
              <div className="question-translation-box" data-testid="question-translation-box">
                <strong style={{ color: '#60a5fa', marginLeft: '6px' }}>الترجمة المعتمدة:</strong>
                {question.questionAr}
              </div>
            )}
          </div>

          {/* Interactive Card: MCQ or Essay */}
          <div className="question-interactive-area" style={{ flex: 1 }}>
            {question.type === 'mcq' ? (
              <MinistryMcqCard
                question={question}
                isAnswerRevealed={isAnswerRevealed}
                onToggleAnswer={onToggleAnswer}
              />
            ) : (
              <MinistryEssayCard
                question={question}
                areKeywordsRevealed={areKeywordsRevealed}
                onToggleKeywords={onToggleKeywords}
                isModelAnswerRevealed={isModelAnswerRevealed}
                onToggleModelAnswer={onToggleModelAnswer}
              />
            )}
          </div>

          {/* Bottom Stage Navigation */}
          <footer className="stage-navigation-footer">
            {/* Previous Question Button */}
            <button
              type="button"
              onClick={onPrev}
              disabled={isFirst}
              className="ministry-btn ministry-btn-nav"
              data-testid="prev-question-btn"
            >
              <Icon name="arrow_forward" size={20} />
              <span>السابق (Previous)</span>
            </button>

            {/* Dots Tracker */}
            <div className="stage-dots-tracker" aria-label="Question Navigation Dots">
              {Array.from({ length: totalQuestions }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`stage-dot-btn ${idx === questionIndex ? 'active' : ''}`}
                  title={`الانتقال للسؤال ${idx + 1}`}
                  aria-current={idx === questionIndex ? 'true' : undefined}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {/* Next Question Button */}
            <button
              type="button"
              onClick={onNext}
              disabled={isLast}
              className="ministry-btn ministry-btn-nav primary"
              data-testid="next-question-btn"
            >
              <span>التالي (Next)</span>
              <Icon name="arrow_back" size={20} />
            </button>
          </footer>

          {/* Keyboard Shortcuts Hint Bar */}
          <div className="keyboard-hints-pill">
            <span className="keyboard-hint-item">
              <kbd>→</kbd> / <kbd>←</kbd> التنقل بين الأسئلة
            </span>
            <span>•</span>
            <span className="keyboard-hint-item">
              <kbd>Space</kbd> كشف/إخفاء الإجابة
            </span>
            <span>•</span>
            <span className="keyboard-hint-item">
              <kbd>T</kbd> الترجمة
            </span>
            {question.type === 'essay' && (
              <>
                <span>•</span>
                <span className="keyboard-hint-item">
                  <kbd>K</kbd> الكلمات المفتاحية
                </span>
              </>
            )}
            <span>•</span>
            <span className="keyboard-hint-item">
              <kbd>F</kbd> ملء الشاشة
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
