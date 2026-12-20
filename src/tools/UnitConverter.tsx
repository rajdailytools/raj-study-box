import { useState, useMemo } from 'react';
import { ArrowLeftRight, Copy, Check, RotateCcw } from 'lucide-react';

type UnitCategoryKey = 'length' | 'mass' | 'temperature' | 'time' | 'speed' | 'energy' | 'volume';

interface UnitOption {
  code: string;
  label: string;
  toBase?: (val: number) => number;
  fromBase?: (val: number) => number;
  factor?: number;
}

const UNIT_DATA: Record<UnitCategoryKey, { label: string; units: UnitOption[] }> = {
  length: {
    label: 'Length',
    units: [
      { code: 'm', label: 'Meters (m)', factor: 1 },
      { code: 'km', label: 'Kilometers (km)', factor: 1000 },
      { code: 'cm', label: 'Centimeters (cm)', factor: 0.01 },
      { code: 'mm', label: 'Millimeters (mm)', factor: 0.001 },
      { code: 'in', label: 'Inches (in)', factor: 0.0254 },
      { code: 'ft', label: 'Feet (ft)', factor: 0.3048 },
      { code: 'mi', label: 'Miles (mi)', factor: 1609.344 },
    ],
  },
  mass: {
    label: 'Mass',
    units: [
      { code: 'kg', label: 'Kilograms (kg)', factor: 1 },
      { code: 'g', label: 'Grams (g)', factor: 0.001 },
      { code: 'mg', label: 'Milligrams (mg)', factor: 0.000001 },
      { code: 'lb', label: 'Pounds (lb)', factor: 0.45359237 },
      { code: 'oz', label: 'Ounces (oz)', factor: 0.028349523125 },
      { code: 't', label: 'Metric Tons (t)', factor: 1000 },
    ],
  },
  temperature: {
    label: 'Temperature',
    units: [
      { code: 'C', label: 'Celsius (°C)', toBase: (v) => v, fromBase: (v) => v },
      {
        code: 'F',
        label: 'Fahrenheit (°F)',
        toBase: (v) => ((v - 32) * 5) / 9,
        fromBase: (v) => (v * 9) / 5 + 32,
      },
      {
        code: 'K',
        label: 'Kelvin (K)',
        toBase: (v) => v - 273.15,
        fromBase: (v) => v + 273.15,
      },
    ],
  },
  time: {
    label: 'Time',
    units: [
      { code: 's', label: 'Seconds (s)', factor: 1 },
      { code: 'min', label: 'Minutes (min)', factor: 60 },
      { code: 'h', label: 'Hours (h)', factor: 3600 },
      { code: 'd', label: 'Days (d)', factor: 86400 },
      { code: 'ms', label: 'Milliseconds (ms)', factor: 0.001 },
    ],
  },
  speed: {
    label: 'Speed',
    units: [
      { code: 'ms', label: 'm/s', factor: 1 },
      { code: 'kmh', label: 'km/h', factor: 1 / 3.6 },
      { code: 'mph', label: 'mph', factor: 0.44704 },
      { code: 'fts', label: 'ft/s', factor: 0.3048 },
    ],
  },
  energy: {
    label: 'Energy',
    units: [
      { code: 'J', label: 'Joules (J)', factor: 1 },
      { code: 'kJ', label: 'Kilojoules (kJ)', factor: 1000 },
      { code: 'cal', label: 'Calories (cal)', factor: 4.184 },
      { code: 'kcal', label: 'Kilocalories (kcal)', factor: 4184 },
      { code: 'Wh', label: 'Watt-hours (Wh)', factor: 3600 },
      { code: 'kWh', label: 'Kilowatt-hours (kWh)', factor: 3600000 },
    ],
  },
  volume: {
    label: 'Volume',
    units: [
      { code: 'L', label: 'Liters (L)', factor: 1 },
      { code: 'mL', label: 'Milliliters (mL)', factor: 0.001 },
      { code: 'm3', label: 'Cubic Meters (m³)', factor: 1000 },
      { code: 'gal', label: 'US Gallons (gal)', factor: 3.785411784 },
      { code: 'cup', label: 'US Cups', factor: 0.2365882365 },
    ],
  },
};

