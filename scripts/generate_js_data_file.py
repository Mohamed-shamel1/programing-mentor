# scripts/generate_js_data_file.py
# -*- coding: utf-8 -*-
import json
from scripts.l21_data import l21_questions
from scripts.l22_data import l22_questions
from scripts.l23_data import l23_questions

all_questions = l21_questions + l22_questions + l23_questions

hierarchy = {
    "lessons": [
        {
            "id": "lesson-2-1",
            "code": "2-1",
            "titleAr": "الدرس 2-1: تقنيات التشفير والمصادقة",
            "titleEn": "Lesson 2-1: Cryptographic Technologies and Authentication",
            "shortTitleAr": "تقنيات التشفير والمصادقة",
            "shortTitleEn": "Cryptographic Tech & Auth",
            "icon": "shield",
            "pageRange": "Pages 30–35",
            "pageRangeAr": "ص 30–35",
            "assessmentTypes": [
                {
                    "id": "performance_tasks",
                    "titleAr": "المهام الأدائية",
                    "titleEn": "Performance Tasks",
                    "icon": "task_alt",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Page 30",
                            "sourcePageAr": "ص 30",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Page 31",
                            "sourcePageAr": "ص 31",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "homework",
                    "titleAr": "الواجب المنزلي",
                    "titleEn": "Homework",
                    "icon": "home_work",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Pages 30–31",
                            "sourcePageAr": "ص 30–31",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Page 32",
                            "sourcePageAr": "ص 32",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "weekly_assessment",
                    "titleAr": "التقييم الأسبوعي",
                    "titleEn": "Weekly Assessment",
                    "icon": "assignment",
                    "periodsOrModels": [
                        {
                            "id": "model_a",
                            "titleAr": "النموذج (A)",
                            "titleEn": "Model (A)",
                            "sourcePage": "Pages 32–33",
                            "sourcePageAr": "ص 32–33",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_b",
                            "titleAr": "النموذج (B)",
                            "titleEn": "Model (B)",
                            "sourcePage": "Pages 33–34",
                            "sourcePageAr": "ص 33–34",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_c",
                            "titleAr": "النموذج (C)",
                            "titleEn": "Model (C)",
                            "sourcePage": "Pages 34–35",
                            "sourcePageAr": "ص 34–35",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        }
                    ]
                }
            ]
        },
        {
            "id": "lesson-2-2",
            "code": "2-2",
            "titleAr": "الدرس 2-2: تصميم أمان الشبكة",
            "titleEn": "Lesson 2-2: Network Security Design",
            "shortTitleAr": "تصميم أمان الشبكة",
            "shortTitleEn": "Network Security Design",
            "icon": "hub",
            "pageRange": "Pages 36–42",
            "pageRangeAr": "ص 36–42",
            "assessmentTypes": [
                {
                    "id": "performance_tasks",
                    "titleAr": "المهام الأدائية",
                    "titleEn": "Performance Tasks",
                    "icon": "task_alt",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Page 36",
                            "sourcePageAr": "ص 36",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Pages 37–38",
                            "sourcePageAr": "ص 37–38",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "homework",
                    "titleAr": "الواجب المنزلي",
                    "titleEn": "Homework",
                    "icon": "home_work",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Pages 36–37",
                            "sourcePageAr": "ص 36–37",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Pages 38–39",
                            "sourcePageAr": "ص 38–39",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "weekly_assessment",
                    "titleAr": "التقييم الأسبوعي",
                    "titleEn": "Weekly Assessment",
                    "icon": "assignment",
                    "periodsOrModels": [
                        {
                            "id": "model_a",
                            "titleAr": "النموذج (A)",
                            "titleEn": "Model (A)",
                            "sourcePage": "Pages 39–40",
                            "sourcePageAr": "ص 39–40",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_b",
                            "titleAr": "النموذج (B)",
                            "titleEn": "Model (B)",
                            "sourcePage": "Pages 40–41",
                            "sourcePageAr": "ص 40–41",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_c",
                            "titleAr": "النموذج (C)",
                            "titleEn": "Model (C)",
                            "sourcePage": "Pages 41–42",
                            "sourcePageAr": "ص 41–42",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        }
                    ]
                }
            ]
        },
        {
            "id": "lesson-2-3",
            "code": "2-3",
            "titleAr": "الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر",
            "titleEn": "Lesson 2-3: Incident Response and Risk Management",
            "shortTitleAr": "الاستجابة للحوادث وإدارة المخاطر",
            "shortTitleEn": "Incident Response & Risk",
            "icon": "security_update_warning",
            "pageRange": "Pages 43–47",
            "pageRangeAr": "ص 43–47",
            "assessmentTypes": [
                {
                    "id": "performance_tasks",
                    "titleAr": "المهام الأدائية",
                    "titleEn": "Performance Tasks",
                    "icon": "task_alt",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Page 43",
                            "sourcePageAr": "ص 43",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Page 44",
                            "sourcePageAr": "ص 44",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "homework",
                    "titleAr": "الواجب المنزلي",
                    "titleEn": "Homework",
                    "icon": "home_work",
                    "periodsOrModels": [
                        {
                            "id": "period_1",
                            "titleAr": "الفترة الأولى",
                            "titleEn": "First Period",
                            "sourcePage": "Pages 43–44",
                            "sourcePageAr": "ص 43–44",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        },
                        {
                            "id": "period_2",
                            "titleAr": "الفترة الثانية",
                            "titleEn": "Second Period",
                            "sourcePage": "Pages 44–45",
                            "sourcePageAr": "ص 44–45",
                            "totalQuestions": 4,
                            "essayCount": 2,
                            "mcqCount": 2
                        }
                    ]
                },
                {
                    "id": "weekly_assessment",
                    "titleAr": "التقييم الأسبوعي",
                    "titleEn": "Weekly Assessment",
                    "icon": "assignment",
                    "periodsOrModels": [
                        {
                            "id": "model_a",
                            "titleAr": "النموذج (A)",
                            "titleEn": "Model (A)",
                            "sourcePage": "Pages 45–46",
                            "sourcePageAr": "ص 45–46",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_b",
                            "titleAr": "النموذج (B)",
                            "titleEn": "Model (B)",
                            "sourcePage": "Page 46",
                            "sourcePageAr": "ص 46",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        },
                        {
                            "id": "model_c",
                            "titleAr": "النموذج (C)",
                            "titleEn": "Model (C)",
                            "sourcePage": "Page 47",
                            "sourcePageAr": "ص 47",
                            "totalQuestions": 8,
                            "essayCount": 4,
                            "mcqCount": 4
                        }
                    ]
                }
            ]
        }
    ]
}

