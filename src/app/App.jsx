import React, { useState, useEffect } from 'react';
import { VIEWS, NAVIGATION_SECTIONS } from './routes.js';
import HomePage from '../pages/HomePage.jsx';
import CurriculumCoverPage from '../components/educational/frontmatter/CurriculumCoverPage.jsx';
import GlobalRoadmapPage from '../components/educational/frontmatter/GlobalRoadmapPage.jsx';
import ProgressTrackerPage from '../components/educational/frontmatter/ProgressTrackerPage.jsx';
import MasteryPedagogyPage from '../components/educational/frontmatter/MasteryPedagogyPage.jsx';
import LessonRenderer from '../renderer/LessonRenderer.jsx';
import LessonMasterCheatSheet from '../components/educational/LessonMasterCheatSheet.jsx';
import UnitMasterSummaryLandscape from '../components/educational/UnitMasterSummaryLandscape.jsx';
import Unit02MasterSummaryLandscape from '../components/educational/Unit02MasterSummaryLandscape.jsx';
import MinistryAssessmentPortal from '../components/educational/ministryAssessments/MinistryAssessmentPortal.jsx';
import Chapter03BookletPage from '../components/educational/chapter03Booklet/Chapter03BookletPage.jsx';
import Lesson32CommunicationPage from '../components/educational/lesson32/Lesson32CommunicationPage.jsx';
import Lesson32BookletPage from '../components/educational/lesson32/booklet/Lesson32BookletPage.jsx';
import Lesson32QuickRevisionPage from '../components/educational/lesson32/Lesson32QuickRevisionPage.jsx';
import Lesson32MinistryPage from '../components/educational/lesson32/Lesson32MinistryPage.jsx';
import Lesson33StudyPage from '../components/educational/lesson33/Lesson33StudyPage.jsx';
import Lesson33BookletPage from '../components/educational/lesson33/booklet/Lesson33BookletPage.jsx';
import Lesson33QuickRevisionPage from '../components/educational/lesson33/Lesson33QuickRevisionPage.jsx';
import Lesson33MinistryPage from '../components/educational/lesson33/Lesson33MinistryPage.jsx';
import Lesson41StudyPage from '../components/educational/lesson41/Lesson41StudyPage.jsx';
import Lesson41BookletPage from '../components/educational/lesson41/booklet/Lesson41BookletPage.jsx';
import Lesson41QuickRevisionPage from '../components/educational/lesson41/Lesson41QuickRevisionPage.jsx';
import Lesson41MinistryPage from '../components/educational/lesson41/Lesson41MinistryPage.jsx';
import Lesson42StudyPage from '../components/educational/lesson42/Lesson42StudyPage.jsx';
import Lesson42BookletPage from '../components/educational/lesson42/booklet/Lesson42BookletPage.jsx';
import Lesson42QuickRevisionPage from '../components/educational/lesson42/Lesson42QuickRevisionPage.jsx';
import Lesson42MinistryPage from '../components/educational/lesson42/Lesson42MinistryPage.jsx';
import Lesson43StudyPage from '../components/educational/lesson43/Lesson43StudyPage.jsx';
import Lesson43BookletPage from '../components/educational/lesson43/booklet/Lesson43BookletPage.jsx';
import Lesson43QuickRevisionPage from '../components/educational/lesson43/Lesson43QuickRevisionPage.jsx';
import Lesson43MinistryPage from '../components/educational/lesson43/Lesson43MinistryPage.jsx';
import ComprehensiveExamUnits12Page from '../components/educational/comprehensiveExam/ComprehensiveExamUnits12Page.jsx';
import LessonExamPage from '../components/educational/exam/LessonExamPage.jsx';
import TextbookTableOfContents from '../components/educational/textbook/TextbookTableOfContents.jsx';
import CollapsibleReaderSidebar from '../components/layout/CollapsibleReaderSidebar.jsx';
import BreadcrumbBar from '../components/layout/BreadcrumbBar.jsx';
import InstructorHeader from '../components/layout/InstructorHeader.jsx';
import LessonPager from '../components/layout/LessonPager.jsx';
import { CURRICULUM_LESSONS } from '../data/curriculumRegistry.js';
import { lesson01Data } from '../data/lesson01Data.js';
import { lesson01DataEn } from '../data/lesson01DataEn.js';
import { lesson02Data } from '../data/lesson02Data.js';
import { lesson02DataEn } from '../data/lesson02DataEn.js';
import { lesson01ExamData } from '../data/lesson01ExamData.js';
import { lesson01ExamDataEn } from '../data/lesson01ExamDataEn.js';
import { lesson02ExamData } from '../data/lesson02ExamData.js';
import { lesson02ExamDataEn } from '../data/lesson02ExamDataEn.js';
import { lesson03Data } from '../data/lesson03Data.js';
import { lesson03DataEn } from '../data/lesson03DataEn.js';
import { lesson03ExamData } from '../data/lesson03ExamData.js';
import { lesson03ExamDataEn } from '../data/lesson03ExamDataEn.js';
import { lesson04Data } from '../data/lesson04Data.js';
import { lesson04DataEn } from '../data/lesson04DataEn.js';
import { lesson04ExamData } from '../data/lesson04ExamData.js';
import { lesson04ExamDataEn } from '../data/lesson04ExamDataEn.js';
import { lesson21Data } from '../data/lesson21Data.js';
import { lesson21DataEn } from '../data/lesson21DataEn.js';
import { lesson21ExamData } from '../data/lesson21ExamData.js';
import { lesson21ExamDataEn } from '../data/lesson21ExamDataEn.js';
import { lesson22Data } from '../data/lesson22Data.js';
import { lesson22DataEn } from '../data/lesson22DataEn.js';
import { lesson22ExamData } from '../data/lesson22ExamData.js';
import { lesson22ExamDataEn } from '../data/lesson22ExamDataEn.js';
import { lesson23Data } from '../data/lesson23Data.js';
import { lesson23DataEn } from '../data/lesson23DataEn.js';
import { lesson23ExamData } from '../data/lesson23ExamData.js';
import { lesson23ExamDataEn } from '../data/lesson23ExamDataEn.js';
import { lesson01CheatSheetData } from '../data/lesson01CheatSheetData.js';
import { lesson01CheatSheetDataEn } from '../data/lesson01CheatSheetDataEn.js';
import { globalRoadmapData, progressTrackerData, masteryPedagogyData } from '../data/frontMatterData.js';
import { globalRoadmapDataEn, progressTrackerDataEn, masteryPedagogyDataEn } from '../data/frontMatterDataEn.js';
import Icon from '../components/ui/Icon.jsx';
import LanguageSwitcher from '../components/ui/LanguageSwitcher.jsx';
import { useLanguage } from '../i18n/LanguageContext.js';
import { LanguageProvider } from '../i18n/LanguageProvider.jsx';

