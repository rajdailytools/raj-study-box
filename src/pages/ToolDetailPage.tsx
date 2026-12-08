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
};

function ToolLoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-12 text-center"
    >
      <div className="w-8 h-8 border-2 border-[#0F766E] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm font-semibold text-[#64748B] dark:text-teal-200/75">
        Loading study tool...
      </p>
    </div>
  );
}

export function ToolDetailPage({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const ToolComponent = TOOL_COMPONENTS[slug];

  if (!tool || !ToolComponent) {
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
