/**
 * Curriculum Registry (Centralized Multi-Lesson Source of Truth)
 * Decouples lesson catalog from UI routing and layouts.
 * Enables zero-boilerplate registration of new lessons (Lesson 1-2, 1-3, etc.).
 */

import { lesson01Data } from './lesson01Data.js';
import { lesson01DataEn } from './lesson01DataEn.js';
import { lesson01CheatSheetData } from './lesson01CheatSheetData.js';
import { lesson01CheatSheetDataEn } from './lesson01CheatSheetDataEn.js';
import { lesson01ExamData } from './lesson01ExamData.js';
import { lesson01ExamDataEn } from './lesson01ExamDataEn.js';
import { lesson02Data } from './lesson02Data.js';
import { lesson02DataEn } from './lesson02DataEn.js';
import { lesson02ExamData } from './lesson02ExamData.js';
import { lesson02ExamDataEn } from './lesson02ExamDataEn.js';
import { lesson03Data } from './lesson03Data.js';
import { lesson03DataEn } from './lesson03DataEn.js';
import { lesson03ExamData } from './lesson03ExamData.js';
import { lesson03ExamDataEn } from './lesson03ExamDataEn.js';
import { lesson04Data } from './lesson04Data.js';
import { lesson04DataEn } from './lesson04DataEn.js';
import { lesson04ExamData } from './lesson04ExamData.js';
import { lesson04ExamDataEn } from './lesson04ExamDataEn.js';
import { lesson21Data } from './lesson21Data.js';
import { lesson21DataEn } from './lesson21DataEn.js';
import { lesson21ExamData } from './lesson21ExamData.js';
import { lesson21ExamDataEn } from './lesson21ExamDataEn.js';
import { lesson22Data } from './lesson22Data.js';
import { lesson22DataEn } from './lesson22DataEn.js';
import { lesson22ExamData } from './lesson22ExamData.js';
import { lesson22ExamDataEn } from './lesson22ExamDataEn.js';
import { lesson23Data } from './lesson23Data.js';
import { lesson23DataEn } from './lesson23DataEn.js';
import { lesson23ExamData } from './lesson23ExamData.js';
import { lesson23ExamDataEn } from './lesson23ExamDataEn.js';

