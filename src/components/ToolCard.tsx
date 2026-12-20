import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Star } from 'lucide-react';
import { TOOL_TYPE_LABELS, type StudyToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolIcon } from './ToolIcon';

export function ToolCard({ tool }: { tool: StudyToolMeta }) {
  const category = getCategoryBySlug(tool.category);
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);

  const handleToggleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(tool.slug);
  };

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl rsb-glass-card p-5 sm:p-6 shadow-xs hover:shadow-[0_12px_28px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_12px_32px_rgba(6,182,212,0.18)] hover:border-[#4F46E5]/55 dark:hover:border-[#06B6D4]/55 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 ${
              tool.featured
                ? 'bg-gradient-to-br from-[#312E81] to-[#581C87] text-[#FACC15] shadow-[0_0_16px_rgba(168,85,247,0.35)] group-hover:from-[#4F46E5] group-hover:to-[#A855F7] group-hover:text-white'
                : 'bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/80 dark:border-indigo-400/25 text-[#4F46E5] dark:text-[#06B6D4] group-hover:bg-[#4F46E5] group-hover:text-white dark:group-hover:bg-[#06B6D4] dark:group-hover:text-[#0B1020]'
            }`}
          >
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-[#64748B] dark:text-indigo-200/75 text-right max-w-[140px] truncate">
              {tool.featured && (
                <Star className="w-3 h-3 inline fill-[#FACC15] text-[#FACC15] mr-1 -mt-0.5" aria-hidden="true" />
              )}
              {category?.shortName ?? TOOL_TYPE_LABELS[tool.toolType]}
            </span>

            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
              aria-pressed={saved}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#FACC15]/20 text-[#CA8A04] dark:text-[#FACC15] border border-[#FACC15]/50'
                  : 'bg-[#F4F5FF] dark:bg-[#0B1020] text-[#64748B] dark:text-indigo-200/70 border border-indigo-200/60 dark:border-indigo-400/20 hover:text-[#4F46E5] dark:hover:text-[#FACC15]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] transition-colors duration-200 mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/75 line-clamp-3">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-indigo-200/60 dark:border-indigo-400/15 flex items-center justify-between text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
