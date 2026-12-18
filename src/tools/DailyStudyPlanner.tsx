import { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Coffee,
  Copy,
  Check,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyToClipboard, generateId } from '../utils/exportHelpers';

type Priority = 'High' | 'Medium' | 'Low';

interface DailyBlock {
  id: string;
  title: string;
  startTime: string;
  durationMinutes: number;
  priority: Priority;
  isBreak: boolean;
  completed: boolean;
}

const DEFAULT_BLOCKS: DailyBlock[] = [
  {
    id: 'db-1',
    title: 'Core Concept Review & Problem Solving',
    startTime: '08:30',
    durationMinutes: 60,
    priority: 'High',
    isBreak: false,
    completed: false,
  },
  {
    id: 'db-2',
    title: 'Short Hydration & Stretch Break',
    startTime: '09:30',
    durationMinutes: 15,
    priority: 'Low',
    isBreak: true,
    completed: false,
  },
  {
    id: 'db-3',
    title: 'Past Paper Practice Set',
    startTime: '09:45',
    durationMinutes: 75,
    priority: 'High',
    isBreak: false,
    completed: false,
  },
  {
    id: 'db-4',
    title: 'Flashcard Spaced Recall',
    startTime: '17:00',
    durationMinutes: 45,
    priority: 'Medium',
    isBreak: false,
    completed: false,
  },
];

function formatEndTime(startTime: string, durationMinutes: number): string {
  const [hStr, mStr] = startTime.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return '';
  const total = (h * 60 + m + durationMinutes) % 1440;
  const eh = String(Math.floor(total / 60)).padStart(2, '0');
  const em = String(total % 60).padStart(2, '0');
  return `${eh}:${em}`;
}

