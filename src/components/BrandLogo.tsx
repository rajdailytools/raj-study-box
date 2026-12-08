export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 rounded-xl shadow-sm`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="url(#rsb-logo-grad)" />
        <path d="M32 14L12 23.5L32 33L52 23.5L32 14Z" fill="#A3E635" />
        <path
          d="M18 30.5V41.5C18 45.2 24.3 48.5 32 48.5C39.7 48.5 46 45.2 46 41.5V30.5L32 37.2L18 30.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M32 37.2V48.5"
          stroke="#0F766E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M49 25.5V37"
          stroke="#A3E635"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="49" cy="39" r="2.6" fill="#A3E635" />
        <defs>
          <linearGradient
            id="rsb-logo-grad"
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0F766E" />
            <stop offset="1" stopColor="#064E3B" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className={`${textSize} font-extrabold tracking-tight text-[#102A27] dark:text-white`}
      >
        Raj<span className="text-[#0F766E] dark:text-[#14B8A6]">Study</span>Box
      </span>
    </span>
  );
}
