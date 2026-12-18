import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES } from '../data/categories';
import { getFeaturedTools, getPublishedTools } from '../data/tools';
import { COUNTRIES } from '../data/countries';

export function Footer() {
  const featuredTools = getFeaturedTools().slice(0, 6);
  const totalPublished = getPublishedTools().length;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#070B16] border-t border-[#DCE3F2] dark:border-indigo-300/15 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" aria-label="RajStudyBox Home" className="inline-block">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
              Learn Smarter. Study Better. Achieve More.
            </p>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/75 max-w-md">
              International tools-only platform providing free online study planners,
              educational calculators, grade converters, and productivity utilities for
              students worldwide. Part of the RajToolBox Network.
            </p>
            <p className="text-xs font-medium text-[#64748B] dark:text-indigo-200/60">
              Founded by Raj Singh Sengar · rajstudybox.online
            </p>
          </div>

          {/* Tool Categories */}
          <div>
            <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-4">
              Tool Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries & Featured Tools */}
          <div>
            <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-4">
              Featured Tools
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Legal */}
          <div>
            <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-4">
              Platform &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/tools"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  All {totalPublished} Study Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#64748B] dark:text-indigo-200/75 hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Supported Countries Strip */}
        <div className="mt-10 pt-6 border-t border-[#DCE3F2] dark:border-indigo-300/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B] dark:text-indigo-200/70">
          <span className="font-semibold text-[#1E1B4B] dark:text-white">Countries:</span>
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              className="hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors whitespace-nowrap"
            >
              {country.flag} {country.shortName}
            </Link>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-[#DCE3F2] dark:border-indigo-300/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:text-indigo-200/60">
          <p>
            © {year} RajStudyBox · A RajToolBox Network Platform. All rights reserved.
          </p>
          <p>All study tools run locally in your browser for student privacy.</p>
        </div>
      </div>
    </footer>
  );
}
