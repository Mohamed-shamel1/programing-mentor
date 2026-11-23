import React from 'react';
import Icon from '../../ui/Icon.jsx';

/**
 * MinistryMcqCard
 * Interactive presentation card for Ministry Multiple Choice Questions (MCQ).
 * Initial state: Question + 4 neutral options (answer hidden).
 * On click "Show Answer":
 *   - Highlights correct option in glowing emerald with checkmark.
 *   - Dims distractors slightly.
 *   - Reveals comprehensive pedagogical explanation in Arabic & English.
 *   - Allows hiding answer again.
 */
export default function MinistryMcqCard({
  question,
  isAnswerRevealed = false,
  onToggleAnswer,
}) {
  if (!question || !question.options) return null;

  return (
    <div className="mcq-card-container">
      {/* 4 Options Grid */}
      <div className="mcq-options-grid" role="radiogroup" aria-label="Question Options">
        {question.options.map((opt) => {
          const isCorrect = opt.id === question.correctAnswer;
          const cardClass = isAnswerRevealed
            ? isCorrect
              ? 'mcq-option-card correct-revealed'
              : 'mcq-option-card incorrect-revealed'
            : 'mcq-option-card';

          return (
            <div
              key={opt.id}
              className={cardClass}
              data-option-id={opt.id}
              data-is-correct={isCorrect ? 'true' : 'false'}
            >
              <div className="mcq-option-letter" aria-label={`Option ${opt.id}`}>
                {isAnswerRevealed && isCorrect ? '✓' : opt.id}
              </div>
              <div className="mcq-option-content">
                <div className="mcq-option-text-en">{opt.textEn}</div>
                <div className="mcq-option-text-ar">{opt.textAr}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Show / Hide Answer Action Button */}
      <div className="mcq-actions-bar" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          onClick={onToggleAnswer}
          className={`ministry-btn ${isAnswerRevealed ? 'ministry-btn-toggle active' : 'ministry-btn-answer'}`}
          aria-expanded={isAnswerRevealed}
          data-testid="toggle-mcq-answer-btn"
        >
          <Icon name={isAnswerRevealed ? 'visibility_off' : 'verified'} size={20} />
          <span>
            {isAnswerRevealed
              ? 'إخفاء الإجابة والتعليل (Hide Answer)'
              : 'إظهار الإجابة الصحيحة والتعليل (Show Correct Answer)'}
          </span>
        </button>
      </div>

      {/* Revealed Pedagogical Explanation */}
      {isAnswerRevealed && (
        <div className="mcq-explanation-box" data-testid="mcq-explanation-box">
          <div className="mcq-explanation-title">
            <Icon name="psychology" size={22} />
            <span>
              الإجابة الصحيحة هي: ({question.correctAnswer}) — التفسير والتعليل التربوي
            </span>
          </div>

          <div className="mcq-explanation-body-ar">
            {question.explanationAr}
          </div>

          <div className="mcq-explanation-body-en">
            <strong>Key Pedagogical Rationale:</strong> {question.explanationEn}
          </div>

          {question.distractorExplanationsAr && (
            <div className="distractor-note">
              <strong>لماذا الخيارات الأخرى غير صحيحة؟</strong>
              <ul style={{ margin: '8px 0 0 20px', padding: 0 }}>
                {Object.entries(question.distractorExplanationsAr).map(([distKey, distText]) => (
                  <li key={distKey} style={{ marginBottom: '4px' }}>
                    <strong style={{ color: '#f87171' }}>({distKey}):</strong> {distText}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
