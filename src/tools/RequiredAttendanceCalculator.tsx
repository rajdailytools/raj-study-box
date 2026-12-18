import { useState, useMemo } from 'react';
import { RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export function RequiredAttendanceCalculator() {
  const [held, setHeld] = useState('45');
  const [attended, setAttended] = useState('31');
  const [remaining, setRemaining] = useState('20');
  const [target, setTarget] = useState('75');

  const analysis = useMemo(() => {
    const h = Number(held);
    const a = Number(attended);
    const r = Number(remaining);
    const t = Number(target);

    if ([h, a, r, t].some((n) => Number.isNaN(n))) {
      return { error: 'Enter valid numbers for all fields.' };
    }
    if (!Number.isInteger(h) || !Number.isInteger(a) || !Number.isInteger(r)) {
      return { error: 'Class counts must be whole numbers.' };
    }
    if (h < 0 || a < 0 || r < 0) {
      return { error: 'Class counts cannot be negative.' };
    }
    if (a > h) {
      return { error: 'Attended classes cannot exceed total classes held so far.' };
    }
    if (t <= 0 || t > 100) {
      return { error: 'Target attendance percentage must be between 1% and 100%.' };
    }

    const currentPct = h > 0 ? (a / h) * 100 : 100;
    const finalTotal = h + r;
    const minTotalAttendedNeeded = Math.ceil((t / 100) * finalTotal);
    const neededFromRemaining = Math.max(0, minTotalAttendedNeeded - a);
    const maxPossibleAttended = a + r;
    const maxAchievablePct = finalTotal > 0 ? (maxPossibleAttended / finalTotal) * 100 : 100;
    const isReachable = neededFromRemaining <= r;
    const safeSkipMargin = isReachable ? r - neededFromRemaining : 0;

    // Continuous classes needed if student wants to reach target% purely from current state without fixed limit
    let consecutiveNeededNow = 0;
    if (currentPct < t) {
      if (t === 100) {
        consecutiveNeededNow = Infinity;
      } else {
        consecutiveNeededNow = Math.max(0, Math.ceil((t * h - 100 * a) / (100 - t)));
      }
    }

    const scenarios = [1, 0.75, 0.5].map((ratio) => {
      const extraAttend = Math.round(r * ratio);
      const pct = finalTotal > 0 ? ((a + extraAttend) / finalTotal) * 100 : 100;
      return {
        label: `Attend ${Math.round(ratio * 100)}% of remaining (${extraAttend}/${r})`,
        projectedPct: pct,
        meetsTarget: pct >= t,
      };
    });

    return {
      error: '',
      currentPct,
      finalTotal,
      neededFromRemaining,
      maxAchievablePct,
      isReachable,
      safeSkipMargin,
      consecutiveNeededNow,
      scenarios,
      h,
      a,
      r,
      t,
    };
  }, [held, attended, remaining, target]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
              Attendance &amp; Remaining Classes
            </h2>
            <button
              type="button"
              onClick={() => {
                setHeld('45');
                setAttended('31');
                setRemaining('20');
                setTarget('75');
              }}
              className="text-xs font-semibold text-[#64748B] hover:text-[#1E1B4B] dark:text-indigo-200/70 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rac-held" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                Classes Held So Far
              </label>
              <input
                id="rac-held"
                type="number"
                min={0}
                value={held}
                onChange={(e) => setHeld(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label htmlFor="rac-attended" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                Classes Attended So Far
              </label>
              <input
                id="rac-attended"
                type="number"
                min={0}
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label htmlFor="rac-remaining" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                Remaining Classes Left
              </label>
              <input
                id="rac-remaining"
                type="number"
                min={0}
                value={remaining}
                onChange={(e) => setRemaining(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label htmlFor="rac-target" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
                Target Percentage (%)
              </label>
              <input
                id="rac-target"
                type="number"
                min={1}
                max={100}
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[75, 80, 85, 90].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTarget(String(preset))}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  Number(target) === preset
                    ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                    : 'bg-[#F5F7FF] dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 text-[#64748B] dark:text-indigo-200/80'
                }`}
              >
                {preset}% Target
              </button>
            ))}
          </div>

          {analysis.error && (
            <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
              {analysis.error}
            </p>
          )}
        </div>

        {/* Result */}
        <div className="lg:col-span-6 space-y-4">
          {!analysis.error && analysis.currentPct !== undefined && (
            <>
              <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-indigo-100/80">
                      Current Attendance
                    </p>
                    <p className="text-4xl font-extrabold font-mono tabular-nums mt-1">
                      {analysis.currentPct.toFixed(2)}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-indigo-100/80">
                      Max Achievable
                    </p>
                    <p className="text-2xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
                      {analysis.maxAchievablePct.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15">
                  {analysis.isReachable ? (
                    <div className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
                      <p>
                        You must attend{' '}
                        <strong className="text-[#EAB308] font-mono tabular-nums">
                          {analysis.neededFromRemaining} out of {analysis.r}
                        </strong>{' '}
                        remaining classes to finish at or above{' '}
                        <strong>{analysis.t}%</strong>. Safe skip allowance:{' '}
                        <strong className="font-mono tabular-nums">
                          {analysis.safeSkipMargin}
                        </strong>{' '}
                        {analysis.safeSkipMargin === 1 ? 'class' : 'classes'}.
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 text-sm">
                      <AlertTriangle className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
                      <p>
                        Even attending all <strong>{analysis.r}</strong> remaining classes
                        only reaches{' '}
                        <strong className="text-[#EAB308] font-mono tabular-nums">
                          {analysis.maxAchievablePct.toFixed(2)}%
                        </strong>{' '}
                        ({analysis.t}% is unreachable in {analysis.r} classes).{' '}
                        {Number.isFinite(analysis.consecutiveNeededNow)
                          ? `Without a semester cap, you would need ${analysis.consecutiveNeededNow} consecutive attended classes.`
                          : ''}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Scenario Breakdown */}
              <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                  Upcoming Attendance Scenarios
                </h3>
                <div className="space-y-2">
                  {analysis.scenarios.map((sc) => (
                    <div
                      key={sc.label}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] text-xs"
                    >
                      <span className="text-[#1E1B4B] dark:text-indigo-100 font-medium">
                        {sc.label}
                      </span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          sc.meetsTarget
                            ? 'text-[#16A34A]'
                            : 'text-[#64748B] dark:text-indigo-200/70'
                        }`}
                      >
                        {sc.projectedPct.toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-indigo-200/65 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#4F46E5] dark:text-[#06B6D4]" />
                  <span>
                    Assumes every class carries equal weight and does not include medical or
                    official condonation exemptions.
                  </span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
