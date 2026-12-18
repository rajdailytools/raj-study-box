import { useState, useMemo } from 'react';
import { Plus, Trash2, Download, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  downloadTextFile,
  formatMinutesToHours,
  generateId,
} from '../utils/exportHelpers';

interface StudyLogEntry {
  id: string;
  day: string;
  subject: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  netMinutes: number;
}

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

function computeGrossMinutes(start: string, end: string): number {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  const startTotal = (sh || 0) * 60 + (sm || 0);
  const endTotal = (eh || 0) * 60 + (em || 0);
  if (endTotal >= startTotal) {
    return endTotal - startTotal;
  }
  // Overnight study session crossing midnight
  return 24 * 60 - startTotal + endTotal;
}

const DEFAULT_LOGS: StudyLogEntry[] = [
  {
    id: 'log-1',
    day: 'Monday',
    subject: 'Physics & Calculus',
    startTime: '17:00',
    endTime: '20:00',
    breakMinutes: 20,
    netMinutes: 160,
  },
  {
    id: 'log-2',
    day: 'Tuesday',
    subject: 'Computer Science',
    startTime: '18:30',
    endTime: '21:00',
    breakMinutes: 15,
    netMinutes: 135,
  },
];

export function StudyHoursCalculator() {
  const [logs, setLogs] = useLocalStorage<StudyLogEntry[]>(
    'rsb_study_hours_logs',
    DEFAULT_LOGS
  );
  const [day, setDay] = useState('Wednesday');
  const [subject, setSubject] = useState('');
  const [startTime, setStartTime] = useState('16:00');
  const [endTime, setEndTime] = useState('18:30');
  const [breakMinutes, setBreakMinutes] = useState('15');
  const [error, setError] = useState('');

  const previewGross = computeGrossMinutes(startTime, endTime);
  const parsedBreak = Math.max(0, Number(breakMinutes) || 0);
  const previewNet = Math.max(0, previewGross - parsedBreak);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!startTime || !endTime) {
      setError('Please enter both start and end times.');
      return;
    }

    const gross = computeGrossMinutes(startTime, endTime);
    if (gross === 0) {
      setError('Start time and end time cannot be identical.');
      return;
    }

    const brk = Number(breakMinutes);
    if (Number.isNaN(brk) || brk < 0) {
      setError('Break minutes must be 0 or greater.');
      return;
    }

    if (brk >= gross) {
      setError('Break duration cannot be equal to or longer than the total session.');
      return;
    }

    setLogs((prev) => [
      ...prev,
      {
        id: generateId(),
        day,
        subject: subject.trim() || 'General Study',
        startTime,
        endTime,
        breakMinutes: brk,
        netMinutes: gross - brk,
      },
    ]);
    setSubject('');
  };

  const deleteLog = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const totalWeeklyNet = useMemo(
    () => logs.reduce((sum, l) => sum + l.netMinutes, 0),
    [logs]
  );

  const totalWeeklyBreaks = useMemo(
    () => logs.reduce((sum, l) => sum + l.breakMinutes, 0),
    [logs]
  );

  const dailyTotals = useMemo(() => {
    return DAYS.map((d) => ({
      day: d,
      minutes: logs
        .filter((l) => l.day === d)
        .reduce((sum, l) => sum + l.netMinutes, 0),
    }));
  }, [logs]);

  const activeDays = dailyTotals.filter((d) => d.minutes > 0).length;
  const avgActiveDay = activeDays > 0 ? Math.round(totalWeeklyNet / activeDays) : 0;

  const handleExport = () => {
    const header = 'Day,Subject,Start,End,Break (min),Net Study (min)\n';
    const rows = logs
      .map(
        (l) =>
          `"${l.day}","${l.subject.replace(/"/g, '""')}","${l.startTime}","${l.endTime}",${l.breakMinutes},${l.netMinutes}`
      )
      .join('\n');
    downloadTextFile('rajstudybox-study-hours.csv', header + rows, 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      {/* Session Calculator Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            Log Study Session &amp; Subtract Breaks
          </h2>
          <span className="text-sm font-mono font-semibold text-[#4F46E5] dark:text-[#EAB308] tabular-nums">
            Live Net Preview: {formatMinutesToHours(previewNet)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label
              htmlFor="sh-day"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Day of Week
            </label>
            <select
              id="sh-day"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sh-subject"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Subject / Focus
            </label>
            <input
              id="sh-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Organic Chemistry"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="sh-start"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Start Time
            </label>
            <input
              id="sh-start"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="sh-end"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              End Time
            </label>
            <input
              id="sh-end"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="sh-breaks"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Breaks (Minutes)
            </label>
            <input
              id="sh-breaks"
              type="number"
              min={0}
              max={600}
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Study Log</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              disabled={logs.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => setLogs([])}
              disabled={logs.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Log</span>
            </button>
          </div>
        </div>
      </form>

      {/* Results Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-5">
          <p className="text-xs font-medium text-indigo-100/80">Weekly Net Study Time</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
            {formatMinutesToHours(totalWeeklyNet)}
          </p>
          <p className="text-xs text-indigo-100/75 mt-1 tabular-nums">
            {(totalWeeklyNet / 60).toFixed(2)} focused hours
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Average per Active Day
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-1">
            {formatMinutesToHours(avgActiveDay)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1 tabular-nums">
            Across {activeDays} active {activeDays === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Total Breaks Deducted
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-1">
            {formatMinutesToHours(totalWeeklyBreaks)}
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1 tabular-nums">
            From {logs.length} logged {logs.length === 1 ? 'session' : 'sessions'}
          </p>
        </div>
      </div>

      {/* Daily Breakdown + Logged Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
            Daily Net Totals
          </h3>
          <div className="space-y-3">
            {dailyTotals.map((item) => {
              const maxDay = Math.max(60, ...dailyTotals.map((d) => d.minutes));
              const pct = Math.round((item.minutes / maxDay) * 100);
              return (
                <div key={item.day} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1E1B4B] dark:text-indigo-100">{item.day}</span>
                    <span className="font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4]">
                      {item.minutes > 0 ? formatMinutesToHours(item.minutes) : '0m'}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F5F7FF] dark:bg-[#0B1020] overflow-hidden">
                    <div
                      className="h-full bg-[#4F46E5] dark:bg-[#06B6D4] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
            Logged Study Sessions
          </h3>
          {logs.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
              <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
                No study sessions logged yet
              </p>
              <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
                Enter your start time, end time, and breaks above to compute net study hours.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DCE3F2] dark:border-indigo-300/15 text-xs text-[#64748B] dark:text-indigo-200/70">
                    <th className="pb-2.5 pr-3 font-semibold">Day</th>
                    <th className="pb-2.5 pr-3 font-semibold">Subject</th>
                    <th className="pb-2.5 pr-3 font-semibold">Time</th>
                    <th className="pb-2.5 pr-3 font-semibold">Break</th>
                    <th className="pb-2.5 pr-3 font-semibold">Net</th>
                    <th className="pb-2.5 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15">
                  {logs.map((entry) => (
                    <tr key={entry.id}>
                      <td className="py-3 pr-3 font-medium text-[#1E1B4B] dark:text-white whitespace-nowrap">
                        {entry.day.slice(0, 3)}
                      </td>
                      <td className="py-3 pr-3 text-[#1E1B4B] dark:text-indigo-100">
                        {entry.subject}
                      </td>
                      <td className="py-3 pr-3 font-mono text-xs tabular-nums text-[#64748B] dark:text-indigo-200/75 whitespace-nowrap">
                        {entry.startTime}–{entry.endTime}
                      </td>
                      <td className="py-3 pr-3 font-mono text-xs tabular-nums text-[#64748B] dark:text-indigo-200/75">
                        {entry.breakMinutes}m
                      </td>
                      <td className="py-3 pr-3 font-mono text-xs font-bold tabular-nums text-[#4F46E5] dark:text-[#EAB308] whitespace-nowrap">
                        {formatMinutesToHours(entry.netMinutes)}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteLog(entry.id)}
                          aria-label={`Delete ${entry.subject} session`}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
