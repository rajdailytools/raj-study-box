import { useState, useMemo } from 'react';
import { Plus, Trash2, Copy, Check, RotateCcw, Info } from 'lucide-react';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

interface SemesterRow {
  id: string;
  label: string;
  sgpa: string;
  credits: string;
}

type GradingScale = 10 | 4 | 4.3 | 5 | 7;
type CalcMethod = 'weighted' | 'simple';

const INITIAL_SEMESTERS: SemesterRow[] = [
  { id: 'sem-1', label: 'Semester 1', sgpa: '8.4', credits: '20' },
  { id: 'sem-2', label: 'Semester 2', sgpa: '8.8', credits: '22' },
  { id: 'sem-3', label: 'Semester 3', sgpa: '9.1', credits: '24' },
  { id: 'sem-4', label: 'Semester 4', sgpa: '8.9', credits: '22' },
];

export function CgpaCalculator() {
  const [scale, setScale] = useState<GradingScale>(10);
  const [method, setMethod] = useState<CalcMethod>('weighted');
  const [semesters, setSemesters] = useState<SemesterRow[]>(INITIAL_SEMESTERS);
  const [customMultiplier, setCustomMultiplier] = useState('');
  const [copied, setCopied] = useState(false);

  const addSemester = () => {
    setSemesters((prev) => [
      ...prev,
      {
        id: generateId(),
        label: `Semester ${prev.length + 1}`,
        sgpa: '',
        credits: '20',
      },
    ]);
  };

  const updateSemester = (id: string, field: keyof SemesterRow, val: string) => {
    setSemesters((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: val } : s))
    );
  };

  const removeSemester = (id: string) => {
    if (semesters.length <= 1) return;
    setSemesters((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    setSemesters([
      { id: generateId(), label: 'Semester 1', sgpa: '', credits: '20' },
      { id: generateId(), label: 'Semester 2', sgpa: '', credits: '20' },
    ]);
    setCustomMultiplier('');
  };

  const result = useMemo(() => {
    const errors: string[] = [];
    let totalWeightedPoints = 0;
    let totalCredits = 0;
    let simpleSum = 0;
    let validSemesters = 0;

    semesters.forEach((sem, idx) => {
      if (sem.sgpa.trim() === '') return;
      const gp = Number(sem.sgpa);
      const cr = Number(sem.credits);

      if (Number.isNaN(gp) || gp < 0 || gp > scale) {
        errors.push(
          `${sem.label || `Semester ${idx + 1}`}: Grade point must be between 0 and ${scale}.`
        );
        return;
      }

      if (method === 'weighted') {
        if (sem.credits.trim() === '' || Number.isNaN(cr) || cr <= 0) {
          errors.push(
            `${sem.label || `Semester ${idx + 1}`}: Credits must be greater than 0 in Credit-Weighted mode.`
          );
          return;
        }
        totalWeightedPoints += gp * cr;
        totalCredits += cr;
      }

      simpleSum += gp;
      validSemesters += 1;
    });

    let cgpa: number | null = null;
    if (validSemesters > 0) {
      if (method === 'weighted' && totalCredits > 0) {
        cgpa = totalWeightedPoints / totalCredits;
      } else if (method === 'simple') {
        cgpa = simpleSum / validSemesters;
      }
    }

    const mult = Number(customMultiplier);
    const customPercent =
      cgpa !== null && customMultiplier.trim() !== '' && !Number.isNaN(mult) && mult > 0
        ? Math.min(100, cgpa * mult)
        : null;

    return {
      cgpa,
      totalCredits,
      totalWeightedPoints,
      validSemesters,
      customPercent,
      errors,
    };
  }, [semesters, scale, method, customMultiplier]);

  const handleCopy = async () => {
    if (result.cgpa === null) return;
    const text = [
      `CGPA Result (${scale} Scale – ${method === 'weighted' ? 'Credit-Weighted' : 'Simple Semester Average'})`,
      `CGPA: ${result.cgpa.toFixed(2)} / ${scale}`,
      `Semesters Counted: ${result.validSemesters}`,
      method === 'weighted' ? `Total Credits: ${result.totalCredits}` : '',
      result.customPercent !== null
        ? `User-Defined Multiplier (${customMultiplier}x): ${result.customPercent.toFixed(2)}%`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration Controls */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <span className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1.5">
                Grading Scale
              </span>
              <div className="inline-flex flex-wrap p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
                {([10, 4, 4.3, 5, 7] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScale(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      scale === s
                        ? 'bg-[#4F46E5] text-white'
                        : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
                    }`}
                  >
                    {s} Scale
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1.5">
                Calculation Method
              </span>
              <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
                <button
                  type="button"
                  onClick={() => setMethod('weighted')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    method === 'weighted'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
                  }`}
                >
                  Credit-Weighted
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('simple')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    method === 'simple'
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
                  }`}
                >
                  Simple Average
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={result.cgpa === null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Result'}</span>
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

        {/* Semester Rows */}
        <div className="space-y-3">
          {semesters.map((sem, idx) => (
            <div
              key={sem.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 rounded-xl bg-[#F5F7FF]/65 dark:bg-[#0B1020]/60 border border-[#DCE3F2] dark:border-indigo-300/15"
            >
              <div className={method === 'weighted' ? 'sm:col-span-5' : 'sm:col-span-7'}>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`cgpa-label-${sem.id}`}>
                  Semester Label
                </label>
                <input
                  id={`cgpa-label-${sem.id}`}
                  type="text"
                  value={sem.label}
                  onChange={(e) => updateSemester(sem.id, 'label', e.target.value)}
                  placeholder={`Semester ${idx + 1}`}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                />
              </div>

              <div className={method === 'weighted' ? 'sm:col-span-3' : 'sm:col-span-4'}>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`cgpa-sgpa-${sem.id}`}>
                  SGPA / GPA (0–{scale})
                </label>
                <input
                  id={`cgpa-sgpa-${sem.id}`}
                  type="number"
                  min={0}
                  max={scale}
                  step="0.01"
                  value={sem.sgpa}
                  onChange={(e) => updateSemester(sem.id, 'sgpa', e.target.value)}
                  placeholder={scale === 10 ? 'e.g. 8.6' : 'e.g. 3.65'}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>

              {method === 'weighted' && (
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1" htmlFor={`cgpa-cr-${sem.id}`}>
                    Semester Credits
                  </label>
                  <input
                    id={`cgpa-cr-${sem.id}`}
                    type="number"
                    min={0.5}
                    step="0.5"
                    value={sem.credits}
                    onChange={(e) => updateSemester(sem.id, 'credits', e.target.value)}
                    placeholder="20"
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                  />
                </div>
              )}

              <div className="sm:col-span-1 flex justify-end pt-4 sm:pt-5">
                <button
                  type="button"
                  onClick={() => removeSemester(sem.id)}
                  disabled={semesters.length <= 1}
                  aria-label={`Remove ${sem.label}`}
                  className="p-2 rounded-lg text-[#64748B] hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {result.errors.length > 0 && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-900/50 p-3.5 text-xs text-red-700 dark:text-red-300 space-y-1"
          >
            {result.errors.map((err) => (
              <p key={err}>{err}</p>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={addSemester}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Semester</span>
        </button>
      </div>

      {/* Results + Transparent Method Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#EAB308]">
              Cumulative GPA ({scale} Scale)
            </p>
            <p className="text-5xl font-extrabold font-mono tabular-nums mt-2">
              {result.cgpa !== null ? result.cgpa.toFixed(2) : '—'}
            </p>
            <p className="text-xs text-indigo-100/80 mt-2 tabular-nums">
              {result.validSemesters} semesters counted
              {method === 'weighted' ? ` · ${result.totalCredits} total credits` : ' · equal weight'}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/15 space-y-2">
            <label htmlFor="cgpa-mult" className="block text-xs font-semibold text-indigo-100/90">
              Optional: Institution-Specific Percentage Multiplier
            </label>
            <div className="flex items-center gap-3">
              <input
                id="cgpa-mult"
                type="number"
                step="0.1"
                min={1}
                max={30}
                value={customMultiplier}
                onChange={(e) => setCustomMultiplier(e.target.value)}
                placeholder="e.g. 9.5 or 10"
                className="w-32 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-sm font-mono text-white placeholder:text-indigo-100/50 focus:outline-none focus:border-[#EAB308]"
              />
              <span className="text-sm font-mono font-bold text-[#EAB308] tabular-nums">
                {result.customPercent !== null
                  ? `= ${result.customPercent.toFixed(2)}%`
                  : 'Enter official rule'}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0" />
            <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
              Selected Grading Method Explained
            </h3>
          </div>

          {method === 'weighted' ? (
            <div className="space-y-2 text-sm text-[#64748B] dark:text-indigo-100/80">
              <p>
                <strong className="text-[#1E1B4B] dark:text-white">
                  Credit-Weighted CGPA
                </strong>{' '}
                multiplies each semester’s SGPA by its total credit load and divides by
                cumulative credits:
              </p>
              <p className="font-mono text-xs bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-3 rounded-xl text-[#1E1B4B] dark:text-indigo-100 tabular-nums">
                CGPA = Σ(Semester SGPA × Semester Credits) ÷ Σ(Semester Credits)
                {result.cgpa !== null &&
                  ` = ${result.totalWeightedPoints.toFixed(2)} ÷ ${result.totalCredits} = ${result.cgpa.toFixed(2)}`}
              </p>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-[#64748B] dark:text-indigo-100/80">
              <p>
                <strong className="text-[#1E1B4B] dark:text-white">
                  Simple Semester Average
                </strong>{' '}
                weights every semester equally regardless of credit hours:
              </p>
              <p className="font-mono text-xs bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-3 rounded-xl text-[#1E1B4B] dark:text-indigo-100 tabular-nums">
                CGPA = (Sum of Semester SGPAs) ÷ (Number of Semesters)
                {result.cgpa !== null && ` = ${result.cgpa.toFixed(2)}`}
              </p>
            </div>
          )}

          <p className="text-xs leading-relaxed text-[#64748B] dark:text-indigo-200/75">
            <strong>Important Note on CGPA Conversion:</strong> There is no single universal
            formula to convert CGPA to percentage across all boards and universities (some
            institutions use ×9.5, others use ×10, ×25, or custom offset formulas). Always
            check your university’s official transcript conversion guideline before entering an
            optional multiplier.
          </p>
        </div>
      </div>
    </div>
  );
}

