import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';

type CitationStyle = 'APA 7' | 'MLA 9' | 'Chicago';

function formatAuthorApa(raw: string): string {
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw.trim();
  const last = parts.pop()!;
  const initials = parts.map((p) => `${p[0].toUpperCase()}.`).join(' ');
  return `${last}, ${initials}`;
}

function formatAuthorMla(raw: string): string {
  const parts = raw.trim().split(/\s+/);
  if (parts.length < 2) return raw.trim();
  const last = parts.pop()!;
  return `${last}, ${parts.join(' ')}`;
}

export function CitationFormatter() {
  const [style, setStyle] = useState<CitationStyle>('APA 7');
  const [author, setAuthor] = useState('Raj Singh Sengar');
  const [year, setYear] = useState('2026');
  const [title, setTitle] = useState('International Study Planning Fundamentals');
  const [source, setSource] = useState('RajStudyBox Academic Library');
  const [url, setUrl] = useState('https://rajstudybox.online');
  const [copied, setCopied] = useState(false);

  const citation = useMemo(() => {
    const a = author.trim() || 'Unknown Author';
    const y = year.trim() || 'n.d.';
    const t = title.trim() || 'Untitled Source';
    const s = source.trim();
    const u = url.trim();

    if (style === 'APA 7') {
      return `${formatAuthorApa(a)} (${y}). ${t}.${s ? ` ${s}.` : ''}${u ? ` ${u}` : ''}`;
    }
    if (style === 'MLA 9') {
      return `${formatAuthorMla(a)}. "${t}."${s ? ` ${s},` : ''} ${y}${u ? `, ${u}` : ''}.`;
    }
    return `${formatAuthorMla(a)}. ${y}. "${t}."${s ? ` ${s}.` : ''}${u ? ` ${u}.` : ''}`;
  }, [style, author, year, title, source, url]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(citation).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap gap-2">
        {(['APA 7', 'MLA 9', 'Chicago'] as CitationStyle[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStyle(s)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              style === s
                ? 'bg-[#6366F1] text-white shadow-sm'
                : 'bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#6366F1]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cit-author" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            Author Full Name
          </label>
          <input
            id="cit-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="cit-year" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            Publication Year
          </label>
          <input
            id="cit-year"
            type="text"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cit-title" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            Article / Book / Page Title
          </label>
          <input
            id="cit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="cit-source" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            Publisher / Journal / Website
          </label>
          <input
            id="cit-source"
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="cit-url" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            URL (Optional)
          </label>
          <input
            id="cit-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-[#1E1B4B] dark:bg-[#0B1020] border border-[#6366F1]/40 p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#818CF8] mb-2">
            Formatted {style} Reference
          </p>
          <p className="text-sm sm:text-base text-white leading-relaxed font-serif select-all">
            {citation}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] text-[#1E1B4B] text-xs font-bold hover:bg-yellow-300"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Citation'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthor('');
              setYear('');
              setTitle('');
              setSource('');
              setUrl('');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
}
