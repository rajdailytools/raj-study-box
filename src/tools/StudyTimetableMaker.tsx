import { useState } from 'react';
import {
  Plus,
  Trash2,
  Pencil,
  Printer,
  Download,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  copyToClipboard,
  downloadTextFile,
  formatMinutesToHours,
  generateId,
} from '../utils/exportHelpers';

interface TimetableSession {
  id: string;
  subject: string;
  topic: string;
  day: Weekday;
  startTime: string;
  endTime: string;
}

const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

type Weekday = (typeof WEEKDAYS)[number];

const DEFAULT_SESSIONS: TimetableSession[] = [
  {
    id: 'demo-1',
    subject: 'Mathematics',
    topic: 'Calculus Practice Problems',
    day: 'Monday',
    startTime: '07:00',
    endTime: '08:30',
  },
  {
    id: 'demo-2',
    subject: 'Physics',
    topic: 'Mechanics & Numericals',
    day: 'Tuesday',
    startTime: '17:00',
    endTime: '18:30',
  },
  {
    id: 'demo-3',
    subject: 'Chemistry',
    topic: 'Organic Reaction Mechanisms',
    day: 'Wednesday',
    startTime: '18:00',
    endTime: '19:30',
  },
];

function timeToMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function StudyTimetableMaker() {
  const [sessions, setSessions] = useLocalStorage<TimetableSession[]>(
    'rsb_timetable_sessions',
    DEFAULT_SESSIONS
  );

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [day, setDay] = useState<Weekday>('Monday');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:30');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!subject.trim()) {
      setError('Please enter a subject name.');
      return;
    }

    if (!startTime || !endTime) {
      setError('Please set both start time and end time.');
      return;
    }

    if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      setError('End time must be later than start time.');
      return;
    }

    if (editingId) {
      setSessions((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                subject: subject.trim(),
                topic: topic.trim(),
                day,
                startTime,
                endTime,
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      setSessions((prev) => [
        ...prev,
        {
          id: generateId(),
          subject: subject.trim(),
          topic: topic.trim(),
          day,
          startTime,
          endTime,
        },
      ]);
    }

    setSubject('');
    setTopic('');
  };

  const handleEdit = (session: TimetableSession) => {
    setEditingId(session.id);
    setSubject(session.subject);
    setTopic(session.topic);
    setDay(session.day);
    setStartTime(session.startTime);
    setEndTime(session.endTime);
    setError('');
  };

  const handleDelete = (id: string) => {
    setSessions((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setSubject('');
      setTopic('');
    }
  };

  const handleClearAll = () => {
    setSessions([]);
    setEditingId(null);
    setError('');
  };

  const totalWeeklyMinutes = sessions.reduce(
    (sum, s) => sum + Math.max(0, timeToMinutes(s.endTime) - timeToMinutes(s.startTime)),
    0
  );

  const uniqueSubjects = new Set(sessions.map((s) => s.subject.toLowerCase())).size;

  const buildTextExport = () => {
    const lines = ['RAJSTUDYBOX WEEKLY STUDY TIMETABLE', '=================================='];
    WEEKDAYS.forEach((weekday) => {
      const dayItems = sessions
        .filter((s) => s.day === weekday)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
      if (dayItems.length > 0) {
        lines.push(`\n${weekday.toUpperCase()}`);
        dayItems.forEach((s) => {
          lines.push(
            `  ${s.startTime} - ${s.endTime} | ${s.subject}${s.topic ? ` (${s.topic})` : ''}`
          );
        });
      }
    });
    lines.push(`\nTotal Weekly Study Time: ${formatMinutesToHours(totalWeeklyMinutes)}`);
    return lines.join('\n');
  };

  const handleExportCsv = () => {
    const header = 'Day,Start Time,End Time,Subject,Topic\n';
    const sorted = [...sessions].sort((a, b) => {
      const dayDiff = WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day);
      return dayDiff !== 0 ? dayDiff : a.startTime.localeCompare(b.startTime);
    });
    const rows = sorted
      .map(
        (s) =>
          `"${s.day}","${s.startTime}","${s.endTime}","${s.subject.replace(/"/g, '""')}","${s.topic.replace(/"/g, '""')}"`
      )
      .join('\n');
    downloadTextFile('rajstudybox-weekly-timetable.csv', header + rows, 'text/csv;charset=utf-8');
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(buildTextExport());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs no-print"
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            {editingId ? 'Edit Study Session' : 'Add Study Session'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setSubject('');
                setTopic('');
              }}
              className="text-xs font-semibold text-[#64748B] hover:text-[#1E1B4B] dark:text-indigo-200/70 dark:hover:text-white"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label
              htmlFor="tt-subject"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Subject Name
            </label>
            <input
              id="tt-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="tt-topic"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Topic / Focus (Optional)
            </label>
            <input
              id="tt-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Chapter 4 Exercises"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="tt-day"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Weekday
            </label>
            <select
              id="tt-day"
              value={day}
              onChange={(e) => setDay(e.target.value as Weekday)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            >
              {WEEKDAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tt-start"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Start Time
            </label>
            <input
              id="tt-start"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="tt-end"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              End Time
            </label>
            <input
              id="tt-end"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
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
            <span>{editingId ? 'Save Changes' : 'Add Session'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={sessions.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={sessions.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={sessions.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Timetable</span>
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              disabled={sessions.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </form>

      {/* Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Total Weekly Sessions
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-1">
            {sessions.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Active Subjects
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-1">
            {uniqueSubjects}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Total Scheduled Study Time
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#312E81] dark:text-[#EAB308] mt-1">
            {formatMinutesToHours(totalWeeklyMinutes)}
          </p>
        </div>
      </div>

      {/* Weekly Timetable Grid */}
      <div className="print-container rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-5">
          Weekly Study Schedule
        </h2>

        {sessions.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white mb-1">
              Your timetable is currently empty
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70">
              Add your first subject session above to generate your weekly study schedule.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {WEEKDAYS.map((weekday) => {
              const daySessions = sessions
                .filter((s) => s.day === weekday)
                .sort((a, b) => a.startTime.localeCompare(b.startTime));
              const dayMins = daySessions.reduce(
                (acc, s) => acc + (timeToMinutes(s.endTime) - timeToMinutes(s.startTime)),
                0
              );

              return (
                <div
                  key={weekday}
                  className="rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#DCE3F2] dark:border-indigo-300/15">
                    <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                      {weekday}
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-[#64748B] dark:text-indigo-200/70">
                      {dayMins > 0 ? formatMinutesToHours(dayMins) : 'Rest'}
                    </span>
                  </div>

                  {daySessions.length === 0 ? (
                    <p className="text-xs text-[#64748B] dark:text-indigo-200/50 py-3">
                      No sessions scheduled
                    </p>
                  ) : (
                    <ul className="space-y-2.5">
                      {daySessions.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-mono font-semibold text-[#4F46E5] dark:text-[#06B6D4] tabular-nums">
                                {item.startTime} – {item.endTime}
                              </p>
                              <p className="text-sm font-bold text-[#1E1B4B] dark:text-white mt-0.5 break-words">
                                {item.subject}
                              </p>
                              {item.topic && (
                                <p className="text-xs text-[#64748B] dark:text-indigo-100/70 mt-0.5 break-words">
                                  {item.topic}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-1 shrink-0 no-print">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                aria-label={`Edit ${item.subject}`}
                                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#4F46E5] hover:bg-[#F5F7FF] dark:hover:bg-[#0B1020]"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                aria-label={`Delete ${item.subject}`}
                                className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
