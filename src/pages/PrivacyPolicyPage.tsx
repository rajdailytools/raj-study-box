import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getPublishedTools } from '../data/tools';

export function PrivacyPolicyPage() {
  const toolCount = getPublishedTools().length;

  useSEO({
    title: 'Privacy Policy – RajStudyBox',
    description:
      'Read how RajStudyBox protects student privacy with local browser processing and zero server storage of study plans, notes, flashcards, or marks.',
    path: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        / Privacy Policy
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-3">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#64748B] dark:text-indigo-200/70 mb-8">
        Last updated: December 2026 · RajStudyBox (rajstudybox.online)
      </p>

      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#1E1B4B]/85 dark:text-indigo-100/85">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            1. Local Browser Processing
          </h2>
          <p>
            RajStudyBox is designed with student privacy first. All {toolCount} study
            tools—including timetables, daily/weekly planners, goal trackers, grade and CGPA
            calculators, notes, flashcards, and custom quizzes—execute locally inside your
            web browser.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            2. Local Storage Usage
          </h2>
          <p>
            To preserve your study schedules, optional preferred country filter, theme
            preference (light or dark mode), study goals, flashcards, and saved quizzes
            between visits, RajStudyBox uses your browser’s built-in{' '}
            <code className="font-mono text-xs">localStorage</code>. This data remains solely
            on your device. You can erase it at any time using each tool’s Reset/Clear
            controls or by clearing site data in your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            3. No Collection of Student Academic Records
          </h2>
          <p>
            RajStudyBox does not require accounts, login credentials, or personal profiles.
            We do not transmit or store your marks, attendance counts, exam dates, notes, or
            quiz responses on external databases.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            4. Third-Party Fonts &amp; Hosting
          </h2>
          <p>
            Static assets and web fonts (such as Plus Jakarta Sans via Google Fonts) may
            generate standard HTTP request logs handled by the hosting provider or font CDN.
            No personal study inputs are ever included in those requests.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            5. Contact
          </h2>
          <p>
            If you have questions regarding this Privacy Policy, please visit our{' '}
            <Link
              to="/contact"
              className="font-semibold text-[#4F46E5] dark:text-[#06B6D4] underline underline-offset-2"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

