import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function DisclaimerPage() {
  useSEO({
    title: 'Disclaimer – RajStudyBox',
    description:
      'Important academic calculation disclaimer for RajStudyBox grade, CGPA, GPA, attendance, and study planning tools.',
    path: '/disclaimer',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        / Disclaimer
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-3">
        Disclaimer
      </h1>
      <p className="text-sm text-[#64748B] dark:text-indigo-200/70 mb-8">
        Last updated: December 2026 · RajStudyBox (Part of RajToolBox Network)
      </p>

      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#1E1B4B]/85 dark:text-indigo-100/85">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            1. Educational &amp; Informational Purpose
          </h2>
          <p>
            All calculators, converters, planners, timers, and learning utilities on
            RajStudyBox are provided strictly for educational planning and self-assessment
            purposes. While we strive for mathematical precision across every tool, users
            should always verify official grades, GPA/CGPA transcripts, and attendance
            eligibility directly with their school, college, university, or examination board.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            2. International &amp; Institutional Grading Variations
          </h2>
          <p>
            Grading boundaries, credit-weighting policies, rounding rules, and
            CGPA-to-percentage formulas vary widely across universities, boards, and countries
            (including India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and
            Japan). RajStudyBox does not guarantee that default grading presets match your
            specific institution’s official transcript rules; always configure custom
            multipliers, divisors, or thresholds and consult your registrar’s handbook.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            3. Local Storage Data Responsibility
          </h2>
          <p>
            Because notes, study timetables, goals, flashcards, and quizzes are saved locally
            in your browser, clearing browser history/storage or switching devices will remove
            or separate that data. We recommend periodically exporting important study sheets
            using the built-in download or copy buttons.
          </p>
        </section>
      </div>
    </div>
  );
}

