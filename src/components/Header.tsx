import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useTheme } from '../hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Study Tools', to: '/tools?category=study-planning' },
  { label: 'Exam Tools', to: '/tools?category=exam-preparation' },
  { label: 'Calculator Tools', to: '/tools?category=grade-calculators' },
  { label: 'Notes Tools', to: '/tools?category=notes-organization' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to.includes('?')) {
      const [path, query] = to.split('?');
      return location.pathname === path && location.search === `?${query}`;
    }
    if (to === '/tools') {
      return location.pathname === '/tools' && !location.search;
    }
    return location.pathname === to;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#071C1A]/95 backdrop-blur-md border-b border-teal-900/10 dark:border-teal-200/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-xl"
            aria-label="RajStudyBox Home"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#0F766E] dark:text-[#A3E635] font-semibold'
                      : 'text-[#102A27]/80 dark:text-teal-100/80 hover:text-[#0F766E] dark:hover:text-[#14B8A6]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Search + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl bg-[#F0FDFA] dark:bg-[#102B27] border border-teal-900/12 dark:border-teal-200/15 text-sm font-medium text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] dark:hover:border-[#14B8A6] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F0FDFA] dark:bg-[#102B27] border border-teal-900/12 dark:border-teal-200/15 text-[#102A27] dark:text-[#A3E635] hover:border-[#0F766E] dark:hover:border-[#14B8A6] transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-[#F0FDFA] dark:bg-[#102B27] border border-teal-900/12 dark:border-teal-200/15 text-[#102A27] dark:text-white hover:border-[#0F766E] transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden bg-white dark:bg-[#071C1A] border-t border-teal-900/10 dark:border-teal-200/10 px-4 py-4 shadow-lg"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#0F766E] text-white'
                        : 'text-[#102A27] dark:text-teal-100 hover:bg-[#F0FDFA] dark:hover:bg-[#102B27]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
