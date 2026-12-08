import { useState, useMemo } from 'react';
import { Plus, Trash2, Copy, Check, RotateCcw } from 'lucide-react';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

interface CourseRow {
  id: string;
  name: string;
  credits: string;
  gradePoint: string;
}

type GpaScale = 4 | 10;

const PRESETS_4: { label: string; points: number }[] = [
  { label: 'A / A+ (4.0)', points: 4.0 },
  { label: 'A- (3.7)', points: 3.7 },
  { label: 'B+ (3.3)', points: 3.3 },
  { label: 'B (3.0)', points: 3.0 },
  { label: 'B- (2.7)', points: 2.7 },
  { label: 'C+ (2.3)', points: 2.3 },
  { label: 'C (2.0)', points: 2.0 },
  { label: 'D (1.0)', points: 1.0 },
  { label: 'F (0.0)', points: 0.0 },
];

const PRESETS_10: { label: string; points: number }[] = [
  { label: 'O / A+ (10)', points: 10 },
  { label: 'A (9)', points: 9 },
  { label: 'B+ (8)', points: 8 },
  { label: 'B (7)', points: 7 },
  { label: 'C (6)', points: 6 },
  { label: 'P (5)', points: 5 },
  { label: 'F (0)', points: 0 },
];

const INITIAL_COURSES: CourseRow[] = [
  { id: 'c1', name: 'Calculus II', credits: '4', gradePoint: '3.7' },
  { id: 'c2', name: 'Data Structures', credits: '4', gradePoint: '4.0' },
  { id: 'c3', name: 'World History', credits: '3', gradePoint: '3.3' },
  { id: 'c4', name: 'Academic Writing', credits: '3', gradePoint: '3.7' },
];

