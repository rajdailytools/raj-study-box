import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  RotateCw,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId } from '../utils/exportHelpers';

interface Flashcard {
  id: string;
  subject: string;
  question: string;
  answer: string;
}

const DEFAULT_CARDS: Flashcard[] = [
  {
    id: 'fc-1',
    subject: 'Biology',
    question: 'Which organelle is responsible for ATP synthesis through cellular respiration?',
    answer: 'Mitochondria (often called the powerhouse of the cell).',
  },
  {
    id: 'fc-2',
    subject: 'Physics',
    question: 'State Ohm’s Law and define each variable.',
    answer: 'V = I × R, where V is voltage (volts), I is current (amperes), and R is resistance (ohms).',
  },
  {
    id: 'fc-3',
    subject: 'Mathematics',
    question: 'What is the derivative of sin(x) with respect to x?',
    answer: 'cos(x).',
  },
];

export function FlashcardMaker() {
  const [cards, setCards] = useLocalStorage<Flashcard[]>(
    'rsb_flashcards',
    DEFAULT_CARDS
  );

  const [mode, setMode] = useState<'practice' | 'manage'>('practice');
  const [subjectFilter, setSubjectFilter] = useState('all');

  // Create / Edit state
  const [subject, setSubject] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Practice state
  const [deckOrder, setDeckOrder] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const subjects = useMemo(
    () => Array.from(new Set(cards.map((c) => c.subject))).sort(),
    [cards]
  );

  const filteredCards = useMemo(() => {
    const base =
      subjectFilter === 'all'
        ? cards
        : cards.filter((c) => c.subject === subjectFilter);

    if (deckOrder.length === 0) return base;
    const map = new Map(base.map((c) => [c.id, c]));
    const ordered = deckOrder
      .map((id) => map.get(id))
      .filter((c): c is Flashcard => Boolean(c));
    const extras = base.filter((c) => !deckOrder.includes(c.id));
    return [...ordered, ...extras];
  }, [cards, subjectFilter, deckOrder]);

  const safeIndex =
    filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const activeCard = filteredCards[safeIndex] || null;

  const goNext = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length]);

  const goPrev = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? filteredCards.length - 1 : prev - 1
    );
  }, [filteredCards.length]);

  useEffect(() => {
    if (mode !== 'practice' || filteredCards.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, filteredCards.length, goNext, goPrev]);

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!question.trim() || !answer.trim()) {
      setError('Please enter both a front-side question and back-side answer.');
      return;
    }

    const cleanSubj = subject.trim() || 'General';
    if (editingId) {
      setCards((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? {
                ...c,
                subject: cleanSubj,
                question: question.trim(),
                answer: answer.trim(),
              }
            : c
        )
      );
      setEditingId(null);
    } else {
      setCards((prev) => [
        ...prev,
        {
          id: generateId(),
          subject: cleanSubj,
          question: question.trim(),
          answer: answer.trim(),
        },
      ]);
    }
    setQuestion('');
    setAnswer('');
  };

  const startEdit = (card: Flashcard) => {
    setMode('manage');
    setEditingId(card.id);
    setSubject(card.subject);
    setQuestion(card.question);
    setAnswer(card.answer);
    setError('');
  };

  const deleteCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
    setMasteredIds((prev) => prev.filter((m) => m !== id));
    if (editingId === id) {
      setEditingId(null);
      setQuestion('');
      setAnswer('');
    }
  };

  const handleShuffle = () => {
    const ids = filteredCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setDeckOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const masteredInView = filteredCards.filter((c) =>
    masteredIds.includes(c.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex p-1 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === 'practice'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
            }`}
          >
            Practice Mode ({filteredCards.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('manage')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === 'manage'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
            }`}
          >
            Create &amp; Edit Deck ({cards.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="fc-filter" className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75">
            Subject:
          </label>
          <select
            id="fc-filter"
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="px-3 py-2 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-white"
          >
            <option value="all">All Subjects ({cards.length})</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === 'practice' ? (
        activeCard ? (
          <div className="space-y-6">
            {/* Progress Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#64748B] dark:text-indigo-200/75">
              <span className="font-mono tabular-nums">
                Card {safeIndex + 1} of {filteredCards.length} · {activeCard.subject}
              </span>
              <span className="font-mono tabular-nums text-[#4F46E5] dark:text-[#EAB308]">
                Mastered this session: {masteredInView} / {filteredCards.length}
              </span>
            </div>

            {/* Interactive 3D Flippable Flashcard */}
            <div className="perspective-1000 max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                aria-label={isFlipped ? 'Flip to question' : 'Flip to answer'}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-2xl"
              >
                <div
                  className={`relative w-full min-h-[280px] sm:min-h-[320px] transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front (Question) */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 shadow-sm p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                      <span>Question · {activeCard.subject}</span>
                      <span>Click card or press Space to flip</span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-[#1E1B4B] dark:text-white text-center leading-snug my-6">
                      {activeCard.question}
                    </p>
                    <div className="flex justify-center">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Reveal Answer</span>
                      </span>
                    </div>
                  </div>

                  {/* Back (Answer) */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white border border-[#312E81] shadow-sm p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#EAB308]">
                      <span>Answer · {activeCard.subject}</span>
                      <span>Click card to flip back</span>
                    </div>
                    <p className="text-lg sm:text-2xl font-semibold text-white text-center leading-relaxed my-6">
                      {activeCard.answer}
                    </p>
                    <div className="flex justify-center">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-100/80">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Show Question</span>
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Practice Controls */}
            <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={filteredCards.length <= 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold hover:border-[#4F46E5] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={filteredCards.length <= 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold hover:border-[#4F46E5] disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleMastered(activeCard.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    masteredIds.includes(activeCard.id)
                      ? 'bg-[#EAB308] text-[#312E81]'
                      : 'bg-[#4F46E5] hover:bg-[#312E81] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {masteredIds.includes(activeCard.id)
                      ? 'Mastered'
                      : 'Mark as Mastered'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleShuffle}
                  disabled={filteredCards.length <= 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5] disabled:opacity-40"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMasteredIds([]);
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold hover:border-[#4F46E5]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 p-12 text-center">
            <p className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
              No flashcards in this deck yet
            </p>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mb-5">
              Switch to Create &amp; Edit Deck to add your first study flashcard.
            </p>
            <button
              type="button"
              onClick={() => setMode('manage')}
              className="px-5 py-2.5 rounded-xl bg-[#4F46E5] text-white text-sm font-semibold"
            >
              Create Flashcards
            </button>
          </div>
        )
      ) : (
        <div className="space-y-6">
          {/* Add/Edit Card Form */}
          <form
            onSubmit={handleSaveCard}
            className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
                {editingId ? 'Edit Flashcard' : 'Add New Flashcard'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setQuestion('');
                    setAnswer('');
                  }}
                  className="text-xs font-semibold text-[#64748B]"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="fc-subj" className="block text-xs font-semibold mb-1.5">
                  Subject
                </label>
                <input
                  id="fc-subj"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Biology"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="fc-q" className="block text-xs font-semibold mb-1.5">
                  Front (Question or Term)
                </label>
                <input
                  id="fc-q"
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. What is photosynthesis?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="fc-a" className="block text-xs font-semibold mb-1.5">
                Back (Answer or Definition)
              </label>
              <textarea
                id="fc-a"
                rows={3}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Write a concise, clear explanation you want to recall..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
              />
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
              <span>{editingId ? 'Update Flashcard' : 'Add Flashcard'}</span>
            </button>
          </form>

          {/* Deck List */}
          <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
              Your Flashcard Deck ({filteredCards.length})
            </h3>
            {filteredCards.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-indigo-200/70">
                No cards yet. Add your first flashcard above.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCards.map((card) => (
                  <div
                    key={card.id}
                    className="rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-1">
                        {card.subject}
                      </p>
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                        Q: {card.question}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-indigo-100/75 mt-1.5 leading-relaxed">
                        A: {card.answer}
                      </p>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#DCE3F2] dark:border-indigo-300/15">
                      <button
                        type="button"
                        onClick={() => startEdit(card)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:bg-white dark:hover:bg-[#121A33]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCard(card.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
