import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Heart,
  ChevronDown,
  Globe,
  Bookmark,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useTheme } from '../hooks/useTheme';
import { useSavedTools } from '../hooks/useSavedTools';
import { COUNTRIES } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/categories';
import { usePreferredCountry } from '../hooks/usePreferredCountry';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { savedSlugs } = useSavedTools();
  const { preferredCountry, selectCountry } = usePreferredCountry();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [countriesOpen, setCountriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setCountriesOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountriesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
      isActive ? 'text-[#FACC15]' : 'text-white/90 hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 px-2.5 sm:px-4 pt-2 sm:pt-2.5 no-print">
        <div className="max-w-7xl mx-auto rsb-glass-header rounded-2xl border border-white/15 dark:border-[#A855F7]/35 backdrop-blur-md">
          <div className="px-3.5 sm:px-5 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: Hamburger + Brand Logo */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={drawerOpen}
                className="p-2 rounded-xl text-white hover:bg-white/12 transition-colors shrink-0 cursor-pointer"
              >
                {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link
                to="/"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-xl shrink-0"
                aria-label="RajStudyBox Home"
              >
                <BrandLogo onDark />
              </Link>
            </div>

            {/* Center: Desktop Primary Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/tools" className={navLinkClass}>
                All Tools
              </NavLink>
              <NavLink to="/categories" className={navLinkClass}>
                Categories
              </NavLink>

              {/* Countries Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setCountriesOpen((v) => !v)}
                  aria-expanded={countriesOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 text-white/90 hover:text-white transition-colors cursor-pointer"
                >
                  <Globe className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>Countries</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${countriesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {countriesOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-3 w-64 rounded-2xl bg-white dark:bg-[#151A35] border border-indigo-200 dark:border-[#A855F7]/30 shadow-2xl p-2 z-50"
                  >
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-indigo-200/70">
                      International Study Hubs
                    </div>
                    <div className="grid grid-cols-1 gap-0.5 max-h-80 overflow-y-auto">
                      {COUNTRIES.map((country) => (
                        <Link
                          key={country.slug}
                          to={`/country/${country.slug}`}
                          role="menuitem"
                          onClick={() => {
                            selectCountry(country.slug);
                            setCountriesOpen(false);
                          }}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                            preferredCountry === country.slug
                              ? 'bg-[#4F46E5]/12 dark:bg-[#A855F7]/20 text-[#312E81] dark:text-[#FACC15]'
                              : 'text-[#1E1B4B] dark:text-indigo-100 hover:bg-[#F4F5FF] dark:hover:bg-[#0B1020]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <span aria-hidden="true">{country.flag}</span>
                            <span className="truncate">{country.name}</span>
                          </span>
                          <span className="text-[11px] font-mono text-[#64748B] dark:text-indigo-200/60">
                            {country.slug.slice(0, 3).toUpperCase()}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-1 pt-1 border-t border-indigo-200/60 dark:border-indigo-400/20">
                      <Link
                        to="/countries"
                        role="menuitem"
                        onClick={() => setCountriesOpen(false)}
                        className="block px-3 py-2 rounded-xl text-xs font-bold text-center text-[#4F46E5] dark:text-[#06B6D4] hover:bg-[#F4F5FF] dark:hover:bg-[#0B1020]"
                      >
                        View All 10 Countries →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </nav>

            {/* Right: Search, Saved, Theme Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search study tools"
                className="p-2 rounded-xl text-white/95 hover:bg-white/14 transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>

              <Link
                to="/saved"
                aria-label={`Saved tools (${savedSlugs.length})`}
                className="relative p-2 rounded-xl text-white/95 hover:bg-white/14 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${savedSlugs.length > 0 ? 'fill-[#FACC15] text-[#FACC15]' : ''}`}
                  aria-hidden="true"
                />
                {savedSlugs.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FACC15] text-[#1E1B4B] text-[10px] font-extrabold leading-[16px] text-center tabular-nums">
                    {savedSlugs.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-xl text-white/95 hover:bg-white/14 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
                ) : (
                  <Moon className="w-5 h-5 text-white" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Slide-Down / Overlay Navigation Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Main menu">
            <div
              className="fixed inset-0 bg-[#0B1020]/70 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="relative z-10 w-[85vw] max-w-sm bg-white dark:bg-[#151A35] border-r border-indigo-200 dark:border-[#A855F7]/30 h-full overflow-y-auto shadow-2xl flex flex-col">
              <div className="p-4 rsb-glass-header flex items-center justify-between">
                <BrandLogo onDark />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-xl text-white hover:bg-white/15"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 space-y-6 flex-1">
                {/* Core Pages */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { to: '/', label: 'Home' },
                    { to: '/tools', label: 'All Tools' },
                    { to: '/categories', label: 'All Categories' },
                    { to: '/countries', label: 'All Countries' },
                    { to: '/saved', label: `Saved (${savedSlugs.length})` },
                    { to: '/about', label: 'About Us' },
                    { to: '/contact', label: 'Contact' },
                    { to: '/privacy-policy', label: 'Privacy Policy' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setDrawerOpen(false)}
                      className="px-3 py-2.5 rounded-xl text-xs font-bold bg-[#F4F5FF] dark:bg-[#0B1020] text-[#1E1B4B] dark:text-white border border-indigo-200/70 dark:border-indigo-400/20 hover:border-[#06B6D4] flex items-center gap-1.5"
                    >
                      {item.to === '/saved' && <Bookmark className="w-3.5 h-3.5 text-[#FACC15]" />}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>

                {/* 15 Study Categories */}
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-indigo-200/70 mb-2.5 px-1">
                    15 Study Categories
                  </h2>
                  <div className="space-y-1">
                    {TOOL_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#1E1B4B] dark:text-indigo-100 hover:bg-[#F4F5FF] dark:hover:bg-[#0B1020] transition-colors"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: cat.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* 10 Countries */}
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-indigo-200/70 mb-2.5 px-1">
                    Browse by Country
                  </h2>
                  <div className="grid grid-cols-2 gap-1.5">
                    {COUNTRIES.map((c) => (
                      <Link
                        key={c.slug}
                        to={`/country/${c.slug}`}
                        onClick={() => {
                          selectCountry(c.slug);
                          setDrawerOpen(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-[#F4F5FF] dark:bg-[#0B1020] text-[#1E1B4B] dark:text-indigo-100 border border-indigo-200/60 dark:border-indigo-400/15"
                      >
                        <span aria-hidden="true">{c.flag}</span>
                        <span className="truncate">{c.shortName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
