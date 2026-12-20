import type { CategorySlug } from './categories';
import { COUNTRIES, type CountrySlug } from './countries';

export type ToolIconName =
  | 'CalendarRange'
  | 'ListChecks'
  | 'RotateCcw'
  | 'ClipboardCheck'
  | 'Percent'
  | 'GraduationCap'
  | 'Award'
  | 'FileSpreadsheet'
  | 'UserCheck'
  | 'Timer'
  | 'Clock3'
  | 'Hourglass'
  | 'BookOpenText'
  | 'FileText'
  | 'NotebookPen'
  | 'Layers'
  | 'CircleHelp'
  | 'CheckSquare'
  | 'ArrowLeftRight'
  | 'CalendarCheck'
  | 'CalendarDays'
  | 'TrendingUp'
  | 'Calculator'
  | 'Atom'
  | 'TestTube2'
  | 'Dna'
  | 'Type'
  | 'Quote'
  | 'Sigma';

export type ToolType =
  | 'calculator'
  | 'planner'
  | 'converter'
  | 'generator'
  | 'tracker'
  | 'productivity';

export type AcademicLevel =
  | 'school'
  | 'college'
  | 'university'
  | 'competitive-exams'
  | 'professional-learning';

export type ToolStatus = 'published' | 'draft';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface StudyToolMeta {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  category: CategorySlug;
  secondaryCategories?: CategorySlug[];
  countries: CountrySlug[];
  toolType: ToolType;
  academicLevels: AcademicLevel[];
  examTypes: string[];
  keywords: string[];
  icon: ToolIconName;
  featured?: boolean;
  popular?: boolean;
  recentlyAdded?: boolean;
  addedAt: string;
  status: ToolStatus;
  formulaNote?: string;
  importantNotes?: string[];
  guideUrl?: string;
  howToUse: string[];
  exampleTitle: string;
  exampleSummary: string;
  benefits: string[];
  faqs: ToolFAQ[];
  relatedSlugs: string[];
  privacyNote: string;
}

export const TOOL_TYPE_LABELS: Record<ToolType, string> = {
  calculator: 'Calculators',
  planner: 'Planners',
  converter: 'Converters',
  generator: 'Generators',
  tracker: 'Trackers',
  productivity: 'Productivity Tools',
};

export const ACADEMIC_LEVEL_LABELS: Record<AcademicLevel, string> = {
  school: 'School',
  college: 'College',
  university: 'University',
  'competitive-exams': 'Competitive Exams',
  'professional-learning': 'Professional Learning',
};

const ALL_COUNTRIES: CountrySlug[] = COUNTRIES.map((c) => c.slug);
const BASE_URL = 'https://rajstudybox.online';

