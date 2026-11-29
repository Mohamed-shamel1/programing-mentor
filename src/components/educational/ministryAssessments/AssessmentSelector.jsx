import React from 'react';
import Icon from '../../ui/Icon.jsx';

/**
 * AssessmentSelector
 * Interactive hierarchical picker for the Teacher before starting the presentation stage.
 * 3 intuitive steps:
 *   Step 1: Choose Lesson (2-1, 2-2, 2-3)
 *   Step 2: Choose Assessment Type (Performance Tasks, Homework, Weekly Assessment)
 *   Step 3: Choose Period / Model (Period 1/2 or Model A/B/C)
 */
export default function AssessmentSelector({
  hierarchy,
  unitTitleAr = 'الوحدة الثانية: الأمن السيبراني',
  isUnit01 = false,
  selectedLessonId,
  onSelectLesson,
  selectedTypeId,
  onSelectType,
  selectedModelId,
  onSelectModel,
  onLaunchSession,
  onLaunchQuickRevision,
  onBackToApp,
  onOpenRevisionSheet,
}) {
  if (!hierarchy || !hierarchy.lessons) return null;

  const currentLesson =
    hierarchy.lessons.find((l) => l.id === selectedLessonId) || hierarchy.lessons[0];

  const currentType =
    currentLesson.assessmentTypes.find((t) => t.id === selectedTypeId) ||
    currentLesson.assessmentTypes[0];

  const currentModel =
    currentType.periodsOrModels.find((p) => p.id === selectedModelId) ||
    currentType.periodsOrModels[0];

  return (
    <div className="ministry-portal-container" data-testid="assessment-selector-root">
      {/* Top Header */}
      <header className="ministry-portal-header">
        <div className="ministry-header-left">
          <button
            type="button"
            onClick={onBackToApp}
            className="ministry-btn ministry-btn-back"
            data-testid="selector-back-btn"
          >
            <Icon name="arrow_forward" size={18} />
            <span>العودة للمنصة</span>
          </button>
        </div>

        <div className="ministry-header-center">
          <div className="selector-hero-badge">
            <Icon name="verified" size={18} />
            <span>كراسة تقييمات الوزارة الرسمية — {unitTitleAr}</span>
          </div>
        </div>

        <div className="ministry-header-right">
          <button
            type="button"
            onClick={onOpenRevisionSheet}
            className="ministry-btn ministry-btn-concept"
            title="فتح ورقة المراجعة الشاملة A4"
          >
            <Icon name="dashboard" size={18} />
            <span>ورقة المراجعة A4</span>
          </button>
        </div>
      </header>

      {/* Main Selector Container */}
      <main className="selector-view-container">
        {/* Quick Revision Direct Action Banner */}
        {isUnit01 && onLaunchQuickRevision && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.12), rgba(249, 115, 22, 0.12))',
              border: '1.5px solid rgba(234, 179, 8, 0.4)',
              borderRadius: '16px',
              padding: '16px 24px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #eab308, #f97316)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                }}
              >
                ⚡
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  المراجعة السريعة المركزة — 28 سؤالاً نموذجياً
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  بنك أسئلة منتقى بعناية يغطي أهم أفكار امتحانات الوزارة للوحدة الأولى (7 أسئلة لكل درس: 3 اختيار من متعدد + 4 مقالي).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLaunchQuickRevision}
              className="ministry-btn ministry-btn-launch"
              style={{
                background: 'linear-gradient(135deg, #d97706, #ea580c)',
                boxShadow: '0 4px 12px rgba(234, 88, 12, 0.25)',
                padding: '10px 22px',
                fontSize: '0.95rem',
                whiteSpace: 'nowrap',
              }}
              data-testid="launch-quick-revision-btn"
            >
              <Icon name="bolt" size={20} />
              <span>بدء المراجعة السريعة (28 سؤال)</span>
            </button>
          </div>
        )}

        <div className="selector-hero">
          <h1 className="selector-hero-title">
            نظام حل تقييمات الوزارة تفاعليًا داخل الفصل
          </h1>
          <p className="selector-hero-subtitle">
            اختر الدرس ونوع التقييم والنموذج لعرض الأسئلة سؤالاً بسؤال على الشاشة الكبيرة،
            ومناقشتها مع الطلاب ثم كشف الإجابات النموذجية والتعليلات بنقرة زر.
          </p>
        </div>

        {/* Step 1: Lesson Picker */}
        <div className="selector-card">
          <div className="selector-step-title">
            <span className="step-num-badge">1</span>
            <span>اختر الدرس (Lesson):</span>
          </div>

          <div className="lesson-picker-grid">
            {hierarchy.lessons.map((lesson) => {
              const isSelected = lesson.id === selectedLessonId;
              return (
                <div
                  key={lesson.id}
                  className={`lesson-picker-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectLesson(lesson.id)}
                  data-testid={`lesson-card-${lesson.code}`}
                >
                  <div className="lesson-card-header">
                    <span className="lesson-code-badge">{lesson.code}</span>
                    <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      {lesson.pageRangeAr}
                    </span>
                  </div>
                  <h3 className="lesson-card-title">{lesson.titleAr}</h3>
                  <p className="lesson-card-sub">{lesson.titleEn}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Assessment Type Picker */}
        <div className="selector-card">
          <div className="selector-step-title">
            <span className="step-num-badge">2</span>
            <span>اختر نوع التقييم (Assessment Type):</span>
          </div>

          <div className="assessment-type-grid">
            {currentLesson.assessmentTypes.map((type) => {
              const isSelected = type.id === selectedTypeId;
              return (
                <div
                  key={type.id}
                  className={`assessment-type-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectType(type.id)}
                  data-testid={`type-card-${type.id}`}
                >
                  <Icon name={type.icon || 'assignment'} size={28} />
                  <h4 className="assessment-type-title">{type.titleAr}</h4>
                  <span className="assessment-type-sub">{type.titleEn}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Period / Model Picker */}
        <div className="selector-card">
          <div className="selector-step-title">
            <span className="step-num-badge">3</span>
            <span>اختر الفترة أو النموذج (Period / Model):</span>
          </div>

          <div className="models-picker-grid">
            {currentType.periodsOrModels.map((model) => {
              const isSelected = model.id === selectedModelId;
              return (
                <div
                  key={model.id}
                  className={`model-picker-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectModel(model.id)}
                  data-testid={`model-card-${model.id}`}
                >
                  <h4 className="model-card-title">{model.titleAr}</h4>
                  <div className="model-card-meta">
                    <span>
                      {model.totalQuestions} أسئلة ({model.essayCount} مقالي + {model.mcqCount} MCQ)
                    </span>
                    <span style={{ color: '#38bdf8' }}>{model.sourcePageAr}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Launch Action Bar */}
          <div className="selector-launch-bar">
            <div className="launch-summary-text">
              النموذج المحدد: <strong>{currentLesson.shortTitleAr}</strong> ➔{' '}
              <strong>{currentType.titleAr}</strong> ➔ <strong>{currentModel.titleAr}</strong> (
              {currentModel.totalQuestions} أسئلة رسمية — {currentModel.sourcePageAr})
            </div>

            <button
              type="button"
              onClick={onLaunchSession}
              className="ministry-btn ministry-btn-launch"
              data-testid="start-classroom-mode-btn"
            >
              <span>بدء الحصة التفاعلية (Start Classroom Mode)</span>
              <Icon name="play_arrow" size={24} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
