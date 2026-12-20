import { useState, useCallback } from 'react';
import { Copy, Check, Delete, RotateCcw } from 'lucide-react';

type AngleMode = 'DEG' | 'RAD';

interface HistoryItem {
  expr: string;
  result: string;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  if (n <= 1) return 1;
  let acc = 1;
  for (let i = 2; i <= n; i += 1) acc *= i;
  return acc;
}

function evaluateExpression(raw: string, angleMode: AngleMode): number {
  const sanitized = raw
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, `(${Math.PI})`)
    .replace(/(?<![a-zA-Z0-9_])e(?![a-zA-Z0-9_])/g, `(${Math.E})`);

  if (!sanitized) return 0;

  // Safe recursive descent parser (no eval / new Function)
  let pos = 0;

  const peek = () => sanitized[pos];
  const consume = () => sanitized[pos++];

  function parseNumber(): number {
    let start = pos;
    while (pos < sanitized.length && /[0-9.]/.test(sanitized[pos])) pos++;
    const token = sanitized.slice(start, pos);
    const val = Number(token);
    if (!token || Number.isNaN(val)) {
      throw new Error('Invalid number');
    }
    return val;
  }

  function parseFactor(): number {
    const ch = peek();
    if (ch === '+') {
      consume();
      return parseFactor();
    }
    if (ch === '-') {
      consume();
      return -parseFactor();
    }

    let value: number;
    if (ch === '(') {
      consume();
      value = parseExpression();
      if (peek() === ')') consume();
      else throw new Error('Unclosed parenthesis');
    } else if (/[a-zA-Z]/.test(ch || '')) {
      let start = pos;
      while (pos < sanitized.length && /[a-zA-Z]/.test(sanitized[pos])) pos++;
      const fn = sanitized.slice(start, pos).toLowerCase();
      if (peek() === '(') {
        consume();
        const arg = parseExpression();
        if (peek() === ')') consume();
        else throw new Error('Unclosed parenthesis');
        const rad = angleMode === 'DEG' ? (arg * Math.PI) / 180 : arg;
        switch (fn) {
          case 'sin':
            value = Math.sin(rad);
            break;
          case 'cos':
            value = Math.cos(rad);
            break;
          case 'tan':
            value = Math.tan(rad);
            break;
          case 'asin':
            value = angleMode === 'DEG' ? (Math.asin(arg) * 180) / Math.PI : Math.asin(arg);
            break;
          case 'acos':
            value = angleMode === 'DEG' ? (Math.acos(arg) * 180) / Math.PI : Math.acos(arg);
            break;
          case 'atan':
            value = angleMode === 'DEG' ? (Math.atan(arg) * 180) / Math.PI : Math.atan(arg);
            break;
          case 'sqrt':
            value = Math.sqrt(arg);
            break;
          case 'abs':
            value = Math.abs(arg);
            break;
          case 'ln':
            value = Math.log(arg);
            break;
          case 'log':
            value = Math.log10(arg);
            break;
          default:
            throw new Error(`Unknown function: ${fn}`);
        }
      } else {
        throw new Error(`Expected '(' after ${fn}`);
      }
    } else {
      value = parseNumber();
    }

    // Handle postfix operators: factorial and %
    while (peek() === '!' || peek() === '%') {
      const op = consume();
      if (op === '!') value = factorial(value);
      if (op === '%') value = value / 100;
    }

    // Power operator ^
    if (peek() === '^') {
      consume();
      const exp = parseFactor();
      value = Math.pow(value, exp);
    }

    return value;
  }

  function parseTerm(): number {
    let left = parseFactor();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parseFactor();
      if (op === '*') left *= right;
      else left = right === 0 ? NaN : left / right;
    }
    return left;
  }

  function parseExpression(): number {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      if (op === '+') left += right;
      else left -= right;
    }
    return left;
  }

  const out = parseExpression();
  if (pos < sanitized.length) throw new Error('Unexpected character');
  return out;
}

function formatResult(num: number): string {
  if (!Number.isFinite(num)) return 'Math Error';
  if (Math.abs(num) < 1e-12 && num !== 0) return num.toExponential(6);
  const rounded = Number(num.toPrecision(12));
  return String(rounded);
}

const KEY_ROWS: { label: string; value: string; variant?: 'op' | 'fn' | 'eq' | 'clear' }[][] = [
  [
    { label: 'sin', value: 'sin(', variant: 'fn' },
    { label: 'cos', value: 'cos(', variant: 'fn' },
    { label: 'tan', value: 'tan(', variant: 'fn' },
    { label: 'ln', value: 'ln(', variant: 'fn' },
    { label: 'log', value: 'log(', variant: 'fn' },
  ],
  [
    { label: '(', value: '(', variant: 'fn' },
    { label: ')', value: ')', variant: 'fn' },
    { label: '√', value: 'sqrt(', variant: 'fn' },
    { label: 'x^y', value: '^', variant: 'fn' },
    { label: 'n!', value: '!', variant: 'fn' },
  ],
  [
    { label: 'π', value: 'π', variant: 'fn' },
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '÷', value: '÷', variant: 'op' },
  ],
  [
    { label: 'e', value: 'e', variant: 'fn' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '×', value: '×', variant: 'op' },
  ],
  [
    { label: '%', value: '%', variant: 'fn' },
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '−', value: '−', variant: 'op' },
  ],
  [
    { label: 'C', value: 'CLEAR', variant: 'clear' },
    { label: '0', value: '0' },
    { label: '.', value: '.' },
    { label: '=', value: 'EVAL', variant: 'eq' },
    { label: '+', value: '+', variant: 'op' },
  ],
];

