import { useState, useMemo } from 'react';
import { Plus, Trash2, Copy, Check, RotateCcw } from 'lucide-react';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

interface AssessmentRow {
  id: string;
  title: string;
  obtained: string;
  maximum: string;
}

const DEFAULT_ROWS: AssessmentRow[] = [
  { id: 'mr-1', title: 'Paper 1 – Theory', obtained: '68', maximum: '80' },
  { id: 'mr-2', title: 'Paper 2 – Practical / Lab', obtained: '18', maximum: '20' },
  { id: 'mr-3', title: 'Midterm Assessment', obtained: '44', maximum: '50' },
];

export function MarksCalculator() {
  const [mode, setMode] = useState<'subjects' | 'negative'>('subjects');

  // Mode 1: Subject / Assessment Total
  const [rows, setRows] = useState<AssessmentRow[]>(DEFAULT_ROWS);
  const [passCutoff, setPassCutoff] = useState('40');

  // Mode 2: Negative Marking Exam Score
  const [totalQuestions, setTotalQuestions] = useState('100');
  const [marksPerCorrect, setMarksPerCorrect] = useState('4');
  const [penaltyPerWrong, setPenaltyPerWrong] = useState('1');
  const [correctCount, setCorrectCount] = useState('72');
  const [wrongCount, setWrongCount] = useState('16');
  const [copied, setCopied] = useState(false);

  const subjectSummary = useMemo(() => {
    const errors: string[] = [];
    let totalObtained = 0;
    let totalMax = 0;
    let validCount = 0;
    const cutoff = Number(passCutoff);
    const validCutoff = !Number.isNaN(cutoff) && cutoff >= 0 && cutoff <= 100 ? cutoff : 40;
    let passedCount = 0;

    rows.forEach((row, idx) => {
      if (row.obtained.trim() === '' && row.maximum.trim() === '') return;
      const obt = Number(row.obtained);
      const max = Number(row.maximum);
      if (Number.isNaN(obt) || Number.isNaN(max) || obt < 0 || max <= 0) {
        errors.push(`${row.title || `Paper ${idx + 1}`}: Enter valid non-negative marks and max > 0.`);
        return;
      }
      if (obt > max) {
        errors.push(`${row.title || `Paper ${idx + 1}`}: Obtained marks exceed maximum marks.`);
        return;
      }
      totalObtained += obt;
      totalMax += max;
      validCount += 1;
      if ((obt / max) * 100 >= validCutoff) {
        passedCount += 1;
      }
    });

    const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : null;
    const marksNeededToPass =
      totalMax > 0 ? Math.max(0, (validCutoff / 100) * totalMax - totalObtained) : null;

    return {
      errors,
      totalObtained,
      totalMax,
      validCount,
      passedCount,
      percentage,
      validCutoff,
      marksNeededToPass,
    };
  }, [rows, passCutoff]);

  const negativeSummary = useMemo(() => {
    const tq = Number(totalQuestions);
    const posMark = Number(marksPerCorrect);
    const negMark = Number(penaltyPerWrong);
    const c = Number(correctCount);
    const w = Number(wrongCount);

    if (
      [tq, posMark, negMark, c, w].some((v) => Number.isNaN(v)) ||
      tq <= 0 ||
      posMark <= 0 ||
      negMark < 0 ||
      c < 0 ||
      w < 0
    ) {
      return { error: 'Enter valid non-negative numbers with Total Questions > 0 and Marks per Correct > 0.', valid: false as const };
    }

    if (c + w > tq) {
      return {
        error: `Correct (${c}) + Wrong (${w}) cannot exceed Total Questions (${tq}).`,
        valid: false as const,
      };
    }

    const attempted = c + w;
    const unattempted = tq - attempted;
    const positiveScore = c * posMark;
    const negativeDeduction = w * negMark;
    const netScore = positiveScore - negativeDeduction;
    const maxScore = tq * posMark;
    const accuracy = attempted > 0 ? (c / attempted) * 100 : 0;
    const netPercent = maxScore > 0 ? (netScore / maxScore) * 100 : 0;

    return {
      valid: true as const,
      error: '',
      attempted,
      unattempted,
      positiveScore,
      negativeDeduction,
      netScore,
      maxScore,
      accuracy,
      netPercent,
    };
  }, [totalQuestions, marksPerCorrect, penaltyPerWrong, correctCount, wrongCount]);

  const handleCopy = async () => {
    let summary = '';
    if (mode === 'subjects' && subjectSummary.percentage !== null) {
      summary = [
        'RAJSTUDYBOX TOTAL MARKS SUMMARY',
        `Total Marks: ${subjectSummary.totalObtained} / ${subjectSummary.totalMax}`,
        `Percentage: ${subjectSummary.percentage.toFixed(2)}%`,
        `Assessments Passed (>= ${subjectSummary.validCutoff}%): ${subjectSummary.passedCount} / ${subjectSummary.validCount}`,
      ].join('\n');
    } else if (mode === 'negative' && negativeSummary.valid) {
      summary = [
        'RAJSTUDYBOX NEGATIVE MARKING SCORE',
        `Net Score: ${negativeSummary.netScore.toFixed(2)} / ${negativeSummary.maxScore}`,
        `Positive Marks: +${negativeSummary.positiveScore.toFixed(2)}`,
        `Negative Deduction: -${negativeSummary.negativeDeduction.toFixed(2)}`,
        `Accuracy: ${negativeSummary.accuracy.toFixed(1)}% (${correctCount} correct, ${wrongCount} wrong, ${negativeSummary.unattempted} unattempted)`,
      ].join('\n');
    }
    if (!summary) return;
    const ok = await copyToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
            <button
              type="button"
              onClick={() => setMode('subjects')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'subjects'
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#64748B] dark:text-indigo-200/75'
              }`}
            >
              Total &amp; Paper Marks
            </button>
            <button
              type="button"
              onClick={() => setMode('negative')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'negative'
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#64748B] dark:text-indigo-200/75'
              }`}
            >
              Negative Marking Mode
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (mode === 'subjects') {
                  setRows(DEFAULT_ROWS);
                  setPassCutoff('40');
                } else {
                  setTotalQuestions('100');
                  setMarksPerCorrect('4');
                  setPenaltyPerWrong('1');
                  setCorrectCount('72');
                  setWrongCount('16');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {mode === 'subjects' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#64748B] dark:text-indigo-200/75">
                Add papers, modules, or homework scores to compute total marks and pass standing.
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="mc-pass" className="text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100">
                  Pass Threshold (%)
                </label>
                <input
                  id="mc-pass"
                  type="number"
                  min={0}
                  max={100}
                  value={passCutoff}
                  onChange={(e) => setPassCutoff(e.target.value)}
                  className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              {rows.map((row, idx) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020]/60 border border-[#DCE3F2] dark:border-indigo-300/15"
                >
                  <div className="sm:col-span-5">
                    <input
                      type="text"
                      value={row.title}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, title: e.target.value } : r))
                        )
                      }
                      placeholder={`Paper ${idx + 1}`}
                      aria-label={`Paper ${idx + 1} title`}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={row.obtained}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, obtained: e.target.value } : r))
                        )
                      }
                      placeholder="Obtained"
                      aria-label={`Obtained marks for ${row.title}`}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <input
                      type="number"
                      min={1}
                      step="any"
                      value={row.maximum}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, maximum: e.target.value } : r))
                        )
                      }
                      placeholder="Max Marks"
                      aria-label={`Maximum marks for ${row.title}`}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      disabled={rows.length <= 1}
                      onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
                      aria-label={`Delete ${row.title}`}
                      className="p-2 rounded-lg text-[#64748B] hover:text-red-600 disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {subjectSummary.errors.length > 0 && (
              <div role="alert" className="text-xs text-red-600 dark:text-red-400 space-y-1">
                {subjectSummary.errors.map((e) => (
                  <p key={e}>{e}</p>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                setRows((prev) => [
                  ...prev,
                  { id: generateId(), title: `Assessment ${prev.length + 1}`, obtained: '', maximum: '100' },
                ])
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Assessment</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label htmlFor="neg-total" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                  Total Questions
                </label>
                <input
                  id="neg-total"
                  type="number"
                  min={1}
                  value={totalQuestions}
                  onChange={(e) => setTotalQuestions(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="neg-pos" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                  Marks / Correct
                </label>
                <input
                  id="neg-pos"
                  type="number"
                  min={0.25}
                  step="any"
                  value={marksPerCorrect}
                  onChange={(e) => setMarksPerCorrect(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="neg-pen" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                  Penalty / Wrong
                </label>
                <input
                  id="neg-pen"
                  type="number"
                  min={0}
                  step="any"
                  value={penaltyPerWrong}
                  onChange={(e) => setPenaltyPerWrong(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="neg-correct" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                  Correct Answers
                </label>
                <input
                  id="neg-correct"
                  type="number"
                  min={0}
                  value={correctCount}
                  onChange={(e) => setCorrectCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="neg-wrong" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                  Wrong Answers
                </label>
                <input
                  id="neg-wrong"
                  type="number"
                  min={0}
                  value={wrongCount}
                  onChange={(e) => setWrongCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                />
              </div>
            </div>

            {negativeSummary.error && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                {negativeSummary.error}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Results Strip */}
      {mode === 'subjects' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6">
            <p className="text-xs font-semibold text-indigo-100/80">Total Marks Scored</p>
            <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
              {subjectSummary.totalObtained} / {subjectSummary.totalMax}
            </p>
            <p className="text-xs text-indigo-100/80 mt-2">
              {subjectSummary.validCount} assessments counted
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
              Aggregate Percentage
            </p>
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-1">
              {subjectSummary.percentage !== null
                ? `${subjectSummary.percentage.toFixed(2)}%`
                : '—'}
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2">
              Pass cutoff set to {subjectSummary.validCutoff}%
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
              Passing Status
            </p>
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[#16A34A] mt-1">
              {subjectSummary.passedCount} / {subjectSummary.validCount}
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2">
              {subjectSummary.marksNeededToPass !== null && subjectSummary.marksNeededToPass > 0
                ? `${subjectSummary.marksNeededToPass.toFixed(1)} marks short of aggregate pass`
                : 'Meets overall aggregate cutoff'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6">
            <p className="text-xs font-semibold text-indigo-100/80">Net Exam Score</p>
            <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
              {negativeSummary.valid
                ? `${negativeSummary.netScore.toFixed(2)} / ${negativeSummary.maxScore}`
                : '—'}
            </p>
            <p className="text-xs text-indigo-100/80 mt-2 tabular-nums">
              {negativeSummary.valid
                ? `Net Percentage: ${negativeSummary.netPercent.toFixed(2)}%`
                : 'Adjust inputs above'}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
              Positive vs. Penalty
            </p>
            <p className="text-2xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-2">
              {negativeSummary.valid
                ? `+${negativeSummary.positiveScore.toFixed(2)} / -${negativeSummary.negativeDeduction.toFixed(2)}`
                : '—'}
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2">
              Net = (Correct × Mark) − (Wrong × Penalty)
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
              Attempt Accuracy
            </p>
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-1">
              {negativeSummary.valid ? `${negativeSummary.accuracy.toFixed(1)}%` : '—'}
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2 tabular-nums">
              {negativeSummary.valid
                ? `${negativeSummary.attempted} attempted · ${negativeSummary.unattempted} skipped`
                : '—'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