export function GpaCalculator() {
  const [scale, setScale] = useState<GpaScale>(4);
  const [courses, setCourses] = useState<CourseRow[]>(INITIAL_COURSES);
  const [copied, setCopied] = useState(false);

  const presets = scale === 4 ? PRESETS_4 : PRESETS_10;

  const handleScaleSwitch = (nextScale: GpaScale) => {
    setScale(nextScale);
    if (nextScale === 10) {
      setCourses([
        { id: generateId(), name: 'Engineering Mathematics', credits: '4', gradePoint: '9' },
        { id: generateId(), name: 'Operating Systems', credits: '4', gradePoint: '10' },
        { id: generateId(), name: 'Database Systems', credits: '3', gradePoint: '8' },
        { id: generateId(), name: 'Technical Communication', credits: '2', gradePoint: '9' },
      ]);
    } else {
      setCourses(INITIAL_COURSES);
    }
  };

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: generateId(), name: `Course ${prev.length + 1}`, credits: '3', gradePoint: '' },
    ]);
  };

  const updateCourse = (id: string, field: keyof CourseRow, val: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  const removeCourse = (id: string) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const handleReset = () => {
    setCourses([
      { id: generateId(), name: 'Course 1', credits: '3', gradePoint: '' },
      { id: generateId(), name: 'Course 2', credits: '3', gradePoint: '' },
      { id: generateId(), name: 'Course 3', credits: '3', gradePoint: '' },
    ]);
  };

  const stats = useMemo(() => {
    const errors: string[] = [];
    let totalCredits = 0;
    let totalQualityPoints = 0;
    let validCount = 0;

    const rows = courses.map((course, idx) => {
      if (course.credits.trim() === '' && course.gradePoint.trim() === '') {
        return { ...course, qualityPoints: null as number | null };
      }
      const cr = Number(course.credits);
      const gp = Number(course.gradePoint);
      if (Number.isNaN(cr) || cr <= 0) {
        errors.push(`${course.name || `Course ${idx + 1}`}: Credits must be > 0.`);
        return { ...course, qualityPoints: null as number | null };
      }
      if (course.gradePoint.trim() === '' || Number.isNaN(gp) || gp < 0 || gp > scale) {
        errors.push(
          `${course.name || `Course ${idx + 1}`}: Grade points must be between 0 and ${scale}.0.`
        );
        return { ...course, qualityPoints: null as number | null };
      }
      const qp = cr * gp;
      totalCredits += cr;
      totalQualityPoints += qp;
      validCount += 1;
      return { ...course, qualityPoints: qp };
    });

    const gpa = totalCredits > 0 ? totalQualityPoints / totalCredits : null;
    return { rows, totalCredits, totalQualityPoints, validCount, gpa, errors };
  }, [courses, scale]);

  const handleCopy = async () => {
    if (stats.gpa === null) return;
    const lines = [
      `RAJSTUDYBOX WEIGHTED GPA SUMMARY (${scale}.0 Scale)`,
      ...stats.rows
        .filter((r) => r.qualityPoints !== null)
        .map(
          (r) =>
            `${r.name}: ${r.credits} cr × ${r.gradePoint} gp = ${r.qualityPoints!.toFixed(2)} qp`
        ),
      `Total Credits: ${stats.totalCredits}`,
      `Total Quality Points: ${stats.totalQualityPoints.toFixed(2)}`,
      `Weighted GPA: ${stats.gpa.toFixed(2)} / ${scale}.00`,
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Input Card */}
      <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-xl bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/10 dark:border-teal-200/10">
            <button
              type="button"
              onClick={() => handleScaleSwitch(4)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                scale === 4
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#64748B] dark:text-teal-200/75 hover:text-[#102A27] dark:hover:text-white'
              }`}
            >
              4.0 Scale
            </button>
            <button
              type="button"
              onClick={() => handleScaleSwitch(10)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                scale === 10
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#64748B] dark:text-teal-200/75 hover:text-[#102A27] dark:hover:text-white'
              }`}
            >
              10.0 Scale
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={stats.gpa === null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-teal-900/15 dark:border-teal-200/15 text-xs font-semibold text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Courses */}
        <div className="space-y-3">
          {stats.rows.map((course, idx) => (
            <div
              key={course.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end p-3 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A]/60 border border-teal-900/8 dark:border-teal-200/10"
            >
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-teal-200/70 mb-1" htmlFor={`gpa-name-${course.id}`}>
                  Course / Subject
                </label>
                <input
                  id={`gpa-name-${course.id}`}
                  type="text"
                  value={course.name}
                  onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                  placeholder={`Course ${idx + 1}`}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm text-[#102A27] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-teal-200/70 mb-1" htmlFor={`gpa-cr-${course.id}`}>
                  Credits
                </label>
                <input
                  id={`gpa-cr-${course.id}`}
                  type="number"
                  min={0.5}
                  step="0.5"
                  value={course.credits}
                  onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                  placeholder="3"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm font-mono tabular-nums text-[#102A27] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-teal-200/70 mb-1" htmlFor={`gpa-gp-${course.id}`}>
                  Grade Points
                </label>
                <input
                  id={`gpa-gp-${course.id}`}
                  type="number"
                  min={0}
                  max={scale}
                  step="0.01"
                  value={course.gradePoint}
                  onChange={(e) => updateCourse(course.id, 'gradePoint', e.target.value)}
                  placeholder={scale === 4 ? '3.7' : '9'}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm font-mono tabular-nums text-[#102A27] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-teal-200/70 mb-1" htmlFor={`gpa-preset-${course.id}`}>
                  Quick Letter
                </label>
                <select
                  id={`gpa-preset-${course.id}`}
                  value=""
                  onChange={(e) => {
                    if (e.target.value !== '') {
                      updateCourse(course.id, 'gradePoint', e.target.value);
                    }
                  }}
                  className="w-full px-2.5 py-2 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-xs text-[#102A27] dark:text-white"
                >
                  <option value="">Select…</option>
                  {presets.map((p) => (
                    <option key={p.label} value={String(p.points)}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2 pb-1">
                <span className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6] tabular-nums">
                  {course.qualityPoints !== null
                    ? `${course.qualityPoints.toFixed(1)} qp`
                    : '—'}
                </span>
                <button
                  type="button"
                  onClick={() => removeCourse(course.id)}
                  disabled={courses.length <= 1}
                  aria-label={`Remove ${course.name}`}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {stats.errors.length > 0 && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-900/50 p-3.5 text-xs text-red-700 dark:text-red-300 space-y-1"
          >
            {stats.errors.map((err) => (
              <p key={err}>{err}</p>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={addCourse}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Course</span>
        </button>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white p-6">
          <p className="text-xs font-semibold text-teal-100/80">Weighted GPA</p>
          <p className="text-4xl font-extrabold font-mono tabular-nums text-[#A3E635] mt-2">
            {stats.gpa !== null ? stats.gpa.toFixed(2) : '—'}
          </p>
          <p className="text-xs text-teal-100/80 mt-2">Out of {scale}.00 scale</p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-teal-200/70">
            Total Credit Hours
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#102A27] dark:text-white mt-2">
            {stats.totalCredits}
          </p>
          <p className="text-xs text-[#64748B] dark:text-teal-200/70 mt-2">
            Across {stats.validCount} counted {stats.validCount === 1 ? 'course' : 'courses'}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-teal-200/70">
            Total Quality Points
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#0F766E] dark:text-[#14B8A6] mt-2">
            {stats.totalQualityPoints.toFixed(2)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-teal-200/70 mt-2">
            Σ (Credits × Grade Points)
          </p>
        </div>
      </div>
    </div>
  );
}
