import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, GraduationCap, ArrowRight, Globe2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';
import { getPublishedTools } from '../data/tools';

export function AboutPage() {
  const toolCount = getPublishedTools().length;

  useSEO({
    title: 'About RajStudyBox – International Study Tools Platform | RajToolBox Network',
    description:
      'RajStudyBox is an international educational tools platform and part of RajToolBox Network founded by Raj Singh Sengar, offering free online study planners, GPA/CGPA calculators, and academic productivity tools.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / About Us
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-4">
          About RajStudyBox
        </h1>
        <p className="text-lg leading-relaxed text-[#1E1B4B]/85 dark:text-indigo-100/85">
          RajStudyBox is an international study calculators and educational productivity tools
          platform in the RajToolBox Network—built strictly as a fast, distraction-free
          utility workspace for students across 10 countries.
        </p>
      </div>

      {/* Architectural Visual Card + Founder Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            Focused Study Utilities for Global Students
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-indigo-100/80">
            Students spend too much time jumping between cluttered websites just to check
            required attendance, convert CGPA to percentage, plan daily revision blocks, or
            calculate credit-weighted GPA. RajStudyBox brings {toolCount} specialized academic
            tools together under one clean interface supporting India, USA, UK, Canada,
            Australia, Germany, France, UAE, Singapore, and Japan.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-indigo-100/80">
            RajStudyBox.online is engineered strictly as a tools-only web platform so you can
            open any calculator, planner, or tracker immediately with local browser storage—no
            forced sign-ups, no paywalls, and full transparency on formulas. Long-form study
            guides and tutorials for our ecosystem live separately on RajStudyBox.info.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#312E81] via-[#3730A3] to-[#4F46E5] text-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#EAB308] mb-2">
              Platform Overview
            </p>
            <h2 className="text-2xl font-extrabold mb-4">RajToolBox Network</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-indigo-100/80">Platform</dt>
                <dd className="font-semibold">RajStudyBox</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-indigo-100/80">Founder</dt>
                <dd className="font-semibold">Raj Singh Sengar</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-indigo-100/80">Parent Network</dt>
                <dd className="font-semibold">RajToolBox Network</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-indigo-100/80">Coverage</dt>
                <dd className="font-semibold">10 Countries · {toolCount} Tools</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-indigo-100/80">Domain</dt>
                <dd className="font-mono text-xs pt-0.5">rajstudybox.online</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-4">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#312E81] hover:bg-[#F5F7FF] text-sm font-bold transition-colors"
            >
              <span>Explore All {toolCount} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Adsterra 320x50 Banner */}
      <AdsterraBanner320x50 className="mb-12" />

      {/* Four Core Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <GraduationCap className="w-6 h-6 text-[#4F46E5] dark:text-[#06B6D4] mb-3" />
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            Real Academic Math
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-100/75">
            Every GPA, CGPA, marks, and attendance calculator surfaces transparent formulas
            and customizable institutional parameters.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <Globe2 className="w-6 h-6 text-[#4F46E5] dark:text-[#06B6D4] mb-3" />
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            10-Country Scales
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-100/75">
            Built-in presets span 10-point Indian CGPA, US 4.0 GPA, UK Honours, Australian
            7-point GPA, German 1.0–5.0, French 0–20, and more.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <ShieldCheck className="w-6 h-6 text-[#4F46E5] dark:text-[#06B6D4] mb-3" />
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            Local-First Privacy
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-100/75">
            Study timetables, goal trackers, notes, and flashcards remain stored in your own
            browser without account requirements.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <Layers className="w-6 h-6 text-[#4F46E5] dark:text-[#06B6D4] mb-3" />
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-2">
            RajToolBox Standards
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-indigo-100/75">
            Built on the unified RajToolBox Network structure with a dedicated Royal Indigo
            and Electric Blue academic palette.
          </p>
        </div>
      </div>
    </div>
  );
}