export function DailyStudyPlanner() {
  const [blocks, setBlocks] = useLocalStorage<DailyBlock[]>(
    'rsb_daily_study_blocks',
    DEFAULT_BLOCKS
  );
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('14:00');
  const [duration, setDuration] = useState('50');
  const [priority, setPriority] = useState<Priority>('High');
  const [isBreak, setIsBreak] = useState(false);
  const [filter, setFilter] = useState<'all' | 'remaining' | 'completed'>('all');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const sortedBlocks = useMemo(
    () => [...blocks].sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [blocks]
  );

  const visibleBlocks = useMemo(() => {
    if (filter === 'remaining') return sortedBlocks.filter((b) => !b.completed);
    if (filter === 'completed') return sortedBlocks.filter((b) => b.completed);
    return sortedBlocks;
  }, [sortedBlocks, filter]);

  const stats = useMemo(() => {
    const studyBlocks = blocks.filter((b) => !b.isBreak);
    const breakBlocks = blocks.filter((b) => b.isBreak);
    const totalStudyMins = studyBlocks.reduce((acc, b) => acc + b.durationMinutes, 0);
    const totalBreakMins = breakBlocks.reduce((acc, b) => acc + b.durationMinutes, 0);
    const completedStudy = studyBlocks.filter((b) => b.completed).length;
    const progress =
      studyBlocks.length > 0 ? Math.round((completedStudy / studyBlocks.length) * 100) : 0;

    return {
      studyHours: (totalStudyMins / 60).toFixed(1),
      breakMinutes: totalBreakMins,
      completedStudy,
      totalStudyCount: studyBlocks.length,
      progress,
    };
  }, [blocks]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const mins = Number(duration);
    if (!title.trim()) {
      setError('Enter a block or subject name.');
      return;
    }
    if (Number.isNaN(mins) || mins < 5 || mins > 480) {
      setError('Duration must be between 5 and 480 minutes.');
      return;
    }

    setBlocks((prev) => [
      ...prev,
      {
        id: generateId(),
        title: title.trim(),
        startTime: startTime || '09:00',
        durationMinutes: Math.round(mins),
        priority: isBreak ? 'Low' : priority,
        isBreak,
        completed: false,
      },
    ]);
    setTitle('');
    setIsBreak(false);
  };

  const toggleComplete = (id: string) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, completed: !b.completed } : b))
    );
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleCopy = async () => {
    const lines = [
      'RAJSTUDYBOX DAILY STUDY PLAN',
      ...sortedBlocks.map((b) => {
        const end = formatEndTime(b.startTime, b.durationMinutes);
        const tag = b.isBreak ? 'BREAK' : b.priority.toUpperCase();
        const status = b.completed ? '[x]' : '[ ]';
        return `${status} ${b.startTime}–${end} (${b.durationMinutes}m) · ${tag} · ${b.title}`;
      }),
      `Total Focused Study: ${stats.studyHours} hrs · Completed: ${stats.completedStudy}/${stats.totalStudyCount}`,
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Block Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs no-print"
      >
        <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
          Add Daily Time Block
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <label
              htmlFor="dsp-title"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Study Task or Break Title
            </label>
            <input
              id="dsp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Organic Chemistry Notes"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dsp-start"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Start Time
            </label>
            <input
              id="dsp-start"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dsp-duration"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Minutes
            </label>
            <input
              id="dsp-duration"
              type="number"
              min={5}
              max={480}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dsp-priority"
              className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
            >
              Priority
            </label>
            <select
              id="dsp-priority"
              value={priority}
              disabled={isBreak}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white disabled:opacity-50"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="lg:col-span-2 flex items-center gap-2 pb-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80 cursor-pointer">
              <input
                type="checkbox"
                checked={isBreak}
                onChange={(e) => setIsBreak(e.target.checked)}
                className="w-4 h-4 accent-[#4F46E5]"
              />
              <span>Break slot</span>
            </label>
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
            <span>Add Time Block</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={blocks.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Plan'}</span>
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
              onClick={() => setBlocks(DEFAULT_BLOCKS)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80 hover:text-[#1E1B4B]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </form>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-5">
          <p className="text-xs font-semibold text-indigo-100/80">Planned Study Hours</p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#EAB308] mt-1">
            {stats.studyHours} hrs
          </p>
          <p className="text-xs text-indigo-100/75 mt-1">
            {stats.totalStudyCount} study blocks · {stats.breakMinutes}m breaks
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Daily Completion
          </p>
          <p className="text-3xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#06B6D4] mt-1">
            {stats.progress}%
          </p>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1 tabular-nums">
            {stats.completedStudy} of {stats.totalStudyCount} study blocks done
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 flex flex-col justify-between no-print">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Filter View
          </p>
          <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 mt-2">
            {(['all', 'remaining', 'completed'] as const).map((tab) => (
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

      {/* Timeline List */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 divide-y divide-[#DCE3F2] dark:divide-indigo-300/15 overflow-hidden">
        {visibleBlocks.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#64748B] dark:text-indigo-200/70">
            No time blocks match this filter. Add a block above or switch filters.
          </div>
        ) : (
          visibleBlocks.map((block) => {
            const endTime = formatEndTime(block.startTime, block.durationMinutes);
            return (
              <div
                key={block.id}
                className={`p-4 sm:px-6 flex items-center justify-between gap-4 transition-colors ${
                  block.completed
                    ? 'bg-[#F5F7FF]/60 dark:bg-[#0B1020]/40'
                    : 'hover:bg-[#F5F7FF]/40 dark:hover:bg-[#0B1020]/25'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleComplete(block.id)}
                    aria-label={`Toggle ${block.title}`}
                    className="mt-0.5 sm:mt-0 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
                  >
                    {block.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-indigo-200/70 font-mono tabular-nums mb-0.5">
                      <span>
                        {block.startTime} – {endTime}
                      </span>
                      <span>·</span>
                      <span>{block.durationMinutes} min</span>
                      <span>·</span>
                      {block.isBreak ? (
                        <span className="inline-flex items-center gap-1 font-sans font-semibold text-[#06B6D4]">
                          <Coffee className="w-3 h-3" /> Break
                        </span>
                      ) : (
                        <span
                          className={`font-sans font-semibold ${
                            block.priority === 'High'
                              ? 'text-[#4F46E5] dark:text-[#EAB308]'
                              : 'text-[#64748B] dark:text-indigo-200/80'
                          }`}
                        >
                          {block.priority} Priority
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm font-bold break-words ${
                        block.completed
                          ? 'line-through text-[#64748B]'
                          : 'text-[#1E1B4B] dark:text-white'
                      }`}
                    >
                      {block.title}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteBlock(block.id)}
                  aria-label={`Delete ${block.title}`}
                  className="p-2 rounded-lg text-[#64748B] hover:text-red-600 no-print shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
