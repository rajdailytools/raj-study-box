import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ToolCategory } from '../data/categories';
import { CategoryIcon } from './ToolIcon';

function CategoryEmblemArt({ category }: { category: ToolCategory }) {
  // Unique multi-layered 3D-inspired glowing emblem for categories without a generated raster photo
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${category.bgGradient} flex items-center justify-center relative overflow-hidden`}
    >
      {/* Subtle ambient highlight */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.32), transparent 52%), radial-gradient(circle at 75% 80%, ${category.glowRgba}, transparent 60%)`,
        }}
        aria-hidden="true"
      />
      {/* Concentric subtle glass ring */}
      <div
        className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/14 border border-white/30 shadow-[0_8px_22px_rgba(0,0,0,0.28)] flex items-center justify-center backdrop-blur-xs"
        style={{
          boxShadow: `0 10px 24px rgba(0,0,0,0.32), 0 0 18px ${category.glowRgba}`,
        }}
      >
        <CategoryIcon name={category.iconName} className="w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" />
      </div>
    </div>
  );
}

interface CategoryCircleCardProps {
  category: ToolCategory;
  toolCount?: number;
  countryQuery?: string;
  size?: 'sm' | 'md' | 'lg';
  nonFocusable?: boolean;
}

export function CategoryCircleCard({
  category,
  toolCount,
  countryQuery,
  size = 'md',
  nonFocusable = false,
}: CategoryCircleCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const href = countryQuery
    ? `/category/${category.slug}?country=${encodeURIComponent(countryQuery)}`
    : `/category/${category.slug}`;

  const ringSize =
    size === 'sm'
      ? 'w-[104px] h-[104px]'
      : size === 'lg'
        ? 'w-[136px] h-[136px] sm:w-[148px] sm:h-[148px]'
        : 'w-[116px] h-[116px] sm:w-[130px] sm:h-[130px]';

  return (
    <Link
      to={href}
      tabIndex={nonFocusable ? -1 : undefined}
      aria-label={`${category.name}${toolCount !== undefined ? `, ${toolCount} tools` : ''}`}
      className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-2xl p-1.5 transition-transform duration-300 hover:-translate-y-1 shrink-0"
    >
      {/* Glowing Neon Outer Ring */}
      <div
        className={`relative rounded-full p-[3px] bg-gradient-to-tr ${category.ringGradient} ${ringSize} transition-all duration-300 group-hover:scale-105`}
        style={{
          boxShadow: `0 0 22px ${category.glowRgba}, inset 0 0 12px rgba(255,255,255,0.35)`,
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#0B1020] relative rsb-shine-layer border border-white/25">
          {category.imagePath && !imgFailed ? (
            <img
              src={category.imagePath}
              alt={category.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <CategoryEmblemArt category={category} />
          )}
          {/* Crisp dark vignette bottom fade so circle looks dimensional */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1020]/70 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Category Label below circle */}
      <span className="mt-2.5 text-xs sm:text-[13px] font-bold leading-snug text-[#1E1B4B] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#FACC15] transition-colors max-w-[132px]">
        {category.shortName}
      </span>
      {toolCount !== undefined && (
        <span className="text-[11px] font-medium text-[#64748B] dark:text-indigo-200/70 tabular-nums">
          {toolCount} {toolCount === 1 ? 'tool' : 'tools'}
        </span>
      )}
    </Link>
  );
}
