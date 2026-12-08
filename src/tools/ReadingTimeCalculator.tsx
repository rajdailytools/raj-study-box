import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { copyToClipboard } from '../utils/exportHelpers';

const SPEED_PRESETS = [
  { label: 'Careful Study (130 WPM)', wpm: 130 },
  { label: 'Average Reading (200 WPM)', wpm: 200 },
  { label: 'Fast Skimming (275 WPM)', wpm: 275 },
];

function formatReadingSeconds(totalSeconds: number): string {
  if (totalSeconds <= 0) return '0 sec';
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.round(totalSeconds % 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
  return `${secs} sec`;
}

export function ReadingTimeCalculator() {
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(200);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const readingSeconds = words > 0 ? (words / wpm) * 60 : 0;
    const studySeconds = words > 0 ? (words / 130) * 60 : 0;
    const fastSeconds = words > 0 ? (words / 275) * 60 : 0;
    const speakingSeconds = words > 0 ? (words / 130) * 60 : 0;

    return {
      words,
      chars,
      readingSeconds,
      studySeconds,
      fastSeconds,
      speakingSeconds,
    };
  }, [text, wpm]);

  const handleCopySummary = async () => {
    const summary = `Word Count: ${stats.words}\nReading Speed: ${wpm} WPM\nEstimated Reading Time: ${formatReadingSeconds(stats.readingSeconds)}\nEstimated Speaking Time (130 WPM): ${formatReadingSeconds(stats.speakingSeconds)}`;
    const ok = await copyToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Text Input */}
        <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 shadow-xs flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <label
              htmlFor="rt-textarea"
              className="text-base font-bold text-[#102A27] dark:text-white"
            >
              Paste Study Passage, Essay, or Chapter
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                disabled={stats.words === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-teal-900/15 dark:border-teal-200/15 text-xs font-semibold text-[#102A27] dark:text-teal-100 hover:border-[#0F766E] disabled:opacity-40"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Summary' : 'Copy Estimate'}</span>
              </button>
              <button
                type="button"
                onClick={() => setText('')}
                disabled={!text}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-700 dark:text-red-300 disabled:opacity-40"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <textarea
            id="rt-textarea"
            rows={11}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your textbook section, research article, or presentation script here to calculate reading time..."
            className="w-full flex-1 px-4 py-3 rounded-xl bg-[#F0FDFA]/50 dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-sm leading-relaxed text-[#102A27] dark:text-white focus:outline-none focus:border-[#0F766E]"
          />

          {/* Speed Slider & Presets */}
          <div className="mt-5 pt-5 border-t border-teal-900/10 dark:border-teal-200/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="rt-wpm"
                className="text-xs font-semibold text-[#102A27] dark:text-teal-100"
              >
                Reading Speed: <span className="font-mono text-[#0F766E] dark:text-[#A3E635] tabular-nums">{wpm} WPM</span>
              </label>
              <span className="text-xs text-[#64748B] dark:text-teal-200/70">
                Range: 80 – 450 WPM
              </span>
            </div>
            <input
              id="rt-wpm"
              type="range"
              min={80}
              max={450}
              step={5}
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
            <div className="flex flex-wrap gap-2">
              {SPEED_PRESETS.map((preset) => (
                <button
                  key={preset.wpm}
                  type="button"
                  onClick={() => setWpm(preset.wpm)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    wpm === preset.wpm
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F0FDFA] dark:bg-[#071C1A] border border-teal-900/15 dark:border-teal-200/15 text-[#102A27] dark:text-teal-100 hover:border-[#0F766E]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Result Deck */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0F766E] text-white p-6">
            <p className="text-xs font-semibold text-[#A3E635]">
              Estimated Reading Time ({wpm} WPM)
            </p>
            <p className="text-4xl font-extrabold font-mono tabular-nums mt-2">
              {formatReadingSeconds(stats.readingSeconds)}
            </p>
            <p className="text-xs text-teal-100/80 mt-2 tabular-nums">
              Based on {stats.words.toLocaleString()} words · {stats.chars.toLocaleString()} characters
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#102B27] border border-teal-900/10 dark:border-teal-200/10 p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#102A27] dark:text-white">
              Pace Comparison
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-3 border-b border-teal-900/8 dark:border-teal-200/10 pb-2.5">
                <dt className="text-[#64748B] dark:text-teal-200/75">
                  Deep Textbook Study (130 WPM)
                </dt>
                <dd className="font-mono font-bold tabular-nums text-[#102A27] dark:text-white">
                  {formatReadingSeconds(stats.studySeconds)}
                </dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-teal-900/8 dark:border-teal-200/10 pb-2.5">
                <dt className="text-[#64748B] dark:text-teal-200/75">
                  Fast Skimming (275 WPM)
                </dt>
                <dd className="font-mono font-bold tabular-nums text-[#102A27] dark:text-white">
                  {formatReadingSeconds(stats.fastSeconds)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#64748B] dark:text-teal-200/75">
                  Reading Aloud / Speech (130 WPM)
                </dt>
                <dd className="font-mono font-bold tabular-nums text-[#0F766E] dark:text-[#14B8A6]">
                  {formatReadingSeconds(stats.speakingSeconds)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