js_content = f"""/**
 * Ministry Official Assessments Data — Unit 2: Cybersecurity (الوحدة الثانية: الأمن السيبراني)
 * Source of Truth: docs/ministry_official_assessments_unit1_unit2.md (Pages 30–47)
 * Total Questions: 120 (60 Essay + 60 MCQ) across 21 official ministry assessment sets.
 *
 * Designed exclusively for Teacher Classroom Presentation Mode (عرض تفاعلي للحصة).
 * Contains verbatim English prompts, accurate Arabic translations, suggested model answers,
 * key answer points, and pedagogical explanations.
 */

export const MINISTRY_ASSESSMENTS_DATA = {json.dumps(all_questions, ensure_ascii=False, indent=2)};

export const MINISTRY_ASSESSMENTS_HIERARCHY = {json.dumps(hierarchy, ensure_ascii=False, indent=2)};

/**
 * Filter questions by lesson, assessment type, period/model, and question kind filter
 * @param {{ lessonId: string, assessmentTypeId: string, periodOrModelId: string, filterType?: 'all' | 'essay' | 'mcq' }} params
 * @returns {{Array}} Filtered list of questions in original source order
 */
export function getQuestionsByFilter({{ lessonId, assessmentTypeId, periodOrModelId, filterType = 'all' }}) {{
  return MINISTRY_ASSESSMENTS_DATA.filter((q) => {{
    const matchesLesson = q.lessonId === lessonId;
    const matchesType = q.assessmentType === assessmentTypeId;
    const matchesModel = q.periodOrModel === periodOrModelId;
    if (!matchesLesson || !matchesType || !matchesModel) return false;

    if (filterType === 'essay') return q.type === 'essay';
    if (filterType === 'mcq') return q.type === 'mcq';
    return true; // 'all'
  }});
}}

/**
 * Retrieve metadata for a specific assessment set
 */
export function getAssessmentMeta(lessonId, assessmentTypeId, periodOrModelId) {{
  const lesson = MINISTRY_ASSESSMENTS_HIERARCHY.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  const assessmentType = lesson.assessmentTypes.find((t) => t.id === assessmentTypeId);
  if (!assessmentType) return null;
  const periodOrModel = assessmentType.periodsOrModels.find((p) => p.id === periodOrModelId);
  if (!periodOrModel) return null;

  return {{
    lesson,
    assessmentType,
    periodOrModel,
  }};
}}

/**
 * Retrieve question by unique ID
 */
export function getQuestionById(questionId) {{
  return MINISTRY_ASSESSMENTS_DATA.find((q) => q.id === questionId) || null;
}}
"""

with open('src/data/ministryUnit02AssessmentsData.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Generated src/data/ministryUnit02AssessmentsData.js successfully with {len(all_questions)} questions!")
