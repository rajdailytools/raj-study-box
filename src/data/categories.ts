export type CategorySlug =
  | 'mathematics-tools'
  | 'science-tools'
  | 'physics-tools'
  | 'chemistry-tools'
  | 'biology-tools'
  | 'english-learning-tools'
  | 'grammar-vocabulary-tools'
  | 'writing-reading-tools'
  | 'study-planning-tools'
  | 'exam-preparation-tools'
  | 'quiz-practice-tools'
  | 'notes-document-tools'
  | 'research-academic-tools'
  | 'student-productivity-tools'
  | 'language-learning-tools';

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  ringGradient: string;
  glowRgba: string;
  bgGradient: string;
  imagePath?: string;
  emblemType:
    | 'mathematics'
    | 'science'
    | 'physics'
    | 'chemistry'
    | 'biology'
    | 'english'
    | 'grammar'
    | 'writing'
    | 'planning'
    | 'exam'
    | 'quiz'
    | 'notes'
    | 'research'
    | 'productivity'
    | 'language';
  iconName:
    | 'Calculator'
    | 'FlaskConical'
    | 'Atom'
    | 'TestTube2'
    | 'Dna'
    | 'BookOpen'
    | 'SpellCheck'
    | 'FileText'
    | 'CalendarDays'
    | 'Target'
    | 'Trophy'
    | 'FolderOpen'
    | 'SearchCheck'
    | 'Clock'
    | 'Languages';
  seoTitle: string;
  metaDescription: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: 'mathematics-tools',
    name: 'Mathematics Tools',
    shortName: 'Mathematics',
    description:
      'Scientific calculator, marks percentage, weighted GPA, CGPA converters, and academic math calculators.',
    accentHex: '#3B82F6',
    ringGradient: 'from-[#38BDF8] via-[#2563EB] to-[#6366F1]',
    glowRgba: 'rgba(37, 99, 235, 0.58)',
    bgGradient: 'from-[#0F172A] via-[#1E3A8A] to-[#2563EB]',
    imagePath: '/src/assets/images/cat_mathematics_3d_1797750481903.jpg',
    emblemType: 'mathematics',
    iconName: 'Calculator',
    seoTitle: 'Mathematics Tools – Scientific & Grade Calculators | RajStudyBox',
    metaDescription:
      'Free online mathematics tools including scientific calculator, percentage, marks, GPA, and CGPA conversion calculators on RajStudyBox.',
  },
  {
    slug: 'science-tools',
    name: 'Science Tools',
    shortName: 'Science',
    description:
      'Scientific unit converters, scientific calculator, lab math formulas, and STEM study utilities.',
    accentHex: '#06B6D4',
    ringGradient: 'from-[#2DD4BF] via-[#06B6D4] to-[#0284C7]',
    glowRgba: 'rgba(6, 182, 212, 0.55)',
    bgGradient: 'from-[#042F2E] via-[#0E7490] to-[#06B6D4]',
    imagePath: '/src/assets/images/cat_science_3d_1797750480873.jpg',
    emblemType: 'science',
    iconName: 'FlaskConical',
    seoTitle: 'Science Tools – Unit Converter & Lab Calculators | RajStudyBox',
    metaDescription:
      'Explore free online science tools including multi-category unit converters, molarity calculators, and physics equation solvers.',
  },
  {
    slug: 'physics-tools',
    name: 'Physics Tools',
    shortName: 'Physics',
    description:
      'Compute kinematics, force, kinetic energy, Ohm’s law, wave speed, and SI scientific conversions.',
    accentHex: '#A855F7',
    ringGradient: 'from-[#F97316] via-[#A855F7] to-[#7C3AED]',
    glowRgba: 'rgba(168, 85, 247, 0.58)',
    bgGradient: 'from-[#2E1065] via-[#6D28D9] to-[#9A3412]',
    imagePath: '/src/assets/images/cat_physics_3d_1797750479929.jpg',
    emblemType: 'physics',
    iconName: 'Atom',
    seoTitle: 'Physics Tools – Formula & Unit Calculators | RajStudyBox',
    metaDescription:
      'Calculate Force, Velocity, Acceleration, Kinetic Energy, Ohm’s Law, and Wave Speed accurately with free Physics Tools.',
  },
  {
    slug: 'chemistry-tools',
    name: 'Chemistry Tools',
    shortName: 'Chemistry',
    description:
      'Solve molarity, dilution (C1V1 = C2V2), moles from mass, pH from [H+], and lab unit conversions.',
    accentHex: '#F97316',
    ringGradient: 'from-[#FACC15] via-[#F97316] to-[#EA580C]',
    glowRgba: 'rgba(249, 115, 22, 0.58)',
    bgGradient: 'from-[#1E1B4B] via-[#9A3412] to-[#EA580C]',
    imagePath: '/src/assets/images/cat_chemistry_3d_1797750483044.jpg',
    emblemType: 'chemistry',
    iconName: 'TestTube2',
    seoTitle: 'Chemistry Tools – Molarity, Dilution & pH Calculator | RajStudyBox',
    metaDescription:
      'Free Chemistry calculators for molarity, dilution, mole conversions, pH calculations, and scientific unit conversions.',
  },
  {
    slug: 'biology-tools',
    name: 'Biology Tools',
    shortName: 'Biology',
    description:
      'Interactive Punnett square genetics calculator, lab unit conversions, and recall decks for biology terms.',
    accentHex: '#10B981',
    ringGradient: 'from-[#4ADE80] via-[#10B981] to-[#059669]',
    glowRgba: 'rgba(16, 185, 129, 0.56)',
    bgGradient: 'from-[#064E3B] via-[#047857] to-[#10B981]',
    emblemType: 'biology',
    iconName: 'Dna',
    seoTitle: 'Biology Tools – Punnett Square & Genetics Calculator | RajStudyBox',
    metaDescription:
      'Calculate monohybrid Punnett squares, genotype and phenotype probabilities, and study biology terminology online.',
  },
  {
    slug: 'english-learning-tools',
    name: 'English Learning Tools',
    shortName: 'English Learning',
    description:
      'Word and character counters, reading time estimators, text case converters, and vocabulary flashcard decks.',
    accentHex: '#EC4899',
    ringGradient: 'from-[#F472B6] via-[#EC4899] to-[#BE185D]',
    glowRgba: 'rgba(236, 72, 153, 0.55)',
    bgGradient: 'from-[#500724] via-[#9D174D] to-[#DB2777]',
    emblemType: 'english',
    iconName: 'BookOpen',
    seoTitle: 'English Learning Tools – Reading, Writing & Vocabulary | RajStudyBox',
    metaDescription:
      'Improve English reading, writing speed, essay word counts, and vocabulary recall with free browser-based utilities.',
  },
  {
    slug: 'grammar-vocabulary-tools',
    name: 'Grammar & Vocabulary Tools',
    shortName: 'Grammar & Vocab',
    description:
      'Title case & text formatting utilities, word counters, and custom vocabulary flashcards for active recall.',
    accentHex: '#FACC15',
    ringGradient: 'from-[#FEF08A] via-[#FACC15] to-[#D97706]',
    glowRgba: 'rgba(250, 204, 21, 0.52)',
    bgGradient: 'from-[#422006] via-[#854D0E] to-[#CA8A04]',
    emblemType: 'grammar',
    iconName: 'SpellCheck',
    seoTitle: 'Grammar & Vocabulary Tools – Text Case & Word Utilities | RajStudyBox',
    metaDescription:
      'Format text cleanly, count words and sentences, and drill custom vocabulary flashcards locally on RajStudyBox.',
  },
  {
    slug: 'writing-reading-tools',
    name: 'Writing & Reading Tools',
    shortName: 'Writing & Reading',
    description:
      'Analyze essay word counts, estimate WPM reading and speech duration, format citations, and clean text casing.',
    accentHex: '#8B5CF6',
    ringGradient: 'from-[#C4B5FD] via-[#8B5CF6] to-[#6D28D9]',
    glowRgba: 'rgba(139, 92, 246, 0.56)',
    bgGradient: 'from-[#2E1065] via-[#5B21B6] to-[#7C3AED]',
    emblemType: 'writing',
    iconName: 'FileText',
    seoTitle: 'Writing & Reading Tools – Word Counter & Reading Time | RajStudyBox',
    metaDescription:
      'Count words, characters, sentences, reading time, and format essay citations cleanly with free writing utilities.',
  },
  {
    slug: 'study-planning-tools',
    name: 'Study Planning Tools',
    shortName: 'Study Planning',
    description:
      'Weekly timetable generators, daily & weekly study planners, revision schedulers, and homework checklists.',
    accentHex: '#2563EB',
    ringGradient: 'from-[#60A5FA] via-[#2563EB] to-[#4F46E5]',
    glowRgba: 'rgba(37, 99, 235, 0.58)',
    bgGradient: 'from-[#172554] via-[#1D4ED8] to-[#312E81]',
    imagePath: '/src/assets/images/cat_study_planning_3d_1797750480634.jpg',
    emblemType: 'planning',
    iconName: 'CalendarDays',
    seoTitle: 'Study Planning Tools – Timetables & Daily Planners | RajStudyBox',
    metaDescription:
      'Generate weekly timetables, daily study blocks, revision schedules, and goal plans free on RajStudyBox.',
  },
  {
    slug: 'exam-preparation-tools',
    name: 'Exam Preparation Tools',
    shortName: 'Exam Prep',
    description:
      'Live exam countdowns, syllabus completion trackers, negative marking calculators, and attendance planners.',
    accentHex: '#EA580C',
    ringGradient: 'from-[#FB923C] via-[#EA580C] to-[#DC2626]',
    glowRgba: 'rgba(234, 88, 12, 0.58)',
    bgGradient: 'from-[#431407] via-[#9A3412] to-[#B91C1C]',
    emblemType: 'exam',
    iconName: 'Target',
    seoTitle: 'Exam Preparation Tools – Countdowns, Marks & Trackers | RajStudyBox',
    metaDescription:
      'Prepare for exams with countdown timers, syllabus trackers, marks calculators, and CGPA/percentage converters.',
  },
  {
    slug: 'quiz-practice-tools',
    name: 'Quiz & Practice Tools',
    shortName: 'Quiz & Practice',
    description:
      'Interactive flashcard decks, custom MCQ quiz builders, and timed exam practice test generators.',
    accentHex: '#EAB308',
    ringGradient: 'from-[#FDE047] via-[#F59E0B] to-[#EA580C]',
    glowRgba: 'rgba(234, 179, 8, 0.56)',
    bgGradient: 'from-[#451A03] via-[#A16207] to-[#D97706]',
    emblemType: 'quiz',
    iconName: 'Trophy',
    seoTitle: 'Quiz & Practice Tools – Flashcards & Timed MCQ Tests | RajStudyBox',
    metaDescription:
      'Build interactive flashcards, self-check quizzes, and timed MCQ mock tests locally inside your browser.',
  },
  {
    slug: 'notes-document-tools',
    name: 'Notes & Document Tools',
    shortName: 'Notes & Docs',
    description:
      'Organize subject notes locally, clean text casing, format citations, and count assignment words or characters.',
    accentHex: '#06B6D4',
    ringGradient: 'from-[#67E8F9] via-[#06B6D4] to-[#2563EB]',
    glowRgba: 'rgba(6, 182, 212, 0.56)',
    bgGradient: 'from-[#083344] via-[#0E7490] to-[#1D4ED8]',
    emblemType: 'notes',
    iconName: 'FolderOpen',
    seoTitle: 'Notes & Document Tools – Notes Organizer & Text Tools | RajStudyBox',
    metaDescription:
      'Organize subject-based notes, export plain text files, and format academic drafts cleanly on RajStudyBox.',
  },
  {
    slug: 'research-academic-tools',
    name: 'Research & Academic Tools',
    shortName: 'Research & Academic',
    description:
      'Format APA, MLA, and Chicago citations, track weighted GPA/CGPA, convert units, and estimate paper reading time.',
    accentHex: '#6366F1',
    ringGradient: 'from-[#818CF8] via-[#4F46E5] to-[#312E81]',
    glowRgba: 'rgba(99, 102, 241, 0.58)',
    bgGradient: 'from-[#1E1B4B] via-[#3730A3] to-[#4F46E5]',
    emblemType: 'research',
    iconName: 'SearchCheck',
    seoTitle: 'Research & Academic Tools – Citation Formatter & GPA | RajStudyBox',
    metaDescription:
      'Generate APA 7, MLA 9, and Chicago citations, calculate cumulative GPA, and plan university attendance accurately.',
  },
  {
    slug: 'student-productivity-tools',
    name: 'Student Productivity Tools',
    shortName: 'Productivity',
    description:
      'Pomodoro focus timer, net study time calculator, goal milestone tracker, and attendance margin planners.',
    accentHex: '#22C55E',
    ringGradient: 'from-[#4ADE80] via-[#16A34A] to-[#06B6D4]',
    glowRgba: 'rgba(34, 197, 94, 0.55)',
    bgGradient: 'from-[#052E16] via-[#15803D] to-[#0E7490]',
    emblemType: 'productivity',
    iconName: 'Clock',
    seoTitle: 'Student Productivity Tools – Pomodoro & Goal Trackers | RajStudyBox',
    metaDescription:
      'Stay focused and organized with Pomodoro timers, study hours calculators, daily planners, and goal trackers.',
  },
  {
    slug: 'language-learning-tools',
    name: 'Language Learning Tools',
    shortName: 'Language Learning',
    description:
      'Vocabulary flashcards, reading pace timers, text case converters, and character counters for multilingual study.',
    accentHex: '#D946EF',
    ringGradient: 'from-[#F0ABFC] via-[#D946EF] to-[#9333EA]',
    glowRgba: 'rgba(217, 70, 239, 0.56)',
    bgGradient: 'from-[#4A044E] via-[#86198F] to-[#7E22CE]',
    emblemType: 'language',
    iconName: 'Languages',
    seoTitle: 'Language Learning Tools – Flashcards & Text Utilities | RajStudyBox',
    metaDescription:
      'Practice vocabulary decks, estimate reading speed, count characters, and convert text casing for language learning.',
  },
];

// Preserves legacy URLs cleanly without breaking old links or bookmarks
const LEGACY_CATEGORY_MAP: Record<string, CategorySlug> = {
  'study-planning': 'study-planning-tools',
  'exam-preparation': 'exam-preparation-tools',
  'marks-and-grades': 'mathematics-tools',
  attendance: 'student-productivity-tools',
  'time-management': 'student-productivity-tools',
  'academic-productivity': 'student-productivity-tools',
  'writing-utilities': 'writing-reading-tools',
  'learning-utilities': 'quiz-practice-tools',
  'university-tools': 'research-academic-tools',
  'school-tools': 'exam-preparation-tools',
  'grade-calculators': 'mathematics-tools',
  'notes-organization': 'notes-document-tools',
  'quiz-practice': 'quiz-practice-tools',
};

export function resolveCategorySlug(slug: string): CategorySlug | undefined {
  const clean = slug.replace(/\/+$/, '');
  const mapped = LEGACY_CATEGORY_MAP[clean] ?? clean;
  return TOOL_CATEGORIES.find((cat) => cat.slug === mapped)?.slug;
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  const resolved = resolveCategorySlug(slug);
  if (!resolved) return undefined;
  return TOOL_CATEGORIES.find((cat) => cat.slug === resolved);
}
