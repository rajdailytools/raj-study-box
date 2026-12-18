import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function TermsPage() {
  useSEO({
    title: 'Terms & Conditions – RajStudyBox',
    description:
      'Review the terms and conditions for using free online study planners, calculators, and learning tools on RajStudyBox.',
    path: '/terms-and-conditions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] mb-2">
        <Link to="/" className="hover:underline">
          Home
        </Link>{' '}
        / Terms &amp; Conditions
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1B4B] dark:text-white mb-3">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-[#64748B] dark:text-indigo-200/70 mb-8">
        Last updated: December 2026 · RajStudyBox (rajstudybox.online)
      </p>

      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#1E1B4B]/85 dark:text-indigo-100/85">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using RajStudyBox (https://rajstudybox.online), operated as part
            of the RajToolBox Network founded by Raj Singh Sengar, you agree to comply with
            these Terms &amp; Conditions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            2. Permitted Use
          </h2>
          <p>
            All tools on RajStudyBox are provided free of charge for personal academic
            planning, classroom practice, and non-commercial educational study. You agree not
            to misuse, scrape disruptively, or attempt to compromise the availability of the
            website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            3. Intellectual Property
          </h2>
          <p>
            The RajStudyBox brand identity, logo, layout, original documentation, and tool
            implementations belong to RajStudyBox and RajToolBox Network. Content you author
            inside our tools—such as your own study notes, flashcards, timetables, and custom
            quizzes—remains completely yours.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#1E1B4B] dark:text-white">
            4. Service Availability
          </h2>
          <p>
            RajStudyBox is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis. We may update, expand, or refine tools periodically to improve accuracy
            and student usability.
          </p>
        </section>
      </div>
    </div>
  );
}

