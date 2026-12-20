import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Calculator,
  ArrowLeftRight,
  CalendarDays,
  Trophy,
  ShieldCheck,
  Zap,
  Globe,
  Smartphone,
  X,
} from 'lucide-react';
import {
  getFeaturedTools,
  getPublishedTools,
  getRecentlyAddedTools,
  getToolsByCategory,
  searchTools,
} from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { useSEO } from '../hooks/useSEO';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';

const HERO_IMAGE = '/src/assets/images/hero_rajstudybox_3d_1797750478585.jpg';

const QUICK_ACCESS_ITEMS = [
  {
    label: 'Calculator',
    to: '/tools/scientific-calculator',
    icon: Calculator,
    tileClass: 'from-[#8B5CF6] to-[#4F46E5] shadow-[0_6px_16px_rgba(79,70,229,0.4)]',
  },
  {
    label: 'Converter',
    to: '/tools/unit-converter',
    icon: ArrowLeftRight,
    tileClass: 'from-[#06B6D4] to-[#2563EB] shadow-[0_6px_16px_rgba(6,182,212,0.4)]',
  },
  {
    label: 'Study Planner',
    to: '/tools/daily-study-planner',
    icon: CalendarDays,
    tileClass: 'from-[#10B981] to-[#0891B2] shadow-[0_6px_16px_rgba(16,185,129,0.4)]',
  },
  {
    label: 'Quiz',
    to: '/tools/quiz-generator',
    icon: Trophy,
    tileClass: 'from-[#FACC15] to-[#F97316] shadow-[0_6px_16px_rgba(249,115,22,0.4)]',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Free & Instant Access',
    description: 'Every calculator, planner, converter, and quiz utility runs right in your browser with zero sign-up.',
    icon: Zap,
    accent: 'text-[#FACC15] bg-[#FACC15]/15 border-[#FACC15]/30',
  },
  {
    title: 'Privacy-First Local Storage',
    description: 'Study timetables, notes, goals, and saved tools remain privately inside your browser storage.',
    icon: ShieldCheck,
    accent: 'text-[#10B981] bg-[#10B981]/15 border-[#10B981]/30',
  },
  {
    title: 'Built for 10+ Countries',
    description: 'Switch between grading presets for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
    icon: Globe,
    accent: 'text-[#06B6D4] bg-[#06B6D4]/15 border-[#06B6D4]/30',
  },
  {
    title: 'Mobile-First Speed',
    description: 'Touch-friendly inputs, responsive cards, and fast lightweight pages tuned for phones, tablets, and desktops.',
    icon: Smartphone,
    accent: 'text-[#A855F7] bg-[#A855F7]/15 border-[#A855F7]/30',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { selectCountry } = usePreferredCountry();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const allPublished = getPublishedTools();

  useSEO({
    title: 'RajStudyBox – Free Online Study Tools & Educational Calculators',
    description:
      'Learn Smarter. Study Better. Explore free international study tools, scientific calculators, unit converters, GPA/CGPA tools, planners, and quiz makers across 15 categories.',
    path: '/',
  });

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const searchSuggestions = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return searchTools(trimmed).slice(0, 6);
  }, [query]);

  const featuredTools = useMemo(() => getFeaturedTools().slice(0, 6), []);
  const popularCalculators = useMemo(
    () =>
      allPublished
        .filter((t) => t.toolType === 'calculator' || t.toolType === 'converter')
        .slice(0, 6),
    [allPublished]
  );
  const examPrepTools = useMemo(
    () => getToolsByCategory('exam-preparation-tools').slice(0, 6),
    []
  );
  const productivityTools = useMemo(
    () => getToolsByCategory('student-productivity-tools').slice(0, 6),
    []
  );
  const recentlyAddedTools = useMemo(() => getRecentlyAddedTools().slice(0, 6), []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchFocused(false);
    navigate(trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : '/tools');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 space-y-10 sm:space-y-14">
      {/* Section 2: Futuristic Hero Banner */}
      <section
        aria-label="Welcome to RajStudyBox"
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#581C87] border border-white/15 dark:border-[#A855F7]/35 shadow-[0_20px_50px_rgba(30,27,75,0.45)] min-h-[300px] sm:min-h-[370px] lg:min-h-[410px] flex items-center"
      >
        {/* Background Generated 3D Hero Illustration */}
        {!heroImgFailed && (
          <img
            src={HERO_IMAGE}
            alt="Floating 3D graduation cap, stacked books, holographic globe, and glowing math symbols"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90 pointer-events-none select-none"
          />
        )}
        {/* Readability Gradient Overlay on Left */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#13103A]/95 via-[#1E1B4B]/82 to-[#1E1B4B]/18 sm:to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Copy */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-2xl space-y-4 sm:space-y-5">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#06B6D4]">
            Learn · Practice · Calculate · Excel
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
            Free Online{' '}
            <span className="text-[#FACC15] drop-shadow-[0_0_20px_rgba(250,204,21,0.3)]">
              Study Tools &amp; Calculators
            </span>
          </h1>

          <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed max-w-xl">
            Smart learning calculators, unit converters, planners, and interactive quiz
            utilities for students, competitive exams, and lifelong learners across 10+ countries.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FACC15] hover:bg-yellow-300 text-[#1E1B4B] font-extrabold text-sm sm:text-base shadow-[0_10px_28px_rgba(250,204,21,0.35)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Explore Study Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm backdrop-blur-xs transition-colors whitespace-nowrap"
            >
              <span>Browse Categories</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Horizontal Rounded Glass Quick-Access Panel (4 Shortcuts) */}
      <section aria-label="Quick access study shortcuts" className="-mt-6 sm:-mt-8 relative z-20 px-1 sm:px-0">
        <div className="rounded-3xl bg-white/95 dark:bg-[#151A35]/95 backdrop-blur-md border border-indigo-200/80 dark:border-[#A855F7]/30 shadow-[0_16px_38px_rgba(49,46,129,0.2)] dark:shadow-[0_16px_42px_rgba(6,8,24,0.65)] p-2.5 sm:p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {QUICK_ACCESS_ITEMS.map(({ label, to, icon: Icon, tileClass }) => (
            <Link
              key={label}
              to={to}
              className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-2xl bg-[#F4F5FF] dark:bg-[#0B1020]/70 hover:bg-white dark:hover:bg-[#1B2246] border border-transparent hover:border-[#4F46E5]/30 dark:hover:border-[#06B6D4]/40 transition-all hover:-translate-y-0.5"
            >
              <span
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${tileClass} text-white flex items-center justify-center transition-transform group-hover:scale-105`}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1E1B4B] dark:text-white text-center whitespace-nowrap">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Global Search Bar + Purple Rounded Filter Button */}
      <section aria-label="Search study tools" className="relative z-30">
        <div ref={searchWrapRef} className="relative max-w-4xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-[#4F46E5] dark:text-[#4F46E5] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search study tools, calculators or categories..."
                aria-label="Search study tools, calculators or categories"
                className="w-full h-12 sm:h-14 pl-11 sm:pl-12 pr-10 rounded-full bg-white text-[#1E1B4B] placeholder:text-[#64748B] border-2 border-indigo-200/80 dark:border-white/25 shadow-[0_8px_24px_rgba(30,27,75,0.18)] text-sm sm:text-base font-medium focus:outline-none focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#1E1B4B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <Link
              to={query.trim() ? `/tools?q=${encodeURIComponent(query.trim())}` : '/tools'}
              aria-label="Open advanced tool filters"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] hover:from-[#6D28D9] hover:to-[#9333EA] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(168,85,247,0.45)] transition-transform hover:scale-105 shrink-0"
            >
              <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
            </Link>
          </form>

          {/* Instant Search Suggestions Dropdown */}
          {searchFocused && query.trim().length > 0 && (
            <div className="absolute inset-x-0 top-full mt-2 rounded-2xl bg-white dark:bg-[#151A35] border border-indigo-200 dark:border-[#A855F7]/35 shadow-2xl overflow-hidden z-40">
              {searchSuggestions.length > 0 ? (
                <ul className="divide-y divide-indigo-100 dark:divide-indigo-400/15">
                  {searchSuggestions.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        to={`/tools/${tool.slug}`}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F4F5FF] dark:hover:bg-[#0B1020] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#1E1B4B] dark:text-white truncate">
                            {tool.name}
                          </div>
                          <div className="text-xs text-[#64748B] dark:text-indigo-200/75 truncate">
                            {tool.shortDescription}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] shrink-0" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-center text-xs font-bold text-[#4F46E5] dark:text-[#FACC15] hover:bg-[#F4F5FF] dark:hover:bg-[#0B1020] cursor-pointer"
                    >
                      View all results for &ldquo;{query.trim()}&rdquo; →
                    </button>
                  </li>
                </ul>
              ) : (
                <div className="p-5 text-center text-sm text-[#64748B] dark:text-indigo-200/75">
                  No matching tools found for &ldquo;{query.trim()}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Sections 5 & 6: Popular Study Categories Heading + Automatic Circular Category Carousel */}
      <section aria-labelledby="popular-categories-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[#06B6D4] to-[#A855F7]" aria-hidden="true" />
            <h2
              id="popular-categories-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Popular Study Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#FACC15] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <CategoryCarousel />
      </section>

      {/* Section 7: Featured Study Tools */}
      <section aria-labelledby="featured-tools-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="featured-tools-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Featured Study Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Most-used academic calculators, planners, and converters ready instantly.
            </p>
          </div>
          <Link
            to="/tools"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            All {allPublished.length} Tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Preserved Adsterra 320x50 Banner */}
      <AdsterraBanner320x50 key="home-banner-320x50" />

      {/* Section 8: International Countries Section (10 Circular Flag Cards) */}
      <section aria-labelledby="countries-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="countries-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Explore by Country
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Localized grading scales, GPA presets, and attendance benchmarks for 10 education systems.
            </p>
          </div>
          <Link
            to="/countries"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#FACC15] hover:underline whitespace-nowrap shrink-0"
          >
            All 10 Countries →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              onClick={() => selectCountry(country.slug)}
              className="group rsb-glass-card rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:border-[#06B6D4] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(6,182,212,0.18)] transition-all"
            >
              <span
                className="w-12 h-12 rounded-full bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200 dark:border-[#A855F7]/35 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform"
                aria-hidden="true"
              >
                {country.flag}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] truncate max-w-full">
                {country.shortName}
              </span>
              <span className="text-[11px] font-mono text-[#64748B] dark:text-indigo-200/65">
                {country.preferredGpaScale === 'german-5'
                  ? '1–5 Scale'
                  : country.preferredGpaScale === 'french-20'
                    ? '0–20 Scale'
                    : `${country.preferredGpaScale}.0 Scale`}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 9: Popular Calculators */}
      <section aria-labelledby="calculators-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="calculators-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Popular Calculators &amp; Converters
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Accurate math, science, percentage, GPA, and CGPA conversion calculators.
            </p>
          </div>
          <Link
            to="/category/mathematics-tools"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            View Math Tools →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {popularCalculators.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Preserved Adsterra 300x250 Banner */}
      <div className="flex justify-center">
        <AdsterraBanner300x250 key="home-banner-300x250" />
      </div>

      {/* Section 10: Exam Preparation Tools */}
      <section aria-labelledby="exam-prep-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="exam-prep-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Exam Preparation Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Track exam countdowns, syllabus completion, mock tests, and marks goals.
            </p>
          </div>
          <Link
            to="/category/exam-preparation-tools"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {examPrepTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Section 11: Student Productivity Tools */}
      <section aria-labelledby="productivity-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="productivity-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Student Productivity Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Stay disciplined with Pomodoro intervals, goal tracking, and net study hour logs.
            </p>
          </div>
          <Link
            to="/category/student-productivity-tools"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {productivityTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Section 12: Recently Added Tools */}
      <section aria-labelledby="recent-tools-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="recent-tools-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
            >
              Recently Added Tools
            </h2>
            <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
              Newly launched STEM, writing, and academic utilities ready to use free.
            </p>
          </div>
          <Link
            to="/tools?sort=recent"
            className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#FACC15] hover:underline whitespace-nowrap shrink-0"
          >
            Browse Latest →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {recentlyAddedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Section 13: Why Choose RajStudyBox */}
      <section
        aria-labelledby="why-choose-heading"
        className="rounded-3xl bg-gradient-to-br from-[#312E81]/8 via-[#4F46E5]/8 to-[#06B6D4]/8 dark:from-[#151A35] dark:via-[#1E1B4B] dark:to-[#2E1065] border border-indigo-200/70 dark:border-[#A855F7]/25 p-6 sm:p-10 space-y-8"
      >
        <div className="max-w-2xl">
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white"
          >
            Why Choose RajStudyBox?
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/80 mt-2">
            Part of the RajToolBox Network — crafted strictly as a fast, privacy-first tools
            platform supporting {allPublished.length} live utilities across {TOOL_CATEGORIES.length} study categories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map(({ title, description, icon: Icon, accent }) => (
            <div
              key={title}
              className="rounded-2xl bg-white/90 dark:bg-[#0B1020]/75 border border-indigo-200/60 dark:border-indigo-400/20 p-5 space-y-3"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${accent}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">{title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/75">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
