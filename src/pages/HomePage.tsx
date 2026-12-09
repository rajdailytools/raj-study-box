import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Sparkles,
  Smartphone,
  Zap,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { TOOL_CATEGORIES } from '../data/categories';
import {
  STUDY_TOOLS,
  getPopularTools,
  getPrimaryToolsByCategory,
  searchTools,
} from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon, ToolIcon } from '../components/ToolIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';

const HERO_IMAGE_PATH = '/src/assets/images/hero_study_workspace_1796706178736.jpg';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Free Online Study Tools',
    description:
      'Access all 18 study planners, calculators, timers, and quiz tools completely free with no subscriptions or sign-up walls.',
    icon: Sparkles,
  },
  {
    title: 'Easy to Use',
    description:
      'Clean layouts, clear field labels, and instant results let you spend time studying instead of figuring out complex software.',
    icon: CheckCircle2,
  },
  {
    title: 'Mobile Friendly',
    description:
      'Responsive interfaces adapt smoothly across phones, tablets, laptops, and desktop study setups.',
    icon: Smartphone,
  },
  {
    title: 'Fast Calculations',
    description:
      'Percentages, CGPA, weighted GPA, attendance targets, and word counts update instantaneously inside your browser.',
    icon: Zap,
  },
  {
    title: 'Student Focused',
    description:
      'Every utility is purposefully designed around real school, college, and competitive exam study workflows.',
    icon: GraduationCap,
  },
  {
    title: 'Privacy Friendly',
    description:
      'Your study plans, notes, flashcards, and marks stay inside your local browser storage and are never sent to external servers.',
    icon: ShieldCheck,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Select a study tool',
    description:
      'Browse by category or use the instant search bar to open the planner, calculator, timer, or quiz utility you need.',
  },
  {
    number: '02',
    title: 'Enter your information',
    description:
      'Add your subjects, marks, syllabus topics, study notes, or flashcards using clear, validated input fields.',
  },
  {
    number: '03',
    title: 'Generate your result',
    description:
      'See instant calculations, weekly timetables, preparation dashboards, or interactive quiz scores immediately.',
  },
  {
    number: '04',
    title: 'Save or download where supported',
    description:
      'Keep your study plans and notes saved in your browser, or copy, print, and export summaries for offline study.',
  },
];

