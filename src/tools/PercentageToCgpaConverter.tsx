import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw, Info } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { COUNTRY_SCALE_PRESETS, calculatePercentageToCgpa } from '../utils/academicScales';
import { copyToClipboard } from '../utils/exportHelpers';

export function PercentageToCgpaConverter() {
  const [country, setCountry] = useState<CountrySlug>('india');
  const [percentageInput, setPercentageInput] = useState('84');
  const [maxScale, setMaxScale] = useState('10');
  const [divisor, setDivisor] = useState('9.5');
  const [offset, setOffset] = useState('0');
  const [copied, setCopied] = useState(false);

  const activePreset = COUNTRY_SCALE_PRESETS[country];

  const handleCountrySelect = (next: CountrySlug) => {
    setCountry(next);
    const preset = COUNTRY_SCALE_PRESETS[next];
    const firstFormula = preset.cgpaMultipliers[0];
    setMaxScale(String(preset.gpaMax));
    setDivisor(String(firstFormula.multiplier));
    setOffset(firstFormula.offset !== 0 ? String(-firstFormula.offset / firstFormula.multiplier) : '0');
  };

  const calculation = useMemo(() => {
    if (percentageInput.trim() === '') return { error: '', cgpa: null };
    const pct = Number(percentageInput);
    const scale = Number(maxScale);
    const div = Number(divisor);
    const off = Number(offset);

    if ([pct, scale, div, off].some((n) => Number.isNaN(n))) {
      return { error: 'Please enter valid numbers.', cgpa: null };
    }
    if (pct < 0 || pct > 100) {
      return { error: 'Percentage must be between 0% and 100%.', cgpa: null };
    }
    if (scale <= 0 || div <= 0) {
      return { error: 'Maximum scale and divisor must both be greater than 0.', cgpa: null };
    }

    const cgpa = calculatePercentageToCgpa(pct, div, scale, off);
    return { error: '', cgpa };
  }, [percentageInput, maxScale, divisor, offset]);

  const referenceRows = useMemo(() => {
    const scale = Number(maxScale);
    const div = Number(divisor);
    const off = Number(offset);
    if (Number.isNaN(scale) || Number.isNaN(div) || div <= 0 || scale <= 0) return [];
    return [95, 90, 85, 80, 75, 70, 60, 50].map((pct) => ({
      percent: pct,
      cgpa: calculatePercentageToCgpa(pct, div, scale, off) ?? 0,
    }));
  }, [maxScale, divisor, offset]);

  const handleCopy = async () => {
    if (calculation.cgpa === null) return;
    const text = [
      `Percentage to CGPA (${activePreset.label})`,
      `Input Percentage: ${percentageInput}%`,
      `Converted CGPA: ${calculation.cgpa.toFixed(2)} / ${maxScale}`,
      `Rule Used: (${percentageInput} ÷ ${divisor})${Number(offset) !== 0 ? ` + ${offset}` : ''}`,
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
              Choose Target Scale &amp; Conversion Divisor
            </h2>
            <p className="text-xs text-[#64748B] dark:text-indigo-200/70">
              Select a country scale preset or customize divisor and target maximum scale.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={calculation.cgpa === null}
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

        {/* Quick Divisor Buttons */}
        <div className="flex flex-wrap gap-2">
          {[
            { label: '÷ 9.5 (10-pt CBSE)', scale: '10', div: '9.5', off: '0' },
            { label: '÷ 10 (10-pt Direct)', scale: '10', div: '10', off: '0' },
            { label: '÷ 25 (4.0 GPA)', scale: '4', div: '25', off: '0' },
            { label: '÷ 20 (5.0 CAP)', scale: '5', div: '20', off: '0' },
            { label: '÷ 5 (0–20 France)', scale: '20', div: '5', off: '0' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setMaxScale(preset.scale);
                setDivisor(preset.div);
                setOffset(preset.off);
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                maxScale === preset.scale && divisor === preset.div
                  ? 'bg-[#06B6D4]/15 border-[#06B6D4] text-[#312E81] dark:text-[#06B6D4]'
                  : 'bg-white dark:bg-[#0B1020] border-[#DCE3F2] dark:border-indigo-300/20 text-[#64748B] dark:text-indigo-200/80'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="p2c-pct" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Percentage (%)
            </label>
            <input
              id="p2c-pct"
              type="number"
              step="0.01"
              min={0}
              max={100}
              value={percentageInput}
              onChange={(e) => setPercentageInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="p2c-scale" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Target Scale Max
            </label>
            <input
              id="p2c-scale"
              type="number"
              step="0.1"
              min={1}
              value={maxScale}
              onChange={(e) => setMaxScale(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="p2c-div" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Divisor
            </label>
            <input
              id="p2c-div"
              type="number"
              step="0.01"
              min={0.1}
              value={divisor}
              onChange={(e) => setDivisor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F7FF]/70 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-base font-mono tabular-nums text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </div>

          <div>
            <label htmlFor="p2c-offset" className="block text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 mb-1.5">
              Offset Adjustment
            </label>
            <input
              id="p2c-offset"
              type="number"
              step="0.05"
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

      {/* Result + Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#312E81] to-[#4F46E5] text-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#EAB308]">
              Equivalent Grade Point ({maxScale} Scale)
            </p>
            <p className="text-5xl font-extrabold font-mono tabular-nums mt-2">
              {calculation.cgpa !== null ? calculation.cgpa.toFixed(2) : '—'}
            </p>
            <p className="text-xs text-indigo-100/85 mt-3 font-mono tabular-nums">
              Formula: ({percentageInput || '%'} ÷ {divisor})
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
            Reference Conversion Table ({maxScale} Scale, ÷ {divisor})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {referenceRows.map((row) => (
              <div
                key={row.percent}
                className="p-3 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/15 flex items-center justify-between text-xs font-mono tabular-nums"
              >
                <span className="font-bold text-[#1E1B4B] dark:text-white">
                  {row.percent}%
                </span>
                <span className="text-[#4F46E5] dark:text-[#06B6D4] font-semibold">
                  {row.cgpa.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
