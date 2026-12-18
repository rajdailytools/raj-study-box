import { useState, useEffect } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/exportHelpers';

interface ExamCountdownEntry {
  id: string;
  title: string;
  dateTime: string; // YYYY-MM-DDTHH:MM
  note: string;
}

function defaultFutureDateTime(daysAhead: number): string {
  const d = new Date(Date.now() + daysAhead * 86400000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T09:00`;
}

const DEFAULT_COUNTDOWNS: ExamCountdownEntry[] = [
  {
    id: 'cd-1',
    title: 'Mathematics Final Exam',
    dateTime: defaultFutureDateTime(14),
    note: 'Covers Units 1 to 6 · Calculator permitted',
  },
  {
    id: 'cd-2',
    title: 'Physics Practical Assessment',
    dateTime: defaultFutureDateTime(21),
    note: 'Lab Hall B · Review optics & circuits',
  },
];

function computeRemaining(targetIso: string, nowMs: number) {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds };
}

export function ExamCountdownCalculator() {
  const [exams, setExams] = useLocalStorage<ExamCountdownEntry[]>(
    'rsb_exam_countdowns',
    DEFAULT_COUNTDOWNS
  );
  const [now, setNow] = useState(() => Date.now());
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(() => defaultFutureDateTime(10).slice(0, 10));
  const [time, setTime] = useState('09:00');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Please enter an exam name.');
      return;
    }
    if (!date) {
      setError('Please select an exam date.');
      return;
    }

    const iso = `${date}T${time || '09:00'}`;
    if (Number.isNaN(new Date(iso).getTime())) {
      setError('Please select a valid date and time.');
      return;
    }

    setExams((prev) => [
      ...prev,
      {
        id: generateId(),
        title: title.trim(),
        dateTime: iso,
        note: note.trim(),
      },
    ]);
    setTitle('');
    setNote('');
  };

  const handleDelete = (id: string) => {
    setExams((prev) => prev.filter((item) => item.id !== id));
  };

  const sortedExams = [...exams].sort(
    (a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
  );

  const localTimeZone =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Browser Time'
      : 'Local Browser Time';

  return (
    <div className="space-y-6">
      {/* Add Exam Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            Add Exam Countdown
          </h2>
          <span className="text-xs font-mono text-[#64748B] dark:text-indigo-200/75">
            Timezone: {localTimeZone}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="cd-title"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Exam Title
            </label>
            <input
              id="cd-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chemistry Paper 1"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="cd-date"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Exam Date
            </label>
            <input
              id="cd-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="cd-time"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Start Time
            </label>
            <input
              id="cd-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="cd-note"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Notes (Optional)
            </label>
            <input
              id="cd-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Room 204 · Chapters 1–5"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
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
            <span>Add Exam Countdown</span>
          </button>

          <button
            type="button"
            onClick={() => setExams([])}
            disabled={exams.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        </div>
      </form>

      {/* Countdown Cards */}
      {sortedExams.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 p-12 text-center">
          <p className="text-base font-bold text-[#1E1B4B] dark:text-white">
            No exam countdowns scheduled
          </p>
          <p className="text-sm text-[#64748B] dark:text-indigo-200/70 mt-1">
            Add your upcoming exam dates above to start live countdown tracking.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sortedExams.map((exam, index) => {
            const rem = computeRemaining(exam.dateTime, now);
            const isNext = index === 0 && !rem.expired;
            const formattedDate = new Date(exam.dateTime).toLocaleString(undefined, {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={exam.id}
                className={`rounded-2xl p-6 border ${
                  isNext
                    ? 'bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white border-[#312E81]'
                    : 'bg-white dark:bg-[#121A33] text-[#1E1B4B] dark:text-white border-[#DCE3F2] dark:border-indigo-300/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold mb-1 ${
                        isNext
                          ? 'text-[#EAB308]'
                          : rem.expired
                            ? 'text-[#64748B] dark:text-indigo-200/60'
                            : 'text-[#4F46E5] dark:text-[#06B6D4]'
                      }`}
                    >
                      {rem.expired
                        ? 'Exam Date Reached'
                        : isNext
                          ? 'Next Upcoming Exam'
                          : 'Upcoming Exam'}
                    </p>
                    <h3 className="text-xl font-extrabold break-words">{exam.title}</h3>
                    <p
                      className={`text-xs mt-1 ${
                        isNext ? 'text-indigo-100/80' : 'text-[#64748B] dark:text-indigo-200/70'
                      }`}
                    >
                      {formattedDate}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(exam.id)}
                    aria-label={`Remove ${exam.title}`}
                    className={`p-2 rounded-lg transition-colors shrink-0 ${
                      isNext
                        ? 'text-indigo-100 hover:bg-white/10'
                        : 'text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Live Digits */}
                <div className="grid grid-cols-4 gap-3 my-5">
                  {[
                    { label: 'Days', value: rem.days },
                    { label: 'Hours', value: rem.hours },
                    { label: 'Minutes', value: rem.minutes },
                    { label: 'Seconds', value: rem.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className={`rounded-xl p-3 text-center ${
                        isNext
                          ? 'bg-white/10 border border-white/15'
                          : 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15'
                      }`}
                    >
                      <div
                        className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${
                          isNext
                            ? 'text-[#EAB308]'
                            : 'text-[#4F46E5] dark:text-[#06B6D4]'
                        }`}
                      >
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div
                        className={`text-[11px] font-semibold mt-1 ${
                          isNext
                            ? 'text-indigo-100/80'
                            : 'text-[#64748B] dark:text-indigo-200/70'
                        }`}
                      >
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>

                {exam.note && (
                  <p
                    className={`text-xs leading-relaxed ${
                      isNext ? 'text-indigo-50/90' : 'text-[#64748B] dark:text-indigo-100/75'
                    }`}
                  >
                    {exam.note}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

