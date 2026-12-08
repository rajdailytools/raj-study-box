import type { CategorySlug } from './categories';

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
  | 'CheckSquare';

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
  category: CategorySlug;
  secondaryCategories?: CategorySlug[];
  keywords: string[];
  icon: ToolIconName;
  popular?: boolean;
  howToUse: string[];
  exampleTitle: string;
  exampleSummary: string;
  benefits: string[];
  faqs: ToolFAQ[];
  relatedSlugs: string[];
  privacyNote: string;
}

export const STUDY_TOOLS: StudyToolMeta[] = [
  {
    slug: 'study-timetable-maker',
    name: 'Study Timetable Maker',
    shortDescription:
      'Create a structured weekly study timetable with custom subjects, time slots, print view, and instant export.',
    longDescription:
      'Design a clear, balanced weekly study timetable tailored to your school, college, or competitive exam routine. Add subjects, assign weekdays and start/end times, edit sessions anytime, and print or download your finished schedule.',
    seoTitle: 'Study Timetable Maker – Free Weekly Study Schedule Builder | RajStudyBox',
    metaDescription:
      'Create, edit, print, and export a weekly study timetable online for free. Organize subjects, weekdays, and daily study blocks with RajStudyBox.',
    category: 'study-planning',
    keywords: ['timetable', 'weekly schedule', 'study routine', 'planner', 'print timetable'],
    icon: 'CalendarRange',
    popular: true,
    howToUse: [
      'Enter a subject name and optional topic or room label.',
      'Choose the weekday along with the session start time and end time.',
      'Click Add Session to place the study block onto your weekly grid.',
      'Edit or remove sessions as your workload changes, then print or export the schedule as CSV or text.',
    ],
    exampleTitle: 'Example: High School Board Exam Weekly Plan',
    exampleSummary:
      'Schedule Mathematics (Mon, Wed, Fri from 06:30 to 08:00), Physics (Tue, Thu from 17:00 to 18:30), and Chemistry Revision (Sat from 10:00 to 12:00) to balance heavy subjects across the week without burnout.',
    benefits: [
      'Visualizes your entire Monday-to-Sunday commitment at a glance.',
      'Automatically prevents overlapping confusion by sorting sessions chronologically.',
      'Supports clean print formatting and CSV/text export for offline reference.',
      'Saves automatically in your browser so your timetable stays ready on return.',
    ],
    faqs: [
      {
        question: 'Can I edit or remove a session after adding it?',
        answer:
          'Yes. Every session card includes quick Edit and Delete controls so you can adjust times, weekdays, or subjects in seconds.',
      },
      {
        question: 'Will my timetable disappear if I refresh the page?',
        answer:
          'No. Your sessions are stored locally in your browser via localStorage until you reset or clear browser storage.',
      },
      {
        question: 'Can I print my timetable for my study desk?',
        answer:
          'Yes. Click Print Timetable to open a clean, printer-friendly weekly layout without navigation clutter.',
      },
    ],
    relatedSlugs: ['study-planner', 'revision-planner', 'study-hours-calculator'],
    privacyNote:
      'Your weekly timetable is saved strictly inside your own browser localStorage and is never uploaded to external servers.',
  },
  {
    slug: 'study-planner',
    name: 'Study Planner',
    shortDescription:
      'Organize study goals, break subjects into actionable topics, set deadlines, and track completion progress.',
    longDescription:
      'Stay on top of assignments, coursework, and exam chapters with a focused student study planner. Group tasks by subject, assign target deadlines and priorities, check off completed topics, and track your overall completion rate locally.',
    seoTitle: 'Free Online Study Planner – Organize Goals, Subjects & Deadlines | RajStudyBox',
    metaDescription:
      'Plan your study goals, subjects, topics, and deadlines online for free. Track completed study tasks locally in your browser with RajStudyBox.',
    category: 'study-planning',
    keywords: ['study planner', 'study goals', 'homework tracker', 'task list', 'deadlines'],
    icon: 'ListChecks',
    popular: true,
    howToUse: [
      'Enter your study goal or topic title alongside the subject name.',
      'Select a target deadline date and priority level (High, Medium, or Low).',
      'Click Add Study Goal to save it to your active checklist.',
      'Filter by subject or status and tick completed tasks to watch your progress meter update.',
    ],
    exampleTitle: 'Example: Semester Midterm Sprint',
    exampleSummary:
      'Add "Data Structures – Binary Trees & Traversals" (High priority, due Friday) and "Microeconomics – Elasticity Practice Sheet" (Medium priority, due Sunday) to keep daily study sessions intentional.',
    benefits: [
      'Turns overwhelming syllabus chapters into clear, checkable daily tasks.',
      'Highlights overdue and upcoming deadlines so urgent topics never slip.',
      'Calculates real-time completion percentages across all subjects.',
      'Works offline once loaded and persists locally in your browser.',
    ],
    faqs: [
      {
        question: 'Can I filter my study plan by a specific subject?',
        answer:
          'Yes. Use the subject selector and status filter tabs (All, Pending, Completed) to focus on one subject at a time.',
      },
      {
        question: 'Can I export my study plan checklist?',
        answer:
          'Yes. You can copy your checklist summary or download it as a plain text file anytime.',
      },
      {
        question: 'Do I need to create an account to save my study tasks?',
        answer:
          'No account is required. All goals and progress are saved automatically on your device.',
      },
    ],
    relatedSlugs: ['study-timetable-maker', 'revision-planner', 'exam-preparation-tracker'],
    privacyNote:
      'All study goals, subjects, and completion records remain exclusively on your local device via browser storage.',
  },
  {
    slug: 'revision-planner',
    name: 'Revision Planner',
    shortDescription:
      'Schedule chapter revisions by date, track completed rounds, and stay ahead of upcoming review sessions.',
    longDescription:
      'Build lasting memory recall by scheduling structured chapter revisions before exams. Log subjects, chapters, and target revision dates, monitor today’s and upcoming review tasks, and mark completed revision cycles.',
    seoTitle: 'Revision Planner – Schedule Chapter Reviews & Daily Revision Tasks | RajStudyBox',
    metaDescription:
      'Plan chapter-by-chapter revisions, set review dates, track completed rounds, and view upcoming daily revision tasks with RajStudyBox.',
    category: 'study-planning',
    secondaryCategories: ['exam-preparation'],
    keywords: ['revision planner', 'spaced repetition', 'chapter review', 'exam revision'],
    icon: 'RotateCcw',
    howToUse: [
      'Enter the subject name and specific chapter or unit you want to revise.',
      'Pick the planned revision date and optional confidence level.',
      'Click Add Revision Task to place it into your chronological revision schedule.',
      'Check off completed revisions and review the Today & Upcoming view daily.',
    ],
    exampleTitle: 'Example: Three-Pass Biology Revision Plan',
    exampleSummary:
      'Schedule "Cell Division & Mitosis" on Day 1, Day 4, and Day 10 before your final exam to reinforce retention without last-minute cramming.',
    benefits: [
      'Separates overdue, today, and upcoming revisions so you know what to review first.',
      'Tracks revision round counts so difficult chapters get extra attention.',
      'Keeps every chapter organized by subject and date.',
      'Persists automatically in localStorage with one-click export.',
    ],
    faqs: [
      {
        question: 'How does the Revision Planner differ from the Study Planner?',
        answer:
          'The Revision Planner focuses specifically on revisiting studied chapters on scheduled dates and tracking how many revision rounds you have completed.',
      },
      {
        question: 'Can I schedule quick follow-up revisions for a chapter?',
        answer:
          'Yes. Each item includes a "+3 Days" or "+7 Days" quick reschedule option after you complete a review round.',
      },
      {
        question: 'Is my revision data private?',
        answer:
          'Yes. All revision chapters and dates stay inside your browser storage.',
      },
    ],
    relatedSlugs: ['exam-preparation-tracker', 'flashcard-maker', 'study-planner'],
    privacyNote:
      'Your chapters, subjects, and revision history are stored only in your browser and never transmitted anywhere.',
  },
  {
    slug: 'exam-preparation-tracker',
    name: 'Exam Preparation Tracker',
    shortDescription:
      'Track your full syllabus by exam, mark completed vs. pending topics, and visualize preparation readiness.',
    longDescription:
      'Measure exactly how ready you are for your upcoming test. Create dedicated exam profiles, list every syllabus topic, toggle completed chapters, and view a clean readiness dashboard showing completed topics, pending topics, and overall preparation percentage.',
    seoTitle: 'Exam Preparation Tracker – Syllabus Progress Dashboard | RajStudyBox',
    metaDescription:
      'Track exam syllabus topics, completed vs pending chapters, and real-time preparation percentage with RajStudyBox Exam Preparation Tracker.',
    category: 'exam-preparation',
    secondaryCategories: ['study-planning'],
    keywords: ['exam tracker', 'syllabus tracker', 'preparation percentage', 'exam readiness'],
    icon: 'ClipboardCheck',
    popular: true,
    howToUse: [
      'Create an exam profile (for example, "Physics Final" or "Entrance Exam 2026") or select an existing one.',
      'Add syllabus topics under that exam, optionally tagging each with a subject or unit.',
      'Click any topic to toggle it between Pending and Completed.',
      'Review the readiness dashboard to inspect your completion percentage and remaining syllabus load.',
    ],
    exampleTitle: 'Example: University Semester Finals Dashboard',
    exampleSummary:
      'Track 24 syllabus topics across Engineering Mathematics. Completing 18 topics immediately shows 75% preparation readiness with 6 pending topics highlighted clearly.',
    benefits: [
      'Supports multiple separate exams in a single workspace.',
      'Gives an objective, honest percentage of syllabus mastery.',
      'Filters effortlessly between All, Pending, and Completed topics.',
      'Allows exporting your syllabus checklist as a progress report.',
    ],
    faqs: [
      {
        question: 'Can I track more than one exam at the same time?',
        answer:
          'Yes. You can create multiple exams and switch between them at any time while keeping each syllabus separate.',
      },
      {
        question: 'How is the preparation percentage calculated?',
        answer:
          'Preparation percentage equals (Completed Topics ÷ Total Syllabus Topics) × 100, rounded to one decimal place.',
      },
      {
        question: 'Can I paste multiple topics quickly?',
        answer:
          'Yes. You can add topics one by one or use the bulk add box to enter multiple syllabus topics separated by new lines.',
      },
    ],
    relatedSlugs: ['exam-countdown-calculator', 'revision-planner', 'study-planner'],
    privacyNote:
      'Your exams and syllabus checklists are processed and stored locally in your browser with zero server transmission.',
  },
  {
    slug: 'marks-percentage-calculator',
    name: 'Marks Percentage Calculator',
    shortDescription:
      'Calculate overall percentage, total marks obtained, and subject-wise performance across multiple subjects.',
    longDescription:
      'Quickly compute exact exam percentages for one subject or an entire report card. Enter obtained marks and maximum marks for each subject, add as many rows as needed, and view overall totals, aggregate percentage, and subject-wise percentages instantly.',
    seoTitle: 'Marks Percentage Calculator – Subject-Wise & Total Percentage | RajStudyBox',
    metaDescription:
      'Calculate total marks, overall percentage, and subject-wise percentages for school and college exams using RajStudyBox free online calculator.',
    category: 'grade-calculators',
    keywords: ['marks percentage', 'percentage calculator', 'exam marks', 'score percentage'],
    icon: 'Percent',
    popular: true,
    howToUse: [
      'Enter the name of each subject (optional), marks obtained, and maximum marks.',
      'Use Add Subject to include all papers from your exam.',
      'Review the instant calculation of total obtained marks, total maximum marks, and overall percentage.',
      'Copy or print the subject-wise summary table for your academic records.',
    ],
    exampleTitle: 'Example: 5-Subject Final Report Card',
    exampleSummary:
      'With scores of 92/100, 88/100, 79/100, 95/100, and 86/100, total obtained marks equal 440 out of 500, resulting in an overall percentage of 88.00%.',
    benefits: [
      'Supports subjects with different maximum marks (e.g., 50, 80, or 100).',
      'Validates inputs automatically so obtained marks never exceed maximum marks unnoticed.',
      'Shows highest-scoring and lowest-scoring subjects at a glance.',
      'Includes instant copy and print summary options.',
    ],
    faqs: [
      {
        question: 'What formula does the Marks Percentage Calculator use?',
        answer:
          'It divides the sum of obtained marks across all subjects by the sum of maximum marks, then multiplies by 100.',
      },
      {
        question: 'Can I mix subjects with 100 maximum marks and 50 maximum marks?',
        answer:
          'Yes. Each subject row accepts its own maximum marks value, and the aggregate formula weights totals accurately.',
      },
      {
        question: 'Are decimal marks supported?',
        answer:
          'Yes. You can enter fractional scores such as 74.5 out of 80.',
      },
    ],
    relatedSlugs: ['grade-calculator', 'cgpa-calculator', 'gpa-calculator'],
    privacyNote:
      'All mark calculations happen directly in your browser. No academic scores are recorded or transmitted externally.',
  },
  {
    slug: 'cgpa-calculator',
    name: 'CGPA Calculator',
    shortDescription:
      'Calculate cumulative GPA across multiple semesters with transparent grading scale and method explanations.',
    longDescription:
      'Compute your Cumulative Grade Point Average (CGPA) accurately across semesters using either equal-weight semester averages or credit-weighted semester calculations. Choose your institution’s scale (10.0, 4.0, or 5.0) with clear documentation of the selected method.',
    seoTitle: 'CGPA Calculator – Multi-Semester Cumulative GPA Tool | RajStudyBox',
    metaDescription:
      'Calculate your multi-semester CGPA on a 10-point, 4-point, or 5-point scale with clear weighted and unweighted method explanations on RajStudyBox.',
    category: 'grade-calculators',
    keywords: ['cgpa calculator', 'cumulative gpa', 'semester sgpa', 'university cgpa'],
    icon: 'GraduationCap',
    popular: true,
    howToUse: [
      'Select your grading scale (10.0, 4.0, or 5.0) and choose whether to weight semesters by credits.',
      'Enter each semester’s SGPA / GPA and, when credit-weighted mode is active, total semester credits.',
      'Add additional semesters with the Add Semester button.',
      'Inspect your cumulative CGPA along with a transparent breakdown of the exact formula applied.',
    ],
    exampleTitle: 'Example: 4-Semester Credit-Weighted CGPA (10-Point Scale)',
    exampleSummary:
      'Sem 1: 8.4 SGPA (20 credits), Sem 2: 8.8 SGPA (22 credits), Sem 3: 9.1 SGPA (24 credits), Sem 4: 8.9 SGPA (22 credits) → Total Credit Points 775.8 ÷ 88 Credits = 8.82 CGPA.',
    benefits: [
      'Supports both Simple Average and Credit-Weighted CGPA methods.',
      'Works cleanly across 10.0, 4.0, and 5.0 grading systems.',
      'Transparently explains formulas without assuming a single universal CGPA-to-percentage multiplier.',
      'Allows optional custom percentage multiplier if your university provides an official rule.',
    ],
    faqs: [
      {
        question: 'Why does RajStudyBox not hardcode one CGPA-to-percentage conversion?',
        answer:
          'Different universities and boards use completely different conversion formulas (such as ×9.5, ×10, or custom offset formulas). We avoid guessing and let you optionally enter your institution’s official formula if needed.',
      },
      {
        question: 'Should I use Credit-Weighted or Simple Average mode?',
        answer:
          'Most universities calculate CGPA using Credit-Weighted mode (Sum of SGPA × Semester Credits ÷ Total Credits). If every semester carries equal credits, both methods give the same result.',
      },
      {
        question: 'Can I add up to 8 or 10 semesters?',
        answer:
          'Yes. You can add as many semesters as your degree program requires.',
      },
    ],
    relatedSlugs: ['gpa-calculator', 'marks-percentage-calculator', 'grade-calculator'],
    privacyNote:
      'Your semester grades are calculated locally inside your browser and are never sent to any external server.',
  },
  {
    slug: 'gpa-calculator',
    name: 'GPA Calculator',
    shortDescription:
      'Calculate weighted semester GPA from course credits and grade points across all enrolled subjects.',
    longDescription:
      'Determine your exact semester Grade Point Average (GPA) by entering course credits and either letter grades or numerical grade points. Supports 4.0 and 10.0 scales with live weighted quality-point breakdowns.',
    seoTitle: 'Weighted GPA Calculator – Course Credits & Grade Points | RajStudyBox',
    metaDescription:
      'Calculate weighted semester GPA from course credits and grade points on a 4.0 or 10.0 scale with RajStudyBox free online GPA calculator.',
    category: 'grade-calculators',
    keywords: ['gpa calculator', 'weighted gpa', 'course credits', 'grade points', 'sgpa'],
    icon: 'Award',
    howToUse: [
      'Choose your institution’s grade point scale (4.0 US/International scale or 10.0 scale).',
      'Enter each course name, credit hours, and either pick a letter grade or enter exact grade points.',
      'Add or remove courses to match your semester load.',
      'View your weighted GPA, total credits, and total quality points immediately.',
    ],
    exampleTitle: 'Example: 4-Course College Semester (4.0 Scale)',
    exampleSummary:
      'Calculus (4 credits, 3.7), Computer Science (4 credits, 4.0), History (3 credits, 3.3), English (3 credits, 3.7) → 51.8 quality points ÷ 14 credits = 3.70 GPA.',
    benefits: [
      'Accurately weights high-credit labs and core courses above lower-credit electives.',
      'Supports direct numeric grade point entry or quick letter-grade presets.',
      'Displays quality points per course so you can verify every calculation step.',
      'Copy or print your semester GPA summary in one click.',
    ],
    faqs: [
      {
        question: 'How is weighted GPA calculated?',
        answer:
          'For each course, multiply Course Credits by Grade Points to get Quality Points. Then divide the sum of Quality Points by the sum of Course Credits.',
      },
      {
        question: 'Can I enter decimal credit hours like 1.5 or 3.5?',
        answer:
          'Yes. The credit input accepts both whole numbers and decimals.',
      },
      {
        question: 'Can I switch between 4.0 and 10.0 scales?',
        answer:
          'Yes. Toggle the scale selector at the top to switch letter grade mappings and maximum grade point validation.',
      },
    ],
    relatedSlugs: ['cgpa-calculator', 'grade-calculator', 'marks-percentage-calculator'],
    privacyNote:
      'Course names, credits, and grades remain private in your browser with no external data transfer.',
  },
  {
    slug: 'grade-calculator',
    name: 'Grade Calculator',
    shortDescription:
      'Calculate your letter grade and percentage from marks using customizable institution grade thresholds.',
    longDescription:
      'Convert raw exam marks into clear letter grades and performance labels. Because schools and colleges use different grading cutoffs, you can fully customize grade ranges and boundaries to match your exact syllabus.',
    seoTitle: 'Grade Calculator – Custom Grade Ranges & Percentage Tool | RajStudyBox',
    metaDescription:
      'Calculate percentage and letter grade from obtained and maximum marks using customizable grade boundaries on RajStudyBox.',
    category: 'grade-calculators',
    keywords: ['grade calculator', 'letter grade', 'grade scale', 'marks to grade'],
    icon: 'FileSpreadsheet',
    howToUse: [
      'Enter your obtained marks and the maximum possible marks.',
      'Inspect the active grade scale or customize the minimum percentage threshold for each letter grade.',
      'Add or delete custom grade tiers if your school uses a unique grading table.',
      'View your exact percentage, matched letter grade, and distance to the next grade tier.',
    ],
    exampleTitle: 'Example: Checking Distance to an A Grade',
    exampleSummary:
      'Scoring 87 out of 100 yields 87.00% (Grade A- / B+ depending on your table) and shows that 3 additional marks are needed to cross a 90% A threshold.',
    benefits: [
      'Fully editable grade ranges eliminate mismatches with local school policies.',
      'Calculates how many marks separate you from the next higher grade.',
      'Includes quick presets (Standard A–F and Distinction/First Class scales).',
      'Instant validation warns about invalid scores or overlapping thresholds.',
    ],
    faqs: [
      {
        question: 'Can I customize the grade boundaries?',
        answer:
          'Yes. Every grade label and minimum percentage cutoff can be edited, added, or reset to defaults anytime.',
      },
      {
        question: 'What happens if I enter marks greater than maximum marks?',
        answer:
          'The calculator highlights the input validation error immediately so you can fix typos before relying on the result.',
      },
      {
        question: 'Does this save my custom grade scale?',
        answer:
          'Yes. Your customized grade thresholds are stored locally in your browser so you do not have to re-enter them.',
      },
    ],
    relatedSlugs: ['marks-percentage-calculator', 'gpa-calculator', 'cgpa-calculator'],
    privacyNote:
      'Marks and custom grade scales are computed locally in your browser and never shared externally.',
  },
  {
    slug: 'attendance-calculator',
    name: 'Attendance Calculator',
    shortDescription:
      'Check your current attendance percentage and see exactly how many classes you must attend or can miss.',
    longDescription:
      'Avoid attendance shortages before exams. Enter your total classes held, classes attended, and required minimum attendance percentage (such as 75% or 80%) to see your exact standing, missed classes, and the exact number of consecutive classes needed to reach your target.',
    seoTitle: 'Attendance Calculator – Check Percentage & Classes Needed | RajStudyBox',
    metaDescription:
      'Calculate your current attendance percentage, missed classes, classes required to reach 75% or any target, and safe bunk buffer on RajStudyBox.',
    category: 'grade-calculators',
    secondaryCategories: ['exam-preparation'],
    keywords: ['attendance calculator', '75 percent attendance', 'classes needed', 'college attendance'],
    icon: 'UserCheck',
    popular: true,
    howToUse: [
      'Enter the total number of classes conducted so far.',
      'Enter the number of classes you have attended.',
      'Set your institution’s target attendance percentage (default is 75%).',
      'Review your current attendance percentage, missed count, and classes required to reach or safely maintain your goal.',
    ],
    exampleTitle: 'Example: Recovering Toward a 75% Requirement',
    exampleSummary:
      'If you attended 28 out of 40 classes (70.0%), you missed 12 classes and need to attend the next 8 consecutive classes (reaching 36/48) to hit 75.0%.',
    benefits: [
      'Gives exact integer counts of classes needed to recover below-target attendance.',
      'Shows how many upcoming classes you can safely miss when already above target.',
      'Lets you simulate future classes with a quick scenario preview.',
      'Clear status indicators with explicit text labels for accessible readability.',
    ],
    faqs: [
      {
        question: 'How are classes needed to reach the target percentage calculated?',
        answer:
          'We solve (Attended + x) / (Total + x) ≥ Target/100 for the smallest whole number x, assuming you attend each upcoming class consecutively.',
      },
      {
        question: 'What if my target is 100% and I already missed a class?',
        answer:
          'Mathematically, once a class has been missed, reaching strictly 100% is no longer possible—the tool explains this clearly instead of showing broken numbers.',
      },
      {
        question: 'Can I change the target from 75% to 80% or 85%?',
        answer:
          'Yes. Use the quick target buttons (65%, 75%, 80%, 85%, 90%) or type any custom percentage.',
      },
    ],
    relatedSlugs: ['study-timetable-maker', 'exam-countdown-calculator', 'marks-percentage-calculator'],
    privacyNote:
      'Attendance numbers stay strictly inside your browser session and are never sent to any third-party service.',
  },
  {
    slug: 'exam-countdown-calculator',
    name: 'Exam Countdown Calculator',
    shortDescription:
      'Track live days, hours, and minutes remaining for multiple upcoming exams in one organized countdown board.',
    longDescription:
      'Keep every exam deadline front and center with live countdown timers. Add multiple exams with dates, times, and optional notes, watch days, hours, minutes, and seconds tick down in real time, and organize your final preparation weeks.',
    seoTitle: 'Exam Countdown Calculator – Live Days & Hours Remaining | RajStudyBox',
    metaDescription:
      'Track remaining days, hours, and minutes until your exams with support for multiple saved exam countdowns on RajStudyBox.',
    category: 'exam-preparation',
    secondaryCategories: ['time-management'],
    keywords: ['exam countdown', 'days until exam', 'exam timer', 'date countdown'],
    icon: 'Timer',
    howToUse: [
      'Enter your exam title (for example, "Chemistry Paper 1").',
      'Pick the exam date and start time.',
      'Click Add Exam Countdown to display a live ticking timer card.',
      'Add as many exams as you have this term—they sort automatically by soonest date.',
    ],
    exampleTitle: 'Example: Multi-Paper Final Exam Week',
    exampleSummary:
      'Add Mathematics (June 12, 09:00), Physics (June 15, 09:00), and Computer Science (June 18, 14:00) to prioritize whichever paper arrives first.',
    benefits: [
      'Live second-by-second countdown showing days, hours, minutes, and seconds.',
      'Supports multiple exams sorted chronologically with closest exam highlighted.',
      'Automatically persists saved exams in localStorage across visits.',
      'Clearly marks completed past exams separately from upcoming ones.',
    ],
    faqs: [
      {
        question: 'Does the countdown update automatically without refreshing?',
        answer:
          'Yes. Every active countdown updates live every second while the page is open.',
      },
      {
        question: 'Can I track multiple exams at once?',
        answer:
          'Yes. You can add an entire exam timetable and view each paper’s remaining time side by side.',
      },
      {
        question: 'Which timezone does the Exam Countdown Calculator use?',
        answer:
          'It automatically uses your device’s local clock and timezone so countdown times match your real exam schedule.',
      },
    ],
    relatedSlugs: ['exam-preparation-tracker', 'revision-planner', 'study-timetable-maker'],
    privacyNote:
      'Your saved exam dates stay inside your browser’s local storage and are never shared externally.',
  },
  {
    slug: 'study-hours-calculator',
    name: 'Study Hours Calculator',
    shortDescription:
      'Calculate true net study time from start/end times and breaks, with daily and weekly totals.',
    longDescription:
      'Measure how many focused hours you actually study each day and week. Log study sessions with start time, end time, subject, and break durations to calculate exact net study time, break ratios, and weekly totals.',
    seoTitle: 'Study Hours Calculator – Net Daily & Weekly Study Time | RajStudyBox',
    metaDescription:
      'Calculate actual net study hours by subtracting breaks from start and end times, and track daily and weekly study totals on RajStudyBox.',
    category: 'time-management',
    keywords: ['study hours calculator', 'study time tracker', 'daily study total', 'break deduction'],
    icon: 'Clock3',
    howToUse: [
      'Select the day of the week, enter a subject label, and set your session start and end times.',
      'Enter total break minutes taken during that session.',
      'Click Add Session to log the net focused duration automatically.',
      'Review your daily breakdown and weekly total hours in the summary dashboard.',
    ],
    exampleTitle: 'Example: Evening Deep Study Block',
    exampleSummary:
      'Studying from 18:00 to 21:30 (3h 30m gross) with 25 minutes of breaks yields 3h 05m of actual focused study time.',
    benefits: [
      'Separates gross desk time from genuine focused study hours.',
      'Handles overnight study sessions crossing midnight cleanly.',
      'Aggregates totals by day of the week plus overall weekly average.',
      'Saves logged sessions locally and supports CSV/text export.',
    ],
    faqs: [
      {
        question: 'What if my study session starts at 22:30 and ends at 01:00?',
        answer:
          'If the end time is earlier than the start time, the calculator automatically treats it as an overnight session ending the next morning (2h 30m gross).',
      },
      {
        question: 'What if break minutes exceed the total session duration?',
        answer:
          'Input validation catches this immediately and displays a clear error message so totals stay accurate.',
      },
      {
        question: 'Can I reset my weekly log at the start of a new week?',
        answer:
          'Yes. Click Clear Log anytime to start fresh for a new week.',
      },
    ],
    relatedSlugs: ['pomodoro-study-timer', 'study-timetable-maker', 'reading-time-calculator'],
    privacyNote:
      'Your logged study sessions remain locally on your device in browser storage.',
  },
  {
    slug: 'pomodoro-study-timer',
    name: 'Pomodoro Study Timer',
    shortDescription:
      'Boost study concentration with customizable 25/5/15-minute focus intervals, session counts, and optional audio chimes.',
    longDescription:
      'Maintain deep focus without mental fatigue using the Pomodoro Technique. Run structured 25-minute focus intervals followed by 5-minute short breaks and 15-minute long breaks, customize durations freely, track completed sessions, and toggle gentle Web Audio chimes.',
    seoTitle: 'Pomodoro Study Timer – Customizable 25/5 Focus Timer | RajStudyBox',
    metaDescription:
      'Stay focused with a free online Pomodoro study timer featuring editable focus and break durations, session counter, and optional sound alert.',
    category: 'time-management',
    keywords: ['pomodoro timer', 'study timer', 'focus timer', '25 minute timer'],
    icon: 'Hourglass',
    popular: true,
    howToUse: [
      'Choose Focus, Short Break, or Long Break mode (defaults are 25, 5, and 15 minutes).',
      'Optionally adjust the custom durations or toggle the completion chime sound.',
      'Press Start to begin your focused study block, and Pause or Reset whenever needed.',
      'Watch completed focus sessions accumulate in the session counter and page title.',
    ],
    exampleTitle: 'Example: 4-Cycle Exam Prep Block',
    exampleSummary:
      'Complete four 25-minute focus sessions separated by 5-minute short breaks, then reward yourself with a 15-minute long break for 100 minutes of high-focus study.',
    benefits: [
      'Editable focus, short break, and long break lengths adapt to your study style.',
      'Generates a clean built-in audio chime using Web Audio API without external audio files.',
      'Updates the browser tab title with live remaining time while you read notes.',
      'Persists completed session count and custom timer settings locally.',
    ],
    faqs: [
      {
        question: 'Can I change the default 25-minute focus interval to 50 minutes?',
        answer:
          'Yes. Open the Timer Settings panel below the clock to edit Focus, Short Break, and Long Break durations between 1 and 120 minutes.',
      },
      {
        question: 'Can I mute the notification sound in a quiet library?',
        answer:
          'Yes. Toggle Sound Alert off at any time for completely silent visual countdowns.',
      },
      {
        question: 'Does the timer suggest a long break automatically?',
        answer:
          'Yes. After every 4 completed focus sessions, the timer transitions smoothly to a Long Break phase.',
      },
    ],
    relatedSlugs: ['study-hours-calculator', 'study-planner', 'reading-time-calculator'],
    privacyNote:
      'Timer preferences and session counts are saved strictly in your browser with zero tracking.',
  },
  {
    slug: 'reading-time-calculator',
    name: 'Reading Time Calculator',
    shortDescription:
      'Estimate how long it will take to read essays, chapters, or study notes with adjustable WPM reading speeds.',
    longDescription:
      'Plan your reading workload accurately before diving into chapters, research articles, or presentations. Paste your study text, choose a reading speed (slow study pace, average reading, fast skimming, or custom WPM), and get exact reading and speaking time estimates.',
    seoTitle: 'Reading Time Calculator – Estimate Study & Speech Duration | RajStudyBox',
    metaDescription:
      'Paste text to count words and estimate reading and speaking time with customizable WPM speed presets on RajStudyBox.',
    category: 'time-management',
    secondaryCategories: ['notes-organization'],
    keywords: ['reading time calculator', 'wpm calculator', 'study reading time', 'speech time'],
    icon: 'BookOpenText',
    howToUse: [
      'Paste or type your chapter text, essay, or revision notes into the text area.',
      'Select a reading speed preset (Careful Study 130 WPM, Average 200 WPM, Fast 260 WPM) or drag the custom WPM slider.',
      'View the calculated word count, exact reading time, and slow-vs-fast comparison.',
      'Copy the reading estimate or clear the editor to measure another passage.',
    ],
    exampleTitle: 'Example: Estimating a 2,400-Word Textbook Chapter',
    exampleSummary:
      'At a careful textbook study speed of 150 WPM, a 2,400-word chapter takes approximately 16 minutes of focused reading, whereas skimming at 250 WPM takes under 10 minutes.',
    benefits: [
      'Adjustable WPM slider matches both dense technical textbooks and light prose.',
      'Simultaneously estimates aloud presentation/speech duration.',
      'Real-time updates as you type or paste.',
      'Zero word limits and completely private local processing.',
    ],
    faqs: [
      {
        question: 'What is a realistic reading speed for studying textbooks?',
        answer:
          'While average silent reading speed is around 200–230 words per minute, deep textbook comprehension with note-taking is typically closer to 120–160 WPM.',
      },
      {
        question: 'Is my pasted essay or text uploaded anywhere?',
        answer:
          'No. Everything is analyzed directly inside your browser memory.',
      },
      {
        question: 'Does it also estimate speaking time for oral presentations?',
        answer:
          'Yes. Alongside silent reading time, it displays an estimated speaking duration at ~130 WPM.',
      },
    ],
    relatedSlugs: ['word-counter', 'pomodoro-study-timer', 'study-hours-calculator'],
    privacyNote:
      'Text pasted into the Reading Time Calculator never leaves your browser.',
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortDescription:
      'Count words, characters, sentences, paragraphs, and reading time instantly for essays and assignments.',
    longDescription:
      'Check essay length requirements and tighten your academic writing with an instant, distraction-free Word Counter. Measure words, characters (with and without spaces), sentences, paragraphs, average word length, and estimated reading time in real time.',
    seoTitle: 'Word Counter – Count Words, Characters, Sentences & Paragraphs | RajStudyBox',
    metaDescription:
      'Count words, characters, sentences, paragraphs, and reading time instantly for essays and assignments using RajStudyBox free Word Counter.',
    category: 'notes-organization',
    keywords: ['word counter', 'character count', 'sentence counter', 'essay word count'],
    icon: 'FileText',
    howToUse: [
      'Type or paste your essay, report, or study summary into the writing area.',
      'Watch live metrics update for words, characters, sentences, paragraphs, and reading time.',
      'Use Copy Text to copy your edited draft or Clear to start fresh.',
      'Check the optional target word count meter to hit assignment limits precisely.',
    ],
    exampleTitle: 'Example: 500-Word Scholarship Essay Check',
    exampleSummary:
      'Paste your draft and set a 500-word target to instantly verify whether you are at 482 words (18 words remaining) and confirm balanced paragraph counts.',
    benefits: [
      'Accurately counts words, characters with/without spaces, sentences, and paragraphs.',
      'Includes an optional word target progress tracker for strict assignment limits.',
      'Provides instant copy, download as .txt, and clear buttons.',
      'Runs locally with zero lag even on long research papers.',
    ],
    faqs: [
      {
        question: 'How does the Word Counter count sentences and paragraphs?',
        answer:
          'Sentences are counted by splitting on sentence-ending punctuation (. ! ?), and paragraphs are counted by non-empty blocks separated by line breaks.',
      },
      {
        question: 'Does it track characters without spaces too?',
        answer:
          'Yes. Both total characters (including spaces) and characters excluding whitespace are displayed side by side.',
      },
      {
        question: 'Is my essay saved on your servers?',
        answer:
          'Never. All counting happens purely in JavaScript inside your browser.',
      },
    ],
    relatedSlugs: ['reading-time-calculator', 'notes-organizer', 'flashcard-maker'],
    privacyNote:
      'Your essays and assignments are processed completely offline inside your browser and are never transmitted.',
  },
  {
    slug: 'notes-organizer',
    name: 'Notes Organizer',
    shortDescription:
      'Create, edit, search, and organize clean subject-based study notes saved securely in your browser.',
    longDescription:
      'Keep lecture notes, key formulas, and chapter summaries neatly sorted by subject. Create and edit rich plain-text study notes, filter by subject, search instantly across titles and bodies, copy or download individual notes, and store everything locally.',
    seoTitle: 'Notes Organizer – Subject-Wise Online Study Notes | RajStudyBox',
    metaDescription:
      'Create, edit, search, and organize study notes by subject locally in your browser with RajStudyBox free Notes Organizer.',
    category: 'notes-organization',
    keywords: ['notes organizer', 'study notes', 'subject notes', 'online notebook'],
    icon: 'NotebookPen',
    howToUse: [
      'Click New Note, enter a clear note title, assign a subject, and write your key concepts.',
      'Click Save Note to store it immediately in your local notebook.',
      'Use the search bar or subject filter to locate any formula or chapter summary in seconds.',
      'Edit, copy, export as .txt, or delete notes anytime.',
    ],
    exampleTitle: 'Example: Organizing Organic Chemistry Reaction Notes',
    exampleSummary:
      'Create separate notes under "Chemistry" for "Alkenes & Addition Reactions" and "Functional Group Priority", then search "alkene" before a quiz to pull up the exact summary instantly.',
    benefits: [
      'Clean two-column workspace for browsing and editing study notes quickly.',
      'Instant keyword search across titles, subjects, and note bodies.',
      'One-click copy and plain-text download for backup or printing.',
      'Persists automatically in localStorage with zero account sign-up.',
    ],
    faqs: [
      {
        question: 'Where are my study notes stored?',
        answer:
          'All notes are saved inside your browser’s localStorage on your current device. Use the Export All button anytime to keep a backup file.',
      },
      {
        question: 'Can I organize notes across multiple subjects?',
        answer:
          'Yes. Assign any subject name when creating or editing a note, and filter by subject using the dropdown or subject list.',
      },
      {
        question: 'Can I search inside the body of my notes?',
        answer:
          'Yes. The search input matches words in the note title, subject name, and full note content.',
      },
    ],
    relatedSlugs: ['flashcard-maker', 'word-counter', 'revision-planner'],
    privacyNote:
      'Your study notes stay private in your browser localStorage and are never uploaded to external servers.',
  },
  {
    slug: 'flashcard-maker',
    name: 'Flashcard Maker',
    shortDescription:
      'Build custom Q&A study flashcards, organize decks by subject, flip cards, and test recall in practice mode.',
    longDescription:
      'Turn active recall into a daily habit with an interactive Flashcard Maker. Create question-and-answer cards grouped by subject, edit or remove cards anytime, flip cards with smooth 3D transitions, and run shuffled Practice Mode sessions tracking known vs. review-again cards.',
    seoTitle: 'Flashcard Maker – Create, Flip & Practice Study Flashcards | RajStudyBox',
    metaDescription:
      'Create subject-organized study flashcards, flip cards interactively, and test your memory in practice mode locally on RajStudyBox.',
    category: 'notes-organization',
    secondaryCategories: ['quiz-practice'],
    keywords: ['flashcard maker', 'study flashcards', 'active recall', 'flip cards'],
    icon: 'Layers',
    popular: true,
    howToUse: [
      'Enter a subject name, front-side question or term, and back-side answer or definition.',
      'Click Add Flashcard to save the card to your local deck.',
      'Switch to Practice Mode, filter by subject, and click any card (or press Space) to flip between Question and Answer.',
      'Mark cards as Mastered or Needs Review to focus on weaker concepts.',
    ],
    exampleTitle: 'Example: Anatomy & Vocabulary Active Recall Deck',
    exampleSummary:
      'Create a "Biology" deck with front "What organelle generates ATP via cellular respiration?" and back "Mitochondria", then shuffle and drill until every card is marked Mastered.',
    benefits: [
      'Interactive flippable card stage with keyboard support (Space to flip, Left/Right arrows to navigate).',
      'Separate Manage Deck and Practice Mode views keep creating and studying distraction-free.',
      'Tracks session mastery progress and lets you shuffle cards anytime.',
      'Saves your complete flashcard library automatically in localStorage.',
    ],
    faqs: [
      {
        question: 'Can I organize flashcards by different subjects?',
        answer:
          'Yes. Tag every flashcard with a subject name and filter both the deck view and practice mode by subject.',
      },
      {
        question: 'Can I edit a flashcard after creating it?',
        answer:
          'Yes. Click Edit on any card in the Manage Deck list to update its subject, question, or answer.',
      },
      {
        question: 'Will my flashcards stay saved when I close the browser?',
        answer:
          'Yes. Your cards are automatically saved in localStorage on your device.',
      },
    ],
    relatedSlugs: ['quiz-generator', 'notes-organizer', 'revision-planner'],
    privacyNote:
      'All flashcards and practice progress remain inside your browser storage with zero cloud upload.',
  },
  {
    slug: 'quiz-generator',
    name: 'Quiz Generator',
    shortDescription:
      'Build custom multiple-choice study quizzes manually, save quizzes locally, take them, and review scores with explanations.',
    longDescription:
      'Create your own self-assessment quizzes directly from your textbooks and lecture notes. Write a quiz title, add custom multiple-choice questions with optional answer explanations, save multiple quizzes locally, and switch into interactive Take Quiz mode for instant scoring and review.',
    seoTitle: 'Quiz Generator – Create & Take Custom Study Quizzes | RajStudyBox',
    metaDescription:
      'Manually build custom multiple-choice study quizzes with answer explanations, save them locally, and take interactive self-tests on RajStudyBox.',
    category: 'quiz-practice',
    keywords: ['quiz generator', 'custom quiz maker', 'study quiz', 'self test'],
    icon: 'CircleHelp',
    popular: true,
    howToUse: [
      'Set a clear title for your quiz (for example, "World Geography Chapter 4 Quiz").',
      'Add questions along with answer options, select the correct answer, and optionally add a brief explanation.',
      'Click Save Quiz to store it in your local quiz library.',
      'Switch to Take Quiz mode to answer each question, submit, and review your score alongside explanations.',
    ],
    exampleTitle: 'Example: Chapter Self-Check Quiz',
    exampleSummary:
      'Write 5 questions from your Physics Optics chapter with brief explanations for each formula, save the quiz locally, and retake it before your unit test until you score 100%.',
    benefits: [
      '100% honest manual authoring—you control every question, option, and explanation.',
      'Save multiple custom quizzes in your browser for repeated practice.',
      'Instant score calculation with detailed question-by-question answer review.',
      'Supports exporting quizzes as readable text or JSON backup.',
    ],
    faqs: [
      {
        question: 'Does this Quiz Generator automatically invent questions with AI?',
        answer:
          'No. RajStudyBox Quiz Generator is a 100% local manual quiz builder so you can author accurate questions directly from your real syllabus and textbooks.',
      },
      {
        question: 'Can I add explanations for why an answer is correct?',
        answer:
          'Yes. Every question has an optional Explanation field that appears on the results screen after you submit the quiz.',
      },
      {
        question: 'Can I save and retake multiple quizzes?',
        answer:
          'Yes. All created quizzes are saved in localStorage and can be taken, edited, or deleted anytime.',
      },
    ],
    relatedSlugs: ['mcq-test-maker', 'flashcard-maker', 'exam-preparation-tracker'],
    privacyNote:
      'All quizzes you author and all quiz scores stay completely local inside your browser.',
  },
  {
    slug: 'mcq-test-maker',
    name: 'MCQ Test Maker',
    shortDescription:
      'Build timed four-option MCQ tests, run exam mode with a countdown timer, review answers, and print or export test papers.',
    longDescription:
      'Simulate real multiple-choice exam conditions for students or self-study. Author four-option MCQ questions, configure a test duration in minutes, run the live timed exam with automatic submission when time expires, inspect complete answer keys, and print or export formatted test papers.',
    seoTitle: 'MCQ Test Maker – Timed Multiple-Choice Test Builder & Exporter | RajStudyBox',
    metaDescription:
      'Create timed four-option MCQ tests, take tests with instant scoring and answer keys, and print or export exam papers on RajStudyBox.',
    category: 'quiz-practice',
    secondaryCategories: ['exam-preparation'],
    keywords: ['mcq test maker', 'multiple choice test', 'timed exam', 'print test paper'],
    icon: 'CheckSquare',
    howToUse: [
      'Enter your test title and set the exam duration in minutes.',
      'Add four-option MCQ questions (A, B, C, D) and select the correct option for each question.',
      'Click Start Timed Test to take the exam under a live countdown timer, or use Print / Export to create a paper handout.',
      'Submit the test to view your score, percentage, and complete correct-answer review.',
    ],
    exampleTitle: 'Example: 15-Minute Competitive Exam Drill',
    exampleSummary:
      'Create a 10-question, 15-minute Quantitative Aptitude MCQ test, take it under timed conditions, verify your accuracy, and print a clean question sheet + answer key.',
    benefits: [
      'Strict four-option (A–D) exam format tailored to school and competitive exams.',
      'Built-in live countdown timer with automatic submission when time runs out.',
      'Clean printable question sheet and separate answer key export.',
      'Persists your test draft locally so you never lose authored questions.',
    ],
    faqs: [
      {
        question: 'What happens if the test timer reaches zero?',
        answer:
          'The test submits automatically with all answers selected so far and immediately opens your score and answer review.',
      },
      {
        question: 'Can I print a clean question sheet without showing answers on the same page?',
        answer:
          'Yes. Use the Export Question Paper (TXT) or Print Paper option to generate a clean student test sheet with the Answer Key placed separately at the end.',
      },
      {
        question: 'Can I edit an existing MCQ question before starting the test?',
        answer:
          'Yes. Click Edit on any question in your test list to revise the prompt, options, or correct answer.',
      },
    ],
    relatedSlugs: ['quiz-generator', 'exam-preparation-tracker', 'pomodoro-study-timer'],
    privacyNote:
      'MCQ tests, answer keys, and scores are created and stored locally in your browser.',
  },
];

export function getToolBySlug(slug: string): StudyToolMeta | undefined {
  return STUDY_TOOLS.find((tool) => tool.slug === slug);
}

export function getPopularTools(): StudyToolMeta[] {
  return STUDY_TOOLS.filter((tool) => tool.popular);
}

export function getToolsByCategory(category: CategorySlug): StudyToolMeta[] {
  return STUDY_TOOLS.filter(
    (tool) =>
      tool.category === category ||
      (tool.secondaryCategories && tool.secondaryCategories.includes(category))
  );
}

export function getPrimaryToolsByCategory(category: CategorySlug): StudyToolMeta[] {
  return STUDY_TOOLS.filter((tool) => tool.category === category);
}

export function searchTools(query: string): StudyToolMeta[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return STUDY_TOOLS;
  return STUDY_TOOLS.filter((tool) => {
    const haystack = [
      tool.name,
      tool.shortDescription,
      tool.category.replace('-', ' '),
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(trimmed);
  });
}
