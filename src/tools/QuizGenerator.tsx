import { useState } from 'react';
import {
  Plus,
  Trash2,
  Play,
  Save,
  CheckCircle2,
  XCircle,
  Download,
  RotateCcw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { downloadTextFile, generateId } from '../utils/exportHelpers';

interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface CustomQuiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

const DEFAULT_QUIZZES: CustomQuiz[] = [
  {
    id: 'quiz-sample',
    title: 'General Science Fundamentals (Sample Quiz)',
    questions: [
      {
        id: 'q1',
        prompt: 'What is the chemical symbol for Sodium?',
        options: ['So', 'Na', 'Sd', 'Sn'],
        correctIndex: 1,
        explanation: 'Na comes from the Latin name for sodium, Natrium.',
      },
      {
        id: 'q2',
        prompt: 'Which planet in our solar system has the largest diameter?',
        options: ['Saturn', 'Earth', 'Jupiter', 'Neptune'],
        correctIndex: 2,
        explanation: 'Jupiter is the largest planet, roughly 11 times wider than Earth.',
      },
    ],
  },
];

export function QuizGenerator() {
  const [savedQuizzes, setSavedQuizzes] = useLocalStorage<CustomQuiz[]>(
    'rsb_custom_quizzes',
    DEFAULT_QUIZZES
  );

  const [tab, setTab] = useState<'build' | 'take'>('build');

  // Builder state
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null);
  const [quizTitle, setQuizTitle] = useState('');
  const [draftQuestions, setDraftQuestions] = useState<QuizQuestion[]>([]);
  const [qPrompt, setQPrompt] = useState('');
  const [qOptions, setQOptions] = useState<string[]>(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [builderError, setBuilderError] = useState('');
  const [builderNotice, setBuilderNotice] = useState('');

  // Take Quiz state
  const [activeQuizId, setActiveQuizId] = useState<string>(
    () => savedQuizzes[0]?.id || ''
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeQuiz =
    savedQuizzes.find((q) => q.id === activeQuizId) || savedQuizzes[0] || null;

  const handleOptionChange = (idx: number, val: string) => {
    setQOptions((prev) => prev.map((o, i) => (i === idx ? val : o)));
  };

  const handleAddQuestionToDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setBuilderError('');

    if (!qPrompt.trim()) {
      setBuilderError('Please write a question prompt.');
      return;
    }

    const cleanedOptions = qOptions.map((o) => o.trim());
    const filledIndices = cleanedOptions
      .map((val, i) => (val ? i : -1))
      .filter((i) => i >= 0);

    if (filledIndices.length < 2) {
      setBuilderError('Provide at least 2 answer options.');
      return;
    }

    if (!cleanedOptions[qCorrect]) {
      setBuilderError('Select a non-empty option as the correct answer.');
      return;
    }

    const finalOptions: string[] = [];
    let mappedCorrect = 0;
    cleanedOptions.forEach((opt, i) => {
      if (opt) {
        if (i === qCorrect) mappedCorrect = finalOptions.length;
        finalOptions.push(opt);
      }
    });

    setDraftQuestions((prev) => [
      ...prev,
      {
        id: generateId(),
        prompt: qPrompt.trim(),
        options: finalOptions,
        correctIndex: mappedCorrect,
        explanation: qExplanation.trim(),
      },
    ]);

    setQPrompt('');
    setQOptions(['', '', '', '']);
    setQCorrect(0);
    setQExplanation('');
  };

  const handleSaveQuiz = () => {
    setBuilderError('');
    if (!quizTitle.trim()) {
      setBuilderError('Please enter a title for your quiz before saving.');
      return;
    }
    if (draftQuestions.length === 0) {
      setBuilderError('Add at least one question before saving the quiz.');
      return;
    }

    if (editingQuizId) {
      setSavedQuizzes((prev) =>
        prev.map((q) =>
          q.id === editingQuizId
            ? { ...q, title: quizTitle.trim(), questions: draftQuestions }
            : q
        )
      );
      setActiveQuizId(editingQuizId);
      setEditingQuizId(null);
    } else {
      const created: CustomQuiz = {
        id: generateId(),
        title: quizTitle.trim(),
        questions: draftQuestions,
      };
      setSavedQuizzes((prev) => [created, ...prev]);
      setActiveQuizId(created.id);
    }

    setQuizTitle('');
    setDraftQuestions([]);
    setBuilderNotice('Quiz saved locally! Switch to Take Quiz to practice.');
    setTimeout(() => setBuilderNotice(''), 3000);
  };

  const loadQuizIntoBuilder = (quiz: CustomQuiz) => {
    setEditingQuizId(quiz.id);
    setQuizTitle(quiz.title);
    setDraftQuestions(quiz.questions);
    setTab('build');
    setBuilderError('');
  };

  const deleteQuiz = (id: string) => {
    const remaining = savedQuizzes.filter((q) => q.id !== id);
    setSavedQuizzes(remaining);
    if (activeQuizId === id) {
      setActiveQuizId(remaining[0]?.id || '');
      setSelectedAnswers({});
      setSubmitted(false);
    }
  };

  const startTakingQuiz = (id: string) => {
    setActiveQuizId(id);
    setSelectedAnswers({});
    setSubmitted(false);
    setTab('take');
  };

  const scoreCount = activeQuiz
    ? activeQuiz.questions.filter(
        (q) => selectedAnswers[q.id] === q.correctIndex
      ).length
    : 0;

  const exportQuizText = (quiz: CustomQuiz) => {
    const lines = [
      quiz.title.toUpperCase(),
      '='.repeat(quiz.title.length),
      '',
      ...quiz.questions.flatMap((q, i) => [
        `${i + 1}. ${q.prompt}`,
        ...q.options.map((opt, oi) => `   ${String.fromCharCode(65 + oi)}) ${opt}`),
        `   Correct Answer: ${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`,
        ...(q.explanation ? [`   Explanation: ${q.explanation}`] : []),
        '',
      ]),
    ];
    downloadTextFile(
      `${quiz.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`,
      lines.join('\n')
    );
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
          <button
            type="button"
            onClick={() => setTab('build')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              tab === 'build'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
            }`}
          >
            Create Custom Quiz
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('take');
              setSubmitted(false);
            }}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              tab === 'take'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
            }`}
          >
            Take Saved Quiz ({savedQuizzes.length})
          </button>
        </div>

        <p className="text-xs text-[#64748B] dark:text-indigo-200/75">
          100% manual local quiz authoring · Saved automatically in your browser
        </p>
      </div>

      {tab === 'build' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Builder Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
              <div>
                <label htmlFor="qg-title" className="block text-xs font-semibold mb-1.5">
                  Quiz Title
                </label>
                <input
                  id="qg-title"
                  type="text"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="e.g. Biology Chapter 5 Self-Test"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold text-[#1E1B4B] dark:text-white"
                />
              </div>

              <form onSubmit={handleAddQuestionToDraft} className="space-y-4 pt-3 border-t border-[#DCE3F2] dark:border-indigo-300/15">
                <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                  Add Question to Quiz
                </h2>

                <div>
                  <label htmlFor="qg-prompt" className="block text-xs font-semibold mb-1.5">
                    Question Prompt
                  </label>
                  <input
                    id="qg-prompt"
                    type="text"
                    value={qPrompt}
                    onChange={(e) => setQPrompt(e.target.value)}
                    placeholder="Enter your question..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                  />
                </div>

                <div className="space-y-2.5">
                  <span className="block text-xs font-semibold">
                    Answer Options (select the radio button for the correct answer)
                  </span>
                  {qOptions.map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="qg-correct"
                        checked={qCorrect === idx}
                        onChange={() => setQCorrect(idx)}
                        aria-label={`Mark option ${String.fromCharCode(65 + idx)} as correct`}
                        className="accent-[#4F46E5] w-4 h-4 shrink-0"
                      />
                      <span className="font-mono text-xs font-bold text-[#64748B] w-5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => handleOptionChange(idx, e.target.value)}
                        placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                        className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="qg-exp" className="block text-xs font-semibold mb-1.5">
                    Answer Explanation (Optional)
                  </label>
                  <input
                    id="qg-exp"
                    type="text"
                    value={qExplanation}
                    onChange={(e) => setQExplanation(e.target.value)}
                    placeholder="Briefly explain why this answer is correct..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                  />
                </div>

                {builderError && (
                  <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                    {builderError}
                  </p>
                )}

                {builderNotice && (
                  <p role="status" className="text-sm font-semibold text-[#4F46E5] dark:text-[#EAB308]">
                    {builderNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Question ({draftQuestions.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveQuiz}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#312E81] hover:bg-[#043729] text-[#EAB308] text-sm font-bold transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingQuizId ? 'Update Saved Quiz' : 'Save Quiz Locally'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Draft Questions Preview */}
            {draftQuestions.length > 0 && (
              <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
                <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
                  Draft Questions ({draftQuestions.length})
                </h3>
                <ol className="space-y-3">
                  {draftQuestions.map((q, idx) => (
                    <li
                      key={q.id}
                      className="rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                          {idx + 1}. {q.prompt}
                        </p>
                        <p className="text-xs text-[#4F46E5] dark:text-[#EAB308] font-semibold">
                          Correct: {q.options[q.correctIndex]}
                        </p>
                        {q.explanation && (
                          <p className="text-xs text-[#64748B] dark:text-indigo-200/70">
                            Explanation: {q.explanation}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDraftQuestions((prev) => prev.filter((item) => item.id !== q.id))
                        }
                        aria-label="Remove question"
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right: Saved Quizzes Library */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 h-fit space-y-4">
            <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
              Saved Quizzes ({savedQuizzes.length})
            </h2>

            {savedQuizzes.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-indigo-200/70">
                No quizzes saved yet. Build and save your first custom quiz on the left.
              </p>
            ) : (
              <ul className="space-y-3">
                {savedQuizzes.map((quiz) => (
                  <li
                    key={quiz.id}
                    className="rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 space-y-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                        {quiz.title}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-indigo-200/70 font-mono tabular-nums mt-0.5">
                        {quiz.questions.length}{' '}
                        {quiz.questions.length === 1 ? 'question' : 'questions'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startTakingQuiz(quiz.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs font-semibold"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Take Quiz</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => loadQuizIntoBuilder(quiz)}
                        className="px-3 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => exportQuizText(quiz)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>TXT</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteQuiz(quiz.id)}
                        aria-label={`Delete ${quiz.title}`}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : activeQuiz ? (
        <div className="space-y-6">
          {/* Quiz Selector + Score Banner */}
          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <label htmlFor="qg-select" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/70 mb-1">
                Active Quiz
              </label>
              <select
                id="qg-select"
                value={activeQuiz.id}
                onChange={(e) => {
                  setActiveQuizId(e.target.value);
                  setSelectedAnswers({});
                  setSubmitted(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-bold text-[#1E1B4B] dark:text-white"
              >
                {savedQuizzes.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.title} ({q.questions.length} Qs)
                  </option>
                ))}
              </select>
            </div>

            {submitted && (
              <div className="rounded-xl bg-gradient-to-r from-[#312E81] to-[#4F46E5] text-white px-5 py-3 text-right">
                <p className="text-xs text-indigo-100/85">Final Score</p>
                <p className="text-2xl font-extrabold font-mono tabular-nums text-[#EAB308]">
                  {scoreCount} / {activeQuiz.questions.length} (
                  {Math.round((scoreCount / activeQuiz.questions.length) * 100)}%)
                </p>
              </div>
            )}
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {activeQuiz.questions.map((q, qIdx) => {
              const picked = selectedAnswers[q.id];
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                      {qIdx + 1}. {q.prompt}
                    </h3>
                    {submitted && (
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
                            <span>Incorrect</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isRightOption = optIdx === q.correctIndex;
                      let stateStyle =
                        'bg-[#F5F7FF]/50 dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 hover:border-[#4F46E5]';
                      if (!submitted && isPicked) {
                        stateStyle =
                          'bg-[#4F46E5] text-white border-[#4F46E5]';
                      } else if (submitted && isRightOption) {
                        stateStyle =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200';
                      } else if (submitted && isPicked && !isRightOption) {
                        stateStyle =
                          'bg-red-50 dark:bg-red-950/40 border-red-500 text-red-900 dark:text-red-200';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${stateStyle}`}
                        >
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && q.explanation && (
                    <div className="rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-3.5 text-xs sm:text-sm text-[#1E1B4B] dark:text-indigo-100">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!submitted ? (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-bold transition-colors"
              >
                Submit Quiz &amp; View Score
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-bold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 p-12 text-center">
          <p className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            No saved quizzes yet
          </p>
          <button
            type="button"
            onClick={() => setTab('build')}
            className="px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-sm font-semibold"
          >
            Create Your First Quiz
          </button>
        </div>
      )}
    </div>
  );
}
