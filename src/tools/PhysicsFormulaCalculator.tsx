import { useState, useMemo } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';

type FormulaMode = 'force' | 'speed' | 'kinetic' | 'ohm' | 'wave';

interface FormulaSpec {
  id: FormulaMode;
  title: string;
  equation: string;
  fields: { key: string; label: string; unit: string; defaultVal: string }[];
  compute: (vals: Record<string, number>) => { value: number; unit: string; summary: string } | null;
}

const FORMULAS: FormulaSpec[] = [
  {
    id: 'force',
    title: 'Force (F = m × a)',
    equation: 'Force (N) = Mass (kg) × Acceleration (m/s²)',
    fields: [
      { key: 'm', label: 'Mass', unit: 'kg', defaultVal: '10' },
      { key: 'a', label: 'Acceleration', unit: 'm/s²', defaultVal: '9.81' },
    ],
    compute: (v) => {
      if (!Number.isFinite(v.m) || !Number.isFinite(v.a)) return null;
      const f = v.m * v.a;
      return { value: f, unit: 'N', summary: `${v.m} kg × ${v.a} m/s² = ${f.toFixed(4)} N` };
    },
  },
  {
    id: 'speed',
    title: 'Speed (v = d ÷ t)',
    equation: 'Speed (m/s) = Distance (m) ÷ Time (s)',
    fields: [
      { key: 'd', label: 'Distance', unit: 'm', defaultVal: '100' },
      { key: 't', label: 'Time', unit: 's', defaultVal: '9.58' },
    ],
    compute: (v) => {
      if (!Number.isFinite(v.d) || !Number.isFinite(v.t) || v.t === 0) return null;
      const s = v.d / v.t;
      return {
        value: s,
        unit: 'm/s',
        summary: `${v.d} m ÷ ${v.t} s = ${s.toFixed(4)} m/s (${(s * 3.6).toFixed(2)} km/h)`,
      };
    },
  },
  {
    id: 'kinetic',
    title: 'Kinetic Energy',
    equation: 'KE (J) = ½ × Mass (kg) × Velocity² (m/s)',
    fields: [
      { key: 'm', label: 'Mass', unit: 'kg', defaultVal: '2' },
      { key: 'v', label: 'Velocity', unit: 'm/s', defaultVal: '12' },
    ],
    compute: (v) => {
      if (!Number.isFinite(v.m) || !Number.isFinite(v.v) || v.m < 0) return null;
      const ke = 0.5 * v.m * v.v * v.v;
      return { value: ke, unit: 'J', summary: `0.5 × ${v.m} kg × (${v.v} m/s)² = ${ke.toFixed(4)} J` };
    },
  },
  {
    id: 'ohm',
    title: "Ohm's Law (V = I × R)",
    equation: 'Voltage (V) = Current (A) × Resistance (Ω)',
    fields: [
      { key: 'i', label: 'Current', unit: 'A', defaultVal: '2.5' },
      { key: 'r', label: 'Resistance', unit: 'Ω', defaultVal: '12' },
    ],
    compute: (v) => {
      if (!Number.isFinite(v.i) || !Number.isFinite(v.r)) return null;
      const volt = v.i * v.r;
      const watts = volt * v.i;
      return {
        value: volt,
        unit: 'V',
        summary: `${v.i} A × ${v.r} Ω = ${volt.toFixed(4)} V (Power: ${watts.toFixed(2)} W)`,
      };
    },
  },
  {
    id: 'wave',
    title: 'Wave Speed (v = f × λ)',
    equation: 'Wave Speed (m/s) = Frequency (Hz) × Wavelength (m)',
    fields: [
      { key: 'f', label: 'Frequency', unit: 'Hz', defaultVal: '440' },
      { key: 'l', label: 'Wavelength', unit: 'm', defaultVal: '0.78' },
    ],
    compute: (v) => {
      if (!Number.isFinite(v.f) || !Number.isFinite(v.l) || v.f < 0 || v.l < 0) return null;
      const ws = v.f * v.l;
      return { value: ws, unit: 'm/s', summary: `${v.f} Hz × ${v.l} m = ${ws.toFixed(4)} m/s` };
    },
  },
];

export function PhysicsFormulaCalculator() {
  const [mode, setMode] = useState<FormulaMode>('force');
  const [inputs, setInputs] = useState<Record<string, string>>({
    m: '10',
    a: '9.81',
    d: '100',
    t: '9.58',
    v: '12',
    i: '2.5',
    r: '12',
    f: '440',
    l: '0.78',
  });
  const [copied, setCopied] = useState(false);

  const spec = FORMULAS.find((f) => f.id === mode) ?? FORMULAS[0];

  const output = useMemo(() => {
    const parsed: Record<string, number> = {};
    for (const field of spec.fields) {
      parsed[field.key] = inputs[field.key]?.trim() === '' ? NaN : Number(inputs[field.key]);
    }
    return spec.compute(parsed);
  }, [spec, inputs]);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard?.writeText(output.summary).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    const next = { ...inputs };
    spec.fields.forEach((f) => {
      next[f.key] = f.defaultVal;
    });
    setInputs(next);
  };

  return (
    <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap gap-2">
        {FORMULAS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setMode(f.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              mode === f.id
                ? 'bg-[#A855F7] text-white shadow-sm'
                : 'bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#1E1B4B] dark:text-indigo-100 hover:border-[#A855F7]'
            }`}
          >
            {f.title}
          </button>
        ))}
      </div>

      <p className="font-mono text-xs sm:text-sm bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 rounded-xl px-4 py-3 text-[#4F46E5] dark:text-[#06B6D4]">
        {spec.equation}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {spec.fields.map((field) => (
          <div key={field.key}>
            <label
              htmlFor={`phys-${field.key}`}
              className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5"
            >
              {field.label} ({field.unit})
            </label>
            <input
              id={`phys-${field.key}`}
              type="number"
              step="any"
              value={inputs[field.key] ?? ''}
              onChange={(e) => setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))}
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-base text-[#1E1B4B] dark:text-white focus:outline-none focus:border-[#A855F7]"
            />
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#1E1B4B] dark:bg-[#0B1020] border border-[#A855F7]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#A855F7] mb-1">Calculated Result</p>
          <p className="font-mono text-3xl font-extrabold text-white tabular-nums">
            {output ? `${Number(output.value.toPrecision(7))} ${output.unit}` : 'Check input values'}
          </p>
          {output && <p className="font-mono text-xs text-indigo-200/80 mt-1">{output.summary}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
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
