import React from 'react';
import Icon from '../../ui/Icon.jsx';

/**
 * MinistryEssayCard
 * Interactive presentation card for Ministry Essay Questions.
 * Features:
 *   - "Show Keywords" button: reveals key grading points (rubric tags).
 *   - "Show Suggested Model Answer" button: reveals exam-ready English answer + Arabic breakdown.
 *   - Scaffolded reveal allowing independent control of keywords and model answer.
 */
export default function MinistryEssayCard({
  question,
  areKeywordsRevealed = false,
  onToggleKeywords,
  isModelAnswerRevealed = false,
  onToggleModelAnswer,
}) {
  if (!question) return null;

  return (
    <div className="essay-card-container">
      {/* Action Buttons Row */}
      <div className="essay-actions-row">
        {/* Toggle Keywords Button */}
        <button
          type="button"
          onClick={onToggleKeywords}
          className={`ministry-btn ministry-btn-keywords ${areKeywordsRevealed ? 'active' : ''}`}
          aria-expanded={areKeywordsRevealed}
          data-testid="toggle-keywords-btn"
        >
          <Icon name="key" size={20} />
          <span>
            {areKeywordsRevealed
              ? 'إخفاء الكلمات المفتاحية (Hide Keywords)'
              : 'إظهار الكلمات المفتاحية (Show Keywords)'}
          </span>
        </button>

        {/* Toggle Model Answer Button */}
        <button
          type="button"
          onClick={onToggleModelAnswer}
          className={`ministry-btn ministry-btn-answer ${isModelAnswerRevealed ? 'active' : ''}`}
          aria-expanded={isModelAnswerRevealed}
          data-testid="toggle-model-answer-btn"
        >
          <Icon name={isModelAnswerRevealed ? 'visibility_off' : 'school'} size={20} />
          <span>
            {isModelAnswerRevealed
              ? 'إخفاء الإجابة النموذجية (Hide Model Answer)'
              : 'إظهار الإجابة النموذجية المقترحة (Show Model Answer)'}
          </span>
        </button>
      </div>

      {/* Keywords Tags Cloud */}
      {areKeywordsRevealed && question.keywords && (
        <div className="keywords-card" data-testid="keywords-card">
          <div className="keywords-card-title">
            <Icon name="grade" size={20} />
            <span>الكلمات المفتاحية الأساسية للتصحيح (Scoring Rubric Keywords):</span>
          </div>
          <div className="keywords-pills-wrap">
            {question.keywords.map((kw, idx) => (
              <span key={idx} className="keyword-pill">
                🔑 {kw}
                {question.keywordsAr && question.keywordsAr[idx] && (
                  <span style={{ opacity: 0.85, marginRight: '4px' }}>
                    ({question.keywordsAr[idx]})
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Model Answer Box */}
      {isModelAnswerRevealed && (
        <div className="model-answer-card" data-testid="model-answer-card">
          <div className="model-answer-badge">
            <Icon name="fact_check" size={18} />
            <span>Suggested Model Answer / إجابة نموذجية مقترحة (مناسبة لمستوى الثاني الثانوي)</span>
          </div>

          {/* English Model Answer */}
          <div className="model-answer-text-en">
            {question.suggestedModelAnswerEn}
          </div>

          {/* Arabic Breakdown for the Instructor */}
          <div className="model-answer-box-ar">
            <div className="model-answer-ar-label">
              <Icon name="record_voice_over" size={18} />
              <span>الشرح والتحليل التربوي بالعربية (لمناقشة المدرس مع الطلاب):</span>
            </div>
            <p className="model-answer-text-ar">
              {question.suggestedModelAnswerAr}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
