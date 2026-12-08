import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ToolFAQ } from '../data/tools';

export function FaqAccordion({ items }: { items: ToolFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-teal-900/10 dark:divide-teal-200/10 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#F0FDFA]/60 dark:hover:bg-[#071C1A]/50 transition-colors"
            >
              <span className="text-sm sm:text-base font-semibold text-[#102A27] dark:text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0F766E] dark:text-[#14B8A6] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-[#64748B] dark:text-teal-100/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
