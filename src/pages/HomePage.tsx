import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  BookOpen,
  X,
  BookmarkCheck,
  Globe,
} from 'lucide-react';
import { TOOL_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import {
  getPublishedTools,
  getFeaturedTools,
  getPopularTools,
  getRecentlyAddedTools,
  getToolsByCategory,
  searchTools,
  filterAndSortTools,
} from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon, ToolIcon } from '../components/ToolIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { useSEO } from '../hooks/useSEO';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';

const HERO_IMAGE_PATH = '/src/assets/images/hero_study_workspace_1796706178736.jpg';

const SUITE_TABS = [
  { id: 'study-planning', label: 'Study Planning' },
  { id: 'exam-preparation', label: 'Exam Preparation' },
  { id: 'marks-and-grades', label: 'Marks & Grading' },
  { id: 'time-management', label: 'Time Management' },
  { id: 'academic-productivity', label: 'Academic Productivity' },
] as const;

const HOME_FAQS = [
  {
    question: 'Are all study tools and calculators on RajStudyBox completely free?',
    answer:
      'Yes. Every planner, grade calculator, GPA/CGPA converter, attendance calculator, timer, and learning tool on RajStudyBox is free to use in your browser without registration.',
  },
  {
    question: 'Which countries and grading systems does RajStudyBox support?',
    answer:
      'RajStudyBox supports 10 countries directly—India, United States, United Kingdom, Canada, Australia, Germany, France, UAE, Singapore, and Japan—with customizable grading scales for university-specific rules.',
  },
  {
    question: 'Where are my timetables, study goals, and notes saved?',
    answer:
      'All personal planners, study goals, notes, flashcards, and preferred country settings are stored locally inside your browser via localStorage and never sent to external servers.',
  },
  {
    question: 'Where can I read full study tutorials and detailed educational guides?',
    answer:
      'RajStudyBox.online is strictly a tools-only platform for fast study calculators and productivity utilities. Detailed guides and tutorials belong on our companion guides site, RajStudyBox.info.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [activeSuite, setActiveSuite] = useState<(typeof SUITE_TABS)[number]['id']>('study-planning');
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const {
    preferredCountry,
    rememberCountry,
    selectCountry,
    setRemember,
  } = usePreferredCountry();

  const allPublished = getPublishedTools();
  const featuredTools = getFeaturedTools();
  const popularTools = getPopularTools();
  const recentTools = getRecentlyAddedTools();
  const suiteTools = getToolsByCategory(activeSuite).slice(0, 6);
  const relatedStripTools = filterAndSortTools({
    country: preferredCountry,
    sort: 'alphabetical',
  }).slice(0, 6);

  useSEO({
    title: 'RajStudyBox – Free Study Tools & Educational Calculators',
    description:
      'Learn Smarter. Study Better. Achieve More. Free international study planners, GPA/CGPA converters, exam calculators, and academic productivity tools across 10 countries.',
    path: '/',
    faqs: HOME_FAQS,
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickMatches = heroQuery.trim()
    ? searchTools(heroQuery).slice(0, 6)
    : [];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    if (!trimmed) {
      navigate('/tools');
      return;
    }
    const matches = searchTools(trimmed);
    if (matches.length === 1) {
      navigate(`/tools/${matches[0].slug}`);
    } else {
      navigate(`/tools?q=${encodeURIComponent(trimmed)}`);
    }
    setDropdownOpen(false);
  };

  const activeCountryObj =
    preferredCountry !== 'all'
      ? COUNTRIES.find((c) => c.slug === preferredCountry)
      : undefined;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DCE3F2] dark:border-indigo-300/15 bg-gradient-to-b from-white via-[#F5F7FF] to-[#F5F7FF] dark:from-[#312E81]/30 dark:via-[#0B1020] dark:to-[#0B1020]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Search + CTA */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                RajToolBox Network · Learn Smarter. Study Better. Achieve More.
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-[1.12]">
                Free Study Tools &amp; Educational Calculators
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-indigo-200/80 max-w-2xl">
                Plan your study schedules, calculate exam percentages, convert GPA &amp; CGPA
                across international scales, and track attendance with {allPublished.length} free
                browser-based academic tools across 10 countries.
              </p>

              {/* Prominent Global Search Bar */}
              <div ref={searchWrapRef} className="relative max-w-xl">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="flex items-center rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 shadow-sm focus-within:border-[#4F46E5] dark:focus-within:border-[#06B6D4] focus-within:ring-2 focus-within:ring-[#4F46E5]/20 transition-all p-1.5"
                >
                  <Search
                    className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] ml-3 shrink-0"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setDropdownOpen(true);
                    }}
                    onFocus={() => setDropdownOpen(true)}
                    placeholder="Search study tools, exam calculators and academic utilities..."
                    aria-label="Search study tools, exam calculators and academic utilities"
                    className="w-full px-3 py-2.5 bg-transparent text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-indigo-200/50 focus:outline-none"
                  />
                  {heroQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setHeroQuery('');
                        setDropdownOpen(false);
                      }}
                      aria-label="Clear search"
                      className="p-2 text-[#64748B] hover:text-[#1E1B4B] dark:hover:text-white shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {/* Live Search Suggestions Dropdown */}
                {dropdownOpen && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 shadow-xl z-30 overflow-hidden">
                    {quickMatches.length > 0 ? (
                      <ul className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15">
                        {quickMatches.map((tool) => {
                          const cat = getCategoryBySlug(tool.category);
                          return (
                            <li key={tool.slug}>
                              <Link
                                to={`/tools/${tool.slug}`}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5F7FF] dark:hover:bg-[#0B1020]/75 transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <ToolIcon
                                    name={tool.icon}
                                    className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-sm font-semibold text-[#1E1B4B] dark:text-white truncate">
                                      {tool.name}
                                    </div>
                                    <div className="text-xs text-[#64748B] dark:text-indigo-200/70 truncate">
                                      {cat?.name} · {tool.countries.length === 10 ? '10 Countries' : tool.countries.join(', ')}
                                    </div>
                                  </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] shrink-0" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="p-4 text-center text-sm text-[#64748B] dark:text-indigo-200/75">
                        No tools matched &ldquo;{heroQuery}&rdquo;. Try CGPA, GPA, Timetable, Attendance, or India.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={
                    activeCountryObj
                      ? `/country/${activeCountryObj.slug}`
                      : '/tools'
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#312E81] hover:from-[#312E81] hover:to-[#312E81] text-white text-sm sm:text-base font-semibold shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0"
                >
                  <span>
                    {activeCountryObj
                      ? `Explore ${activeCountryObj.shortName} Tools`
                      : 'Explore All Tools'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/tools/study-timetable-maker"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-white hover:border-[#4F46E5] dark:hover:border-[#06B6D4] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Study Timetable Generator</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Education Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 shadow-lg aspect-[4/3] relative">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Organized international student study desk with open textbook, study planner, and academic tools"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#4F46E5] via-[#312E81] to-[#0B1020] p-8 flex flex-col items-center justify-center text-center text-white">
                    <BookOpen className="w-12 h-12 text-[#EAB308] mb-3" />
                    <p className="text-lg font-bold">RajStudyBox Workspace</p>
                    <p className="text-sm text-indigo-100/80 mt-1">
                      {allPublished.length} Free International Study Tools &amp; Calculators
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. International Country Selection – 10 Countries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Explore Study Tools by Country
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
              Choose your country to discover relevant study tools, examination calculators and academic utilities.
            </p>
          </div>

          {/* Optional Remember My Country preference bar */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 px-3.5 py-2.5 text-xs">
            <Globe className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
            <label className="flex items-center gap-2 font-medium text-[#1E1B4B] dark:text-indigo-100 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-[#DCE3F2] text-[#4F46E5] focus:ring-[#4F46E5]"
              />
              <span>Remember My Country</span>
            </label>
            <select
              aria-label="Preferred country filter"
              value={preferredCountry}
              onChange={(e) =>
                selectCountry(e.target.value as typeof preferredCountry, true)
              }
              className="px-2.5 py-1 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-white font-medium"
            >
              <option value="all">All Countries</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
            {preferredCountry !== 'all' && (
              <button
                type="button"
                onClick={() => selectCountry('all', false)}
                className="font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 10 Country Cards Grid: 2 columns on mobile, 5 columns on wide desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {COUNTRIES.map((country) => {
            const isPreferred = preferredCountry === country.slug;
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}`}
                onClick={() => {
                  if (rememberCountry) {
                    selectCountry(country.slug, true);
                  }
                }}
                className={`group rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md ${
                  isPreferred
                    ? 'bg-[#312E81] text-white border-[#4F46E5] shadow-sm'
                    : 'bg-white dark:bg-[#121A33] border-[#DCE3F2] dark:border-indigo-300/15 hover:border-[#4F46E5]/60 dark:hover:border-[#06B6D4]/55'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                      {country.flag}
                    </span>
                    {isPreferred && (
                      <BookmarkCheck className="w-4 h-4 text-[#EAB308] shrink-0" aria-label="Saved country" />
                    )}
                  </div>
                  <h3
                    className={`text-sm sm:text-base font-bold mb-1 ${
                      isPreferred
                        ? 'text-white'
                        : 'text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4]'
                    }`}
                  >
                    {country.name}
                  </h3>
                  <p
                    className={`text-xs leading-snug line-clamp-2 ${
                      isPreferred
                        ? 'text-indigo-100/85'
                        : 'text-[#64748B] dark:text-indigo-200/70'
                    }`}
                  >
                    {country.educationFocus}
                  </p>
                </div>

                <div
                  className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs font-semibold ${
                    isPreferred
                      ? 'border-white/15 text-[#EAB308]'
                      : 'border-[#DCE3F2] dark:border-indigo-300/15 text-[#4F46E5] dark:text-[#06B6D4]'
                  }`}
                >
                  <span>Open tools</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Study Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Featured Study Tools
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
              High-utility planners, grade converters, and calculators trusted across school and university workflows.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {allPublished.length} tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 4. Browse Tools by Category */}
      <section className="bg-white/75 dark:bg-[#121A33]/40 border-y border-[#DCE3F2] dark:border-indigo-300/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Browse Tools by Category
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
              Explore focused tool categories covering study planning, exam prep, marks &amp; grades, attendance, writing, and time management.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TOOL_CATEGORIES.map((category) => {
              const count = getToolsByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 hover:border-[#4F46E5]/60 dark:hover:border-[#06B6D4]/55 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#312E81] text-white flex items-center justify-center shadow-xs">
                        <CategoryIcon name={category.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-medium text-[#64748B] dark:text-indigo-200/65 tabular-nums">
                        {count} {count === 1 ? 'tool' : 'tools'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] transition-colors mb-1.5">
                      {category.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#64748B] dark:text-indigo-200/75 line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                    <span>Browse tools</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Study Suites (Study Planning, Exam Prep, Marks & Grades, Time, Productivity) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
              Core Academic Tool Suites
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
              Switch between planning, exam preparation, marks &amp; grading, time management, and productivity tools.
            </p>
          </div>
          <Link
            to={`/category/${activeSuite}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open full category</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Study tool suites"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {SUITE_TABS.map((tab) => {
            const active = activeSuite === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSuite(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#312E81] text-white shadow-xs'
                    : 'bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] dark:hover:border-[#06B6D4]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {suiteTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 6. Popular Tools */}
      <section className="bg-white/75 dark:bg-[#121A33]/40 border-y border-[#DCE3F2] dark:border-indigo-300/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                Popular Study Tools
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
                Student favorites for weekly scheduling, GPA &amp; percentage checks, and daily study focus.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularTools.slice(0, 8).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Recently Added Tools (only rendered when available) */}
      {recentTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                Recently Added Tools
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/75 mt-1.5">
                Newly released calculators, converters, and academic trackers ready in your browser.
              </p>
            </div>
            <Link
              to="/tools?sort=recent"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Sort by newest</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentTools.slice(0, 4).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Adsterra 320x50 Banner – preserved between sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AdsterraBanner320x50 />
      </div>

      {/* 8. Related / Additional Study Utilities + FAQs + Sidebar 300x250 Ad */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Quick Links to Related / Directory Tools */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                Related Study Utilities
              </h2>
              <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
                {activeCountryObj
                  ? `Recommended utilities for ${activeCountryObj.name}.`
                  : 'Explore specialized learning and writing utilities across RajStudyBox.'}
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 divide-y divide-[#DCE3F2] dark:divide-indigo-300/15 overflow-hidden">
              {relatedStripTools.map((tool) => (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F5F7FF] dark:hover:bg-[#0B1020]/60 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ToolIcon
                      name={tool.icon}
                      className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
                    />
                    <span className="text-sm font-semibold text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] truncate">
                      {tool.name}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] shrink-0" />
                </Link>
              ))}
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
            >
              <span>Open complete tool directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Adsterra 300x250 Banner – desktop left sidebar column, mobile inline flow */}
            <AdsterraBanner300x250 className="pt-2" />
          </div>

          {/* FAQs */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
                Everything you need to know about studying with RajStudyBox.
              </p>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
