import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TOOL_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { useSEO } from '../hooks/useSEO';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const cleanSlug = slug.replace(/\/+$/, '');
  const category = getCategoryBySlug(cleanSlug);

  const tools = category ? getToolsByCategory(category.slug) : [];

  useSEO({
    title: category ? category.seoTitle : 'Category Not Found – RajStudyBox',
    description: category
      ? category.metaDescription
      : 'This category could not be found on RajStudyBox.',
    path: category ? `/category/${category.slug}` : '/404',
    noindex: !category || tools.length === 0,
    breadcrumbs: category
      ? [
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
          { name: category.name, path: `/category/${category.slug}` },
        ]
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        /{' '}
        <Link to="/tools" className="hover:underline">
          All Tools
        </Link>{' '}
        / {category.name}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex items-start gap-4 max-w-3xl">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#312E81] text-white flex items-center justify-center shrink-0">
            <CategoryIcon name={category.iconName} className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-2">
              {category.name}
            </h1>
            <p className="text-base text-[#64748B] dark:text-indigo-200/80">
              {category.description}
            </p>
          </div>
        </div>

        <Link
          to={`/tools?category=${category.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:border-[#4F46E5] whitespace-nowrap shrink-0"
        >
          <span>Filter with Country</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {/* Other Categories */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
        <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
          Browse Other Study Categories
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className="px-3.5 py-2 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 hover:border-[#4F46E5] text-xs sm:text-sm font-semibold text-[#1E1B4B] dark:text-white transition-colors"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
