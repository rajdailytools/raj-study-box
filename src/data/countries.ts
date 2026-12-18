export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryProfile {
  slug: CountrySlug;
  name: string;
  shortName: string;
  flag: string;
  educationFocus: string;
  gradingSummary: string;
  examExamples: string[];
  preferredGpaScale: '10' | '4' | '5' | '7' | 'german-5' | 'french-20' | 'custom';
  defaultTargetAttendance: number;
  countryNote: string;
  seoTitle: string;
  metaDescription: string;
}

export const COUNTRIES: CountryProfile[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    educationFocus: '10-Point CGPA, Percentage & Competitive Exams',
    gradingSummary:
      'Commonly uses 0–100% marks and 10-point CGPA/SGPA scales (CBSE, ICSE, AICTE, UGC, and state universities). Conversion rules vary by institution.',
    examExamples: ['CBSE & ICSE Boards', 'JEE / NEET / CUET', 'GATE / UPSC', 'University Semester Exams'],
    preferredGpaScale: '10',
    defaultTargetAttendance: 75,
    countryNote:
      'Indian institutions vary widely on CGPA-to-percentage formulas (for example ×9.5, ×10, or university-specific formulas) and minimum attendance rules (commonly 75%). Always confirm your university handbook.',
    seoTitle: 'Study Tools & Calculators for India – CGPA, Percentage & Attendance | RajStudyBox',
    metaDescription:
      'Free study planners, 10-point CGPA to percentage converters, 75% attendance calculators, and exam prep utilities tailored for students in India.',
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    educationFocus: '4.0 GPA, Credit Hours & AP / SAT Prep',
    gradingSummary:
      'Uses 4.0 unweighted GPA scales (A = 4.0, A- = 3.7, B+ = 3.3) alongside weighted AP/Honors scales and percentage letter grades.',
    examExamples: ['SAT / ACT', 'AP Exams', 'College Midterms & Finals', 'GRE / MCAT'],
    preferredGpaScale: '4',
    defaultTargetAttendance: 80,
    countryNote:
      'US high schools and universities frequently differ on plus/minus GPA values and honors weighting. Use custom grade thresholds when matching a specific syllabus.',
    seoTitle: 'Study Tools & GPA Calculators for United States (USA) | RajStudyBox',
    metaDescription:
      'Calculate 4.0 credit-weighted GPA, letter grades, study hours, and exam countdowns for US high school, college, and university students.',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    educationFocus: 'Honours Classifications, GCSE & A-Level Planning',
    gradingSummary:
      'Universities typically classify undergraduate degrees by percentage bands (First Class 70%+, Upper Second 2:1 60–69%, Lower Second 2:2 50–59%, Third 40–49%).',
    examExamples: ['GCSEs', 'A-Levels', 'University Honours Modules', 'UCAT / LNAT'],
    preferredGpaScale: 'custom',
    defaultTargetAttendance: 80,
    countryNote:
      'UK degree classification and module pass thresholds depend on individual university assessment regulations and year weighting.',
    seoTitle: 'Study Tools & Classification Calculators for UK Students | RajStudyBox',
    metaDescription:
      'Free study planners, UK Honours classification & percentage grade calculators, revision schedules, and Pomodoro timers for GCSE, A-Level, and university students.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    educationFocus: '4.0 / 4.3 GPA & Provincial Percentage Scales',
    gradingSummary:
      'Canadian universities use either 4.0, 4.3, 4.33, or 9.0/12.0 institutional scales alongside percentage grading depending on the province and university.',
    examExamples: ['Provincial High School Exams', 'University Term Finals', 'MCAT / LSAT', 'Waterloo / UofT Assessments'],
    preferredGpaScale: '4',
    defaultTargetAttendance: 80,
    countryNote:
      'Because Canadian GPA scales differ by university (for instance 4.0 vs. 4.33 vs. 12-point), customize your grade boundaries to match your registrar table.',
    seoTitle: 'Study Tools & GPA Calculators for Canada | RajStudyBox',
    metaDescription:
      'Free online study planners, customizable GPA and percentage calculators, and academic productivity tools for Canadian students.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    educationFocus: '7-Point GPA, WAM & ATAR Study Planning',
    gradingSummary:
      'Australian universities commonly use a 7-point GPA scale (HD = 7, D = 6, C = 5, P = 4) and Weighted Average Mark (WAM) percentages.',
    examExamples: ['HSC / VCE / QCE', 'University WAM & Finals', 'GAMSAT / UCAT ANZ', 'Semester Assessments'],
    preferredGpaScale: '7',
    defaultTargetAttendance: 80,
    countryNote:
      'High Distinction (HD) and Distinction (D) percentage cutoffs differ across Australian Group of Eight and state universities. Custom presets are included.',
    seoTitle: 'Study Tools, WAM & 7-Point GPA Calculators for Australia | RajStudyBox',
    metaDescription:
      'Calculate Australian 7-point GPA, WAM percentages, study timetables, and exam countdowns with free tools on RajStudyBox.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    educationFocus: 'German 1.0–5.0 Scale & Abitur / ECTS Planning',
    gradingSummary:
      'Uses the inverted 1.0 (Sehr Gut) to 4.0 (Ausreichend) passing scale, where lower numbers indicate stronger academic performance and 5.0 is fail.',
    examExamples: ['Abitur', 'University Klausuren (ECTS)', 'Staatsexamen', 'TestAS / TestDaF'],
    preferredGpaScale: 'german-5',
    defaultTargetAttendance: 80,
    countryNote:
      'German institutions convert percentages and foreign grades via configurable formulas (such as the Modified Bavarian Formula). Always verify official Prüfungsordnung rules.',
    seoTitle: 'Study Tools & 1.0–5.0 Grade Calculators for Germany | RajStudyBox',
    metaDescription:
      'Free study planners, configurable German 1.0–5.0 grading tools, ECTS credit planners, and focus timers for students in Germany.',
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    educationFocus: '0–20 Grading Scale, Baccalauréat & ECTS Tools',
    gradingSummary:
      'Academic grading in France predominantly uses a 0–20 scale (16+ Très Bien, 14+ Bien, 12+ Assez Bien, 10+ Passable/Admis).',
    examExamples: ['Baccalauréat', 'Classes Préparatoires', 'Licence / Master ECTS', 'Concours'],
    preferredGpaScale: 'french-20',
    defaultTargetAttendance: 80,
    countryNote:
      'French university and grande école coefficients vary by subject and stream; weighted averages should reflect official module coefficients.',
    seoTitle: 'Study Tools & 0–20 Scale Grade Calculators for France | RajStudyBox',
    metaDescription:
      'Organize revision schedules, compute weighted averages on the 0–20 scale, and track study hours for students in France.',
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    educationFocus: '4.0 GPA, Percentage & International Curricula',
    gradingSummary:
      'UAE schools and universities span UAE Ministry, British, American, IB, and CBSE curricula using 4.0 GPA and 100-point percentage frameworks.',
    examExamples: ['EmSAT / Ministry Finals', 'IGCSE / A-Level / IB', 'CBSE Gulf Exams', 'University Term Finals'],
    preferredGpaScale: '4',
    defaultTargetAttendance: 85,
    countryNote:
      'Because schools and universities across Abu Dhabi, Dubai, and Sharjah follow varied national and international curricula, customize grading scales to match your institution.',
    seoTitle: 'Study Tools & GPA Calculators for UAE Students | RajStudyBox',
    metaDescription:
      'Free GPA, percentage, attendance, and study planning tools built for UAE school, CBSE, British, IB, and university students.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    educationFocus: '5.0 CAP / GPA, 4.0 Poly GPA & O/A-Level Prep',
    gradingSummary:
      'Autonomous universities widely use a 5.0 CAP/GPA scale (A+/A = 5.0, A- = 4.5, B+ = 4.0), while polytechnics commonly use a 4.0 GPA scale.',
    examExamples: ['PSLE / O-Levels / A-Levels', 'Polytechnic Semester GPA', 'University CAP (5.0)', 'IB Diploma'],
    preferredGpaScale: '5',
    defaultTargetAttendance: 80,
    countryNote:
      'Grade point mappings differ between NUS/NTU/SMU and Singapore polytechnics; verify your institution’s S/U and GPA policy.',
    seoTitle: 'Study Tools, 5.0 CAP & 4.0 GPA Calculators for Singapore | RajStudyBox',
    metaDescription:
      'Calculate 5.0 university CAP or 4.0 polytechnic GPA, track revision schedules, and manage study hours for students in Singapore.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    educationFocus: '4.0 / 4.3 GPA, 100-Point S/A/B/C & Entrance Prep',
    gradingSummary:
      'Japanese universities commonly pair a 100-point scale (S 90+, A 80+, B 70+, C 60+) with 4.0 or 4.3 institutional GPA conversions.',
    examExamples: ['Common Test (Kyotsu Test)', 'University Entrance Exams', 'University Credits & GPA', 'JLPT / Certification Prep'],
    preferredGpaScale: '4',
    defaultTargetAttendance: 80,
    countryNote:
      'Japanese universities differ on whether S/AA maps to 4.0 or 4.3 and how attendance rules affect credit eligibility.',
    seoTitle: 'Study Tools & GPA Calculators for Japan Students | RajStudyBox',
    metaDescription:
      'Free study planners, configurable 4.0/4.3 GPA and S/A/B/C grade calculators, and focus timers for students in Japan.',
  },
];

export function getCountryBySlug(slug: string): CountryProfile | undefined {
  return COUNTRIES.find((country) => country.slug === slug);
}
