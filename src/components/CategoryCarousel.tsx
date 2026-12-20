import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOOL_CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CategoryCircleCard } from './CategoryCircleCard';

interface CategoryCarouselProps {
  countryQuery?: string;
}

export function CategoryCarousel({ countryQuery }: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  // Use manual smooth-scroll mode when arrow or dot is tapped, otherwise smooth infinite marquee
  const [manualMode, setManualMode] = useState(false);

  const totalDots = 4;

  const handleManualShift = (direction: 'prev' | 'next') => {
    setManualMode(true);
    setPaused(true);
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(260, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
    setActiveDot((prev) =>
      direction === 'next' ? (prev + 1) % totalDots : (prev - 1 + totalDots) % totalDots
    );
  };

  const handleDotClick = (dotIndex: number) => {
    setManualMode(true);
    setPaused(true);
    setActiveDot(dotIndex);
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: (maxScroll * dotIndex) / (totalDots - 1), behavior: 'smooth' });
  };

  return (
    <div
      className={`rsb-carousel-wrap relative ${paused ? 'rsb-carousel-paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!manualMode) setPaused(false);
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => {
        if (!manualMode) setPaused(false);
      }}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => handleManualShift('prev')}
        aria-label="Scroll categories left"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-[#151A35] border border-indigo-200 dark:border-purple-400/40 text-[#312E81] dark:text-white shadow-md hover:scale-105 hover:border-[#06B6D4] transition-all absolute left-1 top-[38%] -translate-y-1/2 z-20 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => handleManualShift('next')}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-[#151A35] border border-indigo-200 dark:border-purple-400/40 text-[#312E81] dark:text-white shadow-md hover:scale-105 hover:border-[#06B6D4] transition-all absolute right-1 top-[38%] -translate-y-1/2 z-20 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Edge Fade Masks */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F4F5FF] dark:from-[#0B1020] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F4F5FF] dark:from-[#0B1020] to-transparent z-10"
        aria-hidden="true"
      />

      {/* Scrolling Track */}
      {manualMode ? (
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar py-3 px-2 sm:px-10 snap-x snap-mandatory"
          aria-label="Study categories"
        >
          <div className="flex items-start gap-4 sm:gap-6 w-max">
            {TOOL_CATEGORIES.map((category) => (
              <div key={category.slug} className="snap-start">
                <CategoryCircleCard
                  category={category}
                  toolCount={getToolsByCategory(category.slug).length}
                  countryQuery={countryQuery}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden py-3 px-1">
          <div className="flex items-start gap-4 sm:gap-6 w-max animate-rsb-marquee">
            {/* Primary interactive sequence */}
            {TOOL_CATEGORIES.map((category) => (
              <CategoryCircleCard
                key={category.slug}
                category={category}
                toolCount={getToolsByCategory(category.slug).length}
                countryQuery={countryQuery}
              />
            ))}
            {/* Cloned decorative sequence for seamless loop (non-focusable & hidden from screen readers) */}
            <div className="flex items-start gap-4 sm:gap-6" aria-hidden="true">
              {TOOL_CATEGORIES.map((category) => (
                <CategoryCircleCard
                  key={`clone-${category.slug}`}
                  category={category}
                  toolCount={getToolsByCategory(category.slug).length}
                  countryQuery={countryQuery}
                  nonFocusable
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-3" role="tablist" aria-label="Carousel pages">
        {Array.from({ length: totalDots }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={activeDot === idx}
            aria-label={`Jump to category group ${idx + 1}`}
            onClick={() => handleDotClick(idx)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              activeDot === idx
                ? 'w-7 bg-[#4F46E5] dark:bg-white shadow-[0_0_10px_rgba(168,85,247,0.6)]'
                : 'w-2.5 bg-indigo-300/70 dark:bg-purple-400/35 hover:bg-indigo-400 dark:hover:bg-purple-300/60'
            }`}
          />
        ))}
        {manualMode && (
          <button
            type="button"
            onClick={() => {
              setManualMode(false);
              setPaused(false);
            }}
            className="ml-2 text-[11px] font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline cursor-pointer"
          >
            Auto-scroll
          </button>
        )}
      </div>
    </div>
  );
}
