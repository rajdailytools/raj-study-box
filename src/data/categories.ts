export type CategorySlug =
  | 'study-planning'
  | 'exam-preparation'
  | 'grade-calculators'
  | 'notes-organization'
  | 'quiz-practice'
  | 'time-management';

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | 'CalendarDays'
    | 'Target'
    | 'Calculator'
    | 'BookOpen'
    | 'HelpCircle'
    | 'Clock';
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: 'study-planning',
    name: 'Study Planning Tools',
    shortName: 'Study Tools',
    description:
      'Build weekly timetables, set subject goals, and organize structured revision schedules.',
    iconName: 'CalendarDays',
  },
  {
    slug: 'exam-preparation',
    name: 'Exam Preparation Tools',
    shortName: 'Exam Tools',
    description:
      'Monitor syllabus completion percentages and count down to upcoming exam dates.',
    iconName: 'Target',
  },
  {
    slug: 'grade-calculators',
    name: 'Grade & Marks Calculators',
    shortName: 'Calculator Tools',
    description:
      'Calculate subject percentages, CGPA, weighted GPA, custom letter grades, and attendance targets.',
    iconName: 'Calculator',
  },
  {
    slug: 'notes-organization',
    name: 'Notes & Organization Tools',
    shortName: 'Notes Tools',
    description:
      'Organize subject notes, build flippable study flashcards, and analyze essay word counts.',
    iconName: 'BookOpen',
  },
  {
    slug: 'quiz-practice',
    name: 'Quiz & Practice Tools',
    shortName: 'Quiz Tools',
    description:
      'Create custom self-tests and timed multiple-choice exam sheets with instant scoring.',
    iconName: 'HelpCircle',
  },
  {
    slug: 'time-management',
    name: 'Time Management Tools',
    shortName: 'Time Tools',
    description:
      'Stay focused with a Pomodoro timer, measure net study hours, and estimate chapter reading times.',
    iconName: 'Clock',
  },
];

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.slug === slug);
}