const HOME_FAQS = [
  {
    question: 'Are all 18 study tools on RajStudyBox completely free?',
    answer:
      'Yes. Every calculator, timetable builder, planner, flashcard deck, and quiz maker on RajStudyBox is free to use directly in your browser without registration.',
  },
  {
    question: 'Where are my study timetables, notes, and flashcards saved?',
    answer:
      'Tools that store user data save directly to your browser’s localStorage on your current device. No student data is transmitted to external servers.',
  },
  {
    question: 'Can I use RajStudyBox on my phone or tablet?',
    answer:
      'Yes. RajStudyBox is built with mobile-first responsive layouts so you can check attendance, review flashcards, or run a Pomodoro timer comfortably on any screen size.',
  },
  {
    question: 'What is the relationship between RajStudyBox and RajToolBox Network?',
    answer:
      'RajStudyBox is the dedicated education and student productivity platform within the RajToolBox Network, founded by Raj Singh Sengar.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useSEO({
    title: 'RajStudyBox – Free Online Study Tools, Planners & Calculators',
    description:
      'Plan your studies, track your preparation, calculate your grades, create quizzes and organize your learning with free online educational tools from RajStudyBox.',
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

  const popularTools = getPopularTools();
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

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-teal-900/10 dark:border-teal-200/10 bg-gradient-to-b from-white via-[#F0FDFA] to-[#F0FDFA] dark:from-[#064E3B]/35 dark:via-[#071C1A] dark:to-[#071C1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Search + CTA */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold text-[#0F766E] dark:text-[#A3E635]">
                RajToolBox Network · 18 Free Browser-Based Student Utilities
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#102A27] dark:text-white leading-[1.12]">
                Study Smarter with Free Online Study Tools
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-teal-100/80 max-w-2xl">
                Plan your studies, track your preparation, calculate your grades, create
                quizzes and organize your learning with free online educational tools from
                RajStudyBox.
              </p>

              {/* Large Functional Search Bar */}
              <div ref={searchWrapRef} className="relative max-w-xl">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="flex items-center rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/20 shadow-sm focus-within:border-[#0F766E] dark:focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#0F766E]/20 transition-all p-1.5"
                >
                  <Search
                    className="w-5 h-5 text-[#0F766E] dark:text-[#14B8A6] ml-3 shrink-0"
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
                    placeholder="Search study tools (e.g. CGPA, Timetable, Pomodoro, Flashcards)..."
                    aria-label="Search study tools"
                    className="w-full px-3 py-2.5 bg-transparent text-sm sm:text-base text-[#102A27] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-teal-200/50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {/* Live Search Suggestions Dropdown */}
                {dropdownOpen && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 shadow-xl z-30 overflow-hidden">
                    {quickMatches.length > 0 ? (
                      <ul className="divide-y divide-teal-900/8 dark:divide-teal-200/10">
                        {quickMatches.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={`/tools/${tool.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F0FDFA] dark:hover:bg-[#071C1A]/75 transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <ToolIcon
                                  name={tool.icon}
                                  className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-[#102A27] dark:text-white truncate">
                                    {tool.name}
                                  </div>
                                  <div className="text-xs text-[#64748B] dark:text-teal-200/70 truncate">
                                    {tool.shortDescription}
                                  </div>
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="p-4 text-center text-sm text-[#64748B] dark:text-teal-200/75">
                        No tools matched &ldquo;{heroQuery}&rdquo;. Try Timetable, GPA, or Quiz.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#064E3B] hover:from-[#064E3B] hover:to-[#064E3B] text-white text-sm sm:text-base font-semibold shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/tools/study-planner"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/20 text-[#102A27] dark:text-white hover:border-[#0F766E] dark:hover:border-[#14B8A6] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Study Planner</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Education Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#102B27] border border-teal-900/12 dark:border-teal-200/15 shadow-lg aspect-[4/3] relative">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Organized student study desk with open textbook, timetable planner, flashcards, and Pomodoro timer"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#064E3B] to-[#071C1A] p-8 flex flex-col items-center justify-center text-center text-white">
                    <BookOpen className="w-12 h-12 text-[#A3E635] mb-3" />
                    <p className="text-lg font-bold">RajStudyBox Workspace</p>
                    <p className="text-sm text-teal-100/80 mt-1">
                      18 Free Student Planners, Calculators &amp; Practice Tools
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Study Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A27] dark:text-white">
              Popular Study Tools
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-teal-100/75 mt-1.5">
              Start immediately with the most frequently used student planners, calculators, and practice builders.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {STUDY_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Tool Categories */}
      <section className="bg-white/70 dark:bg-[#102B27]/40 border-y border-teal-900/10 dark:border-teal-200/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A27] dark:text-white">
              Browse by Tool Category
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-teal-100/75 mt-1.5">
              Six focused categories covering daily planning, exam prep, marks calculation, notes, quizzes, and time management.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOL_CATEGORIES.map((category) => {
              const count = getPrimaryToolsByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  to={`/tools?category=${category.slug}`}
                  className="group rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 hover:border-[#14B8A6]/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#064E3B] text-white flex items-center justify-center shadow-xs">
                        <CategoryIcon name={category.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-medium text-[#64748B] dark:text-teal-200/65 tabular-nums">
                        {count} {count === 1 ? 'tool' : 'tools'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#102A27] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6] transition-colors mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                    <span>Explore category</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose RajStudyBox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A27] dark:text-white">
            Why Choose RajStudyBox?
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-teal-100/75 mt-1.5">
            Built for distraction-free studying with transparent calculations and local-first student privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/10 dark:border-teal-400/20 flex items-center justify-center text-[#0F766E] dark:text-[#A3E635] mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#102A27] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              How RajStudyBox Works
            </h2>
            <p className="text-sm sm:text-base text-teal-100/85 mt-1.5">
              Go from scattered syllabus notes to a clear, actionable study plan in four simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white/10 border border-white/15 p-6 backdrop-blur-xs"
              >
                <div className="font-mono text-sm font-semibold text-[#A3E635] mb-3 tabular-nums">
                  {step.number}.
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed text-teal-50/85">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adsterra 320x50 Banner – between How It Works and More Utilities / FAQs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AdsterraBanner320x50 />
      </div>

      {/* More Helpful Tools + FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Quick Links to Remaining Tools */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#102A27] dark:text-white">
                More Study Utilities
              </h2>
              <p className="text-sm text-[#64748B] dark:text-teal-100/75 mt-1">
                Explore every specialized tool available across RajStudyBox.
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 divide-y divide-teal-900/8 dark:divide-teal-200/10 overflow-hidden">
              {STUDY_TOOLS.filter((t) => !t.popular)
                .slice(0, 6)
                .map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F0FDFA] dark:hover:bg-[#071C1A]/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ToolIcon
                        name={tool.icon}
                        className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] shrink-0"
                      />
                      <span className="text-sm font-semibold text-[#102A27] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6] truncate">
                        {tool.name}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6] shrink-0" />
                  </Link>
                ))}
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6] hover:underline"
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
              <h2 className="text-2xl font-extrabold tracking-tight text-[#102A27] dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#64748B] dark:text-teal-100/75 mt-1">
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
