import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, GraduationCap, ArrowRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { AdsterraBanner320x50 } from '../components/ads/AdsterraBanner320x50';

export function AboutPage() {
  useSEO({
    title: 'About RajStudyBox – Part of the RajToolBox Network',
    description:
      'RajStudyBox is an educational tools platform and a part of RajToolBox Network founded by Raj Singh Sengar, offering free online study planners, calculators, and quiz utilities.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / About Us
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A27] dark:text-white mb-4">
          About RajStudyBox
        </h1>
        <p className="text-lg leading-relaxed text-[#102A27]/85 dark:text-teal-100/85">
          RajStudyBox is an educational tools platform and a part of RajToolBox Network.
          It provides free online study planners, educational calculators, quiz tools and
          learning utilities.
        </p>
      </div>

      {/* Architectural Visual Card + Founder Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-[#102A27] dark:text-white">
            Our Mission for Students
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-teal-100/80">
            Students spend hours searching across cluttered websites just to calculate an
            attendance requirement, structure a weekly study timetable, or build a simple
            flashcard deck. RajStudyBox brings 18 focused, reliable academic utilities
            together in one fast, distraction-free workspace.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-teal-100/80">
            Every tool on RajStudyBox is engineered to run locally inside your browser.
            Whether you are preparing for school finals, university semesters, or
            competitive exams, your study plans, notes, and quizzes remain private on your
            own device—no forced account walls, no hidden subscriptions, and clear
            mathematical transparency.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#A3E635] mb-2">
              Platform Overview
            </p>
            <h2 className="text-2xl font-extrabold mb-4">RajToolBox Network</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-teal-100/80">Platform</dt>
                <dd className="font-semibold">RajStudyBox</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-teal-100/80">Founder</dt>
                <dd className="font-semibold">Raj Singh Sengar</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-2.5">
                <dt className="text-teal-100/80">Parent Network</dt>
                <dd className="font-semibold">RajToolBox Network</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-teal-100/80">Domain</dt>
                <dd className="font-mono text-xs pt-0.5">rajstudybox.online</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-4">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#064E3B] hover:bg-[#F0FDFA] text-sm font-bold transition-colors"
            >
              <span>Explore All 18 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Adsterra 320x50 Banner – between Mission/Platform Overview and Three Pillars */}
      <AdsterraBanner320x50 className="mb-12" />

      {/* Three Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
          <GraduationCap className="w-6 h-6 text-[#0F766E] dark:text-[#A3E635] mb-3" />
          <h3 className="text-base font-bold text-[#102A27] dark:text-white mb-2">
            Built for Real Study Workflows
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75">
            From credit-weighted GPA formulas to 25-minute Pomodoro sessions, every utility
            solves a real academic task cleanly.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
          <ShieldCheck className="w-6 h-6 text-[#0F766E] dark:text-[#A3E635] mb-3" />
          <h3 className="text-base font-bold text-[#102A27] dark:text-white mb-2">
            Local-First Privacy
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75">
            Notes, flashcards, timetables, and quizzes are saved inside your own browser
            storage with zero external data collection.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
          <Layers className="w-6 h-6 text-[#0F766E] dark:text-[#A3E635] mb-3" />
          <h3 className="text-base font-bold text-[#102A27] dark:text-white mb-2">
            Consistent Design System
          </h3>
          <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/75">
            Shares the dependable, clean RajToolBox Network interface with a dedicated
            teal and emerald visual identity for education.
          </p>
        </div>
      </div>
    </div>
  );
}
