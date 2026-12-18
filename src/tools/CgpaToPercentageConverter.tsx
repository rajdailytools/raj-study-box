import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw, Info } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { COUNTRY_SCALE_PRESETS, calculateLinearConversion } from '../utils/academicScales';
import { copyToClipboard } from '../utils/exportHelpers';

export function CgpaToPercentageConverter() {
  const [country, setCountry] = useState<CountrySlug>('india');
  const [cgpaInput, setCgpaInput] = useState('8.5');
  const [maxScale, setMaxScale] = useState('10');
  const [multiplier, setMultiplier] = useState('9.5');
  const [offset, setOffset] = useState('0');
  const [copied, setCopied] = useState(false);

  const activePreset = COUNTRY_SCALE_PRESETS[country];

  const handleCountrySelect = (next: CountrySlug) => {
    setCountry(next);
    const preset = COUNTRY_SCALE_PRESETS[next];
    const firstFormula = preset.cgpaMultipliers[0];
    setMaxScale(String(preset.gpaMax));
    setMultiplier(String(firstFormula.multiplier));
    setOffset(String(firstFormula.offset));

    if (preset.gpaMax === 10) setCgpaInput('8.5');
    else if (preset.gpaMax === 4) setCgpaInput('3.6');
    else if (preset.gpaMax === 4.3) setCgpaInput('3.8');
    else if (preset.gpaMax === 5) setCgpaInput(next === 'germany' ? '1.7' : '4.2');
    else if (preset.gpaMax === 7) setCgpaInput('6.0');
    else if (preset.gpaMax === 20) setCgpaInput('15.5');
  };

  const calculation = useMemo(() => {
    if (cgpaInput.trim() === '') return { error: '', percentage: null };
    const cgpa = Number(cgpaInput);
    const scale = Number(maxScale);
    const mult = Number(multiplier);
    const off = Number(offset);

    if ([cgpa, scale, mult, off].some((n) => Number.isNaN(n))) {
      return { error: 'Please enter valid numeric values.', percentage: null };
    }
    if (scale <= 0) {
      return { error: 'Maximum CGPA scale must be greater than 0.', percentage: null };
    }
    if (cgpa < 0 || cgpa > scale) {
      return {
        error: `CGPA must be between 0 and ${scale}.`,
        percentage: null,
      };
    }
    if (mult <= 0) {
      return { error: 'Multiplier must be greater than 0.', percentage: null };
    }

    const percentage = calculateLinearConversion(cgpa, scale, mult, off);
    return { error: '', percentage };
  }, [cgpaInput, maxScale, multiplier, offset]);

  const referenceRows = useMemo(() => {
    const scale = Number(maxScale);
    const mult = Number(multiplier);
    const off = Number(offset);
    if (Number.isNaN(scale) || Number.isNaN(mult) || Number.isNaN(off) || scale <= 0 || mult <= 0) {
      return [];
    }
    const step = scale >= 15 ? 2 : scale >= 8 ? 0.5 : 0.4;
    const points: { cgpa: number; percent: number }[] = [];
    for (let v = scale; v >= scale * 0.4; v = Math.round((v - step) * 100) / 100) {
      const pct = calculateLinearConversion(v, scale, mult, off);
      if (pct !== null) {
        points.push({ cgpa: v, percent: pct });
      }
      if (points.length >= 6) break;
    }
    return points;
  }, [maxScale, multiplier, offset]);

  const handleCopy = async () => {
    if (calculation.percentage === null) return;
    const offNum = Number(offset);
    const offLabel = offNum === 0 ? '' : offNum > 0 ? ` + ${offNum}` : ` - ${Math.abs(offNum)}`;
    const text = [
      `CGPA to Percentage (${activePreset.label})`,
      `Input CGPA: ${cgpaInput} / ${maxScale}`,
      `Formula: (${cgpaInput} × ${multiplier})${offLabel}`,
      `Converted Percentage: ${calculation.percentage.toFixed(2)}%`,
    ].join('\n');
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1E1B4B] dark:text-white">
              Select Country Scale or Enter Custom Formula
            </h2>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70">
              Choose a preset below or customize your university’s official multiplier and offset.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={calculation.percentage === null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5] disabled:opacity-40"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Result'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCountrySelect('india')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold text-[#64748B] dark:text-indigo-200/80"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Country Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {COUNTRIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => handleCountrySelect(c.slug)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
                country === c.slug
                  ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                  : 'bg-[#F5F7FF]/70 dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/15 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]'
              }`}
            >
              <span>{c.flag}</span>
              <span className="truncate">{c.shortName}</span>
            </button>
          ))}
        </div>

        {/* Formula Presets for Selected Country */}
        {activePreset.cgpaMultipliers.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activePreset.cgpaMultipliers.map((rule) => (
              <button
                key={rule.label}
                type="button"
                onClick={() => {
                  setMultiplier(String(rule.multiplier));
                  setOffset(String(rule.offset));
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  Number(multiplier) === rule.multiplier && Number(offset) === rule.offset
                    ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-[#312E81] dark:text-[#06B6D4]'
                    : 'bg-white dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 text-[#64748B] dark:text-indigo-200/80'
                }`}
              >
                {rule.label}
              </button>
            ))}
          </div>
        )}

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="c2p-cgpa" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Your CGPA / GPA
            </label>
            <input
              id="c2p-cgpa"
              type="number"
              step="0.01"
              min={0}
              max={Number(maxScale) || 20}
              value={cgpaInput}
              onChange={(e) => setCgpaInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="c2p-scale" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Maximum Scale
            </label>
            <input
              id="c2p-scale"
              type="number"
              step="0.1"
              min={1}
              value={maxScale}
              onChange={(e) => setMaxScale(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="c2p-mult" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Multiplier
            </label>
            <input
              id="c2p-mult"
              type="number"
              step="0.01"
              min={0.1}
              value={multiplier}
              onChange={(e) => setMultiplier(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="c2p-offset" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Formula Offset (Optional)
            </label>
            <input
              id="c2p-offset"
              type="number"
              step="0.1"
              value={offset}
              onChange={(e) => setOffset(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
        </div>

        {calculation.error && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {calculation.error}
          </p>
        )}
      </div>

      {/* Result + Reference Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#EAB308]">Converted Percentage</p>
            <p className="text-5xl font-extrabold font-mono tabular-nums mt-2">
              {calculation.percentage !== null
                ? `${calculation.percentage.toFixed(2)}%`
                : '—'}
            </p>
            <p className="text-xs text-indigo-100/85 mt-3 font-mono tabular-nums">
              Formula: ({cgpaInput || 'CGPA'} × {multiplier})
              {Number(offset) !== 0
                ? Number(offset) > 0
                  ? ` + ${offset}`
                  : ` − ${Math.abs(Number(offset))}`
                : ''}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/15 flex items-start gap-2.5 text-xs text-indigo-100/85">
            <Info className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
            <p>{activePreset.disclaimer}</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
            Quick Reference Table ({multiplier}× Scale)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {referenceRows.map((row) => (
              <div
                key={row.cgpa}
                className="p-3 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 flex items-center justify-between text-xs font-mono tabular-nums"
              >
                <span className="font-bold text-[#1E1B4B] dark:text-white">
                  {row.cgpa.toFixed(1)}
                </span>
                <span className="text-[#4F46E5] dark:text-[#06B6D4] font-semibold">
                  {row.percent.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
