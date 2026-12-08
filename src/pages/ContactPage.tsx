import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, Mail, Info } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { copyToClipboard } from '../utils/exportHelpers';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Suggestion or Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedDraft, setPreparedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useSEO({
    title: 'Contact RajStudyBox – Feedback & Support',
    description:
      'Get in touch with RajStudyBox and the RajToolBox Network team for tool suggestions, bug reports, or educational partnership inquiries.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  });

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before continuing.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const formatted = [
      `To: RajStudyBox Support (rajstudybox.online)`,
      `From: ${name.trim()} <${email.trim()}>`,
      `Subject: ${subject}`,
      ``,
      message.trim(),
    ].join('\n');

    setPreparedDraft(formatted);
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    const ok = await copyToClipboard(preparedDraft);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('Tool Suggestion or Feedback');
    setMessage('');
    setError('');
    setPreparedDraft(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6] mb-2">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          / Contact Us
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A27] dark:text-white mb-3">
          Contact RajStudyBox
        </h1>
        <p className="text-base text-[#64748B] dark:text-teal-100/80">
          Have a suggestion for a new study tool, found a calculation issue, or want to reach
          founder Raj Singh Sengar regarding RajStudyBox? Prepare your inquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Frontend Contact Form */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#102A27] dark:text-white mb-2">
            Compose Your Message
          </h2>
          <p className="text-sm text-[#64748B] dark:text-teal-100/75 mb-6">
            This static frontend validates and formats your inquiry locally. Because no email
            backend is currently attached, submitting prepares a ready-to-send email draft
            rather than silently pretending to transmit it.
          </p>

          <form onSubmit={handlePrepare} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-[#102A27] dark:text-white mb-1.5"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-sm text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E] dark:focus:border-[#14B8A6]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-[#102A27] dark:text-white mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-sm text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E] dark:focus:border-[#14B8A6]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-semibold text-[#102A27] dark:text-white mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-sm text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E] dark:focus:border-[#14B8A6]"
              >
                <option value="Tool Suggestion or Feedback">Tool Suggestion or Feedback</option>
                <option value="Report a Bug or Calculation Issue">Report a Bug or Calculation Issue</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="RajToolBox Network Partnership">RajToolBox Network Partnership</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-[#102A27] dark:text-white mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which tool you were using or what feature would help your studies..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-sm text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E] dark:focus:border-[#14B8A6]"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white text-sm font-semibold transition-colors"
              >
                Prepare Message Draft
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl border border-teal-900/15 dark:border-teal-200/15 text-sm font-semibold text-[#102A27] dark:text-teal-100 hover:bg-[#F0FDFA] dark:hover:bg-[#071C1A] transition-colors"
              >
                Reset
              </button>
            </div>
          </form>

          {preparedDraft && (
            <div className="mt-6 rounded-xl bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-[#064E3B] dark:text-[#A3E635]">
                  Draft Ready (Not Sent Automatically)
                </h3>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#102B27] border border-teal-900/15 dark:border-teal-200/15 text-xs font-semibold text-[#102A27] dark:text-white hover:border-[#0F766E]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
              <pre className="text-xs font-mono whitespace-pre-wrap text-[#102A27] dark:text-teal-100 bg-white dark:bg-[#102B27] p-3.5 rounded-lg border border-teal-900/10 dark:border-teal-200/10">
                {preparedDraft}
              </pre>
              <a
                href={`mailto:contact@rajstudybox.online?subject=${encodeURIComponent(
                  `[RajStudyBox] ${subject}`
                )}&body=${encodeURIComponent(
                  `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
                )}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E] dark:text-[#14B8A6] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in your default email app</span>
              </a>
            </div>
          )}
        </div>

        {/* Instructions for Connecting an Actual Email Service */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Info className="w-5 h-5 text-[#0F766E] dark:text-[#A3E635] shrink-0" />
              <h2 className="text-lg font-bold text-[#102A27] dark:text-white">
                Connecting a Live Email Service
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-teal-100/80">
              RajStudyBox is currently deployed as a 100% static frontend site without an
              email server. To deliver form submissions directly to an inbox when hosted on
              Vercel, connect one of these services in{' '}
              <code className="font-mono text-xs bg-[#F0FDFA] dark:bg-[#071C1A] px-1.5 py-0.5 rounded">
                src/pages/ContactPage.tsx
              </code>
              :
            </p>
            <ol className="space-y-3 text-sm text-[#102A27]/85 dark:text-teal-100/85">
              <li>
                <span className="font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                  01. Formspree or Web3Forms:
                </span>{' '}
                Create a free form endpoint and POST the JSON payload from{' '}
                <code className="font-mono text-xs">handlePrepare</code> using{' '}
                <code className="font-mono text-xs">fetch()</code>.
              </li>
              <li>
                <span className="font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                  02. Vercel Serverless Function + Resend:
                </span>{' '}
                Add an <code className="font-mono text-xs">/api/contact.ts</code> route in
                your repository and store your Resend or SMTP API key in Vercel Environment
                Variables.
              </li>
              <li>
                <span className="font-semibold text-[#0F766E] dark:text-[#14B8A6]">
                  03. EmailJS:
                </span>{' '}
                Install <code className="font-mono text-xs">@emailjs/browser</code> and
                configure your service ID, template ID, and public key via{' '}
                <code className="font-mono text-xs">VITE_</code> environment variables.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6">
            <h2 className="text-base font-bold text-[#102A27] dark:text-white mb-2">
              Platform Details
            </h2>
            <p className="text-sm text-[#64748B] dark:text-teal-100/80 leading-relaxed">
              Website: <strong className="text-[#102A27] dark:text-white">RajStudyBox</strong>
              <br />
              Domain: <span className="font-mono text-xs">https://rajstudybox.online</span>
              <br />
              Founder: <strong className="text-[#102A27] dark:text-white">Raj Singh Sengar</strong>
              <br />
              Network: <strong className="text-[#102A27] dark:text-white">RajToolBox Network</strong>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
