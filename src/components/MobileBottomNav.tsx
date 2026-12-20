import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Shapes, Globe, Bookmark } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/tools', label: 'Tools', icon: LayoutGrid },
  { to: '/categories', label: 'Categories', icon: Shapes },
  { to: '/countries', label: 'Countries', icon: Globe },
  { to: '/saved', label: 'Saved', icon: Bookmark },
];

export function MobileBottomNav() {
  const { pathname } = useLocation();
  const { savedSlugs } = useSavedTools();

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/categories') return pathname === '/categories' || pathname.startsWith('/category/');
    if (to === '/countries') return pathname === '/countries' || pathname.startsWith('/country/');
    if (to === '/tools') return pathname === '/tools' || pathname.startsWith('/tools/');
    return pathname === to;
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-2 pb-safe pt-1 pointer-events-none no-print"
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-[#151A35]/95 backdrop-blur-md border border-[#A855F7]/35 shadow-[0_-6px_28px_rgba(11,16,32,0.55),0_0_18px_rgba(168,85,247,0.2)] px-1.5 py-1.5 grid grid-cols-5 gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const active = isActive(to);
          const showBadge = to === '/saved' && savedSlugs.length > 0;
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                active
                  ? 'bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-[0_0_16px_rgba(168,85,247,0.55)]'
                  : 'text-indigo-200/85 hover:text-white'
              }`}
            >
              <span className="relative">
                <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
                {showBadge && (
                  <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#FACC15] text-[#1E1B4B] text-[9px] font-extrabold leading-[14px] text-center tabular-nums">
                    {savedSlugs.length}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-semibold mt-0.5 leading-none truncate">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
