import { useState, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Search, X, Globe } from 'lucide-react';
import { TOOL_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { COUNTRIES, getCountryBySlug, type CountrySlug } from '../data/countries';
import { filterAndSortTools, getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { CategoryCircleCard } from '../components/CategoryCircleCard';
import { useSEO } from '../hooks/useSEO';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const cleanSlug = slug.replace(/\/+$/, '');
  const category = getCategoryBySlug(cleanSlug);

  const rawCountry = searchParams.get('country') || '';
  const activeCountry = getCountryBySlug(rawCountry);

  const baseTools = useMemo(
    () => (category ? getToolsByCategory(category.slug) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    if (!category) return [];
    return filterAndSortTools({
      category: category.slug,
      country: activeCountry ? (activeCountry.slug as CountrySlug) : 'all',
      query,
      sort: 'relevant',
    });
  }, [category, activeCountry, query]);

  useSEO({
    title: category ? category.seoTitle : 'Category Not Found – RajStudyBox',
    description: category
      ? category.metaDescription
      : 'This category could not be found on RajStudyBox.',
    path: category ? `/category/${category.slug}` : '/404',
    noindex: !category || baseTools.length === 0,
    breadcrumbs: category
      ? [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/category/${category.slug}` },
        ]
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const handleCountryChange = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val) next.set('country', val);
    else next.delete('country');
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        /{' '}
        <Link to="/categories" className="hover:underline">
          Categories
        </Link>{' '}
        / {category.name}
      </p>

      {/* Category Hero */}
      <div className="rsb-glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="shrink-0 flex justify-center md:justify-start">
          <CategoryCircleCard category={category} size="lg" nonFocusable />
        </div>
        <div className="space-y-3 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-[#06B6D4]">
            {baseTools.length} Published {baseTools.length === 1 ? 'Tool' : 'Tools'}
            {activeCountry ? ` · Filtered for ${activeCountry.name}` : ''}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/80 max-w-2xl leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Category Search + Optional Country Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search in ${category.shortName}...`}
            aria-label={`Search in ${category.name}`}
            className="w-full pl-10 pr-9 py-2.5 rounded-full rsb-glass-card text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#06B6D4]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] shrink-0" aria-hidden="true" />
          <select
            aria-label="Filter by country"
            value={activeCountry?.slug ?? ''}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl rsb-glass-card text-xs sm:text-sm font-semibold text-[#1E1B4B] dark:text-white"
          >
            <option value="">All Countries</option>
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rsb-glass-card rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white">
            No matching tools found in {category.name}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCountryChange('');
            }}
            className="text-xs font-bold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Other 14 Categories */}
      <div className="rsb-glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            Browse Other Study Categories
          </h2>
          <Link to="/categories" className="text-xs font-bold text-[#4F46E5] dark:text-[#FACC15] hover:underline">
            All 15 Categories →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
            <Link
              key={c.slug}
              to={activeCountry ? `/category/${c.slug}?country=${activeCountry.slug}` : `/category/${c.slug}`}
              className="px-3.5 py-2 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20 hover:border-[#06B6D4] text-xs sm:text-sm font-semibold text-[#1E1B4B] dark:text-white transition-colors"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