function convertValue(val: number, from: UnitOption, to: UnitOption): number {
  const base = from.toBase ? from.toBase(val) : val * (from.factor ?? 1);
  return to.fromBase ? to.fromBase(base) : base / (to.factor ?? 1);
}

function fmt(num: number): string {
  if (!Number.isFinite(num)) return '—';
  if (Math.abs(num) >= 1e9 || (Math.abs(num) < 1e-6 && num !== 0)) {
    return num.toExponential(5);
  }
  return Number(num.toPrecision(8)).toString();
}

export function UnitConverter() {
  const [catKey, setCatKey] = useState<UnitCategoryKey>('length');
  const [inputValue, setInputValue] = useState('1');
  const [fromCode, setFromCode] = useState('km');
  const [toCode, setToCode] = useState('m');
  const [copied, setCopied] = useState(false);

  const currentCat = UNIT_DATA[catKey];
  const fromUnit = currentCat.units.find((u) => u.code === fromCode) ?? currentCat.units[0];
  const toUnit = currentCat.units.find((u) => u.code === toCode) ?? currentCat.units[1];

  const numericInput = Number(inputValue);
  const valid = inputValue.trim() !== '' && Number.isFinite(numericInput);

  const converted = useMemo(() => {
    if (!valid) return null;
    return convertValue(numericInput, fromUnit, toUnit);
  }, [valid, numericInput, fromUnit, toUnit]);

  const handleCategoryChange = (next: UnitCategoryKey) => {
    setCatKey(next);
    setFromCode(UNIT_DATA[next].units[0].code);
    setToCode(UNIT_DATA[next].units[1].code);
  };

  const handleSwap = () => {
    setFromCode(toUnit.code);
    setToCode(fromUnit.code);
  };

  const handleCopy = () => {
    if (converted === null) return;
    navigator.clipboard
      ?.writeText(`${inputValue} ${fromUnit.label} = ${fmt(converted)} ${toUnit.label}`)
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
        {/* Category Switcher */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(UNIT_DATA) as UnitCategoryKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCategoryChange(key)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                catKey === key
                  ? 'bg-[#4F46E5] text-white shadow-sm'
                  : 'bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#06B6D4]'
              }`}
            >
              {UNIT_DATA[key].label}
            </button>
          ))}
        </div>

        {/* Inputs Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <label htmlFor="unit-value" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Value
            </label>
            <input
              id="unit-value"
              type="number"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#06B6D4]"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="unit-from" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              From Unit
            </label>
            <select
              id="unit-from"
              value={fromUnit.code}
              onChange={(e) => setFromCode(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              {currentCat.units.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap units"
              className="w-11 h-11 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white flex items-center justify-center transition-colors shrink-0"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="unit-to" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              To Unit
            </label>
            <select
              id="unit-to"
              value={toUnit.code}
              onChange={(e) => setToCode(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-sm text-[#1E1B4B] dark:text-white"
            >
              {currentCat.units.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Box */}
        <div className="rounded-2xl bg-[#1E1B4B] dark:bg-[#0B1020] border border-[#06B6D4]/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#06B6D4] mb-1">
              Converted Result ({currentCat.label})
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-extrabold text-white tabular-nums break-all">
              {converted !== null ? `${fmt(converted)} ${toUnit.code}` : 'Enter a valid number'}
            </p>
            {converted !== null && (
              <p className="text-xs text-indigo-200/80 mt-1 font-mono">
                {inputValue} {fromUnit.label} = {fmt(converted)} {toUnit.label}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              disabled={converted === null}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] text-[#1E1B4B] text-xs font-bold hover:bg-yellow-300 disabled:opacity-50"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => setInputValue('1')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick All-Units Table */}
      {valid && (
        <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white mb-4">
            Quick {currentCat.label} Equivalents for {inputValue} {fromUnit.code}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentCat.units.map((u) => (
              <div
                key={u.code}
                className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20"
              >
                <span className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75">
                  {u.label}
                </span>
                <span className="font-mono text-sm font-bold text-[#1E1B4B] dark:text-white tabular-nums">
                  {fmt(convertValue(numericInput, fromUnit, u))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
