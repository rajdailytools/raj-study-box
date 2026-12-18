import { useState, useMemo } from 'react';
import { Plus, Trash2, Copy, Check, Printer, RotateCcw } from 'lucide-react';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

interface SubjectRow {
  id: string;
  name: string;
  obtained: string;
  maximum: string;
}

const INITIAL_ROWS: SubjectRow[] = [
  { id: 's1', name: 'Mathematics', obtained: '92', maximum: '100' },
  { id: 's2', name: 'Physics', obtained: '85', maximum: '100' },
  { id: 's3', name: 'Chemistry', obtained: '88', maximum: '100' },
  { id: 's4', name: 'English', obtained: '90', maximum: '100' },
  { id: 's5', name: 'Computer Science', obtained: '94', maximum: '100' },
];

export function MarksPercentageCalculator() {
  const [rows, setRows] = useState<SubjectRow[]>(INITIAL_ROWS);
  const [copied, setCopied] = useState(false);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: generateId(), name: `Subject ${prev.length + 1}`, obtained: '', maximum: '100' },
    ]);
  };

  const updateRow = (id: string, field: keyof SubjectRow, value: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleReset = () => {
    setRows([
      { id: generateId(), name: 'Subject 1', obtained: '', maximum: '100' },
      { id: generateId(), name: 'Subject 2', obtained: '', maximum: '100' },
      { id: generateId(), name: 'Subject 3', obtained: '', maximum: '100' },
    ]);
  };

  const analysis = useMemo(() => {
    const errors: string[] = [];
    let totalObtained = 0;
    let totalMaximum = 0;

    const subjectResults = rows.map((row, index) => {
      const obt = Number(row.obtained);
      const max = Number(row.maximum);
      const hasInput = row.obtained.trim() !== '' || row.maximum.trim() !== '';

      if (row.obtained.trim() === '' || row.maximum.trim() === '') {
        return {
          ...row,
          valid: false,
          percentage: null as number | null,
          error: hasInput ? 'Enter both obtained and maximum marks.' : '',
        };
      }

      if (Number.isNaN(obt) || Number.isNaN(max) || obt < 0 || max <= 0) {
        errors.push(`Row ${index + 1}: Marks must be non-negative and maximum marks > 0.`);
        return {
          ...row,
          valid: false,
          percentage: null as number | null,
          error: 'Invalid numbers',
        };
      }

      if (obt > max) {
        errors.push(`Row ${index + 1} (${row.name || 'Subject'}): Obtained marks exceed maximum marks.`);
        return {
          ...row,
          valid: false,
          percentage: null as number | null,
          error: 'Obtained > Max',
        };
      }

      totalObtained += obt;
      totalMaximum += max;
      return {
        ...row,
        valid: true,
        percentage: (obt / max) * 100,
        error: '',
      };
    });

    const overallPercentage =
      totalMaximum > 0 ? (totalObtained / totalMaximum) * 100 : null;

    const validSubjects = subjectResults.filter(
      (s): s is typeof s & { percentage: number } => s.valid && s.percentage !== null
    );
    const highest =
      validSubjects.length > 0
        ? validSubjects.reduce((best, cur) =>
            cur.percentage > best.percentage ? cur : best
          )
        : null;
    const lowest =
      validSubjects.length > 0
        ? validSubjects.reduce((low, cur) =>
            cur.percentage < low.percentage ? cur : low
          )
        : null;

    return {
      subjectResults,
      totalObtained,
      totalMaximum,
      overallPercentage,
      validCount: validSubjects.length,
      highest,
      lowest,
      errors,
    };
  }, [rows]);

  const handleCopy = async () => {
    if (analysis.overallPercentage === null) return;
    const lines = [
      'RAJSTUDYBOX MARKS PERCENTAGE REPORT',
      '===================================',
      ...analysis.subjectResults
        .filter((s) => s.valid && s.percentage !== null)
        .map(
          (s) =>
            `${s.name || 'Subject'}: ${s.obtained}/${s.maximum} (${s.percentage!.toFixed(2)}%)`
        ),
      '-----------------------------------',
      `Total Marks: ${analysis.totalObtained} / ${analysis.totalMaximum}`,
      `Overall Percentage: ${analysis.overallPercentage.toFixed(2)}%`,
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Input Table */}
      <div className="print-container rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            Subject-Wise Marks Entry
          </h2>
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={handleCopy}
              disabled={analysis.overallPercentage === null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={analysis.overallPercentage === null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="hidden sm:grid sm:grid-cols-12 gap-3 text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 px-1">
            <div className="col-span-5">Subject Name</div>
            <div className="col-span-3">Obtained Marks</div>
            <div className="col-span-2">Maximum Marks</div>
            <div className="col-span-2 text-right">Subject %</div>
          </div>

          {analysis.subjectResults.map((row, idx) => (
            <div
              key={row.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 sm:p-2 rounded-xl bg-[#F5F7FF]/50 dark:bg-[#0B1020]/60 border border-[#DCE3F2] dark:border-indigo-300/15"
            >
              <div className="sm:col-span-5">
                <label className="sr-only" htmlFor={`mp-name-${row.id}`}>
                  Subject {idx + 1} name
                </label>
                <input
                  id={`mp-name-${row.id}`}
                  type="text"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                  placeholder={`Subject ${idx + 1}`}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block sm:hidden text-xs font-semibold mb-1" htmlFor={`mp-obt-${row.id}`}>
                  Obtained Marks
                </label>
                <input
                  id={`mp-obt-${row.id}`}
                  type="number"
                  min={0}
                  step="any"
                  value={row.obtained}
                  onChange={(e) => updateRow(row.id, 'obtained', e.target.value)}
                  placeholder="e.g. 85"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block sm:hidden text-xs font-semibold mb-1" htmlFor={`mp-max-${row.id}`}>
                  Maximum Marks
                </label>
                <input
                  id={`mp-max-${row.id}`}
                  type="number"
                  min={1}
                  step="any"
                  value={row.maximum}
                  onChange={(e) => updateRow(row.id, 'maximum', e.target.value)}
                  placeholder="100"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                <span
                  className={`font-mono text-sm font-bold tabular-nums ${
                    row.error
                      ? 'text-red-600 dark:text-red-400 text-xs'
                      : 'text-[#4F46E5] dark:text-[#EAB308]'
                  }`}
                >
                  {row.error
                    ? row.error
                    : row.percentage !== null
                      ? `${row.percentage.toFixed(2)}%`
                      : '—'}
                </span>
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length <= 1}
                  aria-label={`Remove ${row.name || 'subject'}`}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 disabled:opacity-30 no-print"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {analysis.errors.length > 0 && (
          <div
            role="alert"
            className="mt-4 rounded-xl bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-900/50 p-3.5 text-xs text-red-700 dark:text-red-300 space-y-1"
          >
            {analysis.errors.map((err) => (
              <p key={err}>{err}</p>
            ))}
          </div>
        )}

        <div className="mt-5 no-print">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Subject</span>
          </button>
        </div>
      </div>

      {/* Results Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6">
          <p className="text-xs font-semibold text-indigo-100/80">Overall Percentage</p>
          <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-2">
            {analysis.overallPercentage !== null
              ? `${analysis.overallPercentage.toFixed(2)}%`
              : '—'}
          </p>
          <p className="text-xs text-indigo-100/80 mt-2 tabular-nums">
            Across {analysis.validCount} valid {analysis.validCount === 1 ? 'subject' : 'subjects'}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Total Marks Obtained
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-2">
            {analysis.totalObtained}{' '}
            <span className="text-lg font-semibold text-[#64748B] dark:text-indigo-200/70">
              / {analysis.totalMaximum}
            </span>
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2 tabular-nums">
            Marks remaining from full score:{' '}
            {Math.max(0, Number((analysis.totalMaximum - analysis.totalObtained).toFixed(2)))}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-2.5">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Subject Highlights
          </p>
          {analysis.highest ? (
            <div className="text-sm space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B] dark:text-indigo-200/75">Highest:</span>
                <span className="font-semibold text-[#4F46E5] dark:text-[#EAB308] font-mono tabular-nums">
                  {analysis.highest.name} ({analysis.highest.percentage.toFixed(1)}%)
                </span>
              </div>
              {analysis.lowest && analysis.validCount > 1 && (
                <div className="flex justify-between gap-2">
                  <span className="text-[#64748B] dark:text-indigo-200/75">Lowest:</span>
                  <span className="font-semibold text-[#1E1B4B] dark:text-white font-mono tabular-nums">
                    {analysis.lowest.name} ({analysis.lowest.percentage.toFixed(1)}%)
                  </span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#64748B] dark:text-indigo-200/70">
              Enter marks above to see subject highlights.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
