import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, BookmarkCheck, Info, ArrowRight, X } from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { filterAndSortTools, getToolsByCountry } from '../data/tools';
import { COUNTRY_SCALE_PRESETS } from '../utils/academicScales';
import { ToolCard } from '../components/ToolCard';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { useSEO } from '../hooks/useSEO';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\/+$/, '');
  const country = getCountryBySlug(cleanSlug);

  const [query, setQuery] = useState('');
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
          { name: 'Countries', path: '/countries' },
          { name: country.name, path: `/country/${country.slug}` },
        ]
      : undefined,
  });

  const filteredTools = useMemo(() => {
    if (!country) return [];
    return filterAndSortTools({
      country: country.slug,
      query,
      sort: 'relevant',
    });
  }, [country, query]);

  if (!country) {
    return <NotFoundPage />;
  }

  const preset = COUNTRY_SCALE_PRESETS[country.slug];
  const isSaved = rememberCountry && preferredCountry === country.slug;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        /{' '}
        <Link to="/countries" className="hover:underline">
          Countries
        </Link>{' '}
        / {country.name}
      </p>

      {/* Country Hero Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#581C87] border border-white/15 dark:border-[#A855F7]/30 text-white p-6 sm:p-10 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3.5">
              <span
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/12 border border-white/25 flex items-center justify-center text-3xl sm:text-4xl shrink-0"
                aria-hidden="true"
              >
                {country.flag}
              </span>
              <div>
                <p className="text-xs font-bold text-[#FACC15]">
                  International Academic Suite · {countryTools.length} Published Tools
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Study Tools for {country.name}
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
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                isSaved
                  ? 'bg-[#FACC15] text-[#1E1B4B]'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isSaved ? 'Saved as My Country' : `Remember ${country.shortName}`}</span>
            </button>
            <Link
              to={`/tools?country=${country.slug}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#312E81] hover:bg-[#F4F5FF] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>Open Filter Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Circular 15-Category Carousel scoped to this country */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B] dark:text-white">
            Browse Categories for {country.shortName}
          </h2>
          <span className="text-xs text-[#64748B] dark:text-indigo-200/70">
            Preserves {country.shortName} filter
          </span>
        </div>
        <CategoryCarousel countryQuery={country.slug} />
      </section>

      {/* Country Grading & System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rsb-glass-card rounded-2xl p-6 space-y-3">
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

        <div className="lg:col-span-5 rsb-glass-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-3">
            Sample {country.shortName} Grade Bands (Configurable)
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {preset.gradeBands.slice(0, 6).map((band) => (
              <div
                key={band.grade}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20"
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

      {/* Country-Specific Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          All {country.shortName} Study Tools ({filteredTools.length})
        </h2>
        <div className="relative w-full sm:max-w-sm">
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
      </div>

      {/* Country Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rsb-glass-card rounded-2xl p-10 text-center">
          <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white mb-2">
            No matching tools for &ldquo;{query}&rdquo; in {country.name}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
          >
            Reset search
          </button>
        </div>
      )}

      {/* Switch Country Strip */}
      <div className="rsb-glass-card rounded-2xl p-6">
        <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
          Explore Other Supported Countries
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
            <Link
              key={c.slug}
              to={`/country/${c.slug}`}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20 hover:border-[#06B6D4] text-xs sm:text-sm font-semibold text-[#1E1B4B] dark:text-white transition-colors"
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
