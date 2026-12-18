import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ToolFAQ } from '../data/tools';

export function FaqAccordion({ items }: { items: ToolFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DCE3F2] dark:divide-indigo-300/15 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#F5F7FF]/70 dark:hover:bg-[#0B1020]/50 transition-colors"
            >
              <span className="text-sm sm:text-base font-semibold text-[#1E1B4B] dark:text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
