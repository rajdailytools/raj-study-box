import { useState, useMemo } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/exportHelpers';

interface GradeBand {
  id: string;
  grade: string;
  minPercent: number;
  remark: string;
}

const STANDARD_BANDS: GradeBand[] = [
  { id: 'g1', grade: 'A+', minPercent: 95, remark: 'Outstanding' },
  { id: 'g2', grade: 'A', minPercent: 90, remark: 'Excellent' },
  { id: 'g3', grade: 'B+', minPercent: 80, remark: 'Very Good' },
  { id: 'g4', grade: 'B', minPercent: 70, remark: 'Good' },
  { id: 'g5', grade: 'C', minPercent: 60, remark: 'Satisfactory' },
  { id: 'g6', grade: 'D', minPercent: 50, remark: 'Pass' },
  { id: 'g7', grade: 'F', minPercent: 0, remark: 'Needs Improvement' },
];

const DIVISION_BANDS: GradeBand[] = [
  { id: 'd1', grade: 'Distinction', minPercent: 75, remark: 'First Class with Distinction' },
  { id: 'd2', grade: 'First Class', minPercent: 60, remark: 'First Division' },
  { id: 'd3', grade: 'Second Class', minPercent: 50, remark: 'Second Division' },
  { id: 'd4', grade: 'Pass Class', minPercent: 40, remark: 'Minimum Passing' },
  { id: 'd5', grade: 'Fail', minPercent: 0, remark: 'Below Passing Threshold' },
];