function AppContent() {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash === '#toc' || hash === '#table-of-contents') return VIEWS.TABLE_OF_CONTENTS;
      if (hash === '#unit-01-assessments' || hash === '#ministry-unit-1' || hash === '#assessments-1') return VIEWS.UNIT_01_MINISTRY_ASSESSMENTS;
      if (hash === '#unit-01-quick-revision' || hash === '#quick-revision' || hash === '#quick-28') return VIEWS.UNIT_01_QUICK_REVISION;
      if (hash === '#unit-summary' || hash === '#unit-01-summary' || hash === '#summary') return VIEWS.UNIT_01_MASTER_SUMMARY;
      if (hash === '#unit-02-summary' || hash === '#unit-2-summary' || hash === '#summary-2' || hash === '#cybersecurity-summary') return VIEWS.UNIT_02_MASTER_SUMMARY;
      if (hash === '#unit-02-assessments' || hash === '#ministry-unit-2' || hash === '#assessments-2') return VIEWS.UNIT_02_MINISTRY_ASSESSMENTS;
      if (hash === '#chapter-3-booklet' || hash === '#three-tiers' || hash === '#ch03-booklet' || hash === '#chapter-03' || hash === '#web-apps') return VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET;
      if (hash === '#lesson-3-2-booklet' || hash === '#booklet-3-2') return VIEWS.LESSON_3_2_BOOKLET;
      if (hash === '#lesson-3-2-quick-revision' || hash === '#quick-revision-3-2') return VIEWS.LESSON_3_2_QUICK_REVISION;
      if (hash === '#lesson-3-2-ministry' || hash === '#ministry-3-2') return VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS;
      if (hash === '#lesson-3-2' || hash === '#lesson32' || hash === '#communication-methods') return VIEWS.LESSON_3_2;
      if (hash === '#lesson-3-3-booklet' || hash === '#booklet-3-3') return VIEWS.LESSON_3_3_BOOKLET;
      if (hash === '#lesson-3-3-quick-revision' || hash === '#quick-revision-3-3') return VIEWS.LESSON_3_3_QUICK_REVISION;
      if (hash === '#lesson-3-3-ministry' || hash === '#ministry-3-3') return VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS;
      if (hash === '#lesson-3-3' || hash === '#lesson33' || hash === '#lesson-3-3-demo' || hash === '#frontend-fundamentals') return VIEWS.LESSON_3_3;
      if (hash === '#lesson-4-1-booklet' || hash === '#booklet-4-1') return VIEWS.LESSON_4_1_BOOKLET;
      if (hash === '#lesson-4-1-quick-revision' || hash === '#quick-revision-4-1') return VIEWS.LESSON_4_1_QUICK_REVISION;
      if (hash === '#lesson-4-1-ministry' || hash === '#ministry-4-1') return VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS;
      if (hash === '#lesson-4-1' || hash === '#lesson41' || hash === '#lesson-4-1-demo' || hash === '#media-types') return VIEWS.LESSON_4_1;
      if (hash === '#lesson-4-2-booklet' || hash === '#booklet-4-2') return VIEWS.LESSON_4_2_BOOKLET;
      if (hash === '#lesson-4-2-quick-revision' || hash === '#quick-revision-4-2') return VIEWS.LESSON_4_2_QUICK_REVISION;
      if (hash === '#lesson-4-2-ministry' || hash === '#ministry-4-2') return VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS;
      if (hash === '#lesson-4-2' || hash === '#lesson42' || hash === '#lesson-4-2-demo' || hash === '#ux-design') return VIEWS.LESSON_4_2;
      if (hash === '#lesson-4-3-booklet' || hash === '#booklet-4-3') return VIEWS.LESSON_4_3_BOOKLET;
      if (hash === '#lesson-4-3-quick-revision' || hash === '#quick-revision-4-3') return VIEWS.LESSON_4_3_QUICK_REVISION;
      if (hash === '#lesson-4-3-ministry' || hash === '#ministry-4-3') return VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS;
      if (hash === '#lesson-4-3' || hash === '#lesson43' || hash === '#lesson-4-3-demo' || hash === '#web-evaluation') return VIEWS.LESSON_4_3;
      if (hash === '#exam-units-1-2' || hash === '#comprehensive-exam' || hash === '#exam-units-1-2-key') return VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2;
      if (hash === '#booklet-2-3' || hash === '#print-2-3') return VIEWS.LESSON_2_3_BOOKLET;
      if (hash === '#lesson-2-3' || hash === '#lesson23') return VIEWS.LESSON_2_3_PAGE1;
      if (hash === '#booklet-2-2' || hash === '#print-2-2') return VIEWS.LESSON_2_2_BOOKLET;
      if (hash === '#lesson-2-2' || hash === '#lesson22') return VIEWS.LESSON_2_2_PAGE1;
      if (hash === '#booklet-2-1' || hash === '#print-2-1') return VIEWS.LESSON_2_1_BOOKLET;
      if (hash === '#lesson-2-1' || hash === '#lesson21') return VIEWS.LESSON_2_1_PAGE1;
    }
    return VIEWS.TABLE_OF_CONTENTS;
  });
  const { language, t } = useLanguage();
  const [l33MinistryGroupId, setL33MinistryGroupId] = useState('first_period_pt');
  const [l41MinistryGroupId, setL41MinistryGroupId] = useState('first_period_pt');
  const [l42MinistryGroupId, setL42MinistryGroupId] = useState('first_period_pt');
  const [l43MinistryGroupId, setL43MinistryGroupId] = useState('first_period_pt');
  const [comprehensiveExamInitialMode, setComprehensiveExamInitialMode] = useState('solve');
  const [ministryAssessmentsSavedState, setMinistryAssessmentsSavedState] = useState(null);
  const [unit01AssessmentsSavedState, setUnit01AssessmentsSavedState] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Keyboard shortcut Ctrl+B / Cmd+B for Reader Sidebar Toggle
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'b' || e.key === 'B' || e.key === 'لا')) {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Standalone Student Exam Mode triggered by hash #exam-1-1 or #exam-1-2 or query param
  const [isStandaloneExam, setIsStandaloneExam] = useState(() => {
    if (typeof window !== 'undefined') {
      return (
        window.location.hash.startsWith('#exam') ||
        window.location.search.includes('exam=')
      );
    }
    return false;
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (
        window.location.hash === '#toc' ||
        window.location.hash === '#table-of-contents'
      ) {
        setCurrentView(VIEWS.TABLE_OF_CONTENTS);
      }
      if (
        window.location.hash === '#unit-01-assessments' ||
        window.location.hash === '#ministry-unit-1' ||
        window.location.hash === '#assessments-1'
      ) {
        setCurrentView(VIEWS.UNIT_01_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#unit-01-quick-revision' ||
        window.location.hash === '#quick-revision' ||
        window.location.hash === '#quick-28'
      ) {
        setCurrentView(VIEWS.UNIT_01_QUICK_REVISION);
      }
      if (
        window.location.hash === '#unit-summary' ||
        window.location.hash === '#unit-01-summary' ||
        window.location.hash === '#summary'
      ) {
        setCurrentView(VIEWS.UNIT_01_MASTER_SUMMARY);
      }
      if (
        window.location.hash === '#unit-02-summary' ||
        window.location.hash === '#unit-2-summary' ||
        window.location.hash === '#summary-2' ||
        window.location.hash === '#cybersecurity-summary'
      ) {
        setCurrentView(VIEWS.UNIT_02_MASTER_SUMMARY);
      }
      if (
        window.location.hash === '#unit-02-assessments' ||
        window.location.hash === '#ministry-unit-2' ||
        window.location.hash === '#assessments-2'
      ) {
        setCurrentView(VIEWS.UNIT_02_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#chapter-3-booklet' ||
        window.location.hash === '#three-tiers' ||
        window.location.hash === '#ch03-booklet' ||
        window.location.hash === '#chapter-03' ||
        window.location.hash === '#web-apps'
      ) {
        setCurrentView(VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-3-2-booklet' ||
        window.location.hash === '#booklet-3-2'
      ) {
        setCurrentView(VIEWS.LESSON_3_2_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-3-2-quick-revision' ||
        window.location.hash === '#quick-revision-3-2'
      ) {
        setCurrentView(VIEWS.LESSON_3_2_QUICK_REVISION);
      }
      if (
        window.location.hash === '#lesson-3-2-ministry' ||
        window.location.hash === '#ministry-3-2'
      ) {
        setCurrentView(VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#lesson-3-2' ||
        window.location.hash === '#lesson32' ||
        window.location.hash === '#communication-methods'
      ) {
        setCurrentView(VIEWS.LESSON_3_2);
      }
      if (
        window.location.hash === '#lesson-3-3-booklet' ||
        window.location.hash === '#booklet-3-3'
      ) {
        setCurrentView(VIEWS.LESSON_3_3_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-3-3-quick-revision' ||
        window.location.hash === '#quick-revision-3-3'
      ) {
        setCurrentView(VIEWS.LESSON_3_3_QUICK_REVISION);
      }
      if (
        window.location.hash === '#lesson-3-3-ministry' ||
        window.location.hash === '#ministry-3-3'
      ) {
        setCurrentView(VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#lesson-3-3' ||
        window.location.hash === '#lesson33' ||
        window.location.hash === '#lesson-3-3-demo' ||
        window.location.hash === '#frontend-fundamentals'
      ) {
        setCurrentView(VIEWS.LESSON_3_3);
      }
      if (
        window.location.hash === '#lesson-4-1-booklet' ||
        window.location.hash === '#booklet-4-1'
      ) {
        setCurrentView(VIEWS.LESSON_4_1_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-4-1-quick-revision' ||
        window.location.hash === '#quick-revision-4-1'
      ) {
        setCurrentView(VIEWS.LESSON_4_1_QUICK_REVISION);
      }
      if (
        window.location.hash === '#lesson-4-1-ministry' ||
        window.location.hash === '#ministry-4-1'
      ) {
        setCurrentView(VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#lesson-4-1' ||
        window.location.hash === '#lesson41' ||
        window.location.hash === '#lesson-4-1-demo' ||
        window.location.hash === '#media-types'
      ) {
        setCurrentView(VIEWS.LESSON_4_1);
      }
      if (
        window.location.hash === '#lesson-4-2-booklet' ||
        window.location.hash === '#booklet-4-2'
      ) {
        setCurrentView(VIEWS.LESSON_4_2_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-4-2-quick-revision' ||
        window.location.hash === '#quick-revision-4-2'
      ) {
        setCurrentView(VIEWS.LESSON_4_2_QUICK_REVISION);
      }
      if (
        window.location.hash === '#lesson-4-2-ministry' ||
        window.location.hash === '#ministry-4-2'
      ) {
        setCurrentView(VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#lesson-4-2' ||
        window.location.hash === '#lesson42' ||
        window.location.hash === '#lesson-4-2-demo' ||
        window.location.hash === '#ux-design'
      ) {
        setCurrentView(VIEWS.LESSON_4_2);
      }
      if (
        window.location.hash === '#lesson-4-3-booklet' ||
        window.location.hash === '#booklet-4-3'
      ) {
        setCurrentView(VIEWS.LESSON_4_3_BOOKLET);
      }
      if (
        window.location.hash === '#lesson-4-3-quick-revision' ||
        window.location.hash === '#quick-revision-4-3'
      ) {
        setCurrentView(VIEWS.LESSON_4_3_QUICK_REVISION);
      }
      if (
        window.location.hash === '#lesson-4-3-ministry' ||
        window.location.hash === '#ministry-4-3'
      ) {
        setCurrentView(VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS);
      }
      if (
        window.location.hash === '#lesson-4-3' ||
        window.location.hash === '#lesson43' ||
        window.location.hash === '#lesson-4-3-demo' ||
        window.location.hash === '#web-evaluation'
      ) {
        setCurrentView(VIEWS.LESSON_4_3);
      }
      if (
        window.location.hash === '#exam-units-1-2' ||
        window.location.hash === '#comprehensive-exam'
      ) {
        setComprehensiveExamInitialMode('solve');
        setCurrentView(VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2);
      }
      if (window.location.hash === '#exam-units-1-2-key') {
        setComprehensiveExamInitialMode('key');
        setCurrentView(VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2);
      }
      const isExam =
        window.location.hash.startsWith('#exam') ||
        window.location.search.includes('exam=');
      setIsStandaloneExam(isExam);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Active curriculum data resolved by current language
  const [selectedLessonId, setSelectedLessonId] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.includes('2-3') || hash.includes('23')) return 'lesson-2-3';
      if (hash.includes('2-2') || hash.includes('22')) return 'lesson-2-2';
      if (hash.includes('2-1') || hash.includes('21')) return 'lesson-2-1';
    }
    return 'lesson-1-1';
  });
  const activeLesson01 = language === 'en' ? lesson01DataEn : lesson01Data;
  const activeLesson02 = language === 'en' ? lesson02DataEn : lesson02Data;
  const activeLesson03 = language === 'en' ? lesson03DataEn : lesson03Data;
  const activeLesson04 = language === 'en' ? lesson04DataEn : lesson04Data;
  const activeLesson21 = language === 'en' ? lesson21DataEn : lesson21Data;
  const activeLesson22 = language === 'en' ? lesson22DataEn : lesson22Data;
  const activeLesson23 = language === 'en' ? lesson23DataEn : lesson23Data;
  const currentActiveLesson =
    selectedLessonId === 'lesson-2-3'
      ? activeLesson23
      : selectedLessonId === 'lesson-2-2'
      ? activeLesson22
      : selectedLessonId === 'lesson-2-1'
      ? activeLesson21
      : selectedLessonId === 'lesson-1-4'
      ? activeLesson04
      : selectedLessonId === 'lesson-1-3'
      ? activeLesson03
      : selectedLessonId === 'lesson-1-2'
      ? activeLesson02
      : activeLesson01;
  const activeLesson01Exam = language === 'en' ? lesson01ExamDataEn : lesson01ExamData;
  const activeLesson02Exam = language === 'en' ? lesson02ExamDataEn : lesson02ExamData;
  const activeLesson03Exam = language === 'en' ? lesson03ExamDataEn : lesson03ExamData;
  const activeLesson04Exam = language === 'en' ? lesson04ExamDataEn : lesson04ExamData;
  const activeLesson21Exam = language === 'en' ? lesson21ExamDataEn : lesson21ExamData;
  const activeLesson22Exam = language === 'en' ? lesson22ExamDataEn : lesson22ExamData;
  const activeLesson23Exam = language === 'en' ? lesson23ExamDataEn : lesson23ExamData;
  const activeRoadmap = language === 'en' ? globalRoadmapDataEn : globalRoadmapData;
  const activeTracker = language === 'en' ? progressTrackerDataEn : progressTrackerData;
  const activePedagogy = language === 'en' ? masteryPedagogyDataEn : masteryPedagogyData;
  const activeCheatSheet = language === 'en' ? lesson01CheatSheetDataEn : lesson01CheatSheetData;

  // Active section resolution based on current view
  const activeSection =
    NAVIGATION_SECTIONS.find((sec) =>
      sec.pages.some((p) => p.id === currentView)
    ) || NAVIGATION_SECTIONS[1];

  const activeSectionTitle =
    language === 'en' && activeSection.titleEn ? activeSection.titleEn : activeSection.title;

  // Dynamic mapping of lesson views to page IDs
  const lessonPageIdMap = {
    [VIEWS.LESSON_1_1_PAGE0]: 'page-00',
    [VIEWS.LESSON_1_1_PAGE1]: 'page-01',
    [VIEWS.LESSON_1_1_PAGE2]: 'page-02',
    [VIEWS.LESSON_1_1_PAGE3]: 'page-03',
    [VIEWS.LESSON_1_1_PAGE4]: 'page-04',
    [VIEWS.LESSON_1_1_PAGE5]: 'page-05',
    [VIEWS.LESSON_1_1_PAGE6]: 'page-06',
    [VIEWS.LESSON_1_1_PAGE7]: 'page-07',
    [VIEWS.LESSON_1_1_PAGE8]: 'page-08',
    // Lesson 1-2
    [VIEWS.LESSON_1_2_PAGE0]: 'page-00',
    [VIEWS.LESSON_1_2_PAGE1]: 'page-01',
    [VIEWS.LESSON_1_2_PAGE2]: 'page-02',
    [VIEWS.LESSON_1_2_PAGE3]: 'page-03',
    [VIEWS.LESSON_1_2_PAGE4]: 'page-04',
    [VIEWS.LESSON_1_2_PAGE5]: 'page-05',
    [VIEWS.LESSON_1_2_PAGE6]: 'page-06',
    [VIEWS.LESSON_1_2_PAGE7]: 'page-07',
    [VIEWS.LESSON_1_2_PAGE8]: 'page-08',
    [VIEWS.LESSON_1_2_PAGE9]: 'page-09',
    [VIEWS.LESSON_1_2_PAGE10]: 'page-10',
    // Lesson 1-3
    [VIEWS.LESSON_1_3_PAGE1]: 'page-01',
    [VIEWS.LESSON_1_3_PAGE2]: 'page-02',
    [VIEWS.LESSON_1_3_PAGE3]: 'page-03',
    // Lesson 1-4
    [VIEWS.LESSON_1_4_PAGE1]: 'page-01',
    [VIEWS.LESSON_1_4_PAGE2]: 'page-02',
    [VIEWS.LESSON_1_4_PAGE3]: 'page-03',
    // Lesson 2-1
    [VIEWS.LESSON_2_1_PAGE1]: 'page-01',
    [VIEWS.LESSON_2_1_PAGE2]: 'page-02',
    [VIEWS.LESSON_2_1_PAGE3]: 'page-03',
    // Lesson 2-2
    [VIEWS.LESSON_2_2_PAGE1]: 'page-01',
    [VIEWS.LESSON_2_2_PAGE2]: 'page-02',
    [VIEWS.LESSON_2_2_PAGE3]: 'page-03',
    // Lesson 2-3
    [VIEWS.LESSON_2_3_PAGE1]: 'page-01',
    [VIEWS.LESSON_2_3_PAGE2]: 'page-02',
    [VIEWS.LESSON_2_3_PAGE3]: 'page-03',
  };

  const activeNavTab =
    currentView === VIEWS.HOME
      ? 'HOME'
      : currentView === VIEWS.TABLE_OF_CONTENTS
      ? 'TABLE_OF_CONTENTS'
      : currentView === VIEWS.CURRICULUM_COVER ||
        currentView === VIEWS.ROADMAP_PAGE1 ||
        currentView === VIEWS.TRACKER_PAGE2 ||
        currentView === VIEWS.PEDAGOGY_PAGE3 ||
        currentView === VIEWS.BOOKLET_TRILOGY
      ? 'FRONT_MATTER'
      : currentView === VIEWS.UNIT_01_MASTER_SUMMARY
      ? 'UNIT_SUMMARY'
      : currentView === VIEWS.UNIT_02_MASTER_SUMMARY
      ? 'UNIT_02_SUMMARY'
      : currentView === VIEWS.UNIT_01_MINISTRY_ASSESSMENTS
      ? 'UNIT_01_MINISTRY_ASSESSMENTS'
      : currentView === VIEWS.UNIT_01_QUICK_REVISION
      ? 'UNIT_01_QUICK_REVISION'
      : currentView === VIEWS.UNIT_02_MINISTRY_ASSESSMENTS
      ? 'MINISTRY_ASSESSMENTS'
      : currentView === VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET
      ? 'CHAPTER_03_THREE_TIERS_BOOKLET'
      : currentView === VIEWS.LESSON_3_2 ||
        currentView === VIEWS.LESSON_3_2_BOOKLET ||
        currentView === VIEWS.LESSON_3_2_QUICK_REVISION ||
        currentView === VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS
      ? 'LESSON_3_2'
      : currentView === VIEWS.LESSON_3_3 ||
        currentView === VIEWS.LESSON_3_3_BOOKLET ||
        currentView === VIEWS.LESSON_3_3_QUICK_REVISION ||
        currentView === VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS
      ? 'LESSON_3_3'
      : currentView === VIEWS.LESSON_4_1 ||
        currentView === VIEWS.LESSON_4_1_BOOKLET ||
        currentView === VIEWS.LESSON_4_1_QUICK_REVISION ||
        currentView === VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS
      ? 'LESSON_4_1'
      : currentView === VIEWS.LESSON_4_2 ||
        currentView === VIEWS.LESSON_4_2_BOOKLET ||
        currentView === VIEWS.LESSON_4_2_QUICK_REVISION ||
        currentView === VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS
      ? 'LESSON_4_2'
      : currentView === VIEWS.LESSON_4_3 ||
        currentView === VIEWS.LESSON_4_3_BOOKLET ||
        currentView === VIEWS.LESSON_4_3_QUICK_REVISION ||
        currentView === VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS
      ? 'LESSON_4_3'
      : currentView === VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2
      ? 'COMPREHENSIVE_EXAM_UNITS_1_2'
      : 'LESSON';

  const [currentLessonPageId, setCurrentLessonPageId] = useState('page-00');

  // ScrollSpy for Active Lesson (updates active stepper pill during downward scroll)
  useEffect(() => {
    if (activeNavTab !== 'LESSON') return;

    let isThrottled = false;
    const handleLessonScroll = () => {
      if (isThrottled) return;
      isThrottled = true;
      requestAnimationFrame(() => {
        const pages = currentActiveLesson?.pages || [];
        if (pages.length === 0) {
          isThrottled = false;
          return;
        }

        // At top of page -> first station
        if (window.scrollY < 60) {
          setCurrentLessonPageId(pages[0].id);
          isThrottled = false;
          return;
        }

        // At bottom of page -> last station
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 60
        ) {
          setCurrentLessonPageId(pages[pages.length - 1].id);
          isThrottled = false;
          return;
        }

        // Reverse search by bounding client rect
        for (let i = pages.length - 1; i >= 0; i--) {
          const el = document.getElementById(pages[i].id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 140) {
              setCurrentLessonPageId(pages[i].id);
              break;
            }
          }
        }
        isThrottled = false;
      });
    };

    window.addEventListener('scroll', handleLessonScroll, { passive: true });
    handleLessonScroll();
    return () => window.removeEventListener('scroll', handleLessonScroll);
  }, [activeNavTab, currentActiveLesson]);

  // ScrollSpy for Front Matter (updates active navigation pill during downward scroll)
  useEffect(() => {
    if (activeNavTab !== 'FRONT_MATTER') return;

    const fmElements = [
      { id: 'fm-cover', view: VIEWS.CURRICULUM_COVER },
      { id: 'fm-roadmap', view: VIEWS.ROADMAP_PAGE1 },
      { id: 'fm-tracker', view: VIEWS.TRACKER_PAGE2 },
      { id: 'fm-pedagogy', view: VIEWS.PEDAGOGY_PAGE3 },
    ];

    let isThrottled = false;
    const handleFmScroll = () => {
      if (isThrottled) return;
      isThrottled = true;
      requestAnimationFrame(() => {
        // At top of page -> Cover
        if (window.scrollY < 60) {
          setCurrentView(VIEWS.CURRICULUM_COVER);
          isThrottled = false;
          return;
        }

        // At bottom of page -> Pedagogy
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 60
        ) {
          setCurrentView(VIEWS.PEDAGOGY_PAGE3);
          isThrottled = false;
          return;
        }

        // Reverse search by bounding client rect
        for (let i = fmElements.length - 1; i >= 0; i--) {
          const el = document.getElementById(fmElements[i].id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 140) {
              setCurrentView(fmElements[i].view);
              break;
            }
          }
        }
        isThrottled = false;
      });
    };

    window.addEventListener('scroll', handleFmScroll, { passive: true });
    handleFmScroll();
    return () => window.removeEventListener('scroll', handleFmScroll);
  }, [activeNavTab]);

  const handleSelectHome = () => {
    setCurrentView(VIEWS.HOME);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFrontMatter = () => {
    setCurrentView(VIEWS.CURRICULUM_COVER);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnitSummary = () => {
    setCurrentView(VIEWS.UNIT_01_MASTER_SUMMARY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnit02Summary = () => {
    setCurrentView(VIEWS.UNIT_02_MASTER_SUMMARY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMinistryAssessments = () => {
    setCurrentView(VIEWS.UNIT_02_MINISTRY_ASSESSMENTS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter03Booklet = () => {
    setCurrentView(VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (lessonId) => {
    const targetLessonId = lessonId || 'lesson-1-1';
    setSelectedLessonId(targetLessonId);
    if (targetLessonId === 'lesson-4-3') {
      setCurrentView(VIEWS.LESSON_4_3);
    } else if (targetLessonId === 'lesson-4-2') {
      setCurrentView(VIEWS.LESSON_4_2);
    } else if (targetLessonId === 'lesson-4-1') {
      setCurrentView(VIEWS.LESSON_4_1);
    } else if (targetLessonId === 'lesson-3-3') {
      setCurrentView(VIEWS.LESSON_3_3);
    } else if (targetLessonId === 'lesson-3-2') {
      setCurrentView(VIEWS.LESSON_3_2);
    } else if (targetLessonId === 'lesson-2-3') {
      setCurrentView(VIEWS.LESSON_2_3_PAGE1);
      setCurrentLessonPageId('page-01');
    } else if (targetLessonId === 'lesson-2-2') {
      setCurrentView(VIEWS.LESSON_2_2_PAGE1);
      setCurrentLessonPageId('page-01');
    } else if (targetLessonId === 'lesson-2-1') {
      setCurrentView(VIEWS.LESSON_2_1_PAGE1);
      setCurrentLessonPageId('page-01');
    } else if (targetLessonId === 'lesson-1-4') {
      setCurrentView(VIEWS.LESSON_1_4_PAGE1);
      setCurrentLessonPageId('page-01');
    } else if (targetLessonId === 'lesson-1-3') {
      setCurrentView(VIEWS.LESSON_1_3_PAGE1);
      setCurrentLessonPageId('page-01');
    } else if (targetLessonId === 'lesson-1-2') {
      setCurrentView(VIEWS.LESSON_1_2_PAGE0);
      setCurrentLessonPageId('page-00');
    } else {
      setCurrentView(VIEWS.LESSON_1_1_PAGE0);
      setCurrentLessonPageId('page-00');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLessonPageId = (pageId) => {
    setCurrentLessonPageId(pageId);
    const targetEntry = Object.entries(lessonPageIdMap).find(
      ([view, id]) =>
        id === pageId &&
        (selectedLessonId === 'lesson-2-3'
          ? view.startsWith('LESSON_2_3')
          : selectedLessonId === 'lesson-2-2'
          ? view.startsWith('LESSON_2_2')
          : selectedLessonId === 'lesson-2-1'
          ? view.startsWith('LESSON_2_1')
          : selectedLessonId === 'lesson-1-4'
          ? view.startsWith('LESSON_1_4')
          : selectedLessonId === 'lesson-1-3'
          ? view.startsWith('LESSON_1_3')
          : selectedLessonId === 'lesson-1-2'
          ? view.startsWith('LESSON_1_2')
          : view.startsWith('LESSON_1_1'))
    );
    if (targetEntry) {
      setCurrentView(targetEntry[0]);
    }
    const el = document.getElementById(pageId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setTimeout(() => {
        document.getElementById(pageId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleSelectFmPage = (page) => {
    if (page.isPrint) {
      window.print();
      return;
    }
    setCurrentView(page.id);
    const targetId = page.elementId || 'fm-cover';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const renderActiveView = () => {
    switch (currentView) {
      case VIEWS.HOME:
        return <HomePage onNavigate={setCurrentView} />;

      case VIEWS.TABLE_OF_CONTENTS:
        return (
          <TextbookTableOfContents
            onNavigate={(v, opts) => {
              if (opts?.groupId) {
                if (v === VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS) {
                  setL43MinistryGroupId(opts.groupId);
                } else if (v === VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS) {
                  setL42MinistryGroupId(opts.groupId);
                } else if (v === VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS) {
                  setL41MinistryGroupId(opts.groupId);
                } else {
                  setL33MinistryGroupId(opts.groupId);
                }
              }
              if (opts?.examMode) {
                setComprehensiveExamInitialMode(opts.examMode);
              }
              setCurrentView(v);
              if (opts?.anchorId) {
                setTimeout(() => {
                  document.getElementById(opts.anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 80);
              } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
              }
            }}
          />
        );

      case VIEWS.UNIT_01_MINISTRY_ASSESSMENTS:
        return (
          <MinistryAssessmentPortal
            key="portal_unit_01_standard"
            unitId="unit-01"
            initialMode="standard"
            initialState={unit01AssessmentsSavedState}
            onBackToApp={() => setCurrentView(VIEWS.TABLE_OF_CONTENTS)}
            onNavigateToRevisionSheet={(currentState) => {
              setUnit01AssessmentsSavedState(currentState);
              setCurrentView(VIEWS.UNIT_01_MASTER_SUMMARY);
            }}
          />
        );

      case VIEWS.UNIT_01_QUICK_REVISION:
        return (
          <MinistryAssessmentPortal
            key="portal_unit_01_quick"
            unitId="unit-01"
            initialMode="quick"
            initialState={unit01AssessmentsSavedState}
            onBackToApp={() => setCurrentView(VIEWS.TABLE_OF_CONTENTS)}
            onNavigateToRevisionSheet={(currentState) => {
              setUnit01AssessmentsSavedState(currentState);
              setCurrentView(VIEWS.UNIT_01_MASTER_SUMMARY);
            }}
          />
        );

      case VIEWS.UNIT_01_MASTER_SUMMARY:
        return (
          <UnitMasterSummaryLandscape
            onBack={() => {
              if (unit01AssessmentsSavedState) {
                setCurrentView(
                  unit01AssessmentsSavedState.mode === 'quick'
                    ? VIEWS.UNIT_01_QUICK_REVISION
                    : VIEWS.UNIT_01_MINISTRY_ASSESSMENTS
                );
              } else {
                setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              }
            }}
            onGoToAssessments={() => setCurrentView(VIEWS.UNIT_01_MINISTRY_ASSESSMENTS)}
            returnToAssessmentsActive={Boolean(unit01AssessmentsSavedState)}
          />
        );

      case VIEWS.UNIT_02_MASTER_SUMMARY:
        return (
          <Unit02MasterSummaryLandscape
            onBack={() => {
              if (ministryAssessmentsSavedState) {
                setCurrentView(VIEWS.UNIT_02_MINISTRY_ASSESSMENTS);
              } else {
                setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              }
            }}
            onGoToAssessments={() => setCurrentView(VIEWS.UNIT_02_MINISTRY_ASSESSMENTS)}
            returnToAssessmentsActive={Boolean(ministryAssessmentsSavedState)}
          />
        );

      case VIEWS.UNIT_02_MINISTRY_ASSESSMENTS:
        return (
          <MinistryAssessmentPortal
            key="portal_unit_02_standard"
            unitId="unit-02"
            initialMode="standard"
            initialState={ministryAssessmentsSavedState}
            onBackToApp={() => setCurrentView(VIEWS.TABLE_OF_CONTENTS)}
            onNavigateToRevisionSheet={(currentState) => {
              setMinistryAssessmentsSavedState(currentState);
              setCurrentView(VIEWS.UNIT_02_MASTER_SUMMARY);
            }}
          />
        );

      case VIEWS.CHAPTER_03_THREE_TIERS_BOOKLET:
        return (
          <Chapter03BookletPage
            onBack={() => setCurrentView(VIEWS.TABLE_OF_CONTENTS)}
          />
        );

      case VIEWS.LESSON_3_2:
        return (
          <Lesson32CommunicationPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_3_2_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistryAssessments={() => {
              setCurrentView(VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_2_BOOKLET:
        return (
          <Lesson32BookletPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_2_QUICK_REVISION:
        return (
          <Lesson32QuickRevisionPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistry={() => {
              setCurrentView(VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_2_MINISTRY_ASSESSMENTS:
        return (
          <Lesson32MinistryPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_3_2_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_3:
        return (
          <Lesson33StudyPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_3_3_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistryAssessments={() => {
              setL33MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_3_BOOKLET:
        return (
          <Lesson33BookletPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_3_QUICK_REVISION:
        return (
          <Lesson33QuickRevisionPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistry={() => {
              setL33MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_3_3_MINISTRY_ASSESSMENTS:
        return (
          <Lesson33MinistryPage
            initialGroupId={l33MinistryGroupId}
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_3_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_3_3_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_3_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_1:
        return (
          <Lesson41StudyPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_1_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_1_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistryAssessments={() => {
              setL41MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_1_BOOKLET:
        return (
          <Lesson41BookletPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_1);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_1_QUICK_REVISION:
        return (
          <Lesson41QuickRevisionPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_1);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_1_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistry={() => {
              setL41MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_1_MINISTRY_ASSESSMENTS:
        return (
          <Lesson41MinistryPage
            initialGroupId={l41MinistryGroupId}
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_1);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_1_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_1_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_2:
        return (
          <Lesson42StudyPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_2_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistryAssessments={() => {
              setL42MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_2_BOOKLET:
        return (
          <Lesson42BookletPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_2_QUICK_REVISION:
        return (
          <Lesson42QuickRevisionPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistry={() => {
              setL42MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_2_MINISTRY_ASSESSMENTS:
        return (
          <Lesson42MinistryPage
            initialGroupId={l42MinistryGroupId}
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_2);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_2_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_2_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_3:
        return (
          <Lesson43StudyPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_3_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistryAssessments={() => {
              setL43MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_3_BOOKLET:
        return (
          <Lesson43BookletPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_3_QUICK_REVISION:
        return (
          <Lesson43QuickRevisionPage
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenMinistry={() => {
              setL43MinistryGroupId('first_period_pt');
              setCurrentView(VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.LESSON_4_3_MINISTRY_ASSESSMENTS:
        return (
          <Lesson43MinistryPage
            initialGroupId={l43MinistryGroupId}
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onBackToLesson={() => {
              setCurrentView(VIEWS.LESSON_4_3);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenQuickRevision={() => {
              setCurrentView(VIEWS.LESSON_4_3_QUICK_REVISION);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenBooklet={() => {
              setCurrentView(VIEWS.LESSON_4_3_BOOKLET);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      case VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2:
        return (
          <ComprehensiveExamUnits12Page
            initialMode={comprehensiveExamInitialMode}
            onBackToToc={() => {
              setCurrentView(VIEWS.TABLE_OF_CONTENTS);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          />
        );

      // Front Matter Pages (Continuous Document Feed)
      case VIEWS.CURRICULUM_COVER:
      case VIEWS.ROADMAP_PAGE1:
      case VIEWS.TRACKER_PAGE2:
      case VIEWS.PEDAGOGY_PAGE3:
      case VIEWS.BOOKLET_TRILOGY:
        return (
          <div className="front-matter-continuous-feed">
            <div id="fm-cover" className="front-matter-section">
              <CurriculumCoverPage />
            </div>
            <div id="fm-roadmap" className="front-matter-section">
              <GlobalRoadmapPage data={activeRoadmap} />
            </div>
            <div id="fm-tracker" className="front-matter-section">
              <ProgressTrackerPage data={activeTracker} />
            </div>
            <div id="fm-pedagogy" className="front-matter-section">
              <MasteryPedagogyPage data={activePedagogy} />
            </div>
          </div>
        );

      case VIEWS.LESSON_1_1_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                maxWidth: 'var(--a4-preview-width)',
                margin: '0 auto var(--space-4)',
                padding: 'var(--space-3) var(--space-4)',
                backgroundColor: 'var(--color-navy-50)',
                border: '1px solid var(--color-navy-100)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson01} />
          </div>
        );

      case VIEWS.LESSON_1_1_CHEAT_SHEET:
        return (
          <div className="cheat-sheet-view-container">
            <div
              className="screen-only"
              style={{
                maxWidth: '1440px',
                margin: '0 auto var(--space-4)',
                padding: 'var(--space-3) var(--space-4)',
                backgroundColor: 'var(--color-navy-50)',
                border: '1px solid var(--color-navy-100)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-amber-500)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('cheatSheetPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('cheatSheetPrintAction')}</span>
              </button>
            </div>

            <LessonMasterCheatSheet data={activeCheatSheet} />
          </div>
        );

      case VIEWS.LESSON_1_1_EXAM:
        return <LessonExamPage customData={activeLesson01Exam} />;

      case VIEWS.LESSON_1_2_EXAM:
        return <LessonExamPage customData={activeLesson02Exam} />;

      case VIEWS.LESSON_1_3_EXAM:
        return <LessonExamPage customData={activeLesson03Exam} />;

      case VIEWS.LESSON_1_4_EXAM:
        return <LessonExamPage customData={activeLesson04Exam} />;

      case VIEWS.LESSON_2_1_EXAM:
        return <LessonExamPage customData={activeLesson21Exam} />;

      case VIEWS.LESSON_2_2_EXAM:
        return <LessonExamPage customData={activeLesson22Exam} />;

      case VIEWS.LESSON_2_3_EXAM:
        return <LessonExamPage customData={activeLesson23Exam} />;

      case VIEWS.LESSON_1_2_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                maxWidth: 'var(--a4-preview-width)',
                margin: '0 auto var(--space-4)',
                padding: 'var(--space-3) var(--space-4)',
                backgroundColor: 'var(--color-navy-50)',
                border: '1px solid var(--color-navy-100)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson02} />
          </div>
        );

      case VIEWS.LESSON_1_3_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                maxWidth: 'var(--a4-preview-width)',
                margin: '0 auto var(--space-4)',
                padding: 'var(--space-3) var(--space-4)',
                backgroundColor: 'var(--color-navy-50)',
                border: '1px solid var(--color-navy-100)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson03} />
          </div>
        );

      case VIEWS.LESSON_1_4_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                maxWidth: 'var(--a4-preview-width)',
                margin: '0 auto var(--space-4)',
                padding: 'var(--space-3) var(--space-4)',
                backgroundColor: 'var(--color-navy-50)',
                border: '1px solid var(--color-navy-100)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson04} />
          </div>
        );

      case VIEWS.LESSON_2_1_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                 maxWidth: 'var(--a4-preview-width)',
                 margin: '0 auto var(--space-4)',
                 padding: 'var(--space-3) var(--space-4)',
                 backgroundColor: 'var(--color-navy-50)',
                 border: '1px solid var(--color-navy-100)',
                 borderRadius: 'var(--radius-sm)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson21} />
          </div>
        );

      case VIEWS.LESSON_2_2_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                 maxWidth: 'var(--a4-preview-width)',
                 margin: '0 auto var(--space-4)',
                 padding: 'var(--space-3) var(--space-4)',
                 backgroundColor: 'var(--color-navy-50)',
                 border: '1px solid var(--color-navy-100)',
                 borderRadius: 'var(--radius-sm)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson22} />
          </div>
        );

      case VIEWS.LESSON_2_3_BOOKLET:
        return (
          <div className="booklet-lesson-container">
            <div
              className="screen-only"
              style={{
                 maxWidth: 'var(--a4-preview-width)',
                 margin: '0 auto var(--space-4)',
                 padding: 'var(--space-3) var(--space-4)',
                 backgroundColor: 'var(--color-navy-50)',
                 border: '1px solid var(--color-navy-100)',
                 borderRadius: 'var(--radius-sm)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', color: 'var(--color-navy-900)' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-success-600)',
                    display: 'inline-block',
                  }}
                />
                <strong>{t('lessonBookletPreviewNote')}</strong>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--color-cobalt-600)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 14px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Icon name="print" size={16} color="#ffffff" />
                <span>{t('printBookletAction')}</span>
              </button>
            </div>

            <LessonRenderer lesson={activeLesson23} />
          </div>
        );

      default: {
        return (
          <div className="lesson-continuous-feed">
            <LessonRenderer lesson={currentActiveLesson} />
          </div>
        );
      }
    }
  };

  const isExam23 =
    selectedLessonId === 'lesson-2-3' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-2-3') ||
        window.location.search.includes('exam=2-3')));
  const isExam22 =
    selectedLessonId === 'lesson-2-2' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-2-2') ||
        window.location.search.includes('exam=2-2')));
  const isExam21 =
    selectedLessonId === 'lesson-2-1' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-2-1') ||
        window.location.search.includes('exam=2-1')));
  const isExam14 =
    selectedLessonId === 'lesson-1-4' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-1-4') ||
        window.location.search.includes('exam=1-4')));
  const isExam13 =
    selectedLessonId === 'lesson-1-3' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-1-3') ||
        window.location.search.includes('exam=1-3')));
  const isExam12 =
    selectedLessonId === 'lesson-1-2' ||
    (typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#exam-1-2') ||
        window.location.search.includes('exam=1-2')));
  const currentActiveExam = isExam23
    ? activeLesson23Exam
    : isExam22
    ? activeLesson22Exam
    : isExam21
    ? activeLesson21Exam
    : isExam14
    ? activeLesson04Exam
    : isExam13
    ? activeLesson03Exam
    : isExam12
    ? activeLesson02Exam
    : activeLesson01Exam;

  if (
    isStandaloneExam ||
    currentView === VIEWS.LESSON_1_1_EXAM ||
    currentView === VIEWS.LESSON_1_2_EXAM ||
    currentView === VIEWS.LESSON_1_3_EXAM ||
    currentView === VIEWS.LESSON_1_4_EXAM ||
    currentView === VIEWS.LESSON_2_1_EXAM ||
    currentView === VIEWS.LESSON_2_2_EXAM ||
    currentView === VIEWS.LESSON_2_3_EXAM
  ) {
    return (
      <div
        className="student-exam-standalone-wrap"
        style={{
          minHeight: '100vh',
          backgroundColor: '#f8fafc',
          color: 'var(--color-navy-950, #0f172a)',
        }}
      >
        <header
          className="screen-only"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            backgroundColor: '#091322',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#38bdf8',
                display: 'inline-block',
                boxShadow: '0 0 8px #38bdf8',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '13px',
                fontWeight: 'bold',
                color: '#f8fafc',
              }}
            >
              {language === 'en'
                ? `The Mentor — Official Student Examination (Lesson ${isExam23 ? '2-3' : isExam22 ? '2-2' : isExam21 ? '2-1' : isExam14 ? '1-4' : isExam13 ? '1-3' : isExam12 ? '1-2' : '1-1'})`
                : `منصة المُرشد الذكي — نظام اختبارات الطلاب الرسمية (الدرس ${isExam23 ? '2-3' : isExam22 ? '2-2' : isExam21 ? '2-1' : isExam14 ? '1-4' : isExam13 ? '1-3' : isExam12 ? '1-2' : '1-1'})`}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => {
                if (window.location.hash) {
                  window.history.pushState(
                    '',
                    document.title,
                    window.location.pathname + window.location.search
                  );
                }
                setIsStandaloneExam(false);
                setCurrentView(
                  isExam23
                    ? VIEWS.LESSON_2_3_PAGE3
                    : isExam22
                    ? VIEWS.LESSON_2_2_PAGE3
                    : isExam21
                    ? VIEWS.LESSON_2_1_PAGE3
                    : isExam14
                    ? VIEWS.LESSON_1_4_PAGE3
                    : isExam13
                    ? VIEWS.LESSON_1_3_PAGE3
                    : isExam12
                    ? VIEWS.LESSON_1_2_PAGE10
                    : VIEWS.LESSON_1_1_PAGE8
                );
              }}
              style={{
                background: 'transparent',
                border: '1px solid #475569',
                borderRadius: '6px',
                color: '#94a3b8',
                padding: '4px 10px',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
              title={language === 'en' ? 'Return to Instructor View' : 'العودة لمنصة المعلم'}
            >
              {language === 'en' ? 'Instructor View ↩' : 'منصة المعلم ↩'}
            </button>
          </div>
        </header>

        <main style={{ padding: '8px 4px' }}>
          <LessonExamPage customData={currentActiveExam} />
        </main>
      </div>
    );
  }

  return (
    <div className="app-root">
      {/* Modern Instructor Nav Header */}
      <InstructorHeader
        activeNavTab={activeNavTab}
        activeLessonId={
          activeNavTab === 'LESSON_4_3'
            ? 'lesson-4-3'
            : activeNavTab === 'LESSON_4_2'
              ? 'lesson-4-2'
              : activeNavTab === 'LESSON_4_1'
                ? 'lesson-4-1'
                : activeNavTab === 'LESSON_3_3'
                  ? 'lesson-3-3'
                  : activeNavTab === 'LESSON_3_2'
                    ? 'lesson-3-2'
                    : selectedLessonId
        }
        onSelectHome={handleSelectHome}
        onSelectTableOfContents={() => setCurrentView(VIEWS.TABLE_OF_CONTENTS)}
        onSelectFrontMatter={handleSelectFrontMatter}
        onSelectLesson={handleSelectLesson}
        onSelectUnitSummary={handleSelectUnitSummary}
        onSelectUnit02Summary={handleSelectUnit02Summary}
        onSelectUnit01Assessments={() => setCurrentView(VIEWS.UNIT_01_MINISTRY_ASSESSMENTS)}
        onSelectUnit01QuickRevision={() => setCurrentView(VIEWS.UNIT_01_QUICK_REVISION)}
        onSelectComprehensiveExam={(mode = 'solve') => {
          setComprehensiveExamInitialMode(mode);
          setCurrentView(VIEWS.COMPREHENSIVE_EXAM_UNITS_1_2);
        }}
        onSelectMinistryAssessments={handleSelectMinistryAssessments}
        onSelectChapter03Booklet={handleSelectChapter03Booklet}
        onSelectBookletTrilogy={() => setCurrentView(VIEWS.BOOKLET_TRILOGY)}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Academic Breadcrumbs Bar */}
      <BreadcrumbBar
        activeView={currentView}
        onNavigate={(v) => setCurrentView(v)}
        onOpenSidebar={() => setIsSidebarOpen(true)}
      />

      {/* Collapsible Reader Sidebar Drawer */}
      <CollapsibleReaderSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeView={currentView}
        onNavigate={(v) => setCurrentView(v)}
      />

      {/* Contextual Tier 2: Dedicated Lesson Pager when inside a lesson */}
      {activeNavTab === 'LESSON' && (
        <LessonPager
          lesson={currentActiveLesson}
          currentPageId={currentLessonPageId}
          onSelectPageId={handleSelectLessonPageId}
          onOpenBooklet={() =>
            setCurrentView(
              selectedLessonId === 'lesson-2-3'
                ? VIEWS.LESSON_2_3_BOOKLET
                : selectedLessonId === 'lesson-2-2'
                ? VIEWS.LESSON_2_2_BOOKLET
                : selectedLessonId === 'lesson-2-1'
                ? VIEWS.LESSON_2_1_BOOKLET
                : selectedLessonId === 'lesson-1-4'
                ? VIEWS.LESSON_1_4_BOOKLET
                : selectedLessonId === 'lesson-1-3'
                ? VIEWS.LESSON_1_3_BOOKLET
                : selectedLessonId === 'lesson-1-2'
                ? VIEWS.LESSON_1_2_BOOKLET
                : VIEWS.LESSON_1_1_BOOKLET
            )
          }
          onOpenCheatSheet={() =>
            setCurrentView(
              selectedLessonId === 'lesson-2-3'
                ? VIEWS.LESSON_2_3_PAGE3
                : selectedLessonId === 'lesson-2-2'
                ? VIEWS.LESSON_2_2_PAGE3
                : selectedLessonId === 'lesson-2-1'
                ? VIEWS.LESSON_2_1_PAGE3
                : selectedLessonId === 'lesson-1-4'
                ? VIEWS.LESSON_1_4_PAGE3
                : selectedLessonId === 'lesson-1-3'
                ? VIEWS.LESSON_1_3_PAGE3
                : selectedLessonId === 'lesson-1-2'
                ? VIEWS.LESSON_1_2_CHEAT_SHEET
                : VIEWS.LESSON_1_1_CHEAT_SHEET
            )
          }
          onOpenExam={() =>
            setCurrentView(
              selectedLessonId === 'lesson-2-3'
                ? VIEWS.LESSON_2_3_EXAM
                : selectedLessonId === 'lesson-2-2'
                ? VIEWS.LESSON_2_2_EXAM
                : selectedLessonId === 'lesson-2-1'
                ? VIEWS.LESSON_2_1_EXAM
                : selectedLessonId === 'lesson-1-4'
                ? VIEWS.LESSON_1_4_EXAM
                : selectedLessonId === 'lesson-1-3'
                ? VIEWS.LESSON_1_3_EXAM
                : selectedLessonId === 'lesson-1-2'
                ? VIEWS.LESSON_1_2_EXAM
                : VIEWS.LESSON_1_1_EXAM
            )
          }
        />
      )}

      {/* Contextual Tier 2: Clean Front-Matter Trilogy Bar */}
      {activeNavTab === 'FRONT_MATTER' && (
        <nav
          className="screen-only"
          style={{
            backgroundColor: 'var(--color-navy-900, #0f172a)',
            borderBottom: '1px solid var(--color-navy-800, #1e293b)',
            padding: '6px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            position: 'sticky',
            top: '49px',
            zIndex: 99,
            overflowX: 'auto',
          }}
          aria-label="Curriculum Guide Pages"
        >
          <div
            style={{
              fontSize: '11px',
              color: 'var(--color-teal-400, #2dd4bf)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 'bold',
              paddingInlineEnd: '8px',
              borderInlineEnd: '1px solid var(--color-navy-700, #334155)',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{language === 'en' ? 'Curriculum Guide:' : 'دليل وافتتاحية المنهج:'}</span>
          </div>

          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {NAVIGATION_SECTIONS[1].pages.map((page) => {
              const isPageActive = currentView === page.id;
              const pageLabel =
                language === 'en' && page.labelEn ? page.labelEn : page.label;
              const pageBadge =
                language === 'en' && page.badgeEn ? page.badgeEn : page.badge;

              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelectFmPage(page)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-body)',
                    border: page.isPrint
                      ? '1px solid rgba(245, 158, 11, 0.4)'
                      : isPageActive
                      ? '1px solid var(--color-cobalt-400, #60a5fa)'
                      : '1px solid transparent',
                    borderRadius: 'var(--radius-xs, 4px)',
                    cursor: 'pointer',
                    backgroundColor: isPageActive
                      ? 'var(--color-cobalt-700, #1d4ed8)'
                      : page.isPrint
                      ? 'rgba(245, 158, 11, 0.12)'
                      : 'rgba(15, 23, 42, 0.4)',
                    color: isPageActive
                      ? '#ffffff'
                      : page.isPrint
                      ? 'var(--color-amber-300, #fcd34d)'
                      : '#cbd5e1',
                    fontWeight: isPageActive ? 'bold' : 'normal',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.12s ease',
                  }}
                >
                  {pageBadge && (
                    <span
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '9.5px',
                        backgroundColor: isPageActive ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.1)',
                        padding: '1px 5px',
                        borderRadius: '2px',
                      }}
                    >
                      {pageBadge}
                    </span>
                  )}
                  <span>{pageLabel}</span>
                  {page.isPrint && <Icon name="print" size={13} color="currentColor" />}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Main Content Area */}
      <main className="app-main" style={{ padding: 'var(--space-4) 0' }}>
        {renderActiveView()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
