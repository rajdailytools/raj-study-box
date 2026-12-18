import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Trash2,
  Copy,
  Check,
  Download,
  Save,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { copyToClipboard, downloadTextFile, generateId } from '../utils/exportHelpers';

interface StudyNote {
  id: string;
  title: string;
  subject: string;
  content: string;
  updatedAt: string;
}

const DEFAULT_NOTES: StudyNote[] = [
  {
    id: 'note-1',
    title: 'Newton’s Laws Quick Reference',
    subject: 'Physics',
    content:
      '1st Law (Inertia): An object stays at rest or constant velocity unless acted upon by a net external force.\n\n2nd Law: F = m × a (Net force equals mass times acceleration).\n\n3rd Law: Every action has an equal and opposite reaction acting on different bodies.',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'note-2',
    title: 'Key Macroeconomic Indicators',
    subject: 'Economics',
    content:
      '- GDP (Gross Domestic Product): Total market value of final goods and services produced domestically.\n- CPI (Consumer Price Index): Measures weighted average price change of a consumer basket.\n- Unemployment Rate: Percentage of the active labor force currently seeking employment.',
    updatedAt: new Date().toISOString(),
  },
];

export function NotesOrganizer() {
  const [notes, setNotes] = useLocalStorage<StudyNote[]>(
    'rsb_notes_organizer',
    DEFAULT_NOTES
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    () => notes[0]?.id || null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');

  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedId) || null,
    [notes, selectedId]
  );

  const [title, setTitle] = useState(selectedNote?.title || '');
  const [subject, setSubject] = useState(selectedNote?.subject || '');
  const [content, setContent] = useState(selectedNote?.content || '');
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');
  const [copied, setCopied] = useState(false);

  const subjects = useMemo(
    () => Array.from(new Set(notes.map((n) => n.subject))).sort(),
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes
      .filter((n) => {
        if (subjectFilter !== 'all' && n.subject !== subjectFilter) return false;
        if (!q) return true;
        return (
          n.title.toLowerCase().includes(q) ||
          n.subject.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [notes, searchQuery, subjectFilter]);

  const selectNote = (note: StudyNote) => {
    setSelectedId(note.id);
    setTitle(note.title);
    setSubject(note.subject);
    setContent(note.content);
    setError('');
    setSavedNotice('');
  };

  const startNewNote = () => {
    setSelectedId(null);
    setTitle('');
    setSubject(subjectFilter !== 'all' ? subjectFilter : '');
    setContent('');
    setError('');
    setSavedNotice('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a title for your note.');
      return;
    }

    const cleanSubject = subject.trim() || 'General';
    const now = new Date().toISOString();

    if (selectedId && notes.some((n) => n.id === selectedId)) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === selectedId
            ? {
                ...n,
                title: title.trim(),
                subject: cleanSubject,
                content,
                updatedAt: now,
              }
            : n
        )
      );
    } else {
      const created: StudyNote = {
        id: generateId(),
        title: title.trim(),
        subject: cleanSubject,
        content,
        updatedAt: now,
      };
      setNotes((prev) => [created, ...prev]);
      setSelectedId(created.id);
    }

    setSavedNotice('Note saved locally.');
    setTimeout(() => setSavedNotice(''), 2000);
  };

  const handleDelete = (id: string) => {
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    if (selectedId === id) {
      if (remaining.length > 0) {
        selectNote(remaining[0]);
      } else {
        startNewNote();
      }
    }
  };

  const handleCopyCurrent = async () => {
    if (!title && !content) return;
    const ok = await copyToClipboard(`${title}\nSubject: ${subject || 'General'}\n\n${content}`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportAll = () => {
    const body = notes
      .map(
        (n) =>
          `=== ${n.title} [${n.subject}] ===\nUpdated: ${new Date(n.updatedAt).toLocaleString()}\n\n${n.content}\n`
      )
      .join('\n----------------------------------------\n\n');
    downloadTextFile('rajstudybox-notes-backup.txt', body);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar: Search + Subject Filter + Notes List */}
      <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 flex flex-col space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            Saved Notes ({notes.length})
          </h2>
          <button
            type="button"
            onClick={startNewNote}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Note</span>
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search saved notes"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs sm:text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
          />
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter notes by subject"
          className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-white"
        >
          <option value="all">All Subjects ({notes.length})</option>
          {subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>

        <div className="flex-1 max-h-[420px] overflow-y-auto space-y-2 pr-1">
          {filteredNotes.length === 0 ? (
            <div className="py-8 px-4 text-center border border-dashed border-[#DCE3F2] dark:border-indigo-300/20 rounded-xl">
              <p className="text-xs font-semibold text-[#1E1B4B] dark:text-white">
                No notes match your filter
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => {
              const active = selectedId === note.id;
              return (
                <div
                  key={note.id}
                  className={`rounded-xl border p-3 transition-colors ${
                    active
                      ? 'bg-[#4F46E5]/10 dark:bg-[#06B6D4]/15 border-[#4F46E5] dark:border-[#06B6D4]'
                      : 'bg-[#F5F7FF]/50 dark:bg-[#0B1020]/60 border-[#DCE3F2] dark:border-indigo-300/15 hover:border-[#4F46E5]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => selectNote(note)}
                      className="text-left flex-1 min-w-0"
                    >
                      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                        {note.subject}
                      </p>
                      <p className="text-sm font-bold text-[#1E1B4B] dark:text-white truncate mt-0.5">
                        {note.title}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-indigo-200/65 line-clamp-2 mt-1">
                        {note.content || 'Empty note'}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      aria-label={`Delete ${note.title}`}
                      className="p-1.5 rounded-lg text-[#64748B] hover:text-red-600 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <button
          type="button"
          onClick={handleExportAll}
          disabled={notes.length === 0}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export All Notes (.txt)</span>
        </button>
      </div>

      {/* Main Editor */}
      <form
        onSubmit={handleSave}
        className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs flex flex-col space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
            {selectedId ? 'Edit Study Note' : 'Create New Study Note'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCurrent}
              disabled={!title && !content}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs font-semibold transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Note</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="note-title" className="block text-xs font-semibold mb-1.5">
              Note Title
            </label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Organic Chemistry Reaction Summary"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="note-subject" className="block text-xs font-semibold mb-1.5">
              Subject
            </label>
            <input
              id="note-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Chemistry"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <label htmlFor="note-body" className="block text-xs font-semibold mb-1.5">
            Note Content
          </label>
          <textarea
            id="note-body"
            rows={13}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write lecture takeaways, key definitions, equations, or revision bullet points..."
            className="w-full flex-1 px-4 py-3 rounded-xl bg-[#F5F7FF]/50 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm leading-relaxed text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        {savedNotice && (
          <p role="status" className="text-sm font-semibold text-[#4F46E5] dark:text-[#EAB308]">
            {savedNotice}
          </p>
        )}
      </form>
    </div>
  );
}
