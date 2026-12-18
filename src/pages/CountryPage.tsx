import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, BookmarkCheck, Info, ArrowRight } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/categories';
import { filterAndSortTools, getToolsByCountry } from '../data/tools';
import { COUNTRY_SCALE_PRESETS } from '../utils/academicScales';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\/+$/, '');
  const country = getCountryBySlug(cleanSlug);

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const { preferredCountry, selectCountry, rememberCountry } = usePreferredCountry();

  const countryTools = useMemo(
    () => (country ? getToolsByCountry(country.slug) : []),
    [country]
  );

  const isEmptyCountry = !country || countryTools.length === 0;

  useSEO({
    title: country ? country.seoTitle : 'Country Not Found – RajStudyBox',
    description: country
      ? country.metaDescription
      : 'This country page could not be found on RajStudyBox.',
    path: country ? `/country/${country.slug}` : '/404',
    noindex: isEmptyCountry,
    breadcrumbs: country
      ? [
          { name: 'Home', path: '/' },
          { name: country.name, path: `/country/${country.slug}` },
        ]
      : undefined,
  });

  const filteredTools = useMemo(() => {
    if (!country) return [];
    return filterAndSortTools({
      country: country.slug,
      query,
      category: selectedCategory as never,
      sort: 'relevant',
    });
  }, [country, query, selectedCategory]);

  if (!country) {
    return <NotFoundPage />;
  }

  const preset = COUNTRY_SCALE_PRESETS[country.slug];
  const isSaved = rememberCountry && preferredCountry === country.slug;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb */}
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        / Countries / {country.name}
      </p>

      {/* Country Hero Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 sm:p-10 mb-10 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
                {country.flag}
              </span>
              <div>
                <p className="text-xs font-semibold text-[#EAB308]">
                  International Academic Suite · {countryTools.length} Published Tools
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Study Tools &amp; Calculators for {country.name}
                </h1>
              </div>
            </div>
            <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed">
              {country.gradingSummary}
            </p>
            <p className="text-xs text-indigo-100/80">
              Common Exams &amp; Assessments: {country.examExamples.join(' · ')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => selectCountry(country.slug, true)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                isSaved
                  ? 'bg-[#EAB308] text-[#1E1B4B]'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isSaved ? 'Saved as My Country' : `Remember ${country.shortName}`}</span>
            </button>
            <Link
              to={`/tools?country=${country.slug}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#312E81] hover:bg-[#F5F7FF] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>Open Filter Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Country Grading & System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0" />
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
              {country.name} Grading &amp; Academic Notes
            </h2>
          </div>
          <p className="text-sm text-[#64748B] dark:text-indigo-200/80 leading-relaxed">
            {country.countryNote}
          </p>
          <p className="text-xs font-mono text-[#4F46E5] dark:text-[#06B6D4]">
            Reference Scale Preset: {preset.label} · Typical Attendance Reference: {country.defaultTargetAttendance}%
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-3">
            Sample {country.shortName} Grade Bands (Configurable)
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {preset.gradeBands.slice(0, 6).map((band) => (
              <div
                key={band.grade}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15"
              >
                <span className="font-bold text-[#1E1B4B] dark:text-white">{band.grade}</span>
                <span className="font-mono text-[#64748B] dark:text-indigo-200/75 tabular-nums">
                  ≥ {band.minPercent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter within Country */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="relative max-w-md w-full">
          <Search
            className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${country.shortName} study tools...`}
            aria-label={`Search ${country.shortName} study tools`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedCategory === ''
                ? 'bg-[#312E81] text-white'
                : 'bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100'
            }`}
          >
            All ({countryTools.length})
          </button>
          {TOOL_CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-[#312E81] text-white'
                  : 'bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Country Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-10 text-center mb-14">
          <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white mb-2">
            No matching tools for &ldquo;{query}&rdquo; in {country.name}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('');
            }}
            className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
          >
            Reset country filters
          </button>
        </div>
      )}

      {/* Switch Country Strip */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
          Explore Other Supported Countries
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
            <Link
              key={c.slug}
              to={`/country/${c.slug}`}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 hover:border-[#4F46E5] text-xs sm:text-sm font-semibold text-[#1E1B4B] dark:text-white transition-colors"
            >
              <span aria-hidden="true">{c.flag}</span>
              <span className="truncate">{c.shortName}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
