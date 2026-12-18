export type CategorySlug =
  | 'study-planning'
  | 'exam-preparation'
  | 'marks-and-grades'
  | 'attendance'
  | 'time-management'
  | 'academic-productivity'
  | 'writing-utilities'
  | 'learning-utilities'
  | 'university-tools'
  | 'school-tools';

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | 'CalendarDays'
    | 'Target'
    | 'Calculator'
    | 'UserCheck'
    | 'Clock'
    | 'Sparkles'
    | 'FileText'
    | 'BookOpen'
    | 'GraduationCap'
    | 'School';
  seoTitle: string;
  metaDescription: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: 'study-planning',
    name: 'Study Planning',
    shortName: 'Study Planning',
    description:
      'Generate weekly timetables, daily study schedules, study plans, and revision timelines.',
    iconName: 'CalendarDays',
    seoTitle: 'Study Planning Tools – Timetables, Daily & Weekly Planners | RajStudyBox',
    metaDescription:
      'Free online study timetable generators, daily planners, weekly study planners, and revision schedules for students worldwide.',
  },
  {
    slug: 'exam-preparation',
    name: 'Exam Preparation',
    shortName: 'Exam Prep',
    description:
      'Count down to upcoming exam dates, monitor syllabus coverage, and organize exam drills.',
    iconName: 'Target',
    seoTitle: 'Exam Preparation Tools – Countdown, Syllabus & Test Makers | RajStudyBox',
    metaDescription:
      'Prepare smarter for exams with live exam countdowns, syllabus completion trackers, and MCQ self-test builders on RajStudyBox.',
  },
  {
    slug: 'marks-and-grades',
    name: 'Marks and Grades',
    shortName: 'Marks & Grades',
    description:
      'Calculate exam percentages, total marks, GPA, CGPA, custom grades, and CGPA-percentage conversions.',
    iconName: 'Calculator',
    seoTitle: 'Marks, Percentage, GPA & CGPA Calculators | RajStudyBox',
    metaDescription:
      'Calculate exam marks, percentages, GPA, CGPA, and institution-specific CGPA-to-percentage conversions accurately.',
  },
  {
    slug: 'attendance',
    name: 'Attendance',
    shortName: 'Attendance',
    description:
      'Check current attendance percentage and plan required classes to meet institutional minimums.',
    iconName: 'UserCheck',
    seoTitle: 'Attendance Calculators – Current % & Required Classes | RajStudyBox',
    metaDescription:
      'Calculate current class attendance percentage, safe bunk margins, and required upcoming attendance on RajStudyBox.',
  },
  {
    slug: 'time-management',
    name: 'Time Management',
    shortName: 'Time Tools',
    description:
      'Stay focused with Pomodoro study timers, net study hour calculators, and reading estimators.',
    iconName: 'Clock',
    seoTitle: 'Time Management Tools – Pomodoro Timer & Study Hours Calculator | RajStudyBox',
    metaDescription:
      'Manage focus intervals, calculate net daily and weekly study time, and estimate chapter reading times.',
  },
  {
    slug: 'academic-productivity',
    name: 'Academic Productivity',
    shortName: 'Productivity',
    description:
      'Track study goals, monitor progress milestones, and structure daily academic output.',
    iconName: 'Sparkles',
    seoTitle: 'Academic Productivity Tools – Goal Trackers & Planners | RajStudyBox',
    metaDescription:
      'Track study goals, organize tasks, and monitor measurable academic productivity milestones in your browser.',
  },
  {
    slug: 'writing-utilities',
    name: 'Writing Utilities',
    shortName: 'Writing Tools',
    description:
      'Count words, characters, sentences, and paragraphs, and estimate essay reading speeds.',
    iconName: 'FileText',
    seoTitle: 'Academic Writing Utilities – Word & Character Counter | RajStudyBox',
    metaDescription:
      'Check essay word counts, character totals, reading time, and organize subject notes cleanly online.',
  },
  {
    slug: 'learning-utilities',
    name: 'Learning Utilities',
    shortName: 'Learning Tools',
    description:
      'Create interactive flashcards, custom practice quizzes, and timed MCQ mock tests.',
    iconName: 'BookOpen',
    seoTitle: 'Learning Utilities – Flashcard, Quiz & MCQ Test Makers | RajStudyBox',
    metaDescription:
      'Build interactive flashcards, custom practice quizzes, and timed MCQ tests locally in your browser.',
  },
  {
    slug: 'university-tools',
    name: 'University Tools',
    shortName: 'University Tools',
    description:
      'Credit-weighted GPA, semester CGPA, CGPA converters, and lecture attendance planners.',
    iconName: 'GraduationCap',
    seoTitle: 'University Study Tools – GPA, CGPA & Attendance Calculators | RajStudyBox',
    metaDescription:
      'Essential calculators and planners for university and college students including GPA, CGPA, and required attendance tools.',
  },
  {
    slug: 'school-tools',
    name: 'School Tools',
    shortName: 'School Tools',
    description:
      'Report card percentage calculators, daily study timetables, word counters, and board exam countdowns.',
    iconName: 'School',
    seoTitle: 'School Study Tools – Percentage, Timetable & Study Planners | RajStudyBox',
    metaDescription:
      'Free school study tools for board exams, homework timetables, report card marks, and reading time estimates.',
  },
];

const LEGACY_CATEGORY_MAP: Record<string, CategorySlug> = {
  'grade-calculators': 'marks-and-grades',
  'notes-organization': 'writing-utilities',
  'quiz-practice': 'learning-utilities',
};

export function resolveCategorySlug(slug: string): CategorySlug | undefined {
  const mapped = LEGACY_CATEGORY_MAP[slug] ?? slug;
  return TOOL_CATEGORIES.find((cat) => cat.slug === mapped)?.slug;
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  const resolved = resolveCategorySlug(slug);
  if (!resolved) return undefined;
  return TOOL_CATEGORIES.find((cat) => cat.slug === resolved);
}
