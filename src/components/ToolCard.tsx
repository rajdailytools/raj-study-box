import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { TOOL_TYPE_LABELS, type StudyToolMeta } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

export function ToolCard({ tool }: { tool: StudyToolMeta }) {
  const category = getCategoryBySlug(tool.category);

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs hover:shadow-md hover:border-[#4F46E5]/55 dark:hover:border-[#06B6D4]/50 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] dark:focus-visible:ring-[#06B6D4]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 shrink-0 ${
              tool.featured
                ? 'bg-[#312E81] text-[#EAB308] group-hover:bg-[#4F46E5] group-hover:text-white'
                : 'bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#4F46E5] dark:text-[#06B6D4] group-hover:bg-[#4F46E5] group-hover:text-white dark:group-hover:bg-[#06B6D4] dark:group-hover:text-[#0B1020]'
            }`}
          >
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <div className="text-right pt-1 text-xs font-medium text-[#64748B] dark:text-indigo-200/70">
            {tool.featured && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#B45309] dark:text-[#EAB308] mr-1.5">
                <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                Featured ·
              </span>
            )}
            <span>{category?.shortName ?? TOOL_TYPE_LABELS[tool.toolType]}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#06B6D4] transition-colors duration-200 mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/75 line-clamp-3">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DCE3F2] dark:border-indigo-300/15 flex items-center justify-between text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
