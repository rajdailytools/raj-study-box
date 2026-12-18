import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { getFeaturedTools, searchTools } from '../data/tools';
import { TOOL_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_QUERIES = [
  'CGPA to Percentage',
  'Study Timetable',
  'GPA Calculator',
  'Pomodoro',
  'Attendance',
  'India',
  'USA',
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
  const results = trimmed ? searchTools(trimmed) : getFeaturedTools().slice(0, 6);

  const handleSelectTool = (slug: string) => {
    onClose();
    navigate(`/tools/${slug}`);
  };

  const handleSelectCategory = (slug: string) => {
    onClose();
    navigate(`/category/${slug}`);
  };

  const handleSelectCountry = (slug: string) => {
    onClose();
    navigate(`/country/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#312E81]/45 dark:bg-black/75 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajStudyBox tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#DCE3F2] dark:border-indigo-300/15">
          <Search
            className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search study tools, exam calculators and academic utilities..."
            className="w-full bg-transparent text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-indigo-200/50 focus:outline-none"
            aria-label="Search study tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#64748B] hover:text-[#1E1B4B] dark:text-indigo-200/75 dark:hover:text-white px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#1E1B4B] hover:bg-indigo-900/5 dark:text-indigo-200/75 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick suggestions when empty */}
        {!trimmed && (
          <div className="px-5 py-3 border-b border-[#DCE3F2] dark:border-indigo-300/15 bg-[#F5F7FF] dark:bg-[#0B1020]/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/65 mr-1">
              Try searching:
            </span>
            {SUGGESTED_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] dark:hover:border-[#06B6D4] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-3">
          {results.length > 0 ? (
            <>
              <div className="px-2 py-1.5 text-xs font-semibold text-[#64748B] dark:text-indigo-200/65">
                {trimmed
                  ? `${results.length} matching ${results.length === 1 ? 'tool' : 'tools'}`
                  : 'Featured study tools'}
              </div>
              <ul className="space-y-1">
                {results.map((tool) => {
                  const cat = getCategoryBySlug(tool.category);
                  const countrySummary =
                    tool.countries.length === COUNTRIES.length
                      ? 'All 10 countries'
                      : tool.countries.slice(0, 3).join(', ');
                  return (
                    <li key={tool.slug}>
                      <button
                        type="button"
                        onClick={() => handleSelectTool(tool.slug)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-left hover:bg-[#F5F7FF] dark:hover:bg-[#0B1020]/75 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 flex items-center justify-center text-[#4F46E5] dark:text-[#06B6D4] shrink-0">
                            <ToolIcon name={tool.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#1E1B4B] dark:text-white truncate">
                              {tool.name}
                            </div>
                            <div className="text-xs text-[#64748B] dark:text-indigo-200/70 truncate">
                              {cat?.name} · {countrySummary}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white mb-1">
                No study tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mb-4">
                Try searching by tool name, country, category, exam type, or academic level.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/tools');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-[#4F46E5] text-white hover:bg-[#312E81] transition-colors"
              >
                Explore All Tools
              </button>
            </div>
          )}

          {/* Countries & Categories quick jump */}
          {!trimmed && (
            <div className="mt-3 pt-3 border-t border-[#DCE3F2] dark:border-indigo-300/15 px-2 space-y-3">
              <div>
                <div className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/65 mb-2">
                  Browse by Country
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COUNTRIES.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => handleSelectCountry(c.slug)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#1E1B4B] dark:text-indigo-100 bg-[#F5F7FF] dark:bg-[#0B1020]/70 hover:bg-[#4F46E5]/10 dark:hover:bg-[#06B6D4]/15 transition-colors"
                    >
                      {c.flag} {c.shortName}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/65 mb-2">
                  Browse by Category
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TOOL_CATEGORIES.slice(0, 6).map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => handleSelectCategory(cat.slug)}
                      className="px-3 py-2 rounded-lg text-left text-xs font-medium text-[#1E1B4B] dark:text-indigo-100 bg-[#F5F7FF] dark:bg-[#0B1020]/70 hover:bg-[#4F46E5]/10 dark:hover:bg-[#06B6D4]/15 transition-colors truncate"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
