import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { TOOL_CATEGORIES, getCategoryBySlug, type CategorySlug } from '../data/categories';
import { STUDY_TOOLS, getToolsByCategory, searchTools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = (searchParams.get('category') || '') as CategorySlug | '';
  const query = searchParams.get('q') || '';

  const activeCategoryObj = activeCategory
    ? getCategoryBySlug(activeCategory)
    : undefined;

  useSEO({
    title: activeCategoryObj
      ? `${activeCategoryObj.name} – RajStudyBox`
      : 'All 18 Free Online Study Tools – RajStudyBox',
    description: activeCategoryObj
      ? activeCategoryObj.description
      : 'Explore all 18 free online study planners, grade and CGPA calculators, exam trackers, flashcard makers, and quiz tools on RajStudyBox.',
    path: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const filteredTools = useMemo(() => {
    let list = activeCategoryObj
      ? getToolsByCategory(activeCategoryObj.slug)
      : STUDY_TOOLS;

    if (query.trim()) {
      const matched = new Set(searchTools(query).map((t) => t.slug));
      list = list.filter((t) => matched.has(t.slug));
    }
    return list;
  }, [activeCategoryObj, query]);

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug) {
      next.set('category', slug);
    } else {
      next.delete('category');
    }
    setSearchParams(next);
  };

  const setQuery = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val) {
      next.set('q', val);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / All Study Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A27] dark:text-white mb-3">
          {activeCategoryObj ? activeCategoryObj.name : 'All Online Study Tools'}
        </h1>
        <p className="text-base text-[#64748B] dark:text-teal-100/80">
          {activeCategoryObj
            ? activeCategoryObj.description
            : 'Every planner, calculator, timer, notes workspace, and practice quiz tool on RajStudyBox—free and ready in your browser.'}
        </p>
      </div>

      {/* Search + Category Filter Controls */}
      <div className="space-y-4 mb-10">
        <div className="relative max-w-xl">
          <Search
            className="w-5 h-5 text-[#0F766E] dark:text-[#14B8A6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name, subject task, or keyword..."
            aria-label="Filter study tools"
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-sm sm:text-base text-[#102A27] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-teal-200/50 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#14B8A6] focus:ring-2 focus:ring-[#0F766E]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#102A27] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Tool categories"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!activeCategoryObj}
            onClick={() => setCategory('')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              !activeCategoryObj
                ? 'bg-[#0F766E] text-white shadow-xs'
                : 'bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] dark:hover:border-[#14B8A6]'
            }`}
          >
            All Tools ({STUDY_TOOLS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => {
            const active = activeCategoryObj?.slug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] dark:hover:border-[#14B8A6]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-5 text-sm font-medium text-[#64748B] dark:text-teal-200/70 tabular-nums">
        Showing {filteredTools.length} of {STUDY_TOOLS.length} study tools
      </div>

      {/* Tools Grid or Empty State */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-12 text-center">
          <h2 className="text-lg font-bold text-[#102A27] dark:text-white mb-2">
            No matching study tools found
          </h2>
          <p className="text-sm text-[#64748B] dark:text-teal-100/75 max-w-md mx-auto mb-6">
            Try clearing your search term or switching back to All Tools to browse all 18 utilities.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
