import React, { Suspense, lazy } from 'react';
import { getToolBySlug } from '../data/tools';
import { ToolPageLayout } from '../layouts/ToolPageLayout';
import { NotFoundPage } from './NotFoundPage';

const TOOL_COMPONENTS: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  'study-timetable-maker': lazy(() =>
    import('../tools/StudyTimetableMaker').then((m) => ({ default: m.StudyTimetableMaker }))
  ),
  'study-planner': lazy(() =>
    import('../tools/StudyPlanner').then((m) => ({ default: m.StudyPlanner }))
  ),
  'revision-planner': lazy(() =>
    import('../tools/RevisionPlanner').then((m) => ({ default: m.RevisionPlanner }))
  ),
  'exam-preparation-tracker': lazy(() =>
    import('../tools/ExamPreparationTracker').then((m) => ({
      default: m.ExamPreparationTracker,
    }))
  ),
  'marks-percentage-calculator': lazy(() =>
    import('../tools/MarksPercentageCalculator').then((m) => ({
      default: m.MarksPercentageCalculator,
    }))
  ),
  'cgpa-calculator': lazy(() =>
    import('../tools/CgpaCalculator').then((m) => ({ default: m.CgpaCalculator }))
  ),
  'gpa-calculator': lazy(() =>
    import('../tools/GpaCalculator').then((m) => ({ default: m.GpaCalculator }))
  ),
  'grade-calculator': lazy(() =>
    import('../tools/GradeCalculator').then((m) => ({ default: m.GradeCalculator }))
  ),
  'attendance-calculator': lazy(() =>
    import('../tools/AttendanceCalculator').then((m) => ({
      default: m.AttendanceCalculator,
    }))
  ),
  'exam-countdown-calculator': lazy(() =>
    import('../tools/ExamCountdownCalculator').then((m) => ({
      default: m.ExamCountdownCalculator,
    }))
  ),
  'study-hours-calculator': lazy(() =>
    import('../tools/StudyHoursCalculator').then((m) => ({
      default: m.StudyHoursCalculator,
    }))
  ),
  'pomodoro-study-timer': lazy(() =>
    import('../tools/PomodoroStudyTimer').then((m) => ({ default: m.PomodoroStudyTimer }))
  ),
  'reading-time-calculator': lazy(() =>
    import('../tools/ReadingTimeCalculator').then((m) => ({
      default: m.ReadingTimeCalculator,
    }))
  ),
  'word-counter': lazy(() =>
    import('../tools/WordCounter').then((m) => ({ default: m.WordCounter }))
  ),
  'notes-organizer': lazy(() =>
    import('../tools/NotesOrganizer').then((m) => ({ default: m.NotesOrganizer }))
  ),
  'flashcard-maker': lazy(() =>
    import('../tools/FlashcardMaker').then((m) => ({ default: m.FlashcardMaker }))
  ),
  'quiz-generator': lazy(() =>
    import('../tools/QuizGenerator').then((m) => ({ default: m.QuizGenerator }))
  ),
  'mcq-test-maker': lazy(() =>
    import('../tools/McqTestMaker').then((m) => ({ default: m.McqTestMaker }))
  ),
  'daily-study-planner': lazy(() =>
    import('../tools/DailyStudyPlanner').then((m) => ({ default: m.DailyStudyPlanner }))
  ),
  'weekly-study-planner': lazy(() =>
    import('../tools/WeeklyStudyPlanner').then((m) => ({ default: m.WeeklyStudyPlanner }))
  ),
  'marks-calculator': lazy(() =>
    import('../tools/MarksCalculator').then((m) => ({ default: m.MarksCalculator }))
  ),
  'cgpa-to-percentage-converter': lazy(() =>
    import('../tools/CgpaToPercentageConverter').then((m) => ({
      default: m.CgpaToPercentageConverter,
    }))
  ),
  'percentage-to-cgpa-converter': lazy(() =>
    import('../tools/PercentageToCgpaConverter').then((m) => ({
      default: m.PercentageToCgpaConverter,
    }))
  ),
  'required-attendance-calculator': lazy(() =>
    import('../tools/RequiredAttendanceCalculator').then((m) => ({
      default: m.RequiredAttendanceCalculator,
    }))
  ),
  'study-goal-tracker': lazy(() =>
    import('../tools/StudyGoalTracker').then((m) => ({ default: m.StudyGoalTracker }))
  ),
  'scientific-calculator': lazy(() =>
    import('../tools/ScientificCalculator').then((m) => ({ default: m.ScientificCalculator }))
  ),
  'unit-converter': lazy(() =>
    import('../tools/UnitConverter').then((m) => ({ default: m.UnitConverter }))
  ),
  'physics-formula-calculator': lazy(() =>
    import('../tools/PhysicsFormulaCalculator').then((m) => ({
      default: m.PhysicsFormulaCalculator,
    }))
  ),
  'chemistry-solution-calculator': lazy(() =>
    import('../tools/ChemistrySolutionCalculator').then((m) => ({
      default: m.ChemistrySolutionCalculator,
    }))
  ),
  'punnett-square-calculator': lazy(() =>
    import('../tools/PunnettSquareCalculator').then((m) => ({
      default: m.PunnettSquareCalculator,
    }))
  ),
  'text-case-converter': lazy(() =>
    import('../tools/TextCaseConverter').then((m) => ({ default: m.TextCaseConverter }))
  ),
  'citation-formatter': lazy(() =>
    import('../tools/CitationFormatter').then((m) => ({ default: m.CitationFormatter }))
  ),
};

function ToolLoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-12 text-center"
    >
      <div className="w-8 h-8 border-2 border-[#4F46E5] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm font-semibold text-[#64748B] dark:text-indigo-200/75">
        Loading study tool...
      </p>
    </div>
  );
}

export function ToolDetailPage({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const ToolComponent = TOOL_COMPONENTS[slug];

  if (!tool || tool.status !== 'published' || !ToolComponent) {
    return <NotFoundPage />;
  }

  return (
    <ToolPageLayout tool={tool}>
      <Suspense fallback={<ToolLoadingState />}>
        <ToolComponent />
      </Suspense>
    </ToolPageLayout>
  );
}

