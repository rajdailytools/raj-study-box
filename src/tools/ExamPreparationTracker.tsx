import { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Download,
  FolderPlus,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { downloadTextFile, generateId } from '../utils/exportHelpers';

interface SyllabusTopic {
  id: string;
  title: string;
  unit: string;
  completed: boolean;
}

interface ExamProfile {
  id: string;
  name: string;
  topics: SyllabusTopic[];
}

const DEFAULT_EXAMS: ExamProfile[] = [
  {
    id: 'exam-1',
    name: 'Semester Final Examination',
    topics: [
      { id: 't1', title: 'Limits, Continuity & Differentiability', unit: 'Calculus', completed: true },
      { id: 't2', title: 'Definite & Indefinite Integrals', unit: 'Calculus', completed: true },
      { id: 't3', title: 'Matrices & Eigenvalues', unit: 'Linear Algebra', completed: false },
      { id: 't4', title: 'Probability Distributions', unit: 'Statistics', completed: false },
    ],
  },
];

export function ExamPreparationTracker() {
  const [exams, setExams] = useLocalStorage<ExamProfile[]>(
    'rsb_exam_prep_tracker',
    DEFAULT_EXAMS
  );
  const [activeExamId, setActiveExamId] = useState<string>(
    () => exams[0]?.id || ''
  );

  const [newExamName, setNewExamName] = useState('');
  const [topicInput, setTopicInput] = useState('');
  const [unitInput, setUnitInput] = useState('');
  const [bulkTopics, setBulkTopics] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [error, setError] = useState('');

  const activeExam = useMemo(
    () => exams.find((e) => e.id === activeExamId) || exams[0] || null,
    [exams, activeExamId]
  );

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!newExamName.trim()) {
      setError('Please enter a name for the new exam.');
      return;
    }
    const created: ExamProfile = {
      id: generateId(),
      name: newExamName.trim(),
      topics: [],
    };
    setExams((prev) => [...prev, created]);
    setActiveExamId(created.id);
    setNewExamName('');
  };

  const handleDeleteExam = (id: string) => {
    const remaining = exams.filter((e) => e.id !== id);
    setExams(remaining);
    if (activeExam?.id === id) {
      setActiveExamId(remaining[0]?.id || '');
    }
  };

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!activeExam) {
      setError('Please create an exam profile first.');
      return;
    }

    if (showBulk) {
      const lines = bulkTopics
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) {
        setError('Enter at least one syllabus topic per line.');
        return;
      }
      const newItems: SyllabusTopic[] = lines.map((line) => ({
        id: generateId(),
        title: line,
        unit: unitInput.trim() || 'General',
        completed: false,
      }));
      setExams((prev) =>
        prev.map((exam) =>
          exam.id === activeExam.id
            ? { ...exam, topics: [...exam.topics, ...newItems] }
            : exam
        )
      );
      setBulkTopics('');
      return;
    }

    if (!topicInput.trim()) {
      setError('Please enter a syllabus topic.');
      return;
    }

    setExams((prev) =>
      prev.map((exam) =>
        exam.id === activeExam.id
          ? {
              ...exam,
              topics: [
                ...exam.topics,
                {
                  id: generateId(),
                  title: topicInput.trim(),
                  unit: unitInput.trim() || 'General',
                  completed: false,
                },
              ],
            }
          : exam
      )
    );
    setTopicInput('');
  };

  const toggleTopic = (topicId: string) => {
    if (!activeExam) return;
    setExams((prev) =>
      prev.map((exam) =>
        exam.id === activeExam.id
          ? {
              ...exam,
              topics: exam.topics.map((t) =>
                t.id === topicId ? { ...t, completed: !t.completed } : t
              ),
            }
          : exam
      )
    );
  };

  const deleteTopic = (topicId: string) => {
    if (!activeExam) return;
    setExams((prev) =>
      prev.map((exam) =>
        exam.id === activeExam.id
          ? { ...exam, topics: exam.topics.filter((t) => t.id !== topicId) }
          : exam
      )
    );
  };

  const totalTopics = activeExam?.topics.length || 0;
  const completedTopics =
    activeExam?.topics.filter((t) => t.completed).length || 0;
  const pendingTopics = totalTopics - completedTopics;
  const prepPercent =
    totalTopics > 0
      ? Number(((completedTopics / totalTopics) * 100).toFixed(1))
      : 0;

  const visibleTopics = useMemo(() => {
    if (!activeExam) return [];
    return activeExam.topics.filter((t) => {
      if (filter === 'pending') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });
  }, [activeExam, filter]);

  const handleExportReport = () => {
    if (!activeExam) return;
    const lines = [
      `EXAM PREPARATION REPORT: ${activeExam.name}`,
      `Readiness: ${prepPercent}% (${completedTopics}/${totalTopics} completed, ${pendingTopics} pending)`,
      '======================================================',
      ...activeExam.topics.map(
        (t) => `[${t.completed ? 'x' : ' '}] (${t.unit}) ${t.title}`
      ),
    ];
    downloadTextFile(
      `${activeExam.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-progress.txt`,
      lines.join('\n')
    );
  };

  return (
    <div className="space-y-6">
      {/* Exam Switcher + Create Exam */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {exams.map((exam) => {
              const isSelected = activeExam?.id === exam.id;
              return (
                <div
                  key={exam.id}
                  className={`inline-flex items-center rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                      : 'bg-[#F5F7FF] dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-indigo-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveExamId(exam.id)}
                    className="px-3.5 py-2 text-sm font-semibold"
                  >
                    {exam.name}
                  </button>
                  {exams.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteExam(exam.id)}
                      aria-label={`Remove ${exam.name}`}
                      className={`pr-2.5 pl-1 py-2 ${
                        isSelected
                          ? 'text-indigo-100 hover:text-white'
                          : 'text-[#64748B] hover:text-red-600'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleAddExam} className="flex items-center gap-2">
            <input
              type="text"
              value={newExamName}
              onChange={(e) => setNewExamName(e.target.value)}
              placeholder="New exam name..."
              aria-label="New exam name"
              className="px-3.5 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Add Exam</span>
            </button>
          </form>
        </div>
      </div>

      {/* Progress Dashboard */}
      {activeExam && (
        <>
          <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold text-[#EAB308]">
                  Preparation Dashboard
                </p>
                <h2 className="text-2xl font-extrabold mt-1">{activeExam.name}</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308]">
                  {prepPercent}%
                </p>
                <p className="text-xs text-indigo-100/80">Syllabus Completed</p>
              </div>
            </div>

            <div className="w-full h-3 rounded-full bg-white/15 overflow-hidden mb-6">
              <div
                className="h-full bg-[#EAB308] transition-all duration-300"
                style={{ width: `${prepPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/15">
              <div>
                <p className="text-xs text-indigo-100/75">Total Topics</p>
                <p className="text-xl font-bold font-mono tabular-nums mt-0.5">
                  {totalTopics}
                </p>
              </div>
              <div>
                <p className="text-xs text-indigo-100/75">Completed</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#EAB308] mt-0.5">
                  {completedTopics}
                </p>
              </div>
              <div>
                <p className="text-xs text-indigo-100/75">Pending</p>
                <p className="text-xl font-bold font-mono tabular-nums mt-0.5">
                  {pendingTopics}
                </p>
              </div>
            </div>
          </div>

          {/* Add Syllabus Topics */}
          <form
            onSubmit={handleAddTopic}
            className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                Add Syllabus Topics
              </h3>
              <button
                type="button"
                onClick={() => setShowBulk((prev) => !prev)}
                className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
              >
                {showBulk ? 'Switch to Single Entry' : 'Bulk Add Multiple Topics'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3">
                <label
                  htmlFor="ep-topic"
                  className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
                >
                  {showBulk ? 'Syllabus Topics (One per line)' : 'Syllabus Topic'}
                </label>
                {showBulk ? (
                  <textarea
                    id="ep-topic"
                    rows={4}
                    value={bulkTopics}
                    onChange={(e) => setBulkTopics(e.target.value)}
                    placeholder={'Kinematics\nNewton Laws of Motion\nWork, Energy & Power'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                  />
                ) : (
                  <input
                    id="ep-topic"
                    type="text"
                    value={topicInput}
                    onChange={(e) => setTopicInput(e.target.value)}
                    placeholder="e.g. Differential Equations"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                  />
                )}
              </div>

              <div>
                <label
                  htmlFor="ep-unit"
                  className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5"
                >
                  Subject / Unit (Optional)
                </label>
                <input
                  id="ep-unit"
                  type="text"
                  value={unitInput}
                  onChange={(e) => setUnitInput(e.target.value)}
                  placeholder="e.g. Unit 2"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{showBulk ? 'Add All Topics' : 'Add Topic'}</span>
              </button>

              <button
                type="button"
                onClick={handleExportReport}
                disabled={totalTopics === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Progress Report</span>
              </button>
            </div>
          </form>

          {/* Topic Checklist */}
          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                Syllabus Checklist
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
                {(['all', 'pending', 'completed'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                      filter === tab
                        ? 'bg-[#4F46E5] text-white'
                        : 'text-[#64748B] dark:text-indigo-200/70 hover:text-[#1E1B4B] dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {visibleTopics.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
                <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
                  No syllabus topics here yet
                </p>
                <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
                  Add chapters above to start tracking your exam readiness.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15">
                {visibleTopics.map((topic) => (
                  <li
                    key={topic.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 group"
                    >
                      {topic.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#4F46E5] dark:text-[#EAB308] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#64748B] group-hover:text-[#4F46E5] shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm sm:text-base font-semibold ${
                            topic.completed
                              ? 'line-through text-[#64748B] dark:text-indigo-200/50'
                              : 'text-[#1E1B4B] dark:text-white'
                          }`}
                        >
                          {topic.title}
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-0.5">
                          {topic.unit} · {topic.completed ? 'Completed' : 'Pending'}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTopic(topic.id)}
                      aria-label={`Delete ${topic.title}`}
                      className="p-2 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
