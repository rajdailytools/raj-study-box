import { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Download,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyToClipboard, downloadTextFile, generateId } from '../utils/exportHelpers';

interface StudyGoal {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

const DEFAULT_GOALS: StudyGoal[] = [
  {
    id: 'goal-1',
    title: 'Complete Linear Algebra Practice Sheet',
    subject: 'Mathematics',
    deadline: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-2',
    title: 'Summarize Thermodynamics Laws & Formulas',
    subject: 'Physics',
    deadline: new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 10),
    priority: 'Medium',
    completed: true,
  },
];

export function StudyPlanner() {
  const [goals, setGoals] = useLocalStorage<StudyGoal[]>(
    'rsb_study_planner_goals',
    DEFAULT_GOALS
  );

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10)
  );
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const subjects = useMemo(
    () => Array.from(new Set(goals.map((g) => g.subject))).sort(),
    [goals]
  );

  const filteredGoals = useMemo(() => {
    return goals
      .filter((g) => {
        if (statusFilter === 'pending' && g.completed) return false;
        if (statusFilter === 'completed' && !g.completed) return false;
        if (subjectFilter !== 'all' && g.subject !== subjectFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return a.deadline.localeCompare(b.deadline);
      });
  }, [goals, statusFilter, subjectFilter]);

  const completedCount = goals.filter((g) => g.completed).length;
  const progressPercent =
    goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !subject.trim()) {
      setError('Please enter both a study goal/topic and a subject name.');
      return;
    }
    if (!deadline) {
      setError('Please choose a target deadline date.');
      return;
    }

    setGoals((prev) => [
      ...prev,
      {
        id: generateId(),
        title: title.trim(),
        subject: subject.trim(),
        deadline,
        priority,
        completed: false,
      },
    ]);
    setTitle('');
  };

  const toggleComplete = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const exportText = () => {
    const lines = [
      'RAJSTUDYBOX STUDY PLAN',
      `Progress: ${completedCount}/${goals.length} (${progressPercent}%)`,
      '---------------------------------------',
      ...goals.map(
        (g) =>
          `[${g.completed ? 'x' : ' '}] ${g.subject} — ${g.title} (Due: ${g.deadline}, Priority: ${g.priority})`
      ),
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(exportText());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const todayStr = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Add Goal Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs"
      >
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
          Add Study Goal or Topic
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2">
            <label
              htmlFor="sp-title"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Study Goal / Topic
            </label>
            <input
              id="sp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Finish Integration by Parts exercises"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="sp-subject"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Subject
            </label>
            <input
              id="sp-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sp-deadline"
                className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
              >
                Deadline
              </label>
              <input
                id="sp-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div>
              <label
                htmlFor="sp-priority"
                className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
              >
                Priority
              </label>
              <select
                id="sp-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                className="w-full px-2.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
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
            <span>Add Study Goal</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={goals.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Plan'}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadTextFile('rajstudybox-study-plan.txt', exportText())}
              disabled={goals.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export TXT</span>
            </button>
            <button
              type="button"
              onClick={() => setGoals([])}
              disabled={goals.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
          </div>
        </div>
      </form>

      {/* Progress Dashboard */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div>
            <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
              Overall Study Progress
            </h2>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-0.5 tabular-nums">
              {completedCount} of {goals.length} goals completed · {goals.length - completedCount} remaining
            </p>
          </div>
          <span className="text-2xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#EAB308]">
            {progressPercent}%
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-[#F5F7FF] dark:bg-[#0B1020] overflow-hidden border border-[#DCE3F2] dark:border-indigo-300/15">
          <div
            className="h-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Filters & Goals List */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 w-fit">
            {(['all', 'pending', 'completed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  statusFilter === tab
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#64748B] dark:text-indigo-200/70 hover:text-[#1E1B4B] dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sp-filter-subj" className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
              Subject:
            </label>
            <select
              id="sp-filter-subj"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-medium text-[#1E1B4B] dark:text-white"
            >
              <option value="all">All Subjects</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredGoals.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
              No study goals match this view
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
              Add a new goal above or switch filters to see your full plan.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15">
            {filteredGoals.map((goal) => {
              const isOverdue = !goal.completed && goal.deadline < todayStr;
              return (
                <li
                  key={goal.id}
                  className="py-4 flex items-start justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => toggleComplete(goal.id)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0 group"
                  >
                    {goal.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#4F46E5] dark:text-[#EAB308] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#64748B] group-hover:text-[#4F46E5] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm sm:text-base font-semibold ${
                          goal.completed
                            ? 'line-through text-[#64748B] dark:text-indigo-200/50'
                            : 'text-[#1E1B4B] dark:text-white'
                        }`}
                      >
                        {goal.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
                        <span className="font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                          {goal.subject}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Due {goal.deadline}
                        </span>
                        {isOverdue && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-red-600 dark:text-red-400">
                              Overdue
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{goal.priority} Priority</span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteGoal(goal.id)}
                    aria-label={`Delete ${goal.title}`}
                    className="p-2 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
