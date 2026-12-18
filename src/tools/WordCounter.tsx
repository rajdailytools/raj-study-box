import { useState, useMemo } from 'react';
import { Copy, Check, Download, RotateCcw } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../utils/exportHelpers';

export function WordCounter() {
  const [text, setText] = useState('');
  const [targetWords, setTargetWords] = useState('');
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;
    const avgWordLen =
      words > 0 ? (charactersNoSpaces / words).toFixed(1) : '0.0';

    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingMinutes,
      avgWordLen,
    };
  }, [text]);

  const parsedTarget = Number(targetWords);
  const targetActive = targetWords.trim() !== '' && !Number.isNaN(parsedTarget) && parsedTarget > 0;
  const targetPct = targetActive
    ? Math.min(100, Math.round((metrics.words / parsedTarget) * 100))
    : 0;

  const handleCopy = async () => {
    if (!text) return;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {[
          { label: 'Words', value: metrics.words.toLocaleString(), accent: true },
          { label: 'Characters', value: metrics.characters.toLocaleString() },
          { label: 'No Spaces', value: metrics.charactersNoSpaces.toLocaleString() },
          { label: 'Sentences', value: metrics.sentences.toLocaleString() },
          { label: 'Paragraphs', value: metrics.paragraphs.toLocaleString() },
          {
            label: 'Reading Time',
            value: metrics.words > 0 ? `~${metrics.readingMinutes} min` : '0 min',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl p-4 border ${
              stat.accent
                ? 'bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white border-[#312E81]'
                : 'bg-white dark:bg-[#121A33] border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-white'
            }`}
          >
            <p
              className={`text-xs font-medium ${
                stat.accent ? 'text-indigo-100/80' : 'text-[#64748B] dark:text-indigo-200/70'
              }`}
            >
              {stat.label}
            </p>
            <p
              className={`text-2xl font-extrabold font-mono tabular-nums mt-1 ${
                stat.accent ? 'text-[#EAB308]' : ''
              }`}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Editor */}
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="wc-editor"
            className="text-base font-bold text-[#1E1B4B] dark:text-white"
          >
            Essay, Assignment, or Study Text
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#4F46E5]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadTextFile('rajstudybox-text.txt', text)}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download TXT</span>
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <textarea
          id="wc-editor"
          rows={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your essay, research abstract, or notes here to count words, characters, sentences, and paragraphs..."
          className="w-full px-4 py-3.5 rounded-xl bg-[#F5F7FF]/50 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm sm:text-base leading-relaxed text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
        />

        {/* Optional Word Goal Tracker */}
        <div className="pt-3 border-t border-[#DCE3F2] dark:border-indigo-300/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label
              htmlFor="wc-target"
              className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 whitespace-nowrap"
            >
              Optional Word Goal:
            </label>
            <input
              id="wc-target"
              type="number"
              min={1}
              value={targetWords}
              onChange={(e) => setTargetWords(e.target.value)}
              placeholder="e.g. 500"
              className="w-28 px-3 py-1.5 rounded-lg bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-mono tabular-nums text-[#1E1B4B] dark:text-white"
            />
          </div>

          <p className="text-xs text-[#64748B] dark:text-indigo-200/75 font-mono tabular-nums">
            Average word length: {metrics.avgWordLen} chars
          </p>
        </div>

        {targetActive && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-[#1E1B4B] dark:text-indigo-100">
                Word Goal Progress ({metrics.words} / {parsedTarget})
              </span>
              <span className="font-mono tabular-nums text-[#4F46E5] dark:text-[#EAB308]">
                {metrics.words >= parsedTarget
                  ? 'Goal Reached'
                  : `${parsedTarget - metrics.words} words left (${targetPct}%)`}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#F5F7FF] dark:bg-[#0B1020] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] transition-all duration-200"
                style={{ width: `${targetPct}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