export const CURRICULUM_LESSONS = [
  {
    id: 'lesson-1-1',
    code: '1-1',
    unitNumber: 1,
    unitTitleAr: 'الوحدة الأولى: أساسيات الحوسبة والذكاء الاصطناعي',
    unitTitleEn: 'Unit 1: Computing & AI Fundamentals',
    titleAr: 'الدرس 1-1: تطور تكنولوجيا المعلومات والتحول الاجتماعي',
    titleEn: 'Lesson 1-1: Evolution of IT & Social Transformation',
    shortTitleAr: 'الدرس 1-1: تطور تكنولوجيا المعلومات',
    shortTitleEn: 'Lesson 1-1: Evolution of IT',
    icon: 'terminal',
    status: 'ready', // 'ready' | 'upcoming'
    dataAr: lesson01Data,
    dataEn: lesson01DataEn,
    cheatSheetAr: lesson01CheatSheetData,
    cheatSheetEn: lesson01CheatSheetDataEn,
    examAr: lesson01ExamData,
    examEn: lesson01ExamDataEn,
    examHash: '#exam-1-1',
  },

  {
    id: 'lesson-1-2',
    code: '1-2',
    unitNumber: 1,
    unitTitleAr: 'الوحدة الأولى: أساسيات الحوسبة والذكاء الاصطناعي',
    unitTitleEn: 'Unit 1: Computing & AI Fundamentals',
    titleAr: 'الدرس 1-2: أسس الذكاء الاصطناعي — المفاهيم والآليات والتحولات',
    titleEn: 'Lesson 1-2: Foundations of AI — Concepts, Mechanisms & Transformations',
    shortTitleAr: 'الدرس 1-2: أسس الذكاء الاصطناعي',
    shortTitleEn: 'Lesson 1-2: Foundations of AI',
    icon: 'psychology',
    status: 'ready',
    dataAr: lesson02Data,
    dataEn: lesson02DataEn,
    examAr: lesson02ExamData,
    examEn: lesson02ExamDataEn,
    examHash: '#exam-1-2',
  },
  {
    id: 'lesson-1-3',
    code: '1-3',
    unitNumber: 1,
    unitTitleAr: 'الوحدة الأولى: أساسيات الحوسبة والذكاء الاصطناعي',
    unitTitleEn: 'Unit 1: Computing & AI Fundamentals',
    titleAr: 'الدرس 1-3: الذكاء الاصطناعي في الحياة اليومية والصناعة',
    titleEn: 'Lesson 1-3: Artificial Intelligence in Daily Life & Industry',
    shortTitleAr: 'الدرس 1-3: الذكاء الاصطناعي والصناعة',
    shortTitleEn: 'Lesson 1-3: AI & Industry',
    icon: 'precision_manufacturing',
    status: 'ready',
    dataAr: lesson03Data,
    dataEn: lesson03DataEn,
    examAr: lesson03ExamData,
    examEn: lesson03ExamDataEn,
    examHash: '#exam-1-3',
  },
  {
    id: 'lesson-1-4',
    code: '1-4',
    unitNumber: 1,
    unitTitleAr: 'الوحدة الأولى: أساسيات الحوسبة والذكاء الاصطناعي',
    unitTitleEn: 'Unit 1: Computing & AI Fundamentals',
    titleAr: 'الدرس 1-4: القضايا الأخلاقية المتعلقة بالذكاء الاصطناعي',
    titleEn: 'Lesson 1-4: Ethical Issues with AI',
    shortTitleAr: 'الدرس 1-4: أخلاقيات الذكاء الاصطناعي',
    shortTitleEn: 'Lesson 1-4: AI Ethics',
    icon: 'balance',
    status: 'ready',
    dataAr: lesson04Data,
    dataEn: lesson04DataEn,
    examAr: lesson04ExamData,
    examEn: lesson04ExamDataEn,
    examHash: '#exam-1-4',
  },
  {
    id: 'lesson-2-1',
    code: '2-1',
    unitNumber: 2,
    unitTitleAr: 'الوحدة الثانية: الأمن السيبراني',
    unitTitleEn: 'Unit 2: Cybersecurity Defense',
    titleAr: 'الدرس 2-1: تقنيات التشفير والمصادقة',
    titleEn: 'Lesson 2-1: Encryption & Authentication Techniques',
    shortTitleAr: 'الدرس 2-1: التشفير والمصادقة',
    shortTitleEn: 'Lesson 2-1: Encryption & 2FA',
    icon: 'shield',
    status: 'ready',
    dataAr: lesson21Data,
    dataEn: lesson21DataEn,
    examAr: lesson21ExamData,
    examEn: lesson21ExamDataEn,
    examHash: '#exam-2-1',
  },
  {
    id: 'lesson-2-2',
    code: '2-2',
    unitNumber: 2,
    unitTitleAr: 'الوحدة الثانية: الأمن السيبراني',
    unitTitleEn: 'Unit 2: Cybersecurity Defense',
    titleAr: 'الدرس 2-2: تصميم أمان الشبكة',
    titleEn: 'Lesson 2-2: Network Security Design',
    shortTitleAr: 'الدرس 2-2: تصميم أمان الشبكة',
    shortTitleEn: 'Lesson 2-2: Network Security Design',
    icon: 'hub',
    status: 'ready',
    dataAr: lesson22Data,
    dataEn: lesson22DataEn,
    examAr: lesson22ExamData,
    examEn: lesson22ExamDataEn,
    examHash: '#exam-2-2',
  },
  {
    id: 'lesson-2-3',
    code: '2-3',
    unitNumber: 2,
    unitTitleAr: 'الوحدة الثانية: الأمن السيبراني',
    unitTitleEn: 'Unit 2: Cybersecurity Defense',
    titleAr: 'الدرس 2-3: الاستجابة للحوادث وإدارة المخاطر',
    titleEn: 'Lesson 2-3: Incident Response and Risk Management',
    shortTitleAr: 'الدرس 2-3: الاستجابة للحوادث والمخاطر',
    shortTitleEn: 'Lesson 2-3: Incident Response',
    icon: 'security_update_warning',
    status: 'ready',
    dataAr: lesson23Data,
    dataEn: lesson23DataEn,
    examAr: lesson23ExamData,
    examEn: lesson23ExamDataEn,
    examHash: '#exam-2-3',
  },
  {
    id: 'lesson-3-2',
    code: '3-2',
    unitNumber: 3,
    unitTitleAr: 'الوحدة الثالثة: تطبيقات الويب',
    unitTitleEn: 'Unit 3: Web Applications',
    titleAr: 'الدرس 3-2: طرق الاتصال في تطبيقات الويب',
    titleEn: 'Lesson 3-2: Web Application Communication Methods',
    shortTitleAr: 'الدرس 3-2: طرق الاتصال في تطبيقات الويب',
    shortTitleEn: 'Lesson 3-2: Web Communication',
    icon: 'sync_alt',
    status: 'ready',
  },
  {
    id: 'lesson-3-3',
    code: '3-3',
    unitNumber: 3,
    unitTitleAr: 'الوحدة الثالثة: تطبيقات الويب',
    unitTitleEn: 'Unit 3: Web Applications',
    titleAr: 'الدرس 3-3: أساسيات تقنية الواجهة الأمامية',
    titleEn: 'Lesson 3-3: Fundamentals of Frontend Technology',
    shortTitleAr: 'الدرس 3-3: أساسيات تقنية الواجهة الأمامية',
    shortTitleEn: 'Lesson 3-3: Frontend Technology',
    icon: 'web',
    status: 'ready',
  },
  {
    id: 'lesson-4-1',
    code: '4-1',
    unitNumber: 4,
    unitTitleAr: 'الوحدة الرابعة: تصميم الويب والوسائط',
    unitTitleEn: 'Unit 4: Web and Media Design',
    titleAr: 'الدرس 4-1: أنواع وخصائص الوسائط',
    titleEn: 'Lesson 4-1: Types and Characteristics of Media',
    shortTitleAr: 'الدرس 4-1: أنواع وخصائص الوسائط',
    shortTitleEn: 'Lesson 4-1: Types of Media',
    icon: 'perm_media',
    status: 'ready',
  },
  {
    id: 'lesson-4-2',
    code: '4-2',
    unitNumber: 4,
    unitTitleAr: 'الوحدة الرابعة: تصميم الويب والوسائط',
    unitTitleEn: 'Unit 4: Web and Media Design',
    titleAr: 'الدرس 4-2: تصميم المعلومات وتجربة المستخدم للمواقع',
    titleEn: 'Lesson 4-2: Information Design and User Experience for Websites',
    shortTitleAr: 'الدرس 4-2: تصميم المعلومات وUX',
    shortTitleEn: 'Lesson 4-2: Info Design & UX',
    icon: 'design_services',
    status: 'ready',
  },
  {
    id: 'lesson-4-3',
    code: '4-3',
    unitNumber: 4,
    unitTitleAr: 'الوحدة الرابعة: تصميم الويب والوسائط',
    unitTitleEn: 'Unit 4: Web and Media Design',
    titleAr: 'الدرس 4-3: طرق تقييم مواقع الويب',
    titleEn: 'Lesson 4-3: Methods for Evaluating Websites',
    shortTitleAr: 'الدرس 4-3: طرق تقييم المواقع',
    shortTitleEn: 'Lesson 4-3: Evaluating Websites',
    icon: 'analytics',
    status: 'ready',
  },
];

export function getLesson(lessonId) {
  return CURRICULUM_LESSONS.find((l) => l.id === lessonId) || CURRICULUM_LESSONS[0];
}
