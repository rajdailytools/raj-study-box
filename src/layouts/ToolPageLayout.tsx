import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Lightbulb,
  AlertCircle,
  ExternalLink,
  Calculator,
  Bookmark,
} from 'lucide-react';
import type { StudyToolMeta } from '../data/tools';
import { getToolBySlug } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { useSEO } from '../hooks/useSEO';
import { useSavedTools } from '../hooks/useSavedTools';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraBanner300x250';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';

interface ToolPageLayoutProps {
  tool: StudyToolMeta;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const category = getCategoryBySlug(tool.category);
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
      ...(category
        ? [{ name: category.name, path: `/category/${category.slug}` }]
        : []),
      { name: tool.name, path: `/tools/${tool.slug}` },
    ],
    [category, tool.name, tool.slug]
  );

  useSEO({
    title: tool.seoTitle,
    description: tool.metaDescription,
    path: `/tools/${tool.slug}`,
    breadcrumbs,
    toolName: tool.name,
    faqs: tool.faqs,
  });

  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is StudyToolMeta => Boolean(item));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* 1. Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 no-print">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-indigo-200/75">
          <li>
            <Link
              to="/"
              className="hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to="/tools"
              className="hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
            >
              All Tools
            </Link>
          </li>
          {category && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link
                  to={`/category/${category.slug}`}
                  className="hover:text-[#4F46E5] dark:hover:text-[#06B6D4] transition-colors"
                >
                  {category.name}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li
            aria-current="page"
            className="font-semibold text-[#1E1B4B] dark:text-white"
          >
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* 2 & 3. Tool Title & Description */}
      <div className="mb-8 max-w-4xl no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] text-white flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.35)] shrink-0">
              <ToolIcon name={tool.icon} className="w-6 h-6" />
            </div>
            <div>
              {category && (
                <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4]">
                  {category.name}
                </p>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white">
                {tool.name}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSaved(tool.slug)}
            aria-pressed={saved}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all self-start sm:self-center shrink-0 cursor-pointer ${
              saved
                ? 'bg-[#FACC15] text-[#1E1B4B] shadow-[0_0_16px_rgba(250,204,21,0.4)]'
                : 'rsb-glass-card text-[#1E1B4B] dark:text-white hover:border-[#FACC15]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{saved ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>
        <p className="text-base leading-relaxed text-[#64748B] dark:text-indigo-200/80">
          {tool.longDescription}
        </p>

        {/* Contextual link to RajStudyBox.info ONLY when a verified guide exists */}
        {tool.guideUrl && (
          <div className="mt-3">
            <a
              href={tool.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
            >
              <span>Learn how to use this study tool</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* 4 & 5. Main Working Interface + Live Results Section */}
      <section aria-label={`${tool.name} interactive workspace`} className="mb-14">
        {children}
      </section>

      {/* Formula & Important Notes (where applicable) */}
      {(tool.formulaNote || (tool.importantNotes && tool.importantNotes.length > 0)) && (
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 no-print">
          {tool.formulaNote && (
            <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
              <div className="flex items-center gap-2 mb-2.5">
                <Calculator
                  className="w-5 h-5 text-[#4F46E5] dark:text-[#06B6D4] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                  Formula &amp; Calculation Method
                </h2>
              </div>
              <p className="font-mono text-xs sm:text-sm bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 p-3.5 rounded-xl text-[#1E1B4B] dark:text-indigo-100 leading-relaxed">
                {tool.formulaNote}
              </p>
            </div>
          )}

          {tool.importantNotes && tool.importantNotes.length > 0 && (
            <div
              className={`${
                tool.formulaNote ? 'lg:col-span-6' : 'lg:col-span-12'
              } rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6`}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <AlertCircle
                  className="w-5 h-5 text-[#EAB308] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                  Important Notes
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-[#64748B] dark:text-indigo-200/80 leading-relaxed">
                {tool.importantNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Editorial Guide Grid: How to Use, Practical Example, Benefits + Adsterra 300x250 Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 no-print">
        {/* 6. How to Use */}
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white mb-5">
            How to Use {tool.name}
          </h2>
          <ol className="space-y-4">
            {tool.howToUse.map((step, index) => (
              <li key={step} className="flex items-start gap-3.5">
                <span className="font-mono text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] tabular-nums pt-0.5 shrink-0">
                  0{index + 1}.
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-[#1E1B4B]/85 dark:text-indigo-100/85">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. Practical Example, 8. Benefits & Desktop Sidebar Ad */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <Lightbulb
                className="w-5 h-5 text-[#EAB308] shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
                {tool.exampleTitle}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/80">
              {tool.exampleSummary}
            </p>
          </section>

          <section className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 flex-1">
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white mb-4">
              Key Benefits for Students
            </h2>
            <ul className="space-y-2.5">
              {tool.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-[#1E1B4B]/85 dark:text-indigo-100/85"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#16A34A] dark:text-[#06B6D4] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Adsterra 300x250 Banner – desktop right sidebar, mobile content flow */}
          <AdsterraBanner300x250 key={`banner-300x250-${tool.slug}`} />
        </div>
      </div>

      {/* 9. Frequently Asked Questions */}
      <section className="mb-14 no-print">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
            Quick answers about using {tool.name} on RajStudyBox.
          </p>
        </div>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* Adsterra 320x50 Banner – between FAQ and Related Study Tools */}
      <AdsterraBanner320x50 key={`banner-320x50-${tool.slug}`} className="mb-14" />

      {/* 10. Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mb-14 no-print">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] dark:text-white">
                Related Study Tools
              </h2>
              <p className="text-sm text-[#64748B] dark:text-indigo-200/75 mt-1">
                Continue organizing your academic workflow with these companion tools.
              </p>
            </div>
            <Link
              to="/tools"
              className="text-sm font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
            >
              View All Tools
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}

      {/* 11. Privacy Notice */}
      <section className="rounded-2xl bg-[#312E81]/6 dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-5 sm:p-6 flex items-start gap-4 no-print">
        <div className="w-10 h-10 rounded-xl bg-[#4F46E5]/12 dark:bg-[#06B6D4]/15 flex items-center justify-center text-[#4F46E5] dark:text-[#06B6D4] shrink-0">
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-1">
            Local Browser Privacy Notice
          </h2>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-200/80">
            {tool.privacyNote} Learn more in our{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-[#4F46E5] dark:text-[#06B6D4] underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
