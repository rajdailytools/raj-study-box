import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { copyToClipboard } from '../utils/exportHelpers';

const TARGET_PRESETS = [65, 75, 80, 85, 90];

export function AttendanceCalculator() {
  const [totalClasses, setTotalClasses] = useState('40');
  const [attendedClasses, setAttendedClasses] = useState('28');
  const [targetPercent, setTargetPercent] = useState('75');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const total = Number(totalClasses);
    const attended = Number(attendedClasses);
    const target = Number(targetPercent);

    if (
      totalClasses.trim() === '' ||
      attendedClasses.trim() === '' ||
      targetPercent.trim() === ''
    ) {
      return { error: '', valid: false as const };
    }

    if (
      !Number.isInteger(total) ||
      !Number.isInteger(attended) ||
      total <= 0 ||
      attended < 0
    ) {
      return {
        error: 'Total classes must be a positive whole number and attended classes ≥ 0.',
        valid: false as const,
      };
    }

    if (attended > total) {
      return {
        error: 'Attended classes cannot exceed total classes conducted.',
        valid: false as const,
      };
    }

    if (Number.isNaN(target) || target <= 0 || target > 100) {
      return {
        error: 'Target attendance percentage must be between 1% and 100%.',
        valid: false as const,
      };
    }

    const missed = total - attended;
    const currentPercent = (attended / total) * 100;
    const t = target / 100;

    let classesNeeded: number | null = 0;
    let canSafelyMiss = 0;
    let impossible100 = false;

    if (currentPercent < target) {
      if (target >= 100 && missed > 0) {
        impossible100 = true;
        classesNeeded = null;
      } else {
        // (attended + x) / (total + x) >= t  =>  x >= (t * total - attended) / (1 - t)
        const raw = (t * total - attended) / (1 - t);
        classesNeeded = Math.max(1, Math.ceil(raw - 1e-9));
      }
    } else {
      // attended / (total + y) >= t  =>  y <= attended / t - total
      canSafelyMiss = Math.max(0, Math.floor(attended / t - total + 1e-9));
    }

    const projectedAttended =
      classesNeeded !== null ? attended + classesNeeded : attended;
    const projectedTotal =
      classesNeeded !== null ? total + classesNeeded : total;
    const projectedPercent = (projectedAttended / projectedTotal) * 100;

    return {
      error: '',
      valid: true as const,
      total,
      attended,
      missed,
      target,
      currentPercent,
      classesNeeded,
      canSafelyMiss,
      impossible100,
      projectedAttended,
      projectedTotal,
      projectedPercent,
    };
  }, [totalClasses, attendedClasses, targetPercent]);

  const handleCopy = async () => {
    if (!calc.valid) return;
    const statusLine = calc.impossible100
      ? 'Target of 100% cannot be reached once a class has been missed.'
      : calc.currentPercent >= calc.target
        ? `On track! You can safely miss up to ${calc.canSafelyMiss} upcoming ${calc.canSafelyMiss === 1 ? 'class' : 'classes'} while staying ≥ ${calc.target}%.`
        : `Attend the next ${calc.classesNeeded} consecutive ${calc.classesNeeded === 1 ? 'class' : 'classes'} to reach ${calc.projectedPercent.toFixed(2)}% (target: ${calc.target}%).`;

    const summary = [
      'RAJSTUDYBOX ATTENDANCE SUMMARY',
      `Attended: ${calc.attended} / ${calc.total} (Missed: ${calc.missed})`,
      `Current Attendance: ${calc.currentPercent.toFixed(2)}%`,
      `Target Attendance: ${calc.target}%`,
      statusLine,
    ].join('\n');

    const ok = await copyToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Inputs */}
      <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            Attendance Details
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!calc.valid}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTotalClasses('');
                setAttendedClasses('');
                setTargetPercent('75');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="att-total"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Total Classes Held
            </label>
            <input
              id="att-total"
              type="number"
              min={1}
              step={1}
              value={totalClasses}
              onChange={(e) => setTotalClasses(e.target.value)}
              placeholder="e.g. 40"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="att-attended"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Classes Attended
            </label>
            <input
              id="att-attended"
              type="number"
              min={0}
              step={1}
              value={attendedClasses}
              onChange={(e) => setAttendedClasses(e.target.value)}
              placeholder="e.g. 28"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <label
            htmlFor="att-target"
            className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100"
          >
            Target Attendance Percentage (%)
          </label>
          <input
            id="att-target"
            type="number"
            min={1}
            max={100}
            step="0.5"
            value={targetPercent}
            onChange={(e) => setTargetPercent(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
          />
          <div className="flex flex-wrap gap-2">
            {TARGET_PRESETS.map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setTargetPercent(String(pct))}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  Number(targetPercent) === pct
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        {calc.error && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {calc.error}
          </p>
        )}
      </div>

      {/* Results Card */}
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-indigo-100/80">
                Current Attendance
              </p>
              <p className="text-5xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
                {calc.valid ? `${calc.currentPercent.toFixed(2)}%` : '—'}
              </p>
            </div>

            {calc.valid && (
              <div className="text-right">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                  {calc.currentPercent >= calc.target ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#EAB308]" />
                      <span>On Target</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-300" />
                      <span>Below Target</span>
                    </>
                  )}
                </p>
                <p className="text-xs text-indigo-100/80 mt-1 tabular-nums">
                  Goal: {calc.target}%
                </p>
              </div>
            )}
          </div>

          {calc.valid && (
            <>
              <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[#EAB308] transition-all duration-300"
                  style={{ width: `${Math.min(100, calc.currentPercent)}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15">
                <div>
                  <p className="text-xs text-indigo-100/75">Total</p>
                  <p className="text-lg font-bold font-mono tabular-nums">{calc.total}</p>
                </div>
                <div>
                  <p className="text-xs text-indigo-100/75">Attended</p>
                  <p className="text-lg font-bold font-mono tabular-nums text-[#EAB308]">
                    {calc.attended}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-indigo-100/75">Missed</p>
                  <p className="text-lg font-bold font-mono tabular-nums">{calc.missed}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Actionable Recommendation Box */}
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            Attendance Action Plan
          </h3>
          {!calc.valid ? (
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75">
              Enter your total and attended classes to see how many upcoming classes you must
              attend or can safely miss.
            </p>
          ) : calc.impossible100 ? (
            <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-300">
              Because you have already missed {calc.missed}{' '}
              {calc.missed === 1 ? 'class' : 'classes'}, reaching strictly 100% is
              mathematically impossible. Try setting a practical target such as 90% or 95%.
            </p>
          ) : calc.currentPercent < calc.target ? (
            <div className="space-y-2 text-sm text-[#1E1B4B]/85 dark:text-indigo-100/85">
              <p>
                You need to attend the next{' '}
                <strong className="font-mono text-base text-[#4F46E5] dark:text-[#EAB308] tabular-nums">
                  {calc.classesNeeded} consecutive{' '}
                  {calc.classesNeeded === 1 ? 'class' : 'classes'}
                </strong>{' '}
                without missing any to reach your {calc.target}% target.
              </p>
              <p className="text-xs text-[#64748B] dark:text-indigo-200/70 font-mono tabular-nums">
                Projected standing: {calc.projectedAttended}/{calc.projectedTotal} (
                {calc.projectedPercent.toFixed(2)}%)
              </p>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-[#1E1B4B]/85 dark:text-indigo-100/85">
              <p>
                Your attendance meets the {calc.target}% requirement. You can safely miss up
                to{' '}
                <strong className="font-mono text-base text-[#4F46E5] dark:text-[#EAB308] tabular-nums">
                  {calc.canSafelyMiss} upcoming{' '}
                  {calc.canSafelyMiss === 1 ? 'class' : 'classes'}
                </strong>{' '}
                and still remain at or above {calc.target}%.
              </p>
              <p className="text-xs text-[#64748B] dark:text-indigo-200/70 font-mono tabular-nums">
                Buffer check: {calc.attended}/{calc.total + calc.canSafelyMiss} ={' '}
                {((calc.attended / (calc.total + calc.canSafelyMiss)) * 100).toFixed(2)}%
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
