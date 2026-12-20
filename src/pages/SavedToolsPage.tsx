import { Link } from 'react-router-dom';
import { Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { getToolBySlug, type StudyToolMeta } from '../data/tools';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';

export function SavedToolsPage() {
  const { savedSlugs, clearSaved } = useSavedTools();

  useSEO({
    title: 'Saved Study Tools – RajStudyBox',
    description: 'Access your bookmarked RajStudyBox calculators, planners, and converters saved locally inside your browser.',
    path: '/saved',
    noindex: true,
  });

  const savedTools = savedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is StudyToolMeta => Boolean(tool));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
            <Link to="/" className="hover:underline">
              Home
            </Link>{' '}
            / Saved Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-2">
            Saved Study Tools
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-indigo-200/80">
            Your personal quick-access toolkit stored privately inside your browser.
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearSaved}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl rsb-glass-card text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-300 hover:border-rose-400 self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear All Saved</span>
          </button>
        )}
      </div>

      {savedTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {savedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rsb-glass-card rounded-3xl p-10 sm:p-14 text-center max-w-xl mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/15 border border-[#FACC15]/35 text-[#FACC15] flex items-center justify-center mx-auto">
            <Bookmark className="w-7 h-7" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            No saved tools yet
          </h2>
          <p className="text-sm text-[#64748B] dark:text-indigo-200/75 leading-relaxed">
            Tap the bookmark icon on any calculator, converter, planner, or quiz maker to pin it here for instant access anytime.
          </p>
          <div className="pt-2">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FACC15] hover:bg-yellow-300 text-[#1E1B4B] text-sm font-extrabold transition-colors"
            >
              <span>Explore Study Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
