import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { STUDY_TOOLS, searchTools } from '../data/tools';
import { TOOL_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_QUERIES = [
  'Timetable',
  'CGPA',
  'Pomodoro',
  'Attendance',
  'Flashcards',
  'Quiz',
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim();
  const results = trimmed ? searchTools(trimmed) : STUDY_TOOLS.slice(0, 6);

  const handleSelectTool = (slug: string) => {
    onClose();
    navigate(`/tools/${slug}`);
  };

  const handleSelectCategory = (slug: string) => {
    onClose();
    navigate(`/tools?category=${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#064E3B]/45 dark:bg-black/70 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajStudyBox tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-teal-900/10 dark:border-teal-200/10">
          <Search
            className="w-5 h-5 text-[#0F766E] dark:text-[#14B8A6] shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search study tools by name, keyword, or category..."
            className="w-full bg-transparent text-base text-[#102A27] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-teal-200/50 focus:outline-none"
            aria-label="Search study tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#64748B] hover:text-[#102A27] dark:text-teal-200/70 dark:hover:text-white px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#102A27] hover:bg-teal-900/5 dark:text-teal-200/70 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick suggestions when empty */}
        {!trimmed && (
          <div className="px-5 py-3 border-b border-teal-900/8 dark:border-teal-200/10 bg-[#F0FDFA]/70 dark:bg-[#071C1A]/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#64748B] dark:text-teal-200/65 mr-1">
              Try searching:
            </span>
            {SUGGESTED_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/15 text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] dark:hover:border-[#14B8A6] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-3">
          {results.length > 0 ? (
            <>
              <div className="px-2 py-1.5 text-xs font-semibold text-[#64748B] dark:text-teal-200/65">
                {trimmed
                  ? `${results.length} matching ${results.length === 1 ? 'tool' : 'tools'}`
                  : 'Popular study tools'}
              </div>
              <ul className="space-y-1">
                {results.map((tool) => {
                  const cat = getCategoryBySlug(tool.category);
                  return (
                    <li key={tool.slug}>
                      <button
                        type="button"
                        onClick={() => handleSelectTool(tool.slug)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-left hover:bg-[#F0FDFA] dark:hover:bg-[#071C1A]/75 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/10 dark:border-teal-200/15 flex items-center justify-center text-[#0F766E] dark:text-[#14B8A6] shrink-0">
                            <ToolIcon name={tool.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#102A27] dark:text-white truncate">
                              {tool.name}
                            </div>
                            <div className="text-xs text-[#64748B] dark:text-teal-200/70 truncate">
                              {cat?.name} · {tool.shortDescription}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6] shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-semibold text-[#102A27] dark:text-white mb-1">
                No study tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#64748B] dark:text-teal-200/70 mb-4">
                Try searching by subject task like timetable, CGPA, attendance, flashcards, or quiz.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/tools');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-[#0F766E] text-white hover:bg-[#064E3B] transition-colors"
              >
                Browse All 18 Tools
              </button>
            </div>
          )}

          {/* Category quick links */}
          {!trimmed && (
            <div className="mt-3 pt-3 border-t border-teal-900/10 dark:border-teal-200/10 px-2">
              <div className="text-xs font-semibold text-[#64748B] dark:text-teal-200/65 mb-2">
                Browse by Category
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TOOL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleSelectCategory(cat.slug)}
                    className="px-3 py-2 rounded-lg text-left text-xs font-medium text-[#102A27] dark:text-teal-100 bg-[#F0FDFA]/80 dark:bg-[#071C1A]/60 hover:bg-[#0F766E]/10 dark:hover:bg-[#14B8A6]/15 transition-colors truncate"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