export function ScientificCalculator() {
  const [expression, setExpression] = useState('sin(30)+sqrt(144)');
  const [result, setResult] = useState('12.5');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleEvaluate = useCallback(
    (exprToEval = expression) => {
      try {
        const value = evaluateExpression(exprToEval, angleMode);
        const formatted = formatResult(value);
        if (formatted === 'Math Error') {
          setError('Cannot compute (division by zero or domain error).');
          setResult('Math Error');
        } else {
          setError('');
          setResult(formatted);
          setHistory((prev) => [{ expr: exprToEval, result: formatted }, ...prev].slice(0, 8));
        }
      } catch {
        setError('Please check parentheses or operator syntax.');
        setResult('Invalid');
      }
    },
    [expression, angleMode]
  );

  const handleKey = (val: string) => {
    if (val === 'CLEAR') {
      setExpression('');
      setResult('0');
      setError('');
      return;
    }
    if (val === 'EVAL') {
      handleEvaluate();
      return;
    }
    setError('');
    setExpression((prev) => prev + val);
  };

  const handleBackspace = () => {
    setError('');
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(result).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm">
        {/* Top Mode Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] p-1 border border-indigo-200/70 dark:border-indigo-400/20">
            {(['DEG', 'RAD'] as AngleMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setAngleMode(mode);
                  if (expression.trim()) {
                    try {
                      const val = evaluateExpression(expression, mode);
                      setResult(formatResult(val));
                      setError('');
                    } catch {
                      // Leave unchanged until evaluated
                    }
                  }
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  angleMode === mode
                    ? 'bg-[#4F46E5] text-white shadow-xs'
                    : 'text-[#64748B] dark:text-indigo-200/75 hover:text-[#1E1B4B] dark:hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Backspace"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-xs font-semibold text-[#1E1B4B] dark:text-indigo-100 hover:border-[#4F46E5]"
            >
              <Delete className="w-3.5 h-3.5" />
              <span>Backspace</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:border-[#06B6D4]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Display Screen */}
        <div className="rounded-2xl bg-[#1E1B4B] dark:bg-[#0B1020] border border-indigo-400/30 p-4 sm:p-5 mb-5 text-right">
          <input
            type="text"
            value={expression}
            onChange={(e) => {
              setExpression(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEvaluate();
            }}
            aria-label="Mathematical expression"
            placeholder="Enter expression, e.g. sin(30)+sqrt(144)"
            className="w-full bg-transparent text-right font-mono text-sm sm:text-base text-indigo-200/85 focus:outline-none placeholder:text-indigo-300/40 mb-2"
          />
          <div
            aria-live="polite"
            className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums break-all"
          >
            {result}
          </div>
          {error && <p className="text-xs text-[#FACC15] mt-2">{error}</p>}
        </div>

        {/* Keypad */}
        <div className="space-y-2.5">
          {KEY_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="grid grid-cols-5 gap-2 sm:gap-2.5">
              {row.map((key) => {
                const styles =
                  key.variant === 'eq'
                    ? 'bg-[#FACC15] hover:bg-yellow-300 text-[#1E1B4B] font-extrabold'
                    : key.variant === 'clear'
                      ? 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 border border-rose-400/30 font-bold'
                      : key.variant === 'op'
                        ? 'bg-[#4F46E5] hover:bg-[#312E81] text-white font-bold'
                        : key.variant === 'fn'
                          ? 'bg-[#EEF2FF] dark:bg-[#1E2547] hover:bg-indigo-200/80 dark:hover:bg-[#2A3360] text-[#312E81] dark:text-[#06B6D4] font-semibold'
                          : 'bg-white dark:bg-[#101631] hover:bg-[#F4F5FF] dark:hover:bg-[#1A2246] text-[#1E1B4B] dark:text-white border border-indigo-200/70 dark:border-indigo-400/20 font-bold';

                return (
                  <button
                    key={key.label}
                    type="button"
                    onClick={() => handleKey(key.value)}
                    className={`h-12 sm:h-14 rounded-xl text-sm sm:text-base transition-colors cursor-pointer select-none ${styles}`}
                  >
                    {key.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* History Panel */}
      <div className="lg:col-span-4 rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            Calculation History
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#4F46E5] dark:text-indigo-200/70 dark:hover:text-[#06B6D4]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-[#64748B] dark:text-indigo-200/70 leading-relaxed">
            Press <span className="font-mono font-semibold text-[#4F46E5] dark:text-[#06B6D4]">=</span> or Enter to record calculations here for quick reuse during math and physics problems.
          </p>
        ) : (
          <ul className="space-y-2.5 overflow-y-auto max-h-96">
            {history.map((item, idx) => (
              <li key={`${item.expr}-${idx}`}>
                <button
                  type="button"
                  onClick={() => {
                    setExpression(item.expr);
                    setResult(item.result);
                    setError('');
                  }}
                  className="w-full text-left p-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20 hover:border-[#06B6D4] transition-colors"
                >
                  <div className="font-mono text-xs text-[#64748B] dark:text-indigo-200/75 truncate">
                    {item.expr}
                  </div>
                  <div className="font-mono text-base font-bold text-[#1E1B4B] dark:text-[#FACC15] tabular-nums">
                    = {item.result}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
