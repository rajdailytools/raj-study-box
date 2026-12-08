import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES } from '../data/categories';
import { getPopularTools } from '../data/tools';

export function Footer() {
  const popularTools = getPopularTools().slice(0, 6);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#051513] border-t border-teal-900/10 dark:border-teal-200/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" aria-label="RajStudyBox Home" className="inline-block">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/70">
              Free online study planners, educational calculators, quiz makers, and
              learning utilities designed for students. Part of the RajToolBox Network.
            </p>
            <p className="text-xs font-medium text-[#64748B] dark:text-teal-200/60">
              Founded by Raj Singh Sengar · rajstudybox.online
            </p>
          </div>

          {/* Tool Categories */}
          <div>
            <h2 className="text-sm font-bold text-[#102A27] dark:text-white mb-4">
              Tool Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/tools?category=${cat.slug}`}
                    className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Study Tools */}
          <div>
            <h2 className="text-sm font-bold text-[#102A27] dark:text-white mb-4">
              Popular Study Tools
            </h2>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h2 className="text-sm font-bold text-[#102A27] dark:text-white mb-4">
              Platform &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/tools"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  All 18 Study Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#64748B] dark:text-teal-100/70 hover:text-[#0F766E] dark:hover:text-[#14B8A6] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-teal-900/10 dark:border-teal-200/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:text-teal-200/60">
          <p>
            © {year} RajStudyBox · A RajToolBox Network Platform. All rights reserved.
          </p>
          <p>All study tools run locally in your browser for student privacy.</p>
        </div>
      </div>
    </footer>
  );
}
