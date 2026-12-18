import { useState, useMemo } from 'react';
import { Plus, Trash2, Copy, Check, RotateCcw } from 'lucide-react';
import { copyToClipboard, generateId } from '../utils/exportHelpers';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { COUNTRY_SCALE_PRESETS } from '../utils/academicScales';

interface CourseRow {
  id: string;
  name: string;
  credits: string;
  gradePoint: string;
}

const INITIAL_COURSES: CourseRow[] = [
  { id: 'c1', name: 'Calculus II', credits: '4', gradePoint: '3.7' },
  { id: 'c2', name: 'Data Structures', credits: '4', gradePoint: '4.0' },
  { id: 'c3', name: 'World History', credits: '3', gradePoint: '3.3' },
  { id: 'c4', name: 'Academic Writing', credits: '3', gradePoint: '3.7' },
];

export function GpaCalculator() {
  const [countryPreset, setCountryPreset] = useState<CountrySlug>('usa');
  const [customScale, setCustomScale] = useState('4');
  const [courses, setCourses] = useState<CourseRow[]>(INITIAL_COURSES);
  const [copied, setCopied] = useState(false);

  const scale = useMemo(() => {
    const parsed = Number(customScale);
    return !Number.isNaN(parsed) && parsed > 0 ? parsed : 4;
  }, [customScale]);

  const presets = COUNTRY_SCALE_PRESETS[countryPreset].gpaPresets;

  const handleCountrySelect = (slug: CountrySlug) => {
    setCountryPreset(slug);
    const preset = COUNTRY_SCALE_PRESETS[slug];
    setCustomScale(String(preset.gpaMax));

    if (preset.gpaMax === 10) {
      setCourses([
        { id: generateId(), name: 'Engineering Mathematics', credits: '4', gradePoint: '9' },
        { id: generateId(), name: 'Operating Systems', credits: '4', gradePoint: '10' },
        { id: generateId(), name: 'Database Systems', credits: '3', gradePoint: '8' },
      ]);
    } else if (preset.gpaMax === 7) {
      setCourses([
        { id: generateId(), name: 'Macroeconomics', credits: '6', gradePoint: '6' },
        { id: generateId(), name: 'Econometrics', credits: '6', gradePoint: '7' },
        { id: generateId(), name: 'Corporate Finance', credits: '6', gradePoint: '5' },
      ]);
    } else if (preset.gpaMax === 20) {
      setCourses([
        { id: generateId(), name: 'Mathématiques', credits: '5', gradePoint: '15.5' },
        { id: generateId(), name: 'Physique', credits: '4', gradePoint: '14' },
        { id: generateId(), name: 'Philosophie', credits: '3', gradePoint: '13' },
      ]);
    } else if (slug === 'germany') {
      setCourses([
        { id: generateId(), name: 'Analysis I', credits: '8', gradePoint: '1.7' },
        { id: generateId(), name: 'Lineare Algebra', credits: '8', gradePoint: '2.0' },
        { id: generateId(), name: 'Informatik', credits: '6', gradePoint: '1.3' },
      ]);
    } else if (preset.gpaMax === 5) {
      setCourses([
        { id: generateId(), name: 'Algorithms & Complexity', credits: '4', gradePoint: '4.5' },
        { id: generateId(), name: 'Linear Systems', credits: '4', gradePoint: '5.0' },
        { id: generateId(), name: 'Writing Seminar', credits: '4', gradePoint: '4.0' },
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
          `${course.name || `Course ${idx + 1}`}: Grade points must be between 0 and ${scale}.`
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
      `RAJSTUDYBOX WEIGHTED GPA SUMMARY (${scale} Scale)`,
      ...stats.rows
        .filter((r) => r.qualityPoints !== null)
        .map(
          (r) =>
            `${r.name}: ${r.credits} cr × ${r.gradePoint} gp = ${r.qualityPoints!.toFixed(2)} qp`
        ),
      `Total Credits: ${stats.totalCredits}`,
      `Total Quality Points: ${stats.totalQualityPoints.toFixed(2)}`,
      `Weighted GPA: ${stats.gpa.toFixed(2)} / ${scale}`,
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
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="gpa-max-scale" className="block text-[11px] font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1">
                Max Scale (Editable)
              </label>
              <input
                id="gpa-max-scale"
                type="number"
                step="0.1"
                min={1}
                value={customScale}
                onChange={(e) => setCustomScale(e.target.value)}
                className="w-28 px-3 py-1.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono font-bold text-[#1E1B4B] dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 sm:pt-5">
              {[4, 4.3, 5, 7, 10, 20].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCustomScale(String(s))}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    Number(customScale) === s
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-[#F5F7FF] dark:bg-[#0B1020] text-[#64748B] dark:text-indigo-200/80 border border-[#DCE3F2] dark:border-indigo-300/15'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={stats.gpa === null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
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

        {/* Country Scale Presets */}
        <div>
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-2">
            Country Scale Presets ({COUNTRY_SCALE_PRESETS[countryPreset].label})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {COUNTRIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => handleCountrySelect(c.slug)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                  countryPreset === c.slug
                    ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                    : 'bg-[#F5F7FF] dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]'
                }`}
              >
                <span>{c.flag}</span>
                <span>{c.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Courses */}
        <div className="space-y-3">
          {stats.rows.map((course, idx) => (
            <div
              key={course.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end p-3 rounded-xl bg-[#F5F7FF]/65 dark:bg-[#0B1020]/60 border border-[#DCE3F2] dark:border-indigo-300/15"
            >
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`gpa-name-${course.id}`}>
                  Course / Subject
                </label>
                <input
                  id={`gpa-name-${course.id}`}
                  type="text"
                  value={course.name}
                  onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                  placeholder={`Course ${idx + 1}`}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`gpa-cr-${course.id}`}>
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
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`gpa-gp-${course.id}`}>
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
                  placeholder={String(scale)}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`gpa-preset-${course.id}`}>
                  Quick Grade
                </label>
                <select
                  id={`gpa-preset-${course.id}`}
                  value=""
                  onChange={(e) => {
                    if (e.target.value !== '') {
                      updateCourse(course.id, 'gradePoint', e.target.value);
                    }
                  }}
                  className="w-full px-2.5 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs text-[#1E1B4B] dark:text-white"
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
                <span className="font-mono text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] tabular-nums">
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Course</span>
        </button>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6">
          <p className="text-xs font-semibold text-indigo-100/80">Weighted GPA</p>
          <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-2">
            {stats.gpa !== null ? stats.gpa.toFixed(2) : '—'}
          </p>
          <p className="text-xs text-indigo-100/80 mt-2">
            Out of {scale} scale · {COUNTRY_SCALE_PRESETS[countryPreset].disclaimer.split('.')[0]}.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Total Credit Hours
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-2">
            {stats.totalCredits}
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2">
            Across {stats.validCount} counted {stats.validCount === 1 ? 'course' : 'courses'}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Total Quality Points
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-2">
            {stats.totalQualityPoints.toFixed(2)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2">
            Σ (Credits × Grade Points)
          </p>
        </div>
      </div>
    </div>
  );
}

