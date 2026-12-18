import { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  CalendarPlus,
  RotateCcw,
  Download,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { downloadTextFile, generateId } from '../utils/exportHelpers';

interface RevisionTask {
  id: string;
  subject: string;
  chapter: string;
  revisionDate: string;
  completed: boolean;
  rounds: number;
}

function offsetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_REVISIONS: RevisionTask[] = [
  {
    id: 'rev-1',
    subject: 'Biology',
    chapter: 'Chapter 3: Cell Cycle & Mitosis',
    revisionDate: offsetDate(0),
    completed: false,
    rounds: 1,
  },
  {
    id: 'rev-2',
    subject: 'History',
    chapter: 'Modern Industrialization Timeline',
    revisionDate: offsetDate(2),
    completed: false,
    rounds: 0,
  },
];

export function RevisionPlanner() {
  const [tasks, setTasks] = useLocalStorage<RevisionTask[]>(
    'rsb_revision_planner_tasks',
    DEFAULT_REVISIONS
  );

  const [subject, setSubject] = useState('');
  const [chapter, setChapter] = useState('');
  const [revisionDate, setRevisionDate] = useState(offsetDate(1));
  const [view, setView] = useState<'upcoming' | 'all' | 'completed'>('upcoming');
  const [error, setError] = useState('');

  const today = offsetDate(0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!subject.trim() || !chapter.trim()) {
      setError('Please enter both a subject and chapter title.');
      return;
    }
    if (!revisionDate) {
      setError('Please pick a revision date.');
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: generateId(),
        subject: subject.trim(),
        chapter: chapter.trim(),
        revisionDate,
        completed: false,
        rounds: 0,
      },
    ]);
    setChapter('');
  };

  const markCompleted = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              rounds: !t.completed ? t.rounds + 1 : Math.max(0, t.rounds - 1),
            }
          : t
      )
    );
  };

  const scheduleNextRound = (id: string, addDays: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: false,
              rounds: t.completed ? t.rounds : t.rounds + 1,
              revisionDate: offsetDate(addDays),
            }
          : t
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const dueTodayOrOverdue = useMemo(
    () => tasks.filter((t) => !t.completed && t.revisionDate <= today).length,
    [tasks, today]
  );

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  const visibleTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        if (view === 'upcoming') return !t.completed;
        if (view === 'completed') return t.completed;
        return true;
      })
      .sort((a, b) => a.revisionDate.localeCompare(b.revisionDate));
  }, [tasks, view]);

  const handleExport = () => {
    const lines = [
      'RAJSTUDYBOX REVISION SCHEDULE',
      '==============================',
      ...tasks
        .sort((a, b) => a.revisionDate.localeCompare(b.revisionDate))
        .map(
          (t) =>
            `${t.revisionDate} | [${t.completed ? 'Done' : 'Due '}] ${t.subject}: ${t.chapter} (Rounds: ${t.rounds})`
        ),
    ];
    downloadTextFile('rajstudybox-revision-plan.txt', lines.join('\n'));
  };

  return (
    <div className="space-y-6">
      {/* Add Revision Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs"
      >
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
          Schedule a Chapter Revision
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="rev-subject"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Subject
            </label>
            <input
              id="rev-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Organic Chemistry"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
          <div>
            <label
              htmlFor="rev-chapter"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Chapter / Unit
            </label>
            <input
              id="rev-chapter"
              type="text"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder="e.g. Aldehydes & Ketones"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
          <div>
            <label
              htmlFor="rev-date"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Revision Date
            </label>
            <input
              id="rev-date"
              type="date"
              value={revisionDate}
              onChange={(e) => setRevisionDate(e.target.value)}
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
            <span>Add Revision Task</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              disabled={tasks.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Schedule</span>
            </button>
            <button
              type="button"
              onClick={() => setTasks([])}
              disabled={tasks.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </form>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Due Today / Overdue
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#EAB308] mt-1">
            {dueTodayOrOverdue}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Upcoming Revisions
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-1">
            {tasks.length - completedCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            Completed Chapters
          </p>
          <p className="text-2xl font-extrabold font-mono tabular-nums text-[#312E81] dark:text-[#06B6D4] mt-1">
            {completedCount}
          </p>
        </div>
      </div>

      {/* Revision Task List */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            Revision Queue
          </h2>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
            {(
              [
                ['upcoming', 'Upcoming'],
                ['all', 'All'],
                ['completed', 'Completed'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  view === key
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#64748B] dark:text-indigo-200/70 hover:text-[#1E1B4B] dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {visibleTasks.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
              No revisions in this tab
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
              Add chapters above to build a consistent spaced-revision calendar.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15">
            {visibleTasks.map((task) => {
              const statusLabel = task.completed
                ? 'Completed'
                : task.revisionDate < today
                  ? 'Overdue'
                  : task.revisionDate === today
                    ? 'Due Today'
                    : 'Scheduled';
              return (
                <li
                  key={task.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-indigo-200/70 mb-1">
                      <span className="font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                        {task.subject}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{task.revisionDate}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          statusLabel === 'Overdue'
                            ? 'text-red-600 dark:text-red-400'
                            : statusLabel === 'Due Today'
                              ? 'text-amber-700 dark:text-amber-300'
                              : 'text-[#312E81] dark:text-[#EAB308]'
                        }`}
                      >
                        {statusLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {task.rounds} {task.rounds === 1 ? 'round' : 'rounds'} done
                      </span>
                    </div>
                    <p
                      className={`text-sm sm:text-base font-semibold ${
                        task.completed
                          ? 'line-through text-[#64748B] dark:text-indigo-200/50'
                          : 'text-[#1E1B4B] dark:text-white'
                      }`}
                    >
                      {task.chapter}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => markCompleted(task.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        task.completed
                          ? 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] text-[#1E1B4B] dark:text-indigo-100'
                          : 'bg-[#4F46E5] hover:bg-[#312E81] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{task.completed ? 'Undo' : 'Mark Revised'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scheduleNextRound(task.id, 3)}
                      title="Schedule next revision in 3 days"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>+3d</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scheduleNextRound(task.id, 7)}
                      title="Schedule next revision in 7 days"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>+7d</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      aria-label={`Delete ${task.chapter}`}
                      className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