export const STUDY_TOOLS: StudyToolMeta[] = [
  {
    slug: 'study-timetable-maker',
    name: 'Study Timetable Generator',
    shortDescription:
      'Generate and edit a structured weekly study timetable with custom subjects, time slots, print view, and CSV export.',
    longDescription:
      'Design or auto-generate a balanced weekly study timetable tailored to your school, college, or competitive exam routine. Add subjects manually or generate starter slots, edit weekdays and start/end times anytime, and print or export your schedule.',
    seoTitle: 'Study Timetable Generator – Free Weekly Schedule Builder | RajStudyBox',
    metaDescription:
      'Generate, customize, print, and export a weekly study timetable online for free. Organize subjects, weekdays, and daily study blocks on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/study-timetable-maker`,
    category: 'study-planning-tools',
    secondaryCategories: ['student-productivity-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'generator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Board Exams', 'Semester Finals', 'SAT / ACT', 'JEE / NEET', 'GCSE / A-Level'],
    keywords: ['timetable generator', 'study timetable maker', 'weekly schedule', 'study routine', 'print timetable'],
    icon: 'CalendarRange',
    featured: true,
    popular: true,
    addedAt: '2026-11-01',
    status: 'published',
    importantNotes: [
      'Schedules generated in this tool are planning aids and should be adjusted to your personal energy levels and school commitments.',
      'No automated timetable guarantees exam outcomes—consistent review and rest remain essential.',
    ],
    howToUse: [
      'Enter a subject name and optional topic or study focus.',
      'Choose the weekday along with the session start time and end time.',
      'Click Add Session to place the block onto your editable weekly grid.',
      'Edit or remove sessions anytime, then print or export the schedule as CSV or text.',
    ],
    exampleTitle: 'Example: Balanced Weekly Exam Timetable',
    exampleSummary:
      'Schedule Mathematics (Mon, Wed, Fri 06:30–08:00), Physics (Tue, Thu 17:00–18:30), and Chemistry Revision (Sat 10:00–12:00) to balance analytical and memorization subjects across the week.',
    benefits: [
      'Visualizes your Monday-to-Sunday study blocks clearly.',
      'Allows editing and reorganizing every generated or manual session.',
      'Supports clean print formatting and CSV/text export.',
      'Persists automatically inside browser localStorage.',
    ],
    faqs: [
      {
        question: 'Can I edit or remove a session after adding it?',
        answer:
          'Yes. Every session card includes quick Edit and Delete controls so you can adjust times, weekdays, or subjects anytime.',
      },
      {
        question: 'Will my timetable stay saved if I refresh the browser?',
        answer:
          'Yes. Sessions are stored locally in your browser via localStorage until you reset or clear browser storage.',
      },
      {
        question: 'Can I print my timetable for my study desk?',
        answer:
          'Yes. Click Print Timetable for a clean, distraction-free weekly layout.',
      },
    ],
    relatedSlugs: ['weekly-study-planner', 'daily-study-planner', 'study-hours-calculator'],
    privacyNote:
      'Your weekly timetable is saved strictly inside your local browser storage and never uploaded externally.',
  },
  {
    slug: 'daily-study-planner',
    name: 'Daily Study Planner',
    shortDescription:
      'Plan today’s study blocks, priorities, breaks, and subject tasks with editable time slots and completion tracking.',
    longDescription:
      'Structure a productive single-day study schedule with morning, afternoon, and evening focus blocks. Assign subjects, durations, and priority levels, check off finished tasks, and keep breaks clearly visible.',
    seoTitle: 'Daily Study Planner – Free Day Schedule & Task Organizer | RajStudyBox',
    metaDescription:
      'Create an editable daily study plan with time blocks, priorities, break reminders, and completion tracking free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/daily-study-planner`,
    category: 'study-planning-tools',
    secondaryCategories: ['student-productivity-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'planner',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Daily Homework', 'Test Prep', 'University Assignments', 'Competitive Prep'],
    keywords: ['daily study planner', 'day planner', 'daily schedule', 'study blocks', 'to-do planner'],
    icon: 'CalendarCheck',
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    importantNotes: [
      'Include short rest breaks between intensive blocks to prevent cognitive fatigue.',
      'Plans are fully editable and stored locally on your device.',
    ],
    howToUse: [
      'Choose your study block start time, duration in minutes, and subject or focus area.',
      'Enter the specific task you want to finish and select its priority.',
      'Click Add Daily Block to insert it chronologically into today’s plan.',
      'Check off completed blocks and review your planned vs. completed minutes.',
    ],
    exampleTitle: 'Example: 4-Hour Focused Exam Prep Day',
    exampleSummary:
      'Schedule 08:30–10:00 Mathematics Problem Set (High), 10:15–11:30 Biology Chapter Summary (Medium), and 16:00–17:15 Practice Quiz Review (High) for 3h 45m of planned study.',
    benefits: [
      'Automatically orders study blocks chronologically through your day.',
      'Tracks total planned minutes versus completed focus minutes.',
      'Supports editing, toggling completion, copying summary, and printing.',
      'Works offline once loaded using localStorage.',
    ],
    faqs: [
      {
        question: 'Can I edit or reschedule a block during the day?',
        answer:
          'Yes. Click Edit on any block to change its start time, duration, priority, or task description.',
      },
      {
        question: 'Does the Daily Study Planner reset automatically every midnight?',
        answer:
          'No, your plan stays saved until you clear completed items or reset the day so unfinished tasks are never lost unexpectedly.',
      },
    ],
    relatedSlugs: ['weekly-study-planner', 'pomodoro-study-timer', 'study-goal-tracker'],
    privacyNote:
      'All daily study blocks remain privately inside your browser storage.',
  },
  {
    slug: 'weekly-study-planner',
    name: 'Weekly Study Planner',
    shortDescription:
      'Allocate weekly study hours by subject from Monday to Sunday, edit tasks per day, and track weekly targets.',
    longDescription:
      'Map out your entire week across seven days with subject tags, target minutes, and checkable deliverables. See weekly hours per day and overall weekly completion progress in one clean grid.',
    seoTitle: 'Weekly Study Planner – 7-Day Subject & Hour Organizer | RajStudyBox',
    metaDescription:
      'Organize Monday-to-Sunday study tasks, target hours, and subject priorities with the free Weekly Study Planner on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/weekly-study-planner`,
    category: 'study-planning-tools',
    secondaryCategories: ['student-productivity-tools', 'research-academic-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'planner',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Weekly Coursework', 'Semester Modules', 'Entrance Prep'],
    keywords: ['weekly study planner', '7 day planner', 'weekly hours', 'subject planner'],
    icon: 'CalendarDays',
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    importantNotes: [
      'Weekly study plans are flexible guides—rebalance heavier days whenever coursework shifts.',
    ],
    howToUse: [
      'Pick a day of the week (Monday–Sunday) and enter your subject and planned task.',
      'Set the planned duration in minutes.',
      'Click Add Weekly Task to add it to that day’s column.',
      'Edit tasks, check off completed items, or export your weekly summary.',
    ],
    exampleTitle: 'Example: 18-Hour Balanced College Week',
    exampleSummary:
      'Assign 2.5 hours Monday–Friday across core lectures and 5.5 hours over the weekend for lab reports and revision, tracking completion day by day.',
    benefits: [
      'Displays total planned minutes and completion count for every weekday.',
      'Lets you edit tasks or move items between days quickly.',
      'Includes one-click copy and text export for offline printing.',
    ],
    faqs: [
      {
        question: 'How is the Weekly Study Planner different from the Study Timetable Generator?',
        answer:
          'The Timetable Generator focuses on exact start/end clock slots, whereas the Weekly Study Planner focuses on flexible task checklists and target durations per weekday.',
      },
      {
        question: 'Can I edit a task after adding it?',
        answer:
          'Yes. Every item can be edited, marked complete, or removed.',
      },
    ],
    relatedSlugs: ['study-timetable-maker', 'daily-study-planner', 'revision-planner'],
    privacyNote:
      'Your weekly plan is saved locally in your browser without external server uploads.',
  },
  {
    slug: 'study-hours-calculator',
    name: 'Study Time Calculator',
    shortDescription:
      'Calculate true net study time from start/end times and breaks, with daily and weekly focused hour totals.',
    longDescription:
      'Measure how many focused hours you actually study each day and week. Log sessions with start time, end time, subject, and break minutes to compute exact net study time, break ratios, and weekly totals.',
    seoTitle: 'Study Time Calculator – Net Daily & Weekly Study Hours | RajStudyBox',
    metaDescription:
      'Calculate actual net study time by subtracting breaks from start and end times, and track daily and weekly study hours on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/study-hours-calculator`,
    category: 'student-productivity-tools',
    secondaryCategories: ['study-planning-tools', 'mathematics-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Self-Study Tracking', 'Competitive Prep', 'Coursework Logging'],
    keywords: ['study time calculator', 'study hours calculator', 'net study hours', 'break deduction'],
    icon: 'Clock3',
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Net Study Time = (End Time − Start Time) − Break Minutes (supports overnight wrap past midnight).',
    howToUse: [
      'Select the weekday, enter a subject label, and set session start and end times.',
      'Enter break minutes taken during that session.',
      'Click Add Session to compute net focused duration automatically.',
      'Inspect your daily breakdown and weekly total hours.',
    ],
    exampleTitle: 'Example: Evening Deep Study Block',
    exampleSummary:
      'Studying from 18:00 to 21:30 (3h 30m gross) with 25 minutes of breaks yields 3h 05m of genuine net focused study time.',
    benefits: [
      'Separates gross desk time from genuine focused study hours.',
      'Handles overnight sessions crossing midnight cleanly.',
      'Aggregates daily totals plus overall weekly average.',
      'Saves logged sessions locally and supports CSV/text export.',
    ],
    faqs: [
      {
        question: 'What if my session starts at 22:30 and ends at 01:00?',
        answer:
          'When end time is earlier than start time, the calculator treats it as an overnight session ending the next morning (2h 30m gross).',
      },
      {
        question: 'What happens if break minutes exceed the session length?',
        answer:
          'Validation immediately alerts you so invalid negative durations are never added to totals.',
      },
    ],
    relatedSlugs: ['pomodoro-study-timer', 'study-timetable-maker', 'reading-time-calculator'],
    privacyNote:
      'Your logged study sessions remain locally inside browser storage.',
  },
  {
    slug: 'pomodoro-study-timer',
    name: 'Pomodoro Study Timer',
    shortDescription:
      'Boost concentration with customizable focus, short break, and long break intervals plus session tracking.',
    longDescription:
      'Maintain deep concentration without burnout using customizable Pomodoro focus intervals. Run 25-minute focus blocks followed by 5-minute short breaks and 15-minute long breaks, customize durations freely, track completed sessions, and toggle audio chimes.',
    seoTitle: 'Pomodoro Study Timer – Customizable 25/5 Focus Timer | RajStudyBox',
    metaDescription:
      'Stay focused with a free online Pomodoro study timer featuring editable focus and break intervals, session counter, and optional sound alert.',
    canonicalUrl: `${BASE_URL}/tools/pomodoro-study-timer`,
    category: 'student-productivity-tools',
    secondaryCategories: ['study-planning-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'productivity',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Deep Study', 'Exam Revision', 'Writing & Coding'],
    keywords: ['pomodoro timer', 'pomodoro study timer', 'focus timer', '25 minute timer'],
    icon: 'Hourglass',
    featured: true,
    popular: true,
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Choose Focus, Short Break, or Long Break mode (defaults: 25, 5, 15 minutes).',
      'Optionally adjust durations in Timer Settings or toggle the completion chime.',
      'Press Start to begin your focused interval, and Pause or Reset anytime.',
      'Track completed focus sessions automatically.',
    ],
    exampleTitle: 'Example: 4-Cycle Exam Prep Block',
    exampleSummary:
      'Complete four 25-minute focus blocks with 5-minute breaks, followed by a 15-minute long break for 100 minutes of structured focus.',
    benefits: [
      'Customizable focus, short break, and long break lengths (1–120 minutes).',
      'Built-in gentle Web Audio API chime with silent mute option.',
      'Updates browser tab title with live remaining time.',
      'Persists preferences and session counter locally.',
    ],
    faqs: [
      {
        question: 'Can I customize the 25-minute interval to 45 or 50 minutes?',
        answer:
          'Yes. Open Timer Settings below the timer to customize Focus, Short Break, and Long Break lengths.',
      },
      {
        question: 'Can I mute the alert chime in a quiet library?',
        answer:
          'Yes. Toggle Sound Alert off anytime for a completely silent visual countdown.',
      },
    ],
    relatedSlugs: ['study-hours-calculator', 'daily-study-planner', 'reading-time-calculator'],
    privacyNote:
      'Timer preferences and session counts are saved strictly inside your browser.',
  },
  {
    slug: 'exam-countdown-calculator',
    name: 'Exam Countdown Calculator',
    shortDescription:
      'Track live days, hours, minutes, and seconds remaining until multiple upcoming exam dates.',
    longDescription:
      'Stay aware of upcoming exam deadlines with live real-time countdown cards. Add multiple exams with dates, times, and optional notes, view live time remaining using your local device timezone, and prioritize soonest papers first.',
    seoTitle: 'Exam Countdown Calculator – Live Days & Hours Remaining | RajStudyBox',
    metaDescription:
      'Track exact days, hours, and minutes remaining until upcoming exams with multi-exam countdown cards on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/exam-countdown-calculator`,
    category: 'exam-preparation-tools',
    secondaryCategories: ['study-planning-tools', 'student-productivity-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Finals', 'Board Exams', 'SAT / ACT', 'JEE / NEET', 'GCSE / A-Level'],
    keywords: ['exam countdown', 'days until exam', 'exam date calculator', 'countdown timer'],
    icon: 'Timer',
    addedAt: '2026-11-01',
    status: 'published',
    importantNotes: [
      'Countdown calculations automatically use your selected date/time in your device’s current local time zone.',
    ],
    howToUse: [
      'Enter your exam title (for example, "Chemistry Paper 1").',
      'Select the exam date and start time.',
      'Click Add Exam Countdown to launch a live ticking card.',
      'Add additional exams to view all deadlines sorted chronologically.',
    ],
    exampleTitle: 'Example: Multi-Paper Final Week',
    exampleSummary:
      'Track Mathematics, Physics, and Computer Science start dates together so you always know how many days remain for each paper.',
    benefits: [
      'Live second-by-second countdown displaying days, hours, minutes, and seconds.',
      'Supports multiple exams sorted chronologically.',
      'Displays active local time zone clearly for transparent accuracy.',
    ],
    faqs: [
      {
        question: 'Which timezone does the Exam Countdown Calculator use?',
        answer:
          'It automatically uses your device’s current clock and timezone so your countdown matches your local exam schedule.',
      },
      {
        question: 'Can I track more than one exam at once?',
        answer:
          'Yes. Add as many exam papers as needed and they stay saved locally.',
      },
    ],
    relatedSlugs: ['exam-preparation-tracker', 'revision-planner', 'study-timetable-maker'],
    privacyNote:
      'Saved exam dates remain inside your browser local storage.',
  },
  {
    slug: 'marks-percentage-calculator',
    name: 'Exam Percentage Calculator',
    shortDescription:
      'Calculate overall exam percentage, total obtained marks, and subject-wise performance across multiple papers.',
    longDescription:
      'Compute exact exam percentages for one paper or an entire report card. Enter obtained marks and maximum marks for each subject, support varying maximum scores per paper, and view aggregate percentage, totals, and highest/lowest subjects instantly.',
    seoTitle: 'Exam Percentage Calculator – Subject-Wise & Total % | RajStudyBox',
    metaDescription:
      'Calculate exam percentage, total marks obtained, and subject-wise scores for school and university exams free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/marks-percentage-calculator`,
    category: 'mathematics-tools',
    secondaryCategories: ['exam-preparation-tools', 'research-academic-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Board Exams', 'Semester Results', 'Class Tests', 'Entrance Scores'],
    keywords: ['exam percentage calculator', 'marks percentage', 'percentage calculator', 'score percentage'],
    icon: 'Percent',
    featured: true,
    popular: true,
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Overall Percentage = (Σ Obtained Marks ÷ Σ Maximum Marks) × 100',
    howToUse: [
      'Enter each subject name (optional), marks obtained, and maximum marks.',
      'Click Add Subject to include every paper in your exam.',
      'Review instant totals, aggregate percentage, and subject-wise breakdowns.',
      'Copy or print your summary table.',
    ],
    exampleTitle: 'Example: 5-Subject Report Card',
    exampleSummary:
      'Scores of 92/100, 85/100, 88/100, 90/100, and 94/100 sum to 449 out of 500, giving an overall exam percentage of 89.80%.',
    benefits: [
      'Supports subjects with different maximum marks (50, 80, 100, etc.).',
      'Validates inputs so obtained marks cannot exceed maximum marks.',
      'Highlights highest and lowest scoring subjects.',
    ],
    faqs: [
      {
        question: 'Can I mix subjects with 100 max marks and 50 max marks?',
        answer:
          'Yes. Each row accepts its own maximum marks and aggregates totals accurately.',
      },
      {
        question: 'Are decimal marks supported?',
        answer:
          'Yes. Decimal scores such as 74.5 out of 80 are supported.',
      },
    ],
    relatedSlugs: ['marks-calculator', 'grade-calculator', 'percentage-to-cgpa-converter'],
    privacyNote:
      'All mark calculations happen strictly inside your browser.',
  },
  {
    slug: 'marks-calculator',
    name: 'Marks Calculator',
    shortDescription:
      'Calculate total exam marks, average score, internal + external weighting, or competitive negative-marking net score.',
    longDescription:
      'Analyze raw marks in two flexible modes: Weighted Assessment Mode (combine multiple exam components or assignments with custom weights and pass cutoffs) and Competitive Exam Negative Marking Mode (compute net score from correct, wrong, and unattempted questions).',
    seoTitle: 'Marks Calculator – Weighted Score & Negative Marking Tool | RajStudyBox',
    metaDescription:
      'Calculate total marks, weighted internal/external assessments, pass status, and negative marking exam scores accurately on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/marks-calculator`,
    category: 'mathematics-tools',
    secondaryCategories: ['exam-preparation-tools', 'research-academic-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Internal + External Finals', 'MCQ Competitive Exams', 'Coursework Grading'],
    keywords: ['marks calculator', 'negative marking calculator', 'weighted marks', 'exam score calculator'],
    icon: 'Calculator',
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    formulaNote:
      'Assessment Mode: Total = Σ Obtained ÷ Σ Max · Negative Marking Mode: Net Marks = (Correct × Marks/Q) − (Wrong × Penalty/Q)',
    howToUse: [
      'Choose Weighted / Subject Marks mode or Negative Marking MCQ mode.',
      'Enter obtained and maximum marks per assessment (or correct/wrong counts and marking scheme).',
      'Optionally adjust the passing percentage threshold.',
      'View total score, overall percentage, pass/fail status, and copyable breakdown.',
    ],
    exampleTitle: 'Example: Negative Marking Exam Score',
    exampleSummary:
      'With 65 correct (+4 each) and 12 wrong (−1 penalty), Net Marks = (65 × 4) − (12 × 1) = 260 − 12 = 248 out of 320.',
    benefits: [
      'Handles both coursework/final marks totals and negative-marking competitive tests.',
      'Supports custom positive marks and fractional penalties (such as −0.25, −0.33, −1).',
      'Includes passing threshold indicator with explicit text labels.',
    ],
    faqs: [
      {
        question: 'Can I use decimal negative marking like -0.25 or -0.33?',
        answer:
          'Yes. Negative penalty inputs support decimal values such as 0.25, 0.33, 0.5, or 1.',
      },
      {
        question: 'Can I customize the passing mark threshold?',
        answer:
          'Yes. Set any pass percentage threshold (for example 33%, 40%, or 50%) to match your institution.',
      },
    ],
    relatedSlugs: ['marks-percentage-calculator', 'grade-calculator', 'gpa-calculator'],
    privacyNote:
      'All exam marks and scores stay locally inside your browser.',
  },
  {
    slug: 'grade-calculator',
    name: 'Grade Calculator',
    shortDescription:
      'Convert marks to letter grades or degree classifications using country presets and customizable grade thresholds.',
    longDescription:
      'Convert raw exam scores into letter grades, divisions, or degree classifications. Select country-specific presets (India, USA, UK Honours, Canada, Australia, Germany, France, UAE, Singapore, Japan) or customize every grade tier manually to match your institution.',
    seoTitle: 'Grade Calculator – International & Custom Grade Scales | RajStudyBox',
    metaDescription:
      'Calculate percentage and letter grade or classification using country presets and editable grade boundaries on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/grade-calculator`,
    category: 'mathematics-tools',
    secondaryCategories: ['exam-preparation-tools', 'research-academic-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university'],
    examTypes: ['School Report Cards', 'UK Honours', 'University Modules', 'US/Canada Letter Grades'],
    keywords: ['grade calculator', 'letter grade', 'uk honours classification', 'custom grade scale'],
    icon: 'FileSpreadsheet',
    addedAt: '2026-11-01',
    status: 'published',
    importantNotes: [
      'Institutions within the same country often use different cutoffs; always verify and edit thresholds to match your official syllabus.',
    ],
    howToUse: [
      'Enter your obtained marks and maximum possible marks.',
      'Select a country/scale preset or customize each grade label and minimum percentage.',
      'Add or delete custom grade tiers if needed.',
      'View your matched grade, exact percentage, and marks needed for the next tier.',
    ],
    exampleTitle: 'Example: UK Honours or US Letter Grade Check',
    exampleSummary:
      'Scoring 68 out of 100 maps to 2:1 (Upper Second Class Honours) in the UK preset and shows +2.00 marks needed to cross the 70% First Class threshold.',
    benefits: [
      'Includes presets for all 10 supported countries plus full manual editing.',
      'Calculates exact marks needed to reach the next higher grade tier.',
      'Saves custom scales locally in your browser.',
    ],
    faqs: [
      {
        question: 'Can I customize the preset grade cutoffs?',
        answer:
          'Yes. After loading any country preset, you can edit, add, or remove any grade threshold.',
      },
      {
        question: 'Does it support percentage marks out of 50, 80, or 200?',
        answer:
          'Yes. Enter any positive maximum mark and percentages adjust automatically.',
      },
    ],
    relatedSlugs: ['marks-percentage-calculator', 'gpa-calculator', 'cgpa-to-percentage-converter'],
    privacyNote:
      'Marks and custom grade scales are processed locally in your browser.',
  },
  {
    slug: 'cgpa-to-percentage-converter',
    name: 'CGPA to Percentage Converter',
    shortDescription:
      'Convert CGPA to percentage using country presets or your institution’s exact multiplier and offset formula.',
    longDescription:
      'Convert Cumulative Grade Point Average (CGPA) to percentage transparently without guessing a single universal formula. Supports 10.0, 4.0, 5.0, 7.0, and 20.0 scales along with country/university formula presets (such as ×9.5, ×10, offset formulas) and custom formula entry.',
    seoTitle: 'CGPA to Percentage Converter – Custom & Country Formulas | RajStudyBox',
    metaDescription:
      'Convert 10.0, 4.0, 5.0, or 7.0 CGPA to percentage using your university’s official multiplier or custom formula on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/cgpa-to-percentage-converter`,
    category: 'mathematics-tools',
    secondaryCategories: ['research-academic-tools', 'exam-preparation-tools'],
    countries: ['india', 'usa', 'canada', 'australia', 'singapore', 'uae', 'japan', 'france', 'uk', 'germany'],
    toolType: 'converter',
    academicLevels: ['college', 'university', 'school', 'competitive-exams'],
    examTypes: ['University Transcripts', 'Job & Scholarship Applications', 'CBSE / Engineering Admissions'],
    keywords: ['cgpa to percentage', 'cgpa converter', '10 point cgpa to percentage', '4.0 gpa to percentage'],
    icon: 'ArrowLeftRight',
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    formulaNote: 'Percentage = (CGPA × Multiplier) + Offset (using your institution’s official rule)',
    importantNotes: [
      'No single universal formula converts CGPA to percentage across all universities or countries.',
      'Check your registrar or board transcript guideline before applying ×9.5, ×10, or an offset rule.',
    ],
    howToUse: [
      'Select your CGPA scale maximum (10.0, 4.0, 5.0, 7.0, or custom).',
      'Pick a preset formula matching your country/board or customize the Multiplier and Offset.',
      'Enter your CGPA score.',
      'Review the converted percentage, formula step-by-step, and quick reference table.',
    ],
    exampleTitle: 'Example: 8.6 CGPA on 10-Point Scale',
    exampleSummary:
      'Under a 9.5× rule (CBSE), 8.6 × 9.5 = 81.70%. Under a 10× direct rule, 8.6 × 10 = 86.00%. Both are shown transparently based on the rule you choose.',
    benefits: [
      'Never forces a hidden or one-size-fits-all conversion formula.',
      'Supports custom multipliers and offset formulas (e.g. (CGPA − 0.75) × 10).',
      'Generates a reference table for nearby CGPA values and supports one-click copy.',
    ],
    faqs: [
      {
        question: 'Why are there multiple CGPA-to-percentage formulas?',
        answer:
          'Universities and examination boards define their own conversion standards. Some use ×9.5, others use ×10, and some subtract an offset such as 0.75 before multiplying.',
      },
      {
        question: 'Can I convert a 4.0 or 7.0 GPA to percentage?',
        answer:
          'Yes. Switch the maximum scale to 4.0, 5.0, 7.0, or enter a custom scale and multiplier.',
      },
    ],
    relatedSlugs: ['percentage-to-cgpa-converter', 'cgpa-calculator', 'gpa-calculator'],
    privacyNote:
      'Your academic grades stay completely local inside your browser.',
  },
  {
    slug: 'percentage-to-cgpa-converter',
    name: 'Percentage to CGPA Converter',
    shortDescription:
      'Convert exam percentage to CGPA across 10.0, 4.0, 5.0, or 7.0 scales with configurable divisor and offset.',
    longDescription:
      'Convert your percentage marks into an estimated CGPA across 10-point, 4-point, 5-point, or 7-point grading scales. Choose common institutional presets or configure your university’s exact divisor and offset formula.',
    seoTitle: 'Percentage to CGPA Converter – 10.0, 4.0, 5.0 & 7.0 Scales | RajStudyBox',
    metaDescription:
      'Convert percentage to CGPA on 10-point, 4-point, 5-point, or 7-point scales using configurable institutional formulas on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/percentage-to-cgpa-converter`,
    category: 'mathematics-tools',
    secondaryCategories: ['research-academic-tools', 'exam-preparation-tools'],
    countries: ['india', 'usa', 'canada', 'australia', 'singapore', 'uae', 'japan', 'uk', 'france', 'germany'],
    toolType: 'converter',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['University Applications', 'Scholarship Forms', 'Transcript Estimates'],
    keywords: ['percentage to cgpa', 'percent to cgpa', 'percentage to gpa', '10 point scale'],
    icon: 'TrendingUp',
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    formulaNote: 'CGPA = (Percentage ÷ Divisor) + Offset, capped at your selected scale maximum.',
    importantNotes: [
      'Universities determine official CGPA from individual course credits and grade points—use this converter as an estimate aligned with your institution’s stated divisor.',
    ],
    howToUse: [
      'Select the target CGPA scale (10.0, 4.0, 5.0, 7.0, or custom).',
      'Choose a divisor preset (such as ÷ 9.5, ÷ 10, or ÷ 25) or enter your custom divisor/offset.',
      'Enter your percentage (0–100%).',
      'View the calculated CGPA, formula breakdown, and copyable summary.',
    ],
    exampleTitle: 'Example: Converting 85.5% to 10-Point CGPA',
    exampleSummary:
      'Dividing 85.5% by 9.5 yields 9.00 CGPA; dividing by 10 yields 8.55 CGPA. Choose whichever rule matches your target institution.',
    benefits: [
      'Supports 10.0, 4.0, 5.0, 7.0, and custom CGPA scales.',
      'Shows the exact mathematical step applied.',
      'Prevents misleading universal conversion assumptions.',
    ],
    faqs: [
      {
        question: 'Can percentage alone guarantee an exact university transcript CGPA?',
        answer:
          'No. Official transcript CGPA depends on course-by-course credit weights and grade bands. This tool applies the exact divisor/offset formula you select.',
      },
      {
        question: 'Which divisor should I use for a 4.0 scale?',
        answer:
          'A proportional 4.0 reference uses ÷ 25 (since 100 ÷ 25 = 4.0), though foreign admissions offices often evaluate course grades directly.',
      },
    ],
    relatedSlugs: ['cgpa-to-percentage-converter', 'cgpa-calculator', 'gpa-calculator'],
    privacyNote:
      'Calculations run strictly inside your local browser.',
  },
  {
    slug: 'gpa-calculator',
    name: 'GPA Calculator',
    shortDescription:
      'Calculate weighted semester GPA from course credits and grade points with country presets for 4.0, 4.3, 5.0, 7.0, 10.0, and 20-point scales.',
    longDescription:
      'Determine your exact weighted Grade Point Average (GPA) across enrolled courses. Includes country presets (US 4.0, Canada 4.3, India 10.0, Australia 7.0, Singapore 5.0, Germany 1.0–5.0, France 0–20) or custom maximum scales with live quality-point breakdowns.',
    seoTitle: 'GPA Calculator – International Weighted GPA & Credit Tool | RajStudyBox',
    metaDescription:
      'Calculate weighted GPA from course credits and grades across 4.0, 4.3, 5.0, 7.0, 10.0, Germany 1–5, and France 0–20 scales on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/gpa-calculator`,
    category: 'research-academic-tools',
    secondaryCategories: ['mathematics-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['college', 'university', 'school'],
    examTypes: ['University Semesters', 'College Transcripts', 'ECTS Credits'],
    keywords: ['gpa calculator', 'weighted gpa', '4.0 gpa', '7.0 gpa', '5.0 cap', 'grade points'],
    icon: 'Award',
    featured: true,
    popular: true,
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Weighted GPA = Σ (Course Credits × Grade Points) ÷ Σ Course Credits',
    howToUse: [
      'Select a country/scale preset (or switch to a custom maximum scale).',
      'Enter each course name, credit hours, and grade points (or use Quick Letter select).',
      'Add or remove courses to match your term load.',
      'View weighted GPA, total credits, and quality points instantly.',
    ],
    exampleTitle: 'Example: 4-Course University Semester (4.0 Scale)',
    exampleSummary:
      'Calculus (4 cr × 3.7), Data Structures (4 cr × 4.0), World History (3 cr × 3.3), Writing (3 cr × 3.7) = 51.8 quality points ÷ 14 credits = 3.70 GPA.',
    benefits: [
      'Supports 10 international grading scales plus custom maximum scale.',
      'Displays quality points per course for transparent verification.',
      'Supports decimal credit hours (e.g. 1.5, 3.5, or ECTS credits).',
    ],
    faqs: [
      {
        question: 'Does this support Germany’s 1.0–5.0 scale or Australia’s 7.0 scale?',
        answer:
          'Yes. Choose any country preset at the top to switch quick letter presets and maximum scale validation automatically.',
      },
      {
        question: 'How is weighted GPA calculated?',
        answer:
          'Multiply each course’s credits by its grade points, sum those quality points, and divide by total credits.',
      },
    ],
    relatedSlugs: ['cgpa-calculator', 'cgpa-to-percentage-converter', 'grade-calculator'],
    privacyNote:
      'Course details and grade points remain private inside your browser.',
  },
  {
    slug: 'attendance-calculator',
    name: 'Attendance Calculator',
    shortDescription:
      'Check your current attendance percentage and see how many consecutive classes you must attend or can safely miss.',
    longDescription:
      'Avoid attendance shortages before exams. Enter total classes conducted, classes attended, and your institution’s target percentage (such as 75%, 80%, or 85%) to see current standing, missed classes, and exact consecutive classes needed or safe margin.',
    seoTitle: 'Attendance Calculator – Current % & Classes Needed | RajStudyBox',
    metaDescription:
      'Calculate current class attendance percentage, missed classes, and exact classes needed to hit 75%, 80%, or any custom attendance goal.',
    canonicalUrl: `${BASE_URL}/tools/attendance-calculator`,
    category: 'student-productivity-tools',
    secondaryCategories: ['research-academic-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university'],
    examTypes: ['Semester Attendance Eligibility', 'College Thresholds'],
    keywords: ['attendance calculator', '75 percent attendance', 'classes needed', 'attendance percentage'],
    icon: 'UserCheck',
    featured: true,
    popular: true,
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Classes Needed (x): smallest integer x such that (Attended + x) ÷ (Total + x) ≥ Target%',
    importantNotes: [
      'Assumes each upcoming session carries equal attendance weight and that future classes are attended consecutively without excused absences.',
    ],
    howToUse: [
      'Enter total classes conducted so far.',
      'Enter total classes you have attended.',
      'Choose or enter your minimum required attendance percentage (e.g. 75% or 80%).',
      'Inspect your current percentage, missed count, and consecutive recovery or buffer count.',
    ],
    exampleTitle: 'Example: Reaching a 75% Requirement',
    exampleSummary:
      'Attending 28 out of 40 classes equals 70.00%. Attending the next 8 consecutive classes raises your record to 36/48 = 75.00%.',
    benefits: [
      'Explains input assumptions clearly so results are never misunderstood.',
      'Shows both recovery count (if below target) and safe margin (if above target).',
      'Quick target presets (65%, 75%, 80%, 85%, 90%) plus custom input.',
    ],
    faqs: [
      {
        question: 'What assumptions does the recovery count make?',
        answer:
          'It assumes all classes have equal weight and calculates the smallest whole number of consecutive future classes you must attend without missing any.',
      },
      {
        question: 'What if I want to plan across a known number of remaining semester classes?',
        answer:
          'Use the Required Attendance Calculator to factor in the exact total remaining classes left in your term.',
      },
    ],
    relatedSlugs: ['required-attendance-calculator', 'study-timetable-maker', 'marks-percentage-calculator'],
    privacyNote:
      'Attendance figures remain strictly in your local browser session.',
  },
  {
    slug: 'required-attendance-calculator',
    name: 'Required Attendance Calculator',
    shortDescription:
      'Calculate how many of your remaining semester classes you must attend to achieve your target attendance percentage.',
    longDescription:
      'Plan the rest of your semester realistically. Enter classes held so far, classes attended, how many scheduled classes remain in the term, and your target attendance percentage to see exact required classes, allowable absences, and feasibility.',
    seoTitle: 'Required Attendance Calculator – Remaining Classes Planner | RajStudyBox',
    metaDescription:
      'Find out how many remaining classes you must attend in a semester to meet 75%, 80%, or custom attendance rules on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/required-attendance-calculator`,
    category: 'student-productivity-tools',
    secondaryCategories: ['research-academic-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university'],
    examTypes: ['Term End Eligibility', 'University Attendance Rules'],
    keywords: ['required attendance calculator', 'remaining classes', 'semester attendance', 'minimum attendance'],
    icon: 'CalendarCheck',
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    formulaNote:
      'Required Future Attendance = ceil((Target% × (TotalHeld + Remaining)) − Attended)',
    importantNotes: [
      'Assumes all scheduled remaining classes actually take place and carry equal weight; check your institution’s policy on medical or duty leave.',
    ],
    howToUse: [
      'Enter classes conducted so far and classes you attended.',
      'Enter the number of remaining scheduled classes left in the semester or month.',
      'Set your minimum target attendance percentage (e.g., 75% or 80%).',
      'See whether the target is achievable, how many remaining classes you must attend, and maximum allowable absences.',
    ],
    exampleTitle: 'Example: 20 Classes Remaining in Semester',
    exampleSummary:
      'With 28 attended out of 40 held and 20 remaining classes (60 total), hitting 75% requires 45 total attendances, meaning you must attend 17 of the next 20 classes (at most 3 absences allowed).',
    benefits: [
      'Immediately alerts if a target is mathematically unreachable within remaining classes and shows maximum possible final %.',
      'Displays exact number of remaining classes you can miss vs. must attend.',
      'Explains every input assumption transparently.',
    ],
    faqs: [
      {
        question: 'What if the target attendance cannot be reached even if I attend 100% of remaining classes?',
        answer:
          'The calculator warns you clearly and shows the highest final percentage achievable if you attend every remaining class.',
      },
      {
        question: 'Does this include medical leave adjustments?',
        answer:
          'No—it calculates purely based on attended, held, and remaining regular classes. Check your registrar for approved medical exemptions.',
      },
    ],
    relatedSlugs: ['attendance-calculator', 'exam-countdown-calculator', 'study-goal-tracker'],
    privacyNote:
      'All calculations stay inside your local browser with zero tracking.',
  },
  {
    slug: 'reading-time-calculator',
    name: 'Reading Time Calculator',
    shortDescription:
      'Estimate how long it takes to read essays, chapters, or study notes with adjustable WPM reading speeds.',
    longDescription:
      'Estimate study and presentation durations before diving into chapters, papers, or notes. Paste text, select a reading speed preset or custom WPM slider, and view word count, silent reading duration, and speaking duration immediately.',
    seoTitle: 'Reading Time Calculator – Estimate Study & Speech Duration | RajStudyBox',
    metaDescription:
      'Paste text to count words and estimate silent study reading time and aloud speaking duration with custom WPM speeds on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/reading-time-calculator`,
    category: 'writing-reading-tools',
    secondaryCategories: ['english-learning-tools', 'language-learning-tools', 'student-productivity-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Essay Reading', 'Presentations', 'Textbook Chapters'],
    keywords: ['reading time calculator', 'wpm calculator', 'study reading time', 'speech time'],
    icon: 'BookOpenText',
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Reading Minutes = Total Words ÷ Words Per Minute (WPM)',
    howToUse: [
      'Paste or type your chapter excerpt, essay, or notes.',
      'Pick a reading pace preset (Careful Study 130 WPM, Average 200 WPM, Fast 260 WPM) or adjust the WPM slider.',
      'View word count, reading duration, and speaking duration.',
    ],
    exampleTitle: 'Example: 2,400-Word Chapter Estimate',
    exampleSummary:
      'At careful textbook speed (150 WPM), 2,400 words take ~16 minutes; at average speed (200 WPM), 12 minutes.',
    benefits: [
      'Adjustable WPM speed slider fits technical textbooks or light prose.',
      'Estimates both silent reading and oral presentation duration.',
      'Runs locally with no text limits.',
    ],
    faqs: [
      {
        question: 'What reading speed should I use for dense textbooks?',
        answer:
          'Careful textbook reading with comprehension or note-taking is typically 120–160 WPM.',
      },
      {
        question: 'Is my pasted text sent to any server?',
        answer:
          'No. Everything runs locally in your browser.',
      },
    ],
    relatedSlugs: ['word-counter', 'pomodoro-study-timer', 'study-hours-calculator'],
    privacyNote:
      'Text entered here never leaves your browser.',
  },
  {
    slug: 'word-counter',
    name: 'Word and Character Counter',
    shortDescription:
      'Count words, characters (with/without spaces), sentences, paragraphs, and reading time instantly for essays.',
    longDescription:
      'Check essay and assignment word limits quickly in a distraction-free editor. Measure live word counts, characters with and without spaces, sentences, paragraphs, target word progress, and estimated reading time.',
    seoTitle: 'Word and Character Counter – Essay & Assignment Tool | RajStudyBox',
    metaDescription:
      'Count words, characters with and without spaces, sentences, paragraphs, and reading time instantly for essays on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/word-counter`,
    category: 'writing-reading-tools',
    secondaryCategories: ['english-learning-tools', 'grammar-vocabulary-tools', 'notes-document-tools', 'language-learning-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'productivity',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Essays', 'SOPs & Applications', 'Research Papers', 'Writing Tasks'],
    keywords: ['word and character counter', 'word counter', 'character count', 'essay word count'],
    icon: 'FileText',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Type or paste your essay, personal statement, or assignment.',
      'Inspect live counts for words, characters, sentences, and paragraphs.',
      'Optionally set a target word count limit to monitor progress.',
      'Copy or download your text as a .txt file.',
    ],
    exampleTitle: 'Example: 500-Word Application Essay Check',
    exampleSummary:
      'Set a 500-word target while drafting to confirm you stay right within word limits and balanced paragraphs.',
    benefits: [
      'Tracks characters both including and excluding spaces.',
      'Includes target word limit progress indicator.',
      'Instant copy and .txt export.',
    ],
    faqs: [
      {
        question: 'Does it count characters without spaces?',
        answer:
          'Yes. Both total characters and characters excluding spaces are shown clearly.',
      },
      {
        question: 'Is my writing stored externally?',
        answer:
          'No. All text analysis executes locally inside your browser.',
      },
    ],
    relatedSlugs: ['reading-time-calculator', 'notes-organizer', 'study-goal-tracker'],
    privacyNote:
      'Your essays and drafts remain completely private inside your browser.',
  },
  {
    slug: 'study-goal-tracker',
    name: 'Study Goal Tracker',
    shortDescription:
      'Set subject milestones, update measurable progress percentages, track target hours or chapters, and celebrate completions.',
    longDescription:
      'Turn long-term academic targets into measurable milestones. Create study goals with subjects, target units (chapters, hours, or practice sets), and deadlines, update completed units with interactive +1 / slider controls, and monitor overall mastery.',
    seoTitle: 'Study Goal Tracker – Measurable Academic Milestones | RajStudyBox',
    metaDescription:
      'Set study goals, update completed chapters or hours with live progress bars, and track academic milestones locally on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/study-goal-tracker`,
    category: 'student-productivity-tools',
    secondaryCategories: ['study-planning-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'tracker',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Term Goals', 'Entrance Syllabus', 'Course Milestones'],
    keywords: ['study goal tracker', 'goal tracker', 'study progress', 'milestone tracker'],
    icon: 'TrendingUp',
    recentlyAdded: true,
    addedAt: '2026-12-18',
    status: 'published',
    importantNotes: [
      'Break large goals into smaller measurable units (e.g., 10 chapters or 20 problem sets) for steady progress tracking.',
    ],
    howToUse: [
      'Enter your goal title, subject, target number of units (e.g. 12 chapters or 15 hours), and unit label.',
      'Optionally set a target completion date.',
      'Use + / − buttons or the progress slider as you finish each unit.',
      'Filter by status and export your progress summary anytime.',
    ],
    exampleTitle: 'Example: Organic Chemistry 12-Chapter Mastery Goal',
    exampleSummary:
      'Set target = 12 Chapters. Increment progress after each chapter to track 6/12 (50%) and 12/12 (100% Completed) clearly.',
    benefits: [
      'Interactive incremental progress updates (+1, −1, or direct slider).',
      'Supports chapters, hours, mock tests, or custom units.',
      'Automatically saves progress locally in browser storage.',
    ],
    faqs: [
      {
        question: 'Can I edit or update progress on existing study goals?',
        answer:
          'Yes. Every goal card has live −1 / +1 buttons and a progress slider so you can update completed units anytime.',
      },
      {
        question: 'Where is my goal progress saved?',
        answer:
          'All goals and progress counts are saved locally inside your browser via localStorage.',
      },
    ],
    relatedSlugs: ['study-planner', 'exam-preparation-tracker', 'weekly-study-planner'],
    privacyNote:
      'All study goals and progress metrics remain strictly on your device.',
  },
  {
    slug: 'revision-planner',
    name: 'Revision Schedule Planner',
    shortDescription:
      'Schedule chapter revisions by date, edit review dates, track completed rounds, and stay ahead of upcoming sessions.',
    longDescription:
      'Build reliable memory retention by scheduling structured chapter revisions before exams. Add subjects, chapters, and target revision dates, edit schedules anytime, mark completed rounds, and reschedule follow-up passes in one click.',
    seoTitle: 'Revision Schedule Planner – Chapter Review & Recall Scheduler | RajStudyBox',
    metaDescription:
      'Schedule and edit chapter-by-chapter revision dates, track completed review rounds, and view today’s revision tasks free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/revision-planner`,
    category: 'study-planning-tools',
    secondaryCategories: ['exam-preparation-tools', 'quiz-practice-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'planner',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Board Exams', 'Finals', 'Medical / Law / Engineering Entrance'],
    keywords: ['revision schedule planner', 'revision planner', 'spaced repetition', 'chapter review'],
    icon: 'RotateCcw',
    addedAt: '2026-11-01',
    status: 'published',
    importantNotes: [
      'Spaced revision helps strengthen recall, though exam performance also depends on active problem practice and adequate rest.',
    ],
    howToUse: [
      'Enter the subject name and chapter or topic title.',
      'Choose the planned revision date and add it to your schedule.',
      'Mark completed revisions to increment round counts or reschedule +3 / +7 days.',
      'Edit or export your revision schedule whenever needed.',
    ],
    exampleTitle: 'Example: Three-Pass Biology Revision Schedule',
    exampleSummary:
      'Schedule "Cell Cycle & Mitosis" on Day 1, Day 4, and Day 10 before finals to review systematically without cramming.',
    benefits: [
      'Separates overdue, today, and upcoming revision tasks clearly.',
      'One-click +3 Days and +7 Days follow-up rescheduling.',
      'Saves automatically in browser storage with text export.',
    ],
    faqs: [
      {
        question: 'Can I reschedule a revision round easily?',
        answer:
          'Yes. Use the +3 Days or +7 Days quick reschedule actions on any chapter.',
      },
      {
        question: 'Is my revision data private?',
        answer:
          'Yes. Everything stays inside your browser localStorage.',
      },
    ],
    relatedSlugs: ['exam-preparation-tracker', 'flashcard-maker', 'weekly-study-planner'],
    privacyNote:
      'Revision chapters and dates stay strictly inside your browser.',
  },
  // Preserved existing working tools (never deleted!)
  {
    slug: 'study-planner',
    name: 'Study Planner',
    shortDescription:
      'Organize coursework tasks by subject, deadline, and priority with instant checklist filtering.',
    longDescription:
      'Keep track of homework, assignments, and chapter tasks in a clean priority checklist. Group by subject, set deadlines, filter pending vs. completed tasks, and monitor overall completion rate locally.',
    seoTitle: 'Free Online Study Planner – Subject Tasks & Deadlines | RajStudyBox',
    metaDescription:
      'Organize study tasks, subject priorities, and deadlines locally in your browser with the free Study Planner on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/study-planner`,
    category: 'study-planning-tools',
    secondaryCategories: ['student-productivity-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'planner',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Assignments', 'Coursework', 'Term Finals'],
    keywords: ['study planner', 'homework tracker', 'task checklist', 'deadlines'],
    icon: 'ListChecks',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Enter a study task alongside its subject name.',
      'Choose a deadline date and priority level.',
      'Filter by subject or status and tick off completed items.',
    ],
    exampleTitle: 'Example: Midterm Task Checklist',
    exampleSummary:
      'Track "Linear Algebra Practice Sheet" (High) and "Thermodynamics Summary" (Medium) in one clean subject filterable list.',
    benefits: [
      'Filter by subject and Pending/Completed status.',
      'Highlights due dates clearly.',
      'Instant checklist copy and text export.',
    ],
    faqs: [
      {
        question: 'Do I need an account to save tasks?',
        answer:
          'No. Everything saves automatically inside your browser localStorage.',
      },
    ],
    relatedSlugs: ['study-goal-tracker', 'daily-study-planner', 'study-timetable-maker'],
    privacyNote:
      'All study tasks remain exclusively on your device.',
  },
  {
    slug: 'exam-preparation-tracker',
    name: 'Exam Preparation Tracker',
    shortDescription:
      'Track complete exam syllabi topic by topic, toggle completed chapters, and view readiness percentage.',
    longDescription:
      'Measure exactly how much of your exam syllabus is complete. Create separate exam profiles, enter syllabus topics individually or in bulk, toggle completion states, and monitor your preparation percentage dashboard.',
    seoTitle: 'Exam Preparation Tracker – Syllabus Progress Dashboard | RajStudyBox',
    metaDescription:
      'Track syllabus chapters, completed vs pending topics, and real-time readiness percentage for any exam on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/exam-preparation-tracker`,
    category: 'exam-preparation-tools',
    secondaryCategories: ['student-productivity-tools', 'study-planning-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'tracker',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Board Exams', 'Competitive Entrance', 'University Finals'],
    keywords: ['exam preparation tracker', 'syllabus tracker', 'exam readiness', 'topic tracker'],
    icon: 'ClipboardCheck',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Create or select an exam profile.',
      'Add syllabus topics individually or paste multiple lines in bulk.',
      'Toggle completed chapters to watch your readiness meter update.',
    ],
    exampleTitle: 'Example: 24-Topic Finals Syllabus',
    exampleSummary:
      'Completing 18 of 24 topics shows 75.0% readiness with 6 pending topics clearly listed.',
    benefits: [
      'Supports multiple separate exams.',
      'Includes bulk multi-line topic import.',
      'Honest objective completion percentage.',
    ],
    faqs: [
      {
        question: 'Can I track multiple exams at once?',
        answer:
          'Yes. Switch between separate exam profiles anytime.',
      },
    ],
    relatedSlugs: ['exam-countdown-calculator', 'revision-planner', 'study-goal-tracker'],
    privacyNote:
      'Syllabus lists stay strictly inside your browser storage.',
  },
  {
    slug: 'cgpa-calculator',
    name: 'CGPA Calculator',
    shortDescription:
      'Calculate cumulative GPA across multiple semesters using credit-weighted or simple average modes.',
    longDescription:
      'Compute your multi-semester Cumulative Grade Point Average (CGPA) across 10.0, 4.0, or 5.0 scales using Credit-Weighted or Simple Semester Average methods, plus an optional university-specific percentage multiplier.',
    seoTitle: 'CGPA Calculator – Multi-Semester Cumulative GPA | RajStudyBox',
    metaDescription:
      'Calculate cumulative GPA across multiple semesters on 10.0, 4.0, or 5.0 scales with transparent weighted and unweighted methods.',
    canonicalUrl: `${BASE_URL}/tools/cgpa-calculator`,
    category: 'research-academic-tools',
    secondaryCategories: ['mathematics-tools'],
    countries: ['india', 'usa', 'canada', 'singapore', 'uae', 'japan', 'australia', 'uk', 'germany', 'france'],
    toolType: 'calculator',
    academicLevels: ['college', 'university'],
    examTypes: ['Semester Transcripts', 'Degree CGPA'],
    keywords: ['cgpa calculator', 'cumulative gpa', 'semester sgpa', 'university cgpa'],
    icon: 'GraduationCap',
    addedAt: '2026-11-01',
    status: 'published',
    formulaNote: 'Credit-Weighted CGPA = Σ (Semester SGPA × Semester Credits) ÷ Σ Credits',
    howToUse: [
      'Choose your grading scale (10.0, 4.0, or 5.0) and calculation mode.',
      'Enter each semester’s SGPA and credit load.',
      'View your cumulative CGPA and step-by-step calculation breakdown.',
    ],
    exampleTitle: 'Example: 4-Semester Credit-Weighted CGPA',
    exampleSummary:
      'Semesters of 8.4 (20 cr), 8.8 (22 cr), 9.1 (24 cr), and 8.9 (22 cr) yield 775.8 ÷ 88 = 8.82 CGPA.',
    benefits: [
      'Supports both Credit-Weighted and Simple Average methods.',
      'Does not assume one hardcoded percentage multiplier.',
      'Copyable semester summary.',
    ],
    faqs: [
      {
        question: 'Should I choose Credit-Weighted or Simple Average?',
        answer:
          'Most universities weight each semester by its credit hours; if all semesters carry equal credits, both produce the same number.',
      },
    ],
    relatedSlugs: ['gpa-calculator', 'cgpa-to-percentage-converter', 'percentage-to-cgpa-converter'],
    privacyNote:
      'Semester grades are processed locally in your browser.',
  },
  {
    slug: 'notes-organizer',
    name: 'Notes Organizer',
    shortDescription:
      'Create, edit, search, and organize subject-based study notes saved securely inside your local browser.',
    longDescription:
      'Keep formulas, lecture summaries, and key concepts sorted by subject. Create, search across titles and content, edit, copy, and download notes locally without needing an account.',
    seoTitle: 'Notes Organizer – Subject-Wise Online Study Notes | RajStudyBox',
    metaDescription:
      'Create, edit, search, and export subject-based study notes locally in your browser with RajStudyBox Notes Organizer.',
    canonicalUrl: `${BASE_URL}/tools/notes-organizer`,
    category: 'notes-document-tools',
    secondaryCategories: ['writing-reading-tools', 'student-productivity-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'productivity',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Lecture Summaries', 'Formula Sheets'],
    keywords: ['notes organizer', 'study notes', 'subject notes', 'online notebook'],
    icon: 'NotebookPen',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Click New Note, enter a title and subject, and write your summary.',
      'Save locally and filter by subject or keyword anytime.',
      'Copy or export notes as plain text.',
    ],
    exampleTitle: 'Example: Chemistry Formula Notebook',
    exampleSummary:
      'Keep reaction notes grouped under Chemistry and pull up any topic instantly via keyword search.',
    benefits: [
      'Instant keyword search across titles, subjects, and body text.',
      'One-click copy and .txt export.',
      'Zero sign-up required.',
    ],
    faqs: [
      {
        question: 'Where are my study notes stored?',
        answer:
          'All notes stay inside your browser’s localStorage on your current device.',
      },
    ],
    relatedSlugs: ['flashcard-maker', 'word-counter', 'revision-planner'],
    privacyNote:
      'Study notes remain privately inside your local browser storage.',
  },
  {
    slug: 'flashcard-maker',
    name: 'Flashcard Maker',
    shortDescription:
      'Create custom Q&A study flashcards, organize decks by subject, flip cards, and drill active recall.',
    longDescription:
      'Build subject-organized study flashcards with front-side prompts and back-side answers. Switch into interactive Practice Mode with 3D card flips, keyboard shortcuts, shuffle, and mastery tracking.',
    seoTitle: 'Flashcard Maker – Create, Flip & Practice Decks | RajStudyBox',
    metaDescription:
      'Build custom study flashcards, organize decks by subject, flip cards, and practice active recall locally on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/flashcard-maker`,
    category: 'quiz-practice-tools',
    secondaryCategories: ['exam-preparation-tools', 'english-learning-tools', 'grammar-vocabulary-tools', 'language-learning-tools', 'biology-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'generator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Vocabulary', 'Definitions', 'Medical / Law Flashcards'],
    keywords: ['flashcard maker', 'study flashcards', 'active recall', 'flip cards'],
    icon: 'Layers',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Enter subject, front question/term, and back answer.',
      'Switch to Practice Mode and click or press Space to flip cards.',
      'Mark cards as Mastered or Needs Review.',
    ],
    exampleTitle: 'Example: Biology Terminology Deck',
    exampleSummary:
      'Create cards for cellular respiration, organelles, and enzymes, then shuffle and drill until mastered.',
    benefits: [
      'Interactive 3D flip animation with keyboard shortcuts.',
      'Filter decks by subject and shuffle order.',
      'Automatic localStorage persistence.',
    ],
    faqs: [
      {
        question: 'Can I edit a flashcard later?',
        answer:
          'Yes. Click Edit on any card in Manage Deck mode.',
      },
    ],
    relatedSlugs: ['quiz-generator', 'notes-organizer', 'revision-planner'],
    privacyNote:
      'Flashcards and practice state stay strictly in your browser.',
  },
  {
    slug: 'quiz-generator',
    name: 'Quiz Generator',
    shortDescription:
      'Author custom multiple-choice study quizzes manually, save quizzes locally, and test yourself with explanations.',
    longDescription:
      'Create self-assessment quizzes directly from your coursework. Write questions, options, correct answers, and explanations, save multiple quizzes locally, and take interactive self-tests with detailed answer review.',
    seoTitle: 'Quiz Generator – Create & Take Custom Study Quizzes | RajStudyBox',
    metaDescription:
      'Author custom multiple-choice study quizzes with explanations, save them locally, and take interactive self-tests on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/quiz-generator`,
    category: 'quiz-practice-tools',
    secondaryCategories: ['exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'generator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams', 'professional-learning'],
    examTypes: ['Chapter Self-Checks', 'Classroom Quizzes'],
    keywords: ['quiz generator', 'custom quiz maker', 'study quiz', 'self test'],
    icon: 'CircleHelp',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Name your quiz and add custom questions with options and optional explanations.',
      'Save to your local quiz library.',
      'Switch to Take Quiz mode to score and review answers.',
    ],
    exampleTitle: 'Example: Chapter Self-Check Quiz',
    exampleSummary:
      'Write 5 questions from your lecture notes with formula explanations and retake until scoring 100%.',
    benefits: [
      '100% manual syllabus-accurate authoring.',
      'Detailed question-by-question answer review.',
      'Supports text and JSON export.',
    ],
    faqs: [
      {
        question: 'Can I save and retake multiple quizzes?',
        answer:
          'Yes. Quizzes save locally inside your browser.',
      },
    ],
    relatedSlugs: ['mcq-test-maker', 'flashcard-maker', 'exam-preparation-tracker'],
    privacyNote:
      'Quizzes and scores remain locally inside your browser.',
  },
  {
    slug: 'mcq-test-maker',
    name: 'MCQ Test Maker',
    shortDescription:
      'Build timed four-option MCQ tests, run exam mode with a countdown timer, and print or export test papers.',
    longDescription:
      'Simulate real timed multiple-choice exam conditions. Author four-option (A–D) questions, set exam duration in minutes, run timed tests with auto-submit, and print or export formatted question papers with separate answer keys.',
    seoTitle: 'MCQ Test Maker – Timed Multiple-Choice Exam Builder | RajStudyBox',
    metaDescription:
      'Create timed four-option MCQ tests, practice under exam timers, and print or export formatted test papers on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/mcq-test-maker`,
    category: 'quiz-practice-tools',
    secondaryCategories: ['exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'generator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Competitive Mock Tests', 'Classroom MCQ Exams'],
    keywords: ['mcq test maker', 'multiple choice test', 'timed exam', 'print test paper'],
    icon: 'CheckSquare',
    addedAt: '2026-11-01',
    status: 'published',
    howToUse: [
      'Set your test title and exam duration in minutes.',
      'Add four-option (A–D) questions and mark the correct option.',
      'Run Start Timed Test or print/export the question paper and answer key.',
    ],
    exampleTitle: 'Example: 15-Minute Practice Drill',
    exampleSummary:
      'Create a 10-question timed MCQ drill, simulate exam timing, and print a separate answer key.',
    benefits: [
      'Built-in countdown timer with auto-submission.',
      'Clean printable student question paper + separate answer key.',
      'Drafts save automatically in localStorage.',
    ],
    faqs: [
      {
        question: 'What happens when the countdown reaches zero?',
        answer:
          'The test automatically submits selected answers and opens your score and answer review.',
      },
    ],
    relatedSlugs: ['quiz-generator', 'exam-preparation-tracker', 'marks-calculator'],
    privacyNote:
      'Tests, keys, and scores stay completely inside your browser.',
  },
  // 7 New STEM, Language & Research Tools covering all 15 main categories
  {
    slug: 'scientific-calculator',
    name: 'Scientific Calculator',
    shortDescription:
      'Evaluate trigonometry (DEG/RAD), logarithms, roots, exponents, factorials, and constants with calculation history.',
    longDescription:
      'A fast, safe browser-based scientific calculator supporting sine, cosine, tangent, inverse trig, natural and base-10 logs, powers, roots, factorials, π, e, percentages, and instant calculation history.',
    seoTitle: 'Scientific Calculator – Free Online Math & Trig Tool | RajStudyBox',
    metaDescription:
      'Free online scientific calculator with DEG/RAD trigonometry, logarithms, roots, powers, factorials, and history on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/scientific-calculator`,
    category: 'mathematics-tools',
    secondaryCategories: ['science-tools', 'physics-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Calculus', 'Physics & Engineering', 'SAT / ACT', 'JEE / NEET'],
    keywords: ['scientific calculator', 'online calculator', 'trig calculator', 'log calculator', 'math calculator'],
    icon: 'Sigma',
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    formulaNote: 'Uses a safe recursive-descent math parser supporting standard operator precedence (PEMDAS/BODMAS).',
    howToUse: [
      'Choose DEG (degrees) or RAD (radians) for trigonometric calculations.',
      'Type an expression or tap the keypad buttons for functions like sin(), sqrt(), ln(), or powers (^).',
      'Press = or Enter to compute the result and save it in your session history.',
      'Tap any history entry to reuse or edit the expression.',
    ],
    exampleTitle: 'Example: Trigonometry + Root Evaluation',
    exampleSummary: 'In DEG mode, sin(30) + sqrt(144) evaluates to 0.5 + 12 = 12.5 immediately.',
    benefits: [
      'Supports both keyboard typing and touch-friendly keypad buttons.',
      'Safe parser without eval() for secure browser execution.',
      'Includes clickable calculation history and one-click copy.',
    ],
    faqs: [
      {
        question: 'Does the Scientific Calculator support both degrees and radians?',
        answer: 'Yes. Toggle between DEG and RAD at the top anytime to recalculate trigonometric expressions.',
      },
      {
        question: 'Are my calculations stored externally?',
        answer: 'No. Everything runs locally inside your browser session.',
      },
    ],
    relatedSlugs: ['unit-converter', 'physics-formula-calculator', 'marks-percentage-calculator'],
    privacyNote: 'All calculations execute strictly inside your local browser.',
  },
  {
    slug: 'unit-converter',
    name: 'Scientific Unit Converter',
    shortDescription:
      'Convert length, mass, temperature, time, speed, energy, and volume units accurately with an instant equivalents table.',
    longDescription:
      'Quickly convert metric, imperial, and SI units across seven essential scientific categories: Length, Mass, Temperature, Time, Speed, Energy, and Volume. View exact conversions plus a full side-by-side reference table.',
    seoTitle: 'Scientific Unit Converter – Length, Mass, Temp & Energy | RajStudyBox',
    metaDescription:
      'Convert metric, imperial, and SI units for length, mass, temperature, time, speed, energy, and volume free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/unit-converter`,
    category: 'science-tools',
    secondaryCategories: ['physics-tools', 'chemistry-tools', 'biology-tools', 'mathematics-tools', 'research-academic-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'converter',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Physics Labs', 'Chemistry Calculations', 'Engineering Homework'],
    keywords: ['unit converter', 'si converter', 'metric converter', 'temperature converter', 'energy converter'],
    icon: 'ArrowLeftRight',
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    formulaNote: 'Temperature converts via Celsius base; linear units scale through standard SI base units (m, kg, s, m/s, J, L).',
    howToUse: [
      'Select a physical quantity category (Length, Mass, Temperature, Time, Speed, Energy, or Volume).',
      'Enter your value and select From and To units.',
      'Use the Swap button to reverse the conversion direction instantly.',
      'Check the equivalents table below for all units in that category at once.',
    ],
    exampleTitle: 'Example: Speed & Temperature Check',
    exampleSummary: 'Convert 100 km/h to 27.7778 m/s or 100 °C to 212 °F and 373.15 K with exact precision.',
    benefits: [
      'Covers 7 core science & engineering categories in one interface.',
      'Displays all related equivalents simultaneously.',
      'One-click unit swap and copyable result.',
    ],
    faqs: [
      {
        question: 'Does temperature conversion handle negative values like -40°C?',
        answer: 'Yes. -40 °C converts accurately to -40 °F and 233.15 K.',
      },
    ],
    relatedSlugs: ['physics-formula-calculator', 'chemistry-solution-calculator', 'scientific-calculator'],
    privacyNote: 'All unit conversions run instantaneously inside your browser.',
  },
  {
    slug: 'physics-formula-calculator',
    name: 'Physics Formula Calculator',
    shortDescription:
      "Calculate Force (F=ma), Speed, Kinetic Energy, Ohm's Law (V=IR), and Wave Speed (v=fλ) with instant breakdowns.",
    longDescription:
      "Solve foundational mechanics, electricity, and wave equations fast. Switch between Force, Speed, Kinetic Energy, Ohm's Law (with power output), and Wave Speed with clear SI units and copyable calculation steps.",
    seoTitle: "Physics Formula Calculator – Force, KE, Ohm's Law & Waves | RajStudyBox",
    metaDescription:
      "Solve Force (F=ma), Speed, Kinetic Energy, Ohm's Law, and Wave Speed equations accurately with free Physics tools on RajStudyBox.",
    canonicalUrl: `${BASE_URL}/tools/physics-formula-calculator`,
    category: 'physics-tools',
    secondaryCategories: ['science-tools', 'mathematics-tools', 'exam-preparation-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['AP Physics', 'GCSE / A-Level', 'JEE / NEET', 'Intro Mechanics'],
    keywords: ['physics calculator', 'force calculator', 'ohms law calculator', 'kinetic energy', 'wave speed'],
    icon: 'Atom',
    popular: true,
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    formulaNote: 'F = m·a · v = d/t · KE = ½mv² · V = I·R (P = V·I) · v = f·λ',
    howToUse: [
      'Choose a physics formula tab (Force, Speed, Kinetic Energy, Ohm’s Law, or Wave Speed).',
      'Enter values in the labeled SI units.',
      'Read the live computed answer along with derived notes (such as km/h or Watts).',
    ],
    exampleTitle: "Example: Ohm's Law Circuit Check",
    exampleSummary: 'A 2.5 A current through a 12 Ω resistor yields 30 V and 75 W power dissipation.',
    benefits: [
      'Five essential high-school and university physics equations in one place.',
      'Displays helpful secondary outputs like km/h and power in Watts.',
      'Copyable full equation summary.',
    ],
    faqs: [
      {
        question: 'Which units should I enter?',
        answer: 'Enter standard SI units shown on each label (kg, m, s, A, Ω, Hz). Use our Unit Converter first if needed.',
      },
    ],
    relatedSlugs: ['unit-converter', 'scientific-calculator', 'chemistry-solution-calculator'],
    privacyNote: 'Physics calculations execute strictly inside your local browser.',
  },
  {
    slug: 'chemistry-solution-calculator',
    name: 'Chemistry Solution Calculator',
    shortDescription:
      'Solve molarity (M=n/V), dilution (C₁V₁=C₂V₂), moles from mass (n=m/M), and pH/pOH from hydrogen ion concentration.',
    longDescription:
      'Handle essential general chemistry lab calculations with precision. Compute solution molarity, dilution volumes, moles from sample mass and molar mass, and pH/pOH classification (acidic, neutral, or basic).',
    seoTitle: 'Chemistry Solution Calculator – Molarity, Dilution & pH | RajStudyBox',
    metaDescription:
      'Calculate molarity, dilution C1V1=C2V2, moles from mass, and pH/pOH online for chemistry labs free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/chemistry-solution-calculator`,
    category: 'chemistry-tools',
    secondaryCategories: ['science-tools', 'mathematics-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university', 'competitive-exams'],
    examTypes: ['Chemistry Labs', 'AP Chemistry', 'NEET / MCAT', 'A-Level Chemistry'],
    keywords: ['chemistry calculator', 'molarity calculator', 'dilution calculator', 'ph calculator', 'moles calculator'],
    icon: 'TestTube2',
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    formulaNote: 'M = n / V · C₁V₁ = C₂V₂ · n = m / Molar Mass · pH = −log₁₀[H⁺]',
    howToUse: [
      'Select Molarity, Dilution, Moles, or pH Calculator mode.',
      'Input your lab measurements with matching units.',
      'Review the calculated concentration, solvent volume to add, moles, or pH classification.',
    ],
    exampleTitle: 'Example: Solution Dilution Calculation',
    exampleSummary: 'Diluting 50 mL of 2.0 M stock to 0.5 M gives 200 mL final volume (add 150 mL solvent).',
    benefits: [
      'Covers four everyday lab chemistry formulas cleanly.',
      'Supports scientific notation like 1e-7 for pH checks.',
      'Shows whether solutions are Acidic, Neutral, or Basic.',
    ],
    faqs: [
      {
        question: 'Can I enter scientific notation for [H+] concentration?',
        answer: 'Yes. Values like 1e-4 or 3.5e-8 work directly in the pH Calculator.',
      },
    ],
    relatedSlugs: ['unit-converter', 'physics-formula-calculator', 'punnett-square-calculator'],
    privacyNote: 'Lab calculations run exclusively inside your browser.',
  },
  {
    slug: 'punnett-square-calculator',
    name: 'Punnett Square Calculator',
    shortDescription:
      'Generate a monohybrid 2×2 Punnett square with genotype frequencies and dominant/recessive phenotype probabilities.',
    longDescription:
      'Visualize Mendelian inheritance for a single gene cross. Enter Parent 1 and Parent 2 alleles (such as Aa × Aa or AA × aa) to render the complete 2×2 Punnett square, exact genotype percentages, and complete-dominance phenotype ratio.',
    seoTitle: 'Punnett Square Calculator – Genetics Genotype & Phenotype | RajStudyBox',
    metaDescription:
      'Build monohybrid 2x2 Punnett squares and calculate genotype and phenotype probabilities free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/punnett-square-calculator`,
    category: 'biology-tools',
    secondaryCategories: ['science-tools', 'quiz-practice-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'calculator',
    academicLevels: ['school', 'college', 'university'],
    examTypes: ['Biology Class', 'AP Biology', 'GCSE / NEET Genetics'],
    keywords: ['punnett square calculator', 'genetics calculator', 'genotype probability', 'phenotype ratio'],
    icon: 'Dna',
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    formulaNote: 'Assumes independent assortment of two alleles per parent under complete Mendelian dominance.',
    howToUse: [
      'Enter two allele letters for Parent 1 and Parent 2 (uppercase = dominant, lowercase = recessive).',
      'Or click one of the quick preset crosses (Aa × Aa, AA × aa, Aa × aa).',
      'Inspect the 2×2 grid, genotype ratios, and dominant vs. recessive percentages.',
    ],
    exampleTitle: 'Example: Heterozygous Cross (Aa × Aa)',
    exampleSummary: 'Produces 25% AA, 50% Aa, and 25% aa — a 3:1 (75% dominant / 25% recessive) phenotype ratio.',
    benefits: [
      'Color-coded visual grid highlights dominant vs. recessive genotypes.',
      'Automatically orders dominant allele first (e.g., Aa instead of aA).',
      'Includes quick preset buttons for common genetics problems.',
    ],
    faqs: [
      {
        question: 'Does this support codominance or dihybrid crosses?',
        answer: 'This tool models standard single-gene monohybrid crosses with complete dominance.',
      },
    ],
    relatedSlugs: ['chemistry-solution-calculator', 'unit-converter', 'flashcard-maker'],
    privacyNote: 'All genetics crosses execute locally inside your browser.',
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    shortDescription:
      'Convert essays and notes between UPPERCASE, lowercase, Title Case, Sentence case, alternating case, and clean extra spaces.',
    longDescription:
      'Clean up capitalization and spacing in notes, headings, flashcards, and assignments instantaneously. Supports UPPERCASE, lowercase, Title Case, Sentence case, aLtErNaTiNg case, and duplicate whitespace cleanup.',
    seoTitle: 'Text Case Converter – Title, Sentence & Uppercase Tool | RajStudyBox',
    metaDescription:
      'Convert text between UPPERCASE, lowercase, Title Case, and Sentence case and clean extra spaces free on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/text-case-converter`,
    category: 'grammar-vocabulary-tools',
    secondaryCategories: ['english-learning-tools', 'writing-reading-tools', 'language-learning-tools', 'notes-document-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'productivity',
    academicLevels: ['school', 'college', 'university', 'professional-learning'],
    examTypes: ['Essays', 'Presentations', 'Document Formatting'],
    keywords: ['text case converter', 'title case', 'sentence case', 'uppercase lowercase', 'remove extra spaces'],
    icon: 'Type',
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    howToUse: [
      'Paste or type your paragraph, heading, or vocabulary list.',
      'Click any formatting button to transform the text immediately.',
      'Use Copy Text to paste the cleaned output into your document.',
    ],
    exampleTitle: 'Example: Clean Copied Lecture Notes',
    exampleSummary: 'Fix pasted ALL-CAPS PDF titles into crisp Title Case and strip extra spaces in two clicks.',
    benefits: [
      'Live word and character counters alongside formatting actions.',
      'Zero uploads—ideal for private essays and drafts.',
    ],
    faqs: [
      {
        question: 'Is this an AI grammar checker?',
        answer: 'No. It is a fast, deterministic text-casing and whitespace formatter that runs 100% locally in your browser.',
      },
    ],
    relatedSlugs: ['word-counter', 'citation-formatter', 'reading-time-calculator'],
    privacyNote: 'Your text never leaves your local browser.',
  },
  {
    slug: 'citation-formatter',
    name: 'Citation Formatter',
    shortDescription:
      'Format clean academic references in APA 7th, MLA 9th, and Chicago style instantly in your browser.',
    longDescription:
      'Generate structured reference entries for papers, essays, and bibliographies. Enter author, year, title, source/publisher, and optional URL, then toggle between APA 7, MLA 9, and Chicago formatting with one-click copy.',
    seoTitle: 'Citation Formatter – APA 7, MLA 9 & Chicago Generator | RajStudyBox',
    metaDescription:
      'Format academic citations cleanly in APA 7, MLA 9, and Chicago styles locally inside your browser on RajStudyBox.',
    canonicalUrl: `${BASE_URL}/tools/citation-formatter`,
    category: 'research-academic-tools',
    secondaryCategories: ['writing-reading-tools', 'notes-document-tools'],
    countries: ALL_COUNTRIES,
    toolType: 'generator',
    academicLevels: ['college', 'university', 'school', 'professional-learning'],
    examTypes: ['Research Papers', 'Theses', 'Annotated Bibliographies'],
    keywords: ['citation formatter', 'apa 7 citation', 'mla 9 citation', 'chicago citation', 'reference generator'],
    icon: 'Quote',
    featured: true,
    recentlyAdded: true,
    addedAt: '2026-12-20',
    status: 'published',
    importantNotes: [
      'Always double-check punctuation, italics, and institutional style guide rules before submitting formal academic theses.',
    ],
    howToUse: [
      'Select APA 7, MLA 9, or Chicago style.',
      'Fill in author full name, publication year, title, publisher/website, and optional URL.',
      'Copy the formatted citation directly into your bibliography.',
    ],
    exampleTitle: 'Example: APA 7 Web Reference',
    exampleSummary: 'Outputs structured "Last, F. M. (Year). Title. Website. URL" ready for your references list.',
    benefits: [
      'Instant switching across APA 7, MLA 9, and Chicago styles.',
      'Simple privacy-friendly offline formatting with no paywalls.',
    ],
    faqs: [
      {
        question: 'Does it store my research sources online?',
        answer: 'No. Everything formats locally in your browser without sending data externally.',
      },
    ],
    relatedSlugs: ['word-counter', 'notes-organizer', 'text-case-converter'],
    privacyNote: 'Your citation details stay completely inside your browser.',
  },
];

export function getPublishedTools(): StudyToolMeta[] {
  return STUDY_TOOLS.filter((tool) => tool.status === 'published');
}

export function getToolBySlug(slug: string): StudyToolMeta | undefined {
  return getPublishedTools().find((tool) => tool.slug === slug);
}

export function getFeaturedTools(): StudyToolMeta[] {
  return getPublishedTools().filter((tool) => tool.featured);
}

export function getPopularTools(): StudyToolMeta[] {
  return getPublishedTools().filter((tool) => tool.popular);
}

export function getRecentlyAddedTools(): StudyToolMeta[] {
  return getPublishedTools().filter((tool) => tool.recentlyAdded);
}

export function getToolsByCategory(category: CategorySlug): StudyToolMeta[] {
  return getPublishedTools().filter(
    (tool) =>
      tool.category === category ||
      (tool.secondaryCategories && tool.secondaryCategories.includes(category))
  );
}

export function getToolsByCountry(country: CountrySlug): StudyToolMeta[] {
  return getPublishedTools().filter((tool) => tool.countries.includes(country));
}

export function getPrimaryToolsByCategory(category: CategorySlug): StudyToolMeta[] {
  return getPublishedTools().filter((tool) => tool.category === category);
}

export function searchTools(query: string): StudyToolMeta[] {
  const trimmed = query.trim().toLowerCase();
  const published = getPublishedTools();
  if (!trimmed) return published;

  return published.filter((tool) => {
    const countryNames = tool.countries
      .map((c) => COUNTRIES.find((cp) => cp.slug === c)?.name ?? c)
      .join(' ');
    const haystack = [
      tool.name,
      tool.shortDescription,
      tool.longDescription,
      tool.category.replace(/-/g, ' '),
      ...(tool.secondaryCategories ?? []).map((c) => c.replace(/-/g, ' ')),
      tool.toolType,
      ...tool.academicLevels.map((l) => l.replace(/-/g, ' ')),
      ...tool.examTypes,
      countryNames,
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(trimmed);
  });
}

export interface ToolFilterOptions {
  query?: string;
  country?: CountrySlug | 'all' | '';
  category?: CategorySlug | '';
  toolType?: ToolType | 'all' | '';
  academicLevel?: AcademicLevel | 'all' | '';
  sort?: 'relevant' | 'recent' | 'alphabetical';
}

export function filterAndSortTools(options: ToolFilterOptions): StudyToolMeta[] {
  const {
    query = '',
    country = 'all',
    category = '',
    toolType = 'all',
    academicLevel = 'all',
    sort = 'relevant',
  } = options;

  let list = query.trim() ? searchTools(query) : getPublishedTools();

  if (country && country !== 'all') {
    list = list.filter((t) => t.countries.includes(country));
  }

  if (category) {
    list = list.filter(
      (t) =>
        t.category === category ||
        (t.secondaryCategories && t.secondaryCategories.includes(category))
    );
  }

  if (toolType && toolType !== 'all') {
    list = list.filter((t) => t.toolType === toolType);
  }

  if (academicLevel && academicLevel !== 'all') {
    list = list.filter((t) => t.academicLevels.includes(academicLevel));
  }

  const sorted = [...list];
  if (sort === 'alphabetical') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'recent') {
    sorted.sort((a, b) => {
      const diff = b.addedAt.localeCompare(a.addedAt);
      if (diff !== 0) return diff;
      return (b.recentlyAdded ? 1 : 0) - (a.recentlyAdded ? 1 : 0);
    });
  } else {
    // Most relevant: exact/name match boost when query exists, else featured + popular order
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      sorted.sort((a, b) => {
        const aName = a.name.toLowerCase().includes(q) ? 1 : 0;
        const bName = b.name.toLowerCase().includes(q) ? 1 : 0;
        if (bName !== aName) return bName - aName;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
    } else {
      sorted.sort((a, b) => {
        const scoreA = (a.featured ? 2 : 0) + (a.popular ? 1 : 0);
        const scoreB = (b.featured ? 2 : 0) + (b.popular ? 1 : 0);
        return scoreB - scoreA;
      });
    }
  }

  return sorted;
}
