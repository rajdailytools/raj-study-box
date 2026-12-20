export function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(168,85,247,0.55)]"
      >
        <defs>
          <linearGradient id="rsbLogoGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="52%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="rsbGold" x1="20" y1="8" x2="34" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FACC15" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#rsbLogoGrad)" />
        {/* Soft inner sheen */}
        <rect x="1" y="1" width="38" height="38" rx="11" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        {/* Open book base */}
        <path
          d="M9.5 23.2C13 21.6 17 21.9 20 24.4C23 21.9 27 21.6 30.5 23.2V30C27 28.4 23 28.7 20 31.2C17 28.7 13 28.4 9.5 30V23.2Z"
          fill="rgba(255,255,255,0.95)"
        />
        <path d="M20 24.4V31.2" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" />
        {/* Graduation cap */}
        <path d="M20 9.8L31.5 15L20 20.2L8.5 15L20 9.8Z" fill="#FFFFFF" />
        <path
          d="M13 17.2V20.8C13 20.8 16 22.8 20 22.8C24 22.8 27 20.8 27 20.8V17.2"
          stroke="#E0E7FF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Golden tassel + glowing star */}
        <path d="M30 15.6V22.2" stroke="url(#rsbGold)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="23.2" r="1.6" fill="#FACC15" />
        <path
          d="M11.5 9.2L12.3 11L14.1 11.8L12.3 12.6L11.5 14.4L10.7 12.6L8.9 11.8L10.7 11L11.5 9.2Z"
          fill="#FACC15"
        />
      </svg>

      <span className="text-[19px] sm:text-[21px] font-extrabold tracking-tight leading-none">
        <span className={onDark ? 'text-white' : 'text-[#1E1B4B] dark:text-white'}>RajStudy</span>
        <span className="text-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.35)]">Box</span>
      </span>
    </span>
  );
}
