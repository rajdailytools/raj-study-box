import { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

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

interface WeeklyTask {
  id: string;
  day: Weekday;
  subject: string;
  topic: string;
  minutes: number;
  completed: boolean;
}

const DEFAULT_WEEKLY_TASKS: WeeklyTask[] = [
  { id: 'wt-1', day: 'Monday', subject: 'Mathematics', topic: 'Calculus Practice Set 1', minutes: 90, completed: false },
  { id: 'wt-2', day: 'Tuesday', subject: 'Physics', topic: 'Electromagnetism Derivations', minutes: 75, completed: false },
  { id: 'wt-3', day: 'Wednesday', subject: 'Literature', topic: 'Essay Outline & Quotes', minutes: 60, completed: false },
  { id: 'wt-4', day: 'Thursday', subject: 'Computer Science', topic: 'Graph Algorithms Lab', minutes: 90, completed: false },
  { id: 'wt-5', day: 'Friday', subject: 'Chemistry', topic: 'Reaction Mechanisms Review', minutes: 60, completed: false },
  { id: 'wt-6', day: 'Saturday', subject: 'Full Mock Test', topic: 'Timed Weekly Self-Assessment', minutes: 120, completed: false },
  { id: 'wt-7', day: 'Sunday', subject: 'Weekly Revision', topic: 'Review Weak Mistakes & Flashcards', minutes: 60, completed: false },
];

export function WeeklyStudyPlanner() {
  const [tasks, setTasks] = useLocalStorage<WeeklyTask[]>(
    'rsb_weekly_study_plan',
    DEFAULT_WEEKLY_TASKS
  );
  const [selectedDay, setSelectedDay] = useState<Weekday | 'All'>('All');
  const [day, setDay] = useState<Weekday>('Monday');
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState('60');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const totalMinutes = tasks.reduce((acc, t) => acc + t.minutes, 0);
    const completedMinutes = tasks
      .filter((t) => t.completed)
      .reduce((acc, t) => acc + t.minutes, 0);
    const completedCount = tasks.filter((t) => t.completed).length;
    const activeDays = new Set(tasks.map((t) => t.day)).size;
    return {
      totalHours: (totalMinutes / 60).toFixed(1),
      completedHours: (completedMinutes / 60).toFixed(1),
      completedCount,
      totalCount: tasks.length,
      activeDays,
    };
  }, [tasks]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const mins = Number(minutes);
    if (!subject.trim()) {
      setError('Enter a subject name.');
      return;
    }
    if (Number.isNaN(mins) || mins < 10 || mins > 600) {
      setError('Enter study minutes between 10 and 600.');
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: generateId(),
        day,
        subject: subject.trim(),
        topic: topic.trim() || 'Focused Study Session',
        minutes: Math.round(mins),
        completed: false,
      },
    ]);
    setSubject('');
    setTopic('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopy = async () => {
    const lines = ['RAJSTUDYBOX WEEKLY STUDY PLANNER'];
    WEEKDAYS.forEach((d) => {
      const dayTasks = tasks.filter((t) => t.day === d);
      if (dayTasks.length > 0) {
        lines.push(`\n${d}:`);
        dayTasks.forEach((t) => {
          lines.push(
            `  ${t.completed ? '[x]' : '[ ]'} ${t.subject} – ${t.topic} (${t.minutes} min)`
          );
        });
      }
    });
    lines.push(`\nTotal Planned Weekly Hours: ${summary.totalHours} hrs`);
    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const daysToDisplay = selectedDay === 'All' ? WEEKDAYS : [selectedDay];

  return (
    <div className="space-y-6">
      {/* Add Weekly Session */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs no-print"
      >
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
          Add Weekly Study Session
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-2">
            <label htmlFor="wsp-day" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Weekday
            </label>
            <select
              id="wsp-day"
              value={day}
              onChange={(e) => setDay(e.target.value as Weekday)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              {WEEKDAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="wsp-subject" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Subject
            </label>
            <input
              id="wsp-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Biology"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-5">
            <label htmlFor="wsp-topic" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Focus Topic / Deliverable
            </label>
            <input
              id="wsp-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Cell Division Diagrams + Past Questions"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="wsp-mins" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Minutes
            </label>
            <input
              id="wsp-mins"
              type="number"
              min={10}
              max={600}
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Week</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={tasks.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Week Plan'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={() => setTasks(DEFAULT_WEEKLY_TASKS)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </form>

      {/* Weekly KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-5">
          <p className="text-xs font-semibold text-indigo-100/80">Weekly Target</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
            {summary.totalHours} hrs
          </p>
          <p className="text-xs text-indigo-100/80 mt-1">
            Spread across {summary.activeDays} of 7 days
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Completed Study Time
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#16A34A] mt-1">
            {summary.completedHours} hrs
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1 tabular-nums">
            {summary.completedCount} of {summary.totalCount} sessions completed
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 no-print">
          <label htmlFor="wsp-filter-day" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-2">
            Focus Day View
          </label>
          <select
            id="wsp-filter-day"
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value as Weekday | 'All')}
            className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold text-[#1E1B4B] dark:text-white"
          >
            <option value="All">All 7 Days</option>
            {WEEKDAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 7-Day Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {daysToDisplay.map((weekday) => {
          const dayTasks = tasks.filter((t) => t.day === weekday);
          const dayMinutes = dayTasks.reduce((acc, t) => acc + t.minutes, 0);

          return (
            <div
              key={weekday}
              className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#DCE3F2] dark:border-indigo-300/15">
                  <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                    {weekday}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-[#4F46E5] dark:text-[#06B6D4] tabular-nums">
                    {(dayMinutes / 60).toFixed(1)} hrs ({dayTasks.length})
                  </span>
                </div>

                {dayTasks.length === 0 ? (
                  <p className="text-xs text-[#64748B] dark:text-indigo-200/60 py-3">
                    No sessions scheduled for {weekday}.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {dayTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020]/60 border border-[#DCE3F2] dark:border-indigo-300/10"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            aria-label={`Mark ${task.subject} as completed`}
                            className="mt-0.5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
                          >
                            {task.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </button>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-bold break-words ${
                                task.completed
                                  ? 'line-through text-[#64748B]'
                                  : 'text-[#1E1B4B] dark:text-white'
                              }`}
                            >
                              {task.subject}
                            </p>
                            <p className="text-xs text-[#64748B] dark:text-indigo-200/75 break-words">
                              {task.topic} ·{' '}
                              <span className="font-mono tabular-nums">{task.minutes}m</span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          aria-label={`Delete ${task.subject}`}
                          className="p-1 text-[#64748B] hover:text-red-600 no-print shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
