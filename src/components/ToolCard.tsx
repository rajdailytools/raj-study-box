import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { StudyToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

export function ToolCard({ tool }: { tool: StudyToolMeta }) {
  const category = getCategoryBySlug(tool.category);

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 shadow-xs hover:shadow-md hover:border-[#14B8A6]/50 dark:hover:border-[#14B8A6]/45 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#14B8A6]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/10 dark:border-teal-400/20 flex items-center justify-center text-[#0F766E] dark:text-[#14B8A6] group-hover:bg-[#0F766E] group-hover:text-white dark:group-hover:bg-[#14B8A6] dark:group-hover:text-[#071C1A] transition-colors duration-200 shrink-0">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          {category && (
            <span className="text-xs font-medium text-[#64748B] dark:text-teal-200/65 text-right pt-1">
              {category.shortName}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#102A27] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#14B8A6] transition-colors duration-200 mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75 line-clamp-3">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-teal-900/8 dark:border-teal-200/10 flex items-center justify-between text-sm font-semibold text-[#0F766E] dark:text-[#14B8A6]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
