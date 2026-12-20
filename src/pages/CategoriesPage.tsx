import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { TOOL_CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CategoryCircleCard } from '../components/CategoryCircleCard';
import { useSEO } from '../hooks/useSEO';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  useSEO({
    title: 'All 15 Study Categories – RajStudyBox',
    description:
      'Browse all 15 RajStudyBox study categories including Mathematics, Science, Physics, Chemistry, Biology, English, Writing, Study Planning, Exam Prep, and more.',
    path: '/categories',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ],
  });

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return TOOL_CATEGORIES;
    return TOOL_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(trimmed) ||
        cat.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
            <Link to="/" className="hover:underline">
              Home
            </Link>{' '}
            / Categories
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-2">
            All 15 Study Categories
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/80">
            Jump directly into subject-specific calculators, converters, planners, and learning utilities.
          </p>
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search
            className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter categories"
            className="w-full pl-10 pr-9 py-2.5 rounded-full rsb-glass-card text-sm text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#06B6D4]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
          {filtered.map((category) => (
            <div
              key={category.slug}
              className="rsb-glass-card rounded-3xl p-4 sm:p-5 flex flex-col items-center text-center"
            >
              <CategoryCircleCard
                category={category}
                toolCount={getToolsByCategory(category.slug).length}
                size="md"
              />
              <p className="text-xs text-[#64748B] dark:text-indigo-200/70 leading-relaxed mt-2 line-clamp-2">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rsb-glass-card rounded-2xl p-10 text-center">
          <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
            No categories matched &ldquo;{query}&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