export function GradeCalculator() {
  const [obtained, setObtained] = useState('84');
  const [maximum, setMaximum] = useState('100');
  const [bands, setBands] = useLocalStorage<GradeBand[]>(
    'rsb_custom_grade_bands',
    STANDARD_BANDS
  );

  const sortedBands = useMemo(
    () => [...bands].sort((a, b) => b.minPercent - a.minPercent),
    [bands]
  );

  const evaluation = useMemo(() => {
    if (obtained.trim() === '' || maximum.trim() === '') {
      return { error: '', percentage: null, matched: null, nextBand: null, marksNeeded: null };
    }
    const obt = Number(obtained);
    const max = Number(maximum);
    if (Number.isNaN(obt) || Number.isNaN(max) || obt < 0 || max <= 0) {
      return {
        error: 'Enter valid marks (obtained ≥ 0 and maximum > 0).',
        percentage: null,
        matched: null,
        nextBand: null,
        marksNeeded: null,
      };
    }
    if (obt > max) {
      return {
        error: 'Obtained marks cannot exceed maximum marks.',
        percentage: null,
        matched: null,
        nextBand: null,
        marksNeeded: null,
      };
    }

    const percentage = (obt / max) * 100;
    const matchedIdx = sortedBands.findIndex((b) => percentage >= b.minPercent);
    const matched = matchedIdx >= 0 ? sortedBands[matchedIdx] : null;
    const nextBand = matchedIdx > 0 ? sortedBands[matchedIdx - 1] : null;
    const marksNeeded = nextBand
      ? Math.max(0, (nextBand.minPercent / 100) * max - obt)
      : null;

    return { error: '', percentage, matched, nextBand, marksNeeded };
  }, [obtained, maximum, sortedBands]);

  const updateBand = (id: string, field: keyof GradeBand, value: string | number) => {
    setBands((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const addBand = () => {
    setBands((prev) => [
      ...prev,
      { id: generateId(), grade: 'Custom', minPercent: 65, remark: 'Custom Tier' },
    ]);
  };

  const deleteBand = (id: string) => {
    if (bands.length <= 1) return;
    setBands((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Marks Input + Result */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#102A27] dark:text-white">
              Enter Exam Marks
            </h2>
            <button
              type="button"
              onClick={() => {
                setObtained('');
                setMaximum('100');
              }}
              className="text-xs font-semibold text-[#64748B] hover:text-[#102A27] dark:text-teal-200/70 dark:hover:text-white inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div>
            <label
              htmlFor="gc-obtained"
              className="block text-xs font-semibold text-[#102A27] dark:text-teal-100 mb-1.5"
            >
              Obtained Marks
            </label>
            <input
              id="gc-obtained"
              type="number"
              min={0}
              step="any"
              value={obtained}
              onChange={(e) => setObtained(e.target.value)}
              placeholder="e.g. 84"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-base font-mono tabular-nums text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          <div>
            <label
              htmlFor="gc-max"
              className="block text-xs font-semibold text-[#102A27] dark:text-teal-100 mb-1.5"
            >
              Maximum Marks
            </label>
            <input
              id="gc-max"
              type="number"
              min={1}
              step="any"
              value={maximum}
              onChange={(e) => setMaximum(e.target.value)}
              placeholder="e.g. 100"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-base font-mono tabular-nums text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          {evaluation.error && (
            <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
              {evaluation.error}
            </p>
          )}
        </div>

        {/* Result Box */}
        <div className="rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-teal-100/80">Calculated Grade</p>
              <p className="text-4xl font-extrabold text-[#A3E635] mt-1">
                {evaluation.matched ? evaluation.matched.grade : '—'}
              </p>
              {evaluation.matched && (
                <p className="text-sm text-teal-100/90 mt-1">
                  {evaluation.matched.remark}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-teal-100/80">Percentage</p>
              <p className="text-3xl font-extrabold font-mono tabular-nums mt-1">
                {evaluation.percentage !== null
                  ? `${evaluation.percentage.toFixed(2)}%`
                  : '—'}
              </p>
            </div>
          </div>

          {evaluation.nextBand && evaluation.marksNeeded !== null && (
            <p className="text-xs text-teal-100/90 pt-3 border-t border-white/15 tabular-nums">
              You need{' '}
              <strong className="text-[#A3E635]">
                +{evaluation.marksNeeded.toFixed(2)} marks
              </strong>{' '}
              to reach Grade <strong>{evaluation.nextBand.grade}</strong> (
              {evaluation.nextBand.minPercent}%).
            </p>
          )}
        </div>
      </div>

      {/* Right: Editable Custom Grade Scale */}
      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#102A27] dark:text-white">
              Custom Grade Scale Ranges
            </h2>
            <p className="text-xs text-[#64748B] dark:text-teal-200/70">
              Edit thresholds below to match your exact school or college policy.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBands(STANDARD_BANDS)}
              className="px-3 py-1.5 rounded-lg border border-teal-900/15 dark:border-teal-200/15 text-xs font-semibold hover:border-[#0F766E]"
            >
              A–F Preset
            </button>
            <button
              type="button"
              onClick={() => setBands(DIVISION_BANDS)}
              className="px-3 py-1.5 rounded-lg border border-teal-900/15 dark:border-teal-200/15 text-xs font-semibold hover:border-[#0F766E]"
            >
              Division Preset
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {sortedBands.map((band) => {
            const isMatched = evaluation.matched?.id === band.id;
            return (
              <div
                key={band.id}
                className={`grid grid-cols-12 gap-2.5 items-center p-2.5 rounded-xl border ${
                  isMatched
                    ? 'bg-[#0F766E]/10 dark:bg-[#14B8A6]/15 border-[#0F766E] dark:border-[#14B8A6]'
                    : 'bg-[#F0FDFA]/50 dark:bg-[#071C1A]/60 border-teal-900/8 dark:border-teal-200/10'
                }`}
              >
                <div className="col-span-3">
                  <input
                    type="text"
                    value={band.grade}
                    onChange={(e) => updateBand(band.id, 'grade', e.target.value)}
                    aria-label="Grade label"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm font-bold text-[#102A27] dark:text-white"
                  />
                </div>
                <div className="col-span-3 flex items-center gap-1">
                  <span className="text-xs text-[#64748B] dark:text-teal-200/70">≥</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.5"
                    value={band.minPercent}
                    onChange={(e) =>
                      updateBand(band.id, 'minPercent', Number(e.target.value))
                    }
                    aria-label="Minimum percentage"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm font-mono tabular-nums text-[#102A27] dark:text-white"
                  />
                  <span className="text-xs text-[#64748B] dark:text-teal-200/70">%</span>
                </div>
                <div className="col-span-5">
                  <input
                    type="text"
                    value={band.remark}
                    onChange={(e) => updateBand(band.id, 'remark', e.target.value)}
                    aria-label="Grade description"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-xs text-[#102A27] dark:text-teal-100"
                  />
                </div>
                <div className="col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => deleteBand(band.id)}
                    disabled={bands.length <= 1}
                    aria-label={`Remove grade ${band.grade}`}
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addBand}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Grade Tier</span>
        </button>
      </div>
    </div>
  );
}
