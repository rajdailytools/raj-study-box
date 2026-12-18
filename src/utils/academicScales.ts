import type { CountrySlug } from '../data/countries';

export interface CountryGradeBand {
  grade: string;
  minPercent: number;
  remark: string;
}

export interface GpaPresetOption {
  label: string;
  points: number;
}

export interface CountryScalePreset {
  country: CountrySlug;
  label: string;
  gpaMax: number;
  gpaPresets: GpaPresetOption[];
  gradeBands: CountryGradeBand[];
  cgpaMultipliers: { label: string; multiplier: number; offset: number; note: string }[];
  disclaimer: string;
}

export const COUNTRY_SCALE_PRESETS: Record<CountrySlug, CountryScalePreset> = {
  india: {
    country: 'india',
    label: 'India (10-Point CGPA / %)',
    gpaMax: 10,
    gpaPresets: [
      { label: 'O / A+ (10)', points: 10 },
      { label: 'A (9)', points: 9 },
      { label: 'B+ (8)', points: 8 },
      { label: 'B (7)', points: 7 },
      { label: 'C (6)', points: 6 },
      { label: 'P (5)', points: 5 },
      { label: 'F (0)', points: 0 },
    ],
    gradeBands: [
      { grade: 'Distinction', minPercent: 75, remark: 'First Class with Distinction' },
      { grade: 'First Class', minPercent: 60, remark: 'First Division' },
      { grade: 'Second Class', minPercent: 50, remark: 'Second Division' },
      { grade: 'Pass Class', minPercent: 40, remark: 'Minimum Passing' },
      { grade: 'Fail', minPercent: 0, remark: 'Below Passing Threshold' },
    ],
    cgpaMultipliers: [
      { label: '10× Direct Scale (e.g. many Engineering Universities)', multiplier: 10, offset: 0, note: 'Percentage = CGPA × 10' },
      { label: '9.5× Scale (CBSE Standard)', multiplier: 9.5, offset: 0, note: 'Percentage = CGPA × 9.5' },
      { label: 'VTU / Offset Scale (CGPA − 0.75) × 10', multiplier: 10, offset: -7.5, note: 'Percentage = (CGPA − 0.75) × 10' },
    ],
    disclaimer:
      'Indian boards and universities apply different CGPA-to-percentage formulas (such as ×9.5, ×10, or (CGPA − 0.75) × 10). Select your official rule or enter a custom multiplier/offset.',
  },
  usa: {
    country: 'usa',
    label: 'USA (4.0 GPA Scale)',
    gpaMax: 4,
    gpaPresets: [
      { label: 'A / A+ (4.0)', points: 4.0 },
      { label: 'A- (3.7)', points: 3.7 },
      { label: 'B+ (3.3)', points: 3.3 },
      { label: 'B (3.0)', points: 3.0 },
      { label: 'B- (2.7)', points: 2.7 },
      { label: 'C+ (2.3)', points: 2.3 },
      { label: 'C (2.0)', points: 2.0 },
      { label: 'D (1.0)', points: 1.0 },
      { label: 'F (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'A', minPercent: 93, remark: 'Excellent' },
      { grade: 'A-', minPercent: 90, remark: 'High Honors' },
      { grade: 'B+', minPercent: 87, remark: 'Very Good' },
      { grade: 'B', minPercent: 83, remark: 'Good' },
      { grade: 'B-', minPercent: 80, remark: 'Above Average' },
      { grade: 'C', minPercent: 73, remark: 'Satisfactory' },
      { grade: 'D', minPercent: 60, remark: 'Minimum Pass' },
      { grade: 'F', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: 'Linear 4.0 to Percentage (× 25)', multiplier: 25, offset: 0, note: 'Proportional 4.0 reference (× 25)' },
    ],
    disclaimer:
      'US high schools and universities vary on plus/minus cutoffs and honors weighting. Always check your institution’s syllabus.',
  },
  uk: {
    country: 'uk',
    label: 'UK (Honours Classification)',
    gpaMax: 4,
    gpaPresets: [
      { label: 'First Class 70%+ (4.0)', points: 4.0 },
      { label: 'Upper Second 2:1 60%+ (3.3)', points: 3.3 },
      { label: 'Lower Second 2:2 50%+ (2.7)', points: 2.7 },
      { label: 'Third Class 40%+ (2.0)', points: 2.0 },
      { label: 'Fail <40% (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'First (1st)', minPercent: 70, remark: 'First Class Honours' },
      { grade: '2:1', minPercent: 60, remark: 'Upper Second Class Honours' },
      { grade: '2:2', minPercent: 50, remark: 'Lower Second Class Honours' },
      { grade: 'Third (3rd)', minPercent: 40, remark: 'Third Class Honours' },
      { grade: 'Fail', minPercent: 0, remark: 'Below Honours Pass' },
    ],
    cgpaMultipliers: [
      { label: 'Linear 4.0 Reference (× 25)', multiplier: 25, offset: 0, note: 'UK degrees are primarily percentage-based' },
    ],
    disclaimer:
      'UK universities primarily evaluate degrees on percentage classifications rather than GPA; module weighting varies by institution.',
  },
  canada: {
    country: 'canada',
    label: 'Canada (4.0 / 4.3 Scale)',
    gpaMax: 4.3,
    gpaPresets: [
      { label: 'A+ (4.3)', points: 4.3 },
      { label: 'A (4.0)', points: 4.0 },
      { label: 'A- (3.7)', points: 3.7 },
      { label: 'B+ (3.3)', points: 3.3 },
      { label: 'B (3.0)', points: 3.0 },
      { label: 'C+ (2.3)', points: 2.3 },
      { label: 'C (2.0)', points: 2.0 },
      { label: 'D (1.0)', points: 1.0 },
      { label: 'F (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'A+', minPercent: 90, remark: 'Exceptional' },
      { grade: 'A', minPercent: 85, remark: 'Excellent' },
      { grade: 'A-', minPercent: 80, remark: 'Very Good' },
      { grade: 'B+', minPercent: 77, remark: 'Good' },
      { grade: 'B', minPercent: 73, remark: 'Competent' },
      { grade: 'C', minPercent: 63, remark: 'Satisfactory' },
      { grade: 'D', minPercent: 50, remark: 'Marginal Pass' },
      { grade: 'F', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '4.0 Scale Reference (× 25)', multiplier: 25, offset: 0, note: 'Approximate 4.0 reference' },
    ],
    disclaimer:
      'Canadian universities use 4.0, 4.3, 4.33, 9.0, or 12.0 scales depending on province and institution.',
  },
  australia: {
    country: 'australia',
    label: 'Australia (7.0 GPA / WAM)',
    gpaMax: 7,
    gpaPresets: [
      { label: 'HD – High Distinction (7)', points: 7 },
      { label: 'D – Distinction (6)', points: 6 },
      { label: 'C – Credit (5)', points: 5 },
      { label: 'P – Pass (4)', points: 4 },
      { label: 'F – Fail (0)', points: 0 },
    ],
    gradeBands: [
      { grade: 'HD', minPercent: 85, remark: 'High Distinction' },
      { grade: 'D', minPercent: 75, remark: 'Distinction' },
      { grade: 'C', minPercent: 65, remark: 'Credit' },
      { grade: 'P', minPercent: 50, remark: 'Pass' },
      { grade: 'F', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '7-Point Proportional Reference (× 14.2857)', multiplier: 14.2857, offset: 0, note: 'Use your university WAM formula for official transcripts' },
    ],
    disclaimer:
      'Australian HD/D cutoffs (e.g. 80% vs 85% for HD) vary across universities; edit bands to match your handbook.',
  },
  germany: {
    country: 'germany',
    label: 'Germany (1.0–5.0 Scale)',
    gpaMax: 5,
    gpaPresets: [
      { label: '1.0 – Sehr Gut (Best)', points: 1.0 },
      { label: '1.3 – Sehr Gut', points: 1.3 },
      { label: '1.7 – Gut', points: 1.7 },
      { label: '2.0 – Gut', points: 2.0 },
      { label: '2.7 – Befriedigend', points: 2.7 },
      { label: '3.0 – Befriedigend', points: 3.0 },
      { label: '4.0 – Ausreichend (Pass)', points: 4.0 },
      { label: '5.0 – Nicht bestanden', points: 5.0 },
    ],
    gradeBands: [
      { grade: '1.0–1.5 (Sehr Gut)', minPercent: 90, remark: 'Very Good' },
      { grade: '1.6–2.5 (Gut)', minPercent: 80, remark: 'Good' },
      { grade: '2.6–3.5 (Befriedigend)', minPercent: 65, remark: 'Satisfactory' },
      { grade: '3.6–4.0 (Ausreichend)', minPercent: 50, remark: 'Sufficient Pass' },
      { grade: '5.0 (Mangelhaft)', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '10-Point Reference (× 10)', multiplier: 10, offset: 0, note: 'For German inverted scales, use the Modified Bavarian Formula separately' },
    ],
    disclaimer:
      'Note: In Germany, 1.0 is the highest grade and 4.0 is the minimum passing grade (5.0 is fail).',
  },
  france: {
    country: 'france',
    label: 'France (0–20 Scale)',
    gpaMax: 20,
    gpaPresets: [
      { label: '18 – Très Bien', points: 18 },
      { label: '16 – Très Bien', points: 16 },
      { label: '14 – Bien', points: 14 },
      { label: '12 – Assez Bien', points: 12 },
      { label: '10 – Passable (Pass)', points: 10 },
      { label: '8 – Insuffisant', points: 8 },
    ],
    gradeBands: [
      { grade: 'Très Bien', minPercent: 80, remark: '16–20 / 20' },
      { grade: 'Bien', minPercent: 70, remark: '14–15.9 / 20' },
      { grade: 'Assez Bien', minPercent: 60, remark: '12–13.9 / 20' },
      { grade: 'Passable', minPercent: 50, remark: '10–11.9 / 20' },
      { grade: 'Ajourné', minPercent: 0, remark: 'Below 10 / 20' },
    ],
    cgpaMultipliers: [
      { label: '20-Point Scale to Percentage (× 5)', multiplier: 5, offset: 0, note: 'Percentage = (Score / 20) × 100' },
    ],
    disclaimer:
      'French grades use a 0–20 point scale where 10/20 is typically passing and 16+ is Très Bien.',
  },
  uae: {
    country: 'uae',
    label: 'UAE (4.0 GPA / %)',
    gpaMax: 4,
    gpaPresets: [
      { label: 'A (4.0)', points: 4.0 },
      { label: 'A- (3.7)', points: 3.7 },
      { label: 'B+ (3.3)', points: 3.3 },
      { label: 'B (3.0)', points: 3.0 },
      { label: 'C+ (2.3)', points: 2.3 },
      { label: 'C (2.0)', points: 2.0 },
      { label: 'D (1.0)', points: 1.0 },
      { label: 'F (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'A', minPercent: 90, remark: 'Excellent' },
      { grade: 'B+', minPercent: 85, remark: 'Very Good' },
      { grade: 'B', minPercent: 80, remark: 'Good' },
      { grade: 'C+', minPercent: 75, remark: 'Above Average' },
      { grade: 'C', minPercent: 70, remark: 'Satisfactory' },
      { grade: 'D', minPercent: 60, remark: 'Pass' },
      { grade: 'F', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '4.0 Scale Reference (× 25)', multiplier: 25, offset: 0, note: 'Adjust if your institution follows CBSE or UK rules' },
    ],
    disclaimer:
      'UAE schools follow Ministry, American, UK, IB, or Indian CBSE frameworks; customize boundaries to fit your school.',
  },
  singapore: {
    country: 'singapore',
    label: 'Singapore (5.0 CAP / 4.0 GPA)',
    gpaMax: 5,
    gpaPresets: [
      { label: 'A+ / A (5.0)', points: 5.0 },
      { label: 'A- (4.5)', points: 4.5 },
      { label: 'B+ (4.0)', points: 4.0 },
      { label: 'B (3.5)', points: 3.5 },
      { label: 'B- (3.0)', points: 3.0 },
      { label: 'C+ (2.5)', points: 2.5 },
      { label: 'C (2.0)', points: 2.0 },
      { label: 'D (1.0)', points: 1.0 },
      { label: 'F (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'A1 / A', minPercent: 75, remark: 'Distinction' },
      { grade: 'A2', minPercent: 70, remark: 'Very Good' },
      { grade: 'B3 / B4', minPercent: 60, remark: 'Merit' },
      { grade: 'C5 / C6', minPercent: 50, remark: 'Credit Pass' },
      { grade: 'F', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '5.0 CAP Scale (× 20)', multiplier: 20, offset: 0, note: 'Proportional 5.0 reference' },
    ],
    disclaimer:
      'Singapore universities generally use a 5.0 CAP scale while polytechnics use a 4.0 GPA scale.',
  },
  japan: {
    country: 'japan',
    label: 'Japan (4.0 / 4.3 & S/A/B/C)',
    gpaMax: 4,
    gpaPresets: [
      { label: 'S / AA (4.0)', points: 4.0 },
      { label: 'A (3.0)', points: 3.0 },
      { label: 'B (2.0)', points: 2.0 },
      { label: 'C (1.0)', points: 1.0 },
      { label: 'F (0.0)', points: 0.0 },
    ],
    gradeBands: [
      { grade: 'S / 秀', minPercent: 90, remark: 'Exemplary' },
      { grade: 'A / 優', minPercent: 80, remark: 'Excellent' },
      { grade: 'B / 良', minPercent: 70, remark: 'Good' },
      { grade: 'C / 可', minPercent: 60, remark: 'Pass' },
      { grade: 'F / 不可', minPercent: 0, remark: 'Fail' },
    ],
    cgpaMultipliers: [
      { label: '4.0 Scale Reference (× 25)', multiplier: 25, offset: 0, note: 'Check if your university uses a 4.3 maximum scale' },
    ],
    disclaimer:
      'Japanese universities differ between 4.0 and 4.3 max GPA scales and whether S/AA starts at 90% or 95%.',
  },
};

export function calculateLinearConversion(
  cgpa: number,
  maxScale: number,
  multiplier: number,
  offset = 0
): number | null {
  if (Number.isNaN(cgpa) || Number.isNaN(maxScale) || maxScale <= 0 || cgpa < 0 || cgpa > maxScale) {
    return null;
  }
  const result = cgpa * multiplier + offset;
  return Math.max(0, Math.min(100, result));
}

export function calculatePercentageToCgpa(
  percentage: number,
  divisor: number,
  maxScale: number,
  offset = 0
): number | null {
  if (
    Number.isNaN(percentage) ||
    Number.isNaN(divisor) ||
    divisor <= 0 ||
    percentage < 0 ||
    percentage > 100
  ) {
    return null;
  }
  const result = percentage / divisor + offset;
  return Math.max(0, Math.min(maxScale, result));
}
