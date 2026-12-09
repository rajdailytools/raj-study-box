import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Home, LayoutGrid } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useSEO({
    title: 'Page Not Found (404) – RajStudyBox',
    description:
      'The page you are looking for could not be found on RajStudyBox. Browse all 18 free online study tools or return to the homepage.',
    path: '/404',
    noindex: true,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/tools');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="font-mono text-sm font-semibold text-[#0F766E] dark:text-[#A3E635] mb-3">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#102A27] dark:text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-base text-[#64748B] dark:text-teal-100/80 max-w-lg mx-auto mb-8">
        The study tool or page URL you opened doesn’t exist or may have moved. Search our 18
        free educational tools below or head back home.
      </p>

      <form
        onSubmit={handleSearch}
        className="max-w-md mx-auto flex items-center rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 p-1.5 mb-8 shadow-xs"
      >
        <Search className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] ml-3 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a study tool..."
          aria-label="Search study tools"
          className="w-full px-3 py-2 bg-transparent text-sm text-[#102A27] dark:text-white focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-[#102A27] dark:text-white hover:border-[#0F766E] text-sm font-semibold transition-colors"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Explore All 18 Tools</span>
        </Link>
      </div>
    </div>
  );
}
