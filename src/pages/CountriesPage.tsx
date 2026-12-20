import { Link } from 'react-router-dom';
import { ArrowRight, BookmarkCheck } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { getToolsByCountry } from '../data/tools';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { useSEO } from '../hooks/useSEO';

export function CountriesPage() {
  const { preferredCountry, rememberCountry, selectCountry } = usePreferredCountry();

  useSEO({
    title: 'International Study Tools by Country – 10 Regions | RajStudyBox',
    description:
      'Choose your country to explore localized GPA, CGPA, grade classification, and attendance reference presets across 10 education systems.',
    path: '/countries',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Countries', path: '/countries' },
    ],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / Countries
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-2">
          International Study Hubs
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/80">
          Select your country for tailored grading scale presets, exam examples, and regional academic tool filters.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {COUNTRIES.map((country) => {
          const isPreferred = rememberCountry && preferredCountry === country.slug;
          const count = getToolsByCountry(country.slug).length;

          return (
            <div
              key={country.slug}
              className={`rsb-glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 transition-all ${
                isPreferred ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-12 h-12 rounded-full bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200 dark:border-[#A855F7]/35 flex items-center justify-center text-2xl shrink-0"
                      aria-hidden="true"
                    >
                      {country.flag}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white leading-tight">
                        {country.name}
                      </h2>
                      <p className="text-xs font-mono text-[#4F46E5] dark:text-[#06B6D4] tabular-nums">
                        {country.defaultTargetAttendance}% Att. · {count} Tools
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#64748B] dark:text-indigo-200/75 leading-relaxed line-clamp-3">
                  {country.gradingSummary}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-indigo-200/60 dark:border-indigo-400/15">
                <Link
                  to={`/country/${country.slug}`}
                  onClick={() => selectCountry(country.slug)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Explore {country.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => selectCountry(country.slug, true)}
                  aria-label={`Save ${country.name} as default country`}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    isPreferred
                      ? 'bg-[#FACC15] border-[#FACC15] text-[#1E1B4B]'
                      : 'bg-[#F4F5FF] dark:bg-[#0B1020] border-indigo-200 dark:border-indigo-400/20 text-[#64748B] dark:text-indigo-200 hover:border-[#FACC15]'
                  }`}
                >
                  <BookmarkCheck className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
