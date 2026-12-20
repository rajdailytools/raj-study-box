import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';

type ChemMode = 'molarity' | 'dilution' | 'moles' | 'ph';

export function ChemistrySolutionCalculator() {
  const [mode, setMode] = useState<ChemMode>('molarity');
  const [moles, setMoles] = useState('0.5');
  const [volumeL, setVolumeL] = useState('2');
  const [c1, setC1] = useState('2.0');
  const [v1, setV1] = useState('50');
  const [c2, setC2] = useState('0.5');
  const [mass, setMass] = useState('58.44');
  const [molarMass, setMolarMass] = useState('58.44');
  const [hConc, setHConc] = useState('0.001');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (mode === 'molarity') {
      const n = Number(moles);
      const v = Number(volumeL);
      if (!Number.isFinite(n) || !Number.isFinite(v) || v <= 0 || n < 0) return null;
      const m = n / v;
      return {
        label: 'Molarity (M)',
        main: `${Number(m.toPrecision(6))} mol/L`,
        detail: `${n} mol ÷ ${v} L = ${m.toFixed(4)} M`,
      };
    }
    if (mode === 'dilution') {
      const a = Number(c1);
      const b = Number(v1);
      const c = Number(c2);
      if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || c <= 0 || a < 0 || b < 0) {
        return null;
      }
      const v2 = (a * b) / c;
      return {
        label: 'Final Diluted Volume (V₂)',
        main: `${Number(v2.toPrecision(6))} mL`,
        detail: `Add ${(v2 - b > 0 ? v2 - b : 0).toFixed(2)} mL solvent to reach ${v2.toFixed(2)} mL total`,
      };
    }
    if (mode === 'moles') {
      const m = Number(mass);
      const mm = Number(molarMass);
      if (!Number.isFinite(m) || !Number.isFinite(mm) || mm <= 0 || m < 0) return null;
      const n = m / mm;
      return {
        label: 'Moles of Substance (n)',
        main: `${Number(n.toPrecision(6))} mol`,
        detail: `${m} g ÷ ${mm} g/mol = ${n.toFixed(4)} mol`,
      };
    }
    const h = Number(hConc);
    if (!Number.isFinite(h) || h <= 0) return null;
    const ph = -Math.log10(h);
    const poh = 14 - ph;
    const nature = ph < 6.99 ? 'Acidic' : ph > 7.01 ? 'Basic (Alkaline)' : 'Neutral';
    return {
      label: `pH Value (${nature})`,
      main: `pH ${ph.toFixed(3)}`,
      detail: `pOH = ${poh.toFixed(3)} · [H⁺] = ${h.toExponential(3)} mol/L`,
    };
  }, [mode, moles, volumeL, c1, v1, c2, mass, molarMass, hConc]);

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard?.writeText(`${result.label}: ${result.main} (${result.detail})`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setMoles('0.5');
    setVolumeL('2');
    setC1('2.0');
    setV1('50');
    setC2('0.5');
    setMass('58.44');
    setMolarMass('58.44');
    setHConc('0.001');
  };

  const tabs: { id: ChemMode; label: string }[] = [
    { id: 'molarity', label: 'Molarity (M = n/V)' },
    { id: 'dilution', label: 'Dilution (C₁V₁ = C₂V₂)' },
    { id: 'moles', label: 'Moles (n = m/M)' },
    { id: 'ph', label: 'pH Calculator' },
  ];

  return (
    <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              mode === tab.id
                ? 'bg-[#EA580C] text-white shadow-sm'
                : 'bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#F97316]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'molarity' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="chem-moles" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Moles of Solute (mol)
            </label>
            <input
              id="chem-moles"
              type="number"
              step="any"
              value={moles}
              onChange={(e) => setMoles(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="chem-vol" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Solution Volume (L)
            </label>
            <input
              id="chem-vol"
              type="number"
              step="any"
              value={volumeL}
              onChange={(e) => setVolumeL(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
        </div>
      )}

      {mode === 'dilution' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="chem-c1" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Initial Concentration C₁ (M)
            </label>
            <input
              id="chem-c1"
              type="number"
              step="any"
              value={c1}
              onChange={(e) => setC1(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="chem-v1" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Initial Volume V₁ (mL)
            </label>
            <input
              id="chem-v1"
              type="number"
              step="any"
              value={v1}
              onChange={(e) => setV1(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="chem-c2" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Target Concentration C₂ (M)
            </label>
            <input
              id="chem-c2"
              type="number"
              step="any"
              value={c2}
              onChange={(e) => setC2(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
        </div>
      )}

      {mode === 'moles' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="chem-mass" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Sample Mass (g)
            </label>
            <input
              id="chem-mass"
              type="number"
              step="any"
              value={mass}
              onChange={(e) => setMass(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="chem-mm" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Molar Mass (g/mol)
            </label>
            <input
              id="chem-mm"
              type="number"
              step="any"
              value={molarMass}
              onChange={(e) => setMolarMass(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
            />
          </div>
        </div>
      )}

      {mode === 'ph' && (
        <div className="max-w-md">
          <label htmlFor="chem-h" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
            Hydrogen Ion Concentration [H⁺] (mol/L)
          </label>
          <input
            id="chem-h"
            type="number"
            step="any"
            value={hConc}
            onChange={(e) => setHConc(e.target.value)}
            className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white"
          />
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-1.5">
            Supports decimal or scientific notation (for example 0.001 or 1e-7).
          </p>
        </div>
      )}

      <div className="rounded-2xl bg-[#1E1B4B] dark:bg-[#0B1020] border border-[#F97316]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#FB923C] mb-1">
            {result ? result.label : 'Result'}
          </p>
          <p className="font-mono text-3xl font-extrabold text-white tabular-nums">
            {result ? result.main : 'Enter positive valid values'}
          </p>
          {result && <p className="font-mono text-xs text-indigo-200/80 mt-1">{result.detail}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!result}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] text-[#1E1B4B] text-xs font-bold hover:bg-yellow-300 disabled:opacity-50"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
