import { useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  TOOL_CATEGORIES,
  getCategoryBySlug,
  resolveCategorySlug,
} from '../data/categories';
import { COUNTRIES, getCountryBySlug, type CountrySlug } from '../data/countries';
import {
  ACADEMIC_LEVEL_LABELS,
  TOOL_TYPE_LABELS,
  filterAndSortTools,
  getPublishedTools,
  type AcademicLevel,
  type ToolType,
} from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';
import { usePreferredCountry } from '../hooks/usePreferredCountry';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    preferredCountry,
    rememberCountry,
    selectCountry,
    setRemember,
  } = usePreferredCountry();

  const rawCategory = searchParams.get('category') || '';
  const resolvedCategory = rawCategory ? resolveCategorySlug(rawCategory) || '' : '';
  const activeCategoryObj = resolvedCategory
    ? getCategoryBySlug(resolvedCategory)
    : undefined;

  const urlCountry = searchParams.get('country') || '';
  const activeCountry: CountrySlug | 'all' =
    urlCountry && getCountryBySlug(urlCountry)
      ? (urlCountry as CountrySlug)
      : urlCountry === 'all'
        ? 'all'
        : preferredCountry;

  const toolType = (searchParams.get('type') || 'all') as ToolType | 'all';
  const academicLevel = (searchParams.get('level') || 'all') as AcademicLevel | 'all';
  const sort = (searchParams.get('sort') || 'relevant') as 'relevant' | 'recent' | 'alphabetical';
  const query = searchParams.get('q') || '';

  const totalPublished = getPublishedTools().length;

  useEffect(() => {
    if (urlCountry && getCountryBySlug(urlCountry) && rememberCountry) {
      selectCountry(urlCountry as CountrySlug, true);
    }
  }, [urlCountry, rememberCountry, selectCountry]);

  useSEO({
    title: activeCategoryObj
      ? `${activeCategoryObj.name} – RajStudyBox`
      : `All ${totalPublished} Free Online Study Tools & Calculators – RajStudyBox`,
    description: activeCategoryObj
      ? activeCategoryObj.description
      : `Explore all ${totalPublished} free study planners, GPA/CGPA converters, exam calculators, attendance tools, and learning utilities across 10 countries.`,
    path: '/tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ],
  });

  const filteredTools = useMemo(
    () =>
      filterAndSortTools({
        query,
        country: activeCountry,
        category: resolvedCategory,
        toolType,
        academicLevel,
        sort,
      }),
    [query, activeCountry, resolvedCategory, toolType, academicLevel, sort]
  );

  const updateParam = (key: string, value: string, replace = false) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'all' && value !== 'relevant') {
      next.set(key, value);
    } else if (key === 'country' && value === 'all') {
      next.set('country', 'all');
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace });
  };

  const handleCountryChange = (val: string) => {
    const nextCountry = (val || 'all') as CountrySlug | 'all';
    if (rememberCountry) {
      selectCountry(nextCountry, true);
    }
    updateParam('country', nextCountry);
  };

  const resetAllFilters = () => {
    setSearchParams({});
    if (rememberCountry) {
      selectCountry('all', true);
    }
  };

  const hasActiveFilters = Boolean(
    query.trim() ||
      (activeCountry && activeCountry !== 'all') ||
      resolvedCategory ||
      (toolType && toolType !== 'all') ||
      (academicLevel && academicLevel !== 'all') ||
      sort !== 'relevant'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / All Study Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-3">
          {activeCategoryObj ? activeCategoryObj.name : 'All Free Study Tools & Calculators'}
        </h1>
        <p className="text-base text-[#64748B] dark:text-indigo-200/80">
          {activeCategoryObj
            ? activeCategoryObj.description
            : 'Filter by country, category, tool type, academic level, or search keywords to find the exact calculator or planner you need.'}
        </p>
      </div>

      {/* Search + Combined Filters Card */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 sm:p-6 shadow-xs space-y-5 mb-10">
        {/* Global Search Input */}
        <div className="relative">
          <Search
            className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => updateParam('q', e.target.value, true)}
            placeholder="Search study tools, exam calculators and academic utilities..."
            aria-label="Search study tools"
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-indigo-200/50 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#06B6D4] focus:ring-2 focus:ring-[#4F46E5]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParam('q', '', true)}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#1E1B4B] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Select Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="filter-country"
              className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5"
            >
              Country
            </label>
            <select
              id="filter-country"
              value={activeCountry}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              <option value="all">All Countries</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-type"
              className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5"
            >
              Tool Type
            </label>
            <select
              id="filter-type"
              value={toolType}
              onChange={(e) => updateParam('type', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              <option value="all">All Tools</option>
              {(Object.entries(TOOL_TYPE_LABELS) as [ToolType, string][]).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-level"
              className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5"
            >
              Academic Level
            </label>
            <select
              id="filter-level"
              value={academicLevel}
              onChange={(e) => updateParam('level', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              <option value="all">All Academic Levels</option>
              {(Object.entries(ACADEMIC_LEVEL_LABELS) as [AcademicLevel, string][]).map(
                ([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-sort"
              className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5"
            >
              Sort By
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              <option value="relevant">Most Relevant</option>
              <option value="recent">Recently Added</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 inline-flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#06B6D4]" />
              Category Filter
            </span>
            <label className="flex items-center gap-2 text-xs font-medium text-[#1E1B4B] dark:text-indigo-100 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setRemember(checked);
                  if (checked && activeCountry !== 'all') {
                    selectCountry(activeCountry, true);
                  }
                }}
                className="rounded border-[#DCE3F2] text-[#4F46E5] focus:ring-[#4F46E5]"
              />
              <span>Remember My Country</span>
            </label>
          </div>

          <div
            role="tablist"
            aria-label="Tool categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!activeCategoryObj}
              onClick={() => updateParam('category', '')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                !activeCategoryObj
                  ? 'bg-[#312E81] text-white shadow-xs'
                  : 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] dark:hover:border-[#06B6D4]'
              }`}
            >
              All Categories ({totalPublished})
            </button>
            {TOOL_CATEGORIES.map((cat) => {
              const active = activeCategoryObj?.slug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => updateParam('category', cat.slug)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#312E81] text-white shadow-xs'
                      : 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] dark:hover:border-[#06B6D4]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Summary & Clear All */}
        {hasActiveFilters && (
          <div className="pt-3 border-t border-[#DCE3F2] dark:border-indigo-300/15 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#64748B] dark:text-indigo-200/80">
              <span className="font-semibold text-[#1E1B4B] dark:text-white">Active filters:</span>
              {query.trim() && <span>Query: &ldquo;{query.trim()}&rdquo;</span>}
              {activeCountry !== 'all' && (
                <span>· Country: {getCountryBySlug(activeCountry)?.name}</span>
              )}
              {activeCategoryObj && <span>· Category: {activeCategoryObj.name}</span>}
              {toolType !== 'all' && <span>· Type: {TOOL_TYPE_LABELS[toolType]}</span>}
              {academicLevel !== 'all' && (
                <span>· Level: {ACADEMIC_LEVEL_LABELS[academicLevel]}</span>
              )}
              {sort !== 'relevant' && <span>· Sort: {sort}</span>}
            </div>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE3F2] dark:border-indigo-300/20 font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:border-[#4F46E5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-5 text-sm font-medium text-[#64748B] dark:text-indigo-200/75 tabular-nums">
        Showing {filteredTools.length} of {totalPublished} published study tools
      </div>

      {/* Tools Grid or Empty State */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-12 text-center">
          <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-2">
            No matching study tools found
          </h2>
          <p className="text-sm text-[#64748B] dark:text-indigo-200/75 max-w-md mx-auto mb-6">
            Try adjusting your country, category, tool type, or academic level filters to see all available study utilities.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
