import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useTheme } from '../hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Study Planning', to: '/tools?category=study-planning' },
  { label: 'Exam Prep', to: '/tools?category=exam-preparation' },
  { label: 'Marks & Grades', to: '/tools?category=marks-and-grades' },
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
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0B1020]/95 backdrop-blur-md border-b border-[#DCE3F2] dark:border-indigo-300/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-xl"
            aria-label="RajStudyBox Home"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#4F46E5] dark:text-[#06B6D4] font-semibold'
                      : 'text-[#1E1B4B]/80 dark:text-indigo-100/80 hover:text-[#4F46E5] dark:hover:text-[#06B6D4]'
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
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl bg-[#F5F7FF] dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-medium text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] dark:hover:border-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5F7FF] dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-[#EAB308] hover:border-[#4F46E5] dark:hover:border-[#06B6D4] transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#312E81]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5F7FF] dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-[#1E1B4B] dark:text-white hover:border-[#4F46E5] transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden bg-white dark:bg-[#0B1020] border-t border-[#DCE3F2] dark:border-indigo-300/15 px-4 py-4 shadow-lg"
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
                        ? 'bg-[#312E81] text-white'
                        : 'text-[#1E1B4B] dark:text-indigo-100 hover:bg-[#F5F7FF] dark:hover:bg-[#121A33]'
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
