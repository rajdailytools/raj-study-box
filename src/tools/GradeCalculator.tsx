import { useState, useMemo } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/exportHelpers';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { COUNTRY_SCALE_PRESETS } from '../utils/academicScales';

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

export function GradeCalculator() {
  const [obtained, setObtained] = useState('84');
  const [maximum, setMaximum] = useState('100');
  const [selectedCountry, setSelectedCountry] = useState<CountrySlug | 'custom'>('custom');
  const [bands, setBands] = useLocalStorage<GradeBand[]>(
    'rsb_custom_grade_bands',
    STANDARD_BANDS
  );

  const sortedBands = useMemo(
    () => [...bands].sort((a, b) => b.minPercent - a.minPercent),
    [bands]
  );

  const applyCountryPreset = (countrySlug: CountrySlug) => {
    setSelectedCountry(countrySlug);
    const preset = COUNTRY_SCALE_PRESETS[countrySlug];
    setBands(
      preset.gradeBands.map((b, idx) => ({
        id: `${countrySlug}-${idx}`,
        grade: b.grade,
        minPercent: b.minPercent,
        remark: b.remark,
      }))
    );
  };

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
    setSelectedCountry('custom');
    setBands((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const addBand = () => {
    setSelectedCountry('custom');
    setBands((prev) => [
      ...prev,
      { id: generateId(), grade: 'Custom', minPercent: 65, remark: 'Custom Tier' },
    ]);
  };

  const deleteBand = (id: string) => {
    if (bands.length <= 1) return;
    setSelectedCountry('custom');
    setBands((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Marks Input + Result */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
              Enter Exam Marks
            </h2>
            <button
              type="button"
              onClick={() => {
                setObtained('');
                setMaximum('100');
              }}
              className="text-xs font-semibold text-[#64748B] hover:text-[#1E1B4B] dark:text-indigo-200/70 dark:hover:text-white inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div>
            <label
              htmlFor="gc-obtained"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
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
              className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="gc-max"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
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
              className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          {evaluation.error && (
            <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
              {evaluation.error}
            </p>
          )}
        </div>

        {/* Result Box */}
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-indigo-100/80">Calculated Grade</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#EAB308] mt-1">
                {evaluation.matched ? evaluation.matched.grade : '—'}
              </p>
              {evaluation.matched && (
                <p className="text-sm text-indigo-100/90 mt-1">
                  {evaluation.matched.remark}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-indigo-100/80">Percentage</p>
              <p className="text-3xl font-extrabold font-mono tabular-nums mt-1">
                {evaluation.percentage !== null
                  ? `${evaluation.percentage.toFixed(2)}%`
                  : '—'}
              </p>
            </div>
          </div>

          {evaluation.nextBand && evaluation.marksNeeded !== null && (
            <p className="text-xs text-indigo-100/90 pt-3 border-t border-white/15 tabular-nums">
              You need{' '}
              <strong className="text-[#EAB308]">
                +{evaluation.marksNeeded.toFixed(2)} marks
              </strong>{' '}
              to reach Grade <strong>{evaluation.nextBand.grade}</strong> (
              {evaluation.nextBand.minPercent}%).
            </p>
          )}
        </div>
      </div>

      {/* Right: Editable Country & Custom Grade Scale */}
      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
              International &amp; Custom Grade Scale
            </h2>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70">
              Load a country preset or edit thresholds to match your institution.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCountry('custom');
              setBands(STANDARD_BANDS);
            }}
            className="px-3 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
          >
            Standard A+–F
          </button>
        </div>

        {/* Country Presets */}
        <div className="flex flex-wrap gap-1.5">
          {COUNTRIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => applyCountryPreset(c.slug)}
              className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                selectedCountry === c.slug
                  ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                  : 'bg-[#F5F7FF] dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]'
              }`}
            >
              <span>{c.flag}</span>
              <span>{c.shortName}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {sortedBands.map((band) => {
            const isMatched = evaluation.matched?.id === band.id;
            return (
              <div
                key={band.id}
                className={`grid grid-cols-12 gap-2.5 items-center p-2.5 rounded-xl border ${
                  isMatched
                    ? 'bg-[#4F46E5]/10 dark:bg-[#06B6D4]/15 border-[#4F46E5] dark:border-[#06B6D4]'
                    : 'bg-[#F5F7FF]/60 dark:bg-[#0B1020]/60 border-[#DCE3F2] dark:border-indigo-300/15'
                }`}
              >
                <div className="col-span-3">
                  <input
                    type="text"
                    value={band.grade}
                    onChange={(e) => updateBand(band.id, 'grade', e.target.value)}
                    aria-label="Grade label"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-bold text-[#1E1B4B] dark:text-white"
                  />
                </div>
                <div className="col-span-3 flex items-center gap-1">
                  <span className="text-xs text-[#64748B] dark:text-indigo-200/70">≥</span>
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
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                  />
                  <span className="text-xs text-[#64748B] dark:text-indigo-200/70">%</span>
                </div>
                <div className="col-span-5">
                  <input
                    type="text"
                    value={band.remark}
                    onChange={(e) => updateBand(band.id, 'remark', e.target.value)}
                    aria-label="Grade description"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs text-[#1E1B4B] dark:text-indigo-100"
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
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Grade Tier</span>
        </button>
      </div>
    </div>
  );
}

