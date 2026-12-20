import { useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';

function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/\b([a-z])/g, (char) => char.toUpperCase());
}

function toSentenceCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (match) => match.toUpperCase());
}

function toAlternatingCase(input: string): string {
  return input
    .split('')
    .map((ch, idx) => (idx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
    .join('');
}

export function TextCaseConverter() {
  const [text, setText] = useState(
    'RajStudyBox helps students learn smarter, study better, and format essays cleanly.'
  );
  const [copied, setCopied] = useState(false);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;

  const transform = (fn: (s: string) => string) => {
    setText((prev) => fn(prev));
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#64748B] dark:text-indigo-200/75 tabular-nums">
          <span>Words: <strong className="text-[#1E1B4B] dark:text-white">{words}</strong></span>
          <span>Characters: <strong className="text-[#1E1B4B] dark:text-white">{chars}</strong></span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FACC15] text-[#1E1B4B] text-xs font-bold hover:bg-yellow-300"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>
          <button
            type="button"
            onClick={() => setText('')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200 hover:text-rose-500"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <textarea
        rows={7}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your study notes, heading, or essay paragraph..."
        aria-label="Text to convert"
        className="w-full rounded-2xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/25 p-4 text-sm sm:text-base text-[#1E1B4B] dark:text-white placeholder:text-[#64748B]/70 focus:outline-none focus:border-[#06B6D4] leading-relaxed"
      />

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => transform((s) => s.toUpperCase())}
          className="px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          UPPERCASE
        </button>
        <button
          type="button"
          onClick={() => transform((s) => s.toLowerCase())}
          className="px-4 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          lowercase
        </button>
        <button
          type="button"
          onClick={() => transform(toTitleCase)}
          className="px-4 py-2.5 rounded-xl bg-[#06B6D4] hover:bg-cyan-500 text-[#0B1020] text-xs sm:text-sm font-bold transition-colors"
        >
          Title Case
        </button>
        <button
          type="button"
          onClick={() => transform(toSentenceCase)}
          className="px-4 py-2.5 rounded-xl bg-[#A855F7] hover:bg-purple-500 text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          Sentence case
        </button>
        <button
          type="button"
          onClick={() => transform(toAlternatingCase)}
          className="px-4 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#06B6D4] text-xs sm:text-sm font-semibold"
        >
          aLtErNaTiNg
        </button>
        <button
          type="button"
          onClick={() => transform((s) => s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim())}
          className="px-4 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#10B981] text-xs sm:text-sm font-semibold"
        >
          Clean Extra Spaces
        </button>
      </div>
    </div>
  );
}
