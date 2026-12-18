import { useState, useMemo } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Target,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

interface StudyGoal {
  id: string;
  title: string;
  subject: string;
  unitLabel: string;
  completedUnits: number;
  targetUnits: number;
  deadline: string;
}

function futureDate(days: number): string {
  const d = new Date(Date.now() + days * 86400000);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_GOALS: StudyGoal[] = [
  {
    id: 'sg-1',
    title: 'Complete Calculus Syllabus Chapters',
    subject: 'Mathematics',
    unitLabel: 'Chapters',
    completedUnits: 5,
    targetUnits: 12,
    deadline: futureDate(21),
  },
  {
    id: 'sg-2',
    title: 'Solve Full-Length Mock Papers',
    subject: 'Exam Prep',
    unitLabel: 'Mock Tests',
    completedUnits: 3,
    targetUnits: 10,
    deadline: futureDate(30),
  },
  {
    id: 'sg-3',
    title: 'Revise Core Physics Derivations',
    subject: 'Physics',
    unitLabel: 'Modules',
    completedUnits: 6,
    targetUnits: 8,
    deadline: futureDate(14),
  },
];

export function StudyGoalTracker() {
  const [goals, setGoals] = useLocalStorage<StudyGoal[]>(
    'rsb_study_goals',
    DEFAULT_GOALS
  );
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [unitLabel, setUnitLabel] = useState('Chapters');
  const [targetUnits, setTargetUnits] = useState('10');
  const [deadline, setDeadline] = useState(() => futureDate(14));
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const total = goals.length;
    const completed = goals.filter((g) => g.completedUnits >= g.targetUnits).length;
    const totalPct =
      total > 0
        ? Math.round(
            goals.reduce(
              (acc, g) => acc + Math.min(1, g.completedUnits / Math.max(1, g.targetUnits)),
              0
            ) /
              total *
              100
          )
        : 0;
    return { total, completed, totalPct };
  }, [goals]);

  const filteredGoals = useMemo(() => {
    if (filter === 'active') return goals.filter((g) => g.completedUnits < g.targetUnits);
    if (filter === 'completed') return goals.filter((g) => g.completedUnits >= g.targetUnits);
    return goals;
  }, [goals, filter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const targetNum = Number(targetUnits);
    if (!title.trim()) {
      setError('Enter a study goal title.');
      return;
    }
    if (Number.isNaN(targetNum) || targetNum < 1 || targetNum > 1000) {
      setError('Target units must be between 1 and 1000.');
      return;
    }

    setGoals((prev) => [
      ...prev,
      {
        id: generateId(),
        title: title.trim(),
        subject: subject.trim() || 'General',
        unitLabel: unitLabel.trim() || 'Units',
        completedUnits: 0,
        targetUnits: Math.round(targetNum),
        deadline,
      },
    ]);
    setTitle('');
    setSubject('');
  };

  const adjustProgress = (id: string, delta: number) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const next = Math.max(0, Math.min(g.targetUnits, g.completedUnits + delta));
        return { ...g, completedUnits: next };
      })
    );
  };

  const setExactProgress = (id: string, val: number) => {
    if (Number.isNaN(val)) return;
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, completedUnits: Math.max(0, Math.min(g.targetUnits, Math.round(val))) }
          : g
      )
    );
  };

  const handleCopy = async () => {
    const lines = [
      'RAJSTUDYBOX STUDY GOAL PROGRESS',
      ...goals.map((g) => {
        const pct = Math.round((g.completedUnits / Math.max(1, g.targetUnits)) * 100);
        return `• ${g.title} (${g.subject}): ${g.completedUnits}/${g.targetUnits} ${g.unitLabel} (${pct}%)`;
      }),
      `Overall Average Completion: ${summary.totalPct}%`,
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Goal Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs"
      >
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
          Create a Measurable Study Goal
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <label htmlFor="sgt-title" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Goal Title
            </label>
            <input
              id="sgt-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Finish Statistics Problem Sets"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="sgt-subject" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Subject
            </label>
            <input
              id="sgt-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Math"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="sgt-target" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Target Units
            </label>
            <input
              id="sgt-target"
              type="number"
              min={1}
              max={1000}
              value={targetUnits}
              onChange={(e) => setTargetUnits(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="sgt-unit" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Unit Label
            </label>
            <input
              id="sgt-unit"
              type="text"
              value={unitLabel}
              onChange={(e) => setUnitLabel(e.target.value)}
              placeholder="Chapters / Hours"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="sgt-date" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Target Date
            </label>
            <input
              id="sgt-date"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white"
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
            <span>Add Study Goal</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={goals.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Progress'}</span>
            </button>
            <button
              type="button"
              onClick={() => setGoals(DEFAULT_GOALS)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </form>

      {/* Summary + Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-5">
          <p className="text-xs font-semibold text-indigo-100/80">Overall Goal Progress</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
            {summary.totalPct}%
          </p>
          <p className="text-xs text-indigo-100/80 mt-1 tabular-nums">
            {summary.completed} of {summary.total} goals completed
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Active Milestones
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white mt-1">
            {summary.total - summary.completed}
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
            Goals currently in progress
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 flex flex-col justify-between">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Filter Goals
          </p>
          <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 mt-2">
            {(['all', 'active', 'completed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  filter === tab
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#64748B] dark:text-indigo-200/75'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Goal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredGoals.map((goal) => {
          const pct = Math.round((goal.completedUnits / Math.max(1, goal.targetUnits)) * 100);
          const done = goal.completedUnits >= goal.targetUnits;

          return (
            <div
              key={goal.id}
              className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>{goal.subject}</span>
                    {goal.deadline && (
                      <>
                        <span>·</span>
                        <span className="font-mono text-[#64748B] dark:text-indigo-200/70">
                          Due {goal.deadline}
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mt-1 break-words">
                    {goal.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setGoals((prev) => prev.filter((g) => g.id !== goal.id))}
                  aria-label={`Delete ${goal.title}`}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5 tabular-nums">
                  <span className="text-[#64748B] dark:text-indigo-200/75">
                    {goal.completedUnits} / {goal.targetUnits} {goal.unitLabel}
                  </span>
                  <span className={done ? 'text-[#16A34A] font-mono' : 'text-[#4F46E5] dark:text-[#06B6D4] font-mono'}>
                    {pct}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#F5F7FF] dark:bg-[#0B1020] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      done ? 'bg-[#16A34A]' : 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]'
                    }`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustProgress(goal.id, -1)}
                    disabled={goal.completedUnits <= 0}
                    aria-label="Decrease progress"
                    className="p-2 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-white hover:border-[#4F46E5] disabled:opacity-35"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={0}
                    max={goal.targetUnits}
                    value={goal.completedUnits}
                    onChange={(e) => setExactProgress(goal.id, Number(e.target.value))}
                    aria-label={`Completed units for ${goal.title}`}
                    className="w-16 px-2 py-1.5 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-center text-xs font-mono tabular-nums text-[#1E1B4B] dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => adjustProgress(goal.id, 1)}
                    disabled={goal.completedUnits >= goal.targetUnits}
                    aria-label="Increase progress"
                    className="p-2 rounded-lg bg-[#4F46E5] hover:bg-[#312E81] text-white disabled:opacity-35"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {done ? (
                  <span className="text-xs font-bold text-[#16A34A]">Goal Completed</span>
                ) : (
                  <span className="text-xs text-[#64748B] dark:text-indigo-200/70 tabular-nums">
                    {goal.targetUnits - goal.completedUnits} remaining
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
