import { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Play,
  Printer,
  Download,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { downloadTextFile, generateId } from '../utils/exportHelpers';

interface McqQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

interface McqTestDraft {
  title: string;
  durationMinutes: number;
  questions: McqQuestion[];
}

const DEFAULT_TEST: McqTestDraft = {
  title: 'Computer Fundamentals Practice Test',
  durationMinutes: 10,
  questions: [
    {
      id: 'mcq-1',
      prompt: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
      options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
      correctIndex: 1,
    },
    {
      id: 'mcq-2',
      prompt: 'What is the time complexity of binary search on a sorted array of n elements?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
      correctIndex: 2,
    },
    {
      id: 'mcq-3',
      prompt: 'Which protocol is primarily used to securely transfer web pages over the internet?',
      options: ['FTP', 'SMTP', 'HTTPS', 'Telnet'],
      correctIndex: 2,
    },
  ],
};

export function McqTestMaker() {
  const [test, setTest] = useLocalStorage<McqTestDraft>(
    'rsb_mcq_test_draft',
    DEFAULT_TEST
  );

  const [phase, setPhase] = useState<'editor' | 'testing' | 'results'>('editor');

  // Question editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [error, setError] = useState('');

  // Active timed exam state
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [autoSubmitted, setAutoSubmitted] = useState(false);

  const submitTest = useCallback((timedOut = false) => {
    setAutoSubmitted(timedOut);
    setPhase('results');
  }, []);

  useEffect(() => {
    if (phase !== 'testing') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          submitTest(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, submitTest]);

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!prompt.trim() || !optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) {
      setError('Please enter the question prompt and all four options (A, B, C, and D).');
      return;
    }

    const payload: McqQuestion = {
      id: editingId || generateId(),
      prompt: prompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
    };

    if (editingId) {
      setTest((prev) => ({
        ...prev,
        questions: prev.questions.map((q) => (q.id === editingId ? payload : q)),
      }));
      setEditingId(null);
    } else {
      setTest((prev) => ({
        ...prev,
        questions: [...prev.questions, payload],
      }));
    }

    setPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setCorrectIndex(0);
  };

  const handleEditQuestion = (q: McqQuestion) => {
    setEditingId(q.id);
    setPrompt(q.prompt);
    setOptA(q.options[0]);
    setOptB(q.options[1]);
    setOptC(q.options[2]);
    setOptD(q.options[3]);
    setCorrectIndex(q.correctIndex);
    setError('');
  };

  const handleDeleteQuestion = (id: string) => {
    setTest((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== id),
    }));
    if (editingId === id) {
      setEditingId(null);
      setPrompt('');
      setOptA('');
      setOptB('');
      setOptC('');
      setOptD('');
    }
  };

  const handleStartTest = () => {
    setError('');
    if (test.questions.length === 0) {
      setError('Add at least one MCQ question before starting the test.');
      return;
    }
    const mins = Math.max(1, Number(test.durationMinutes) || 10);
    setAnswers({});
    setAutoSubmitted(false);
    setSecondsLeft(mins * 60);
    setPhase('testing');
  };

  const handleExportTestPaper = () => {
    const lines = [
      test.title.toUpperCase(),
      `Duration: ${test.durationMinutes} Minutes | Total Questions: ${test.questions.length}`,
      '====================================================================',
      '',
      ...test.questions.flatMap((q, i) => [
        `Q${i + 1}. ${q.prompt}`,
        `   A) ${q.options[0]}`,
        `   B) ${q.options[1]}`,
        `   C) ${q.options[2]}`,
        `   D) ${q.options[3]}`,
        '',
      ]),
      '====================================================================',
      'ANSWER KEY',
      '--------------------------------------------------------------------',
      ...test.questions.map(
        (q, i) =>
          `Q${i + 1}: ${String.fromCharCode(65 + q.correctIndex)} (${q.options[q.correctIndex]})`
      ),
    ];

    downloadTextFile(
      `${(test.title || 'mcq-test').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`,
      lines.join('\n')
    );
  };

  const correctCount = test.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePct =
    test.questions.length > 0
      ? Math.round((correctCount / test.questions.length) * 100)
      : 0;

  const formattedClock = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60
  ).padStart(2, '0')}`;

  if (phase === 'testing') {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="space-y-6">
        {/* Sticky Timer Bar */}
        <div className="sticky top-20 z-20 rounded-2xl bg-gradient-to-r from-[#312E81] to-[#4F46E5] text-white p-4 sm:p-5 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold">{test.title}</h2>
            <p className="text-xs text-indigo-100/85 tabular-nums">
              Answered {answeredCount} of {test.questions.length} questions
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-[#EAB308]">
              <Clock className="w-5 h-5" />
              <span>{formattedClock}</span>
            </div>
            <button
              type="button"
              onClick={() => submitTest(false)}
              className="px-4 py-2 rounded-xl bg-[#EAB308] hover:bg-[#bef264] text-[#312E81] text-xs sm:text-sm font-extrabold transition-colors"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {test.questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-4"
            >
              <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                Q{idx + 1}. {q.prompt}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, oi) => {
                  const selected = answers[q.id] === oi;
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oi }))
                      }
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                        selected
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                          : 'bg-[#F5F7FF]/50 dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 hover:border-[#4F46E5]'
                      }`}
                    >
                      <span className="font-mono font-bold mr-2">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => submitTest(false)}
            className="px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-bold transition-colors"
          >
            Finish &amp; Submit Test
          </button>
          <button
            type="button"
            onClick={() => setPhase('editor')}
            className="px-4 py-3 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold"
          >
            Cancel &amp; Back to Editor
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#EAB308]">
              {autoSubmitted ? 'Time Expired — Auto-Submitted' : 'Test Completed'}
            </p>
            <h2 className="text-2xl font-extrabold mt-1">{test.title}</h2>
            <p className="text-sm text-indigo-100/85 mt-1 tabular-nums">
              Correct: {correctCount} · Incorrect / Unanswered:{' '}
              {test.questions.length - correctCount}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-4xl font-extrabold font-mono tabular-nums text-[#EAB308]">
              {correctCount} / {test.questions.length}
            </p>
            <p className="text-sm font-mono font-semibold text-indigo-100 mt-1 tabular-nums">
              {scorePct}% Accuracy
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {test.questions.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                    Q{idx + 1}. {q.prompt}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                      isCorrect
                        ? 'text-[#4F46E5] dark:text-[#EAB308]'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>{picked === undefined ? 'Unanswered' : 'Incorrect'}</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {q.options.map((opt, oi) => {
                    const isRight = oi === q.correctIndex;
                    const isWrongPick = oi === picked && !isRight;
                    return (
                      <div
                        key={oi}
                        className={`px-3.5 py-2.5 rounded-xl border ${
                          isRight
                            ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-semibold'
                            : isWrongPick
                              ? 'bg-red-50 dark:bg-red-950/40 border-red-500 text-red-900 dark:text-red-200'
                              : 'bg-[#F5F7FF]/40 dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/15 text-[#64748B] dark:text-indigo-200/75'
                        }`}
                      >
                        <span className="font-mono font-bold mr-2">
                          {String.fromCharCode(65 + oi)}.
                        </span>
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleStartTest}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Timed Test</span>
          </button>
          <button
            type="button"
            onClick={() => setPhase('editor')}
            className="px-5 py-2.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold"
          >
            Back to Test Editor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Test Configuration */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs no-print space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="mcq-title" className="block text-xs font-semibold mb-1.5">
              Test Title
            </label>
            <input
              id="mcq-title"
              type="text"
              value={test.title}
              onChange={(e) =>
                setTest((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="e.g. Midterm Physics MCQ Exam"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold text-[#1E1B4B] dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="mcq-duration" className="block text-xs font-semibold mb-1.5">
              Test Duration (Minutes)
            </label>
            <input
              id="mcq-duration"
              type="number"
              min={1}
              max={240}
              value={test.durationMinutes}
              onChange={(e) =>
                setTest((prev) => ({
                  ...prev,
                  durationMinutes: Math.max(1, Number(e.target.value) || 1),
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono tabular-nums text-[#1E1B4B] dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#DCE3F2] dark:border-indigo-300/15">
          <button
            type="button"
            onClick={handleStartTest}
            disabled={test.questions.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-bold transition-colors disabled:opacity-40"
          >
            <Play className="w-4 h-4" />
            <span>Start Timed Test ({test.durationMinutes}m)</span>
          </button>
          <button
            type="button"
            onClick={handleExportTestPaper}
            disabled={test.questions.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5] disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Test + Answer Key</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            disabled={test.questions.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5] disabled:opacity-40"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Question Paper</span>
          </button>
        </div>
      </div>

      {/* Add / Edit MCQ Form */}
      <form
        onSubmit={handleSaveQuestion}
        className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs no-print space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            {editingId ? 'Edit MCQ Question' : 'Add Four-Option MCQ Question'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setPrompt('');
                setOptA('');
                setOptB('');
                setOptC('');
                setOptD('');
              }}
              className="text-xs font-semibold text-[#64748B]"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div>
          <label htmlFor="mcq-prompt" className="block text-xs font-semibold mb-1.5">
            Question Statement
          </label>
          <input
            id="mcq-prompt"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Write your multiple-choice question..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              [0, 'A', optA, setOptA],
              [1, 'B', optB, setOptB],
              [2, 'C', optC, setOptC],
              [3, 'D', optD, setOptD],
            ] as const
          ).map(([idx, letter, val, setter]) => (
            <div key={letter} className="flex items-center gap-2.5">
              <input
                type="radio"
                name="mcq-correct"
                checked={correctIndex === idx}
                onChange={() => setCorrectIndex(idx)}
                aria-label={`Set Option ${letter} as correct`}
                className="accent-[#4F46E5] w-4 h-4 shrink-0"
              />
              <span className="font-mono text-xs font-bold text-[#64748B] w-4">
                {letter}.
              </span>
              <input
                type="text"
                value={val}
                onChange={(e) => setter(e.target.value)}
                placeholder={`Option ${letter}`}
                className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
              />
            </div>
          ))}
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{editingId ? 'Save Question' : 'Add Question to Test'}</span>
        </button>
      </form>

      {/* Printable Question Sheet & Management List */}
      <div className="print-container rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#DCE3F2] dark:border-indigo-300/15">
          <div>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white">
              {test.title || 'Untitled MCQ Test'}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/75 font-mono tabular-nums mt-0.5">
              {test.questions.length} Questions · {test.durationMinutes} Minutes
            </p>
          </div>
          {test.questions.length > 0 && (
            <button
              type="button"
              onClick={() => setTest((prev) => ({ ...prev, questions: [] }))}
              className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline no-print"
            >
              Clear All
            </button>
          )}
        </div>

        {test.questions.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
              No MCQ questions added yet
            </p>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1">
              Use the form above to build a four-option multiple-choice exam.
            </p>
          </div>
        ) : (
          <ol className="space-y-5">
            {test.questions.map((q, idx) => (
              <li
                key={q.id}
                className="rounded-xl bg-[#F5F7FF]/50 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm sm:text-base font-bold text-[#1E1B4B] dark:text-white">
                    Q{idx + 1}. {q.prompt}
                  </p>
                  <div className="flex items-center gap-1 shrink-0 no-print">
                    <button
                      type="button"
                      onClick={() => handleEditQuestion(q)}
                      aria-label={`Edit question ${idx + 1}`}
                      className="p-1.5 rounded-lg text-[#64748B] hover:text-[#4F46E5]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(q.id)}
                      aria-label={`Delete question ${idx + 1}`}
                      className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[#1E1B4B]/85 dark:text-indigo-100/85">
                  {q.options.map((opt, oi) => (
                    <p key={oi}>
                      <span className="font-mono font-semibold mr-1.5">
                        {String.fromCharCode(65 + oi)})
                      </span>
                      {opt}
                    </p>
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#EAB308] no-print">
                  Answer Key: Option {String.fromCharCode(65 + q.correctIndex)}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
