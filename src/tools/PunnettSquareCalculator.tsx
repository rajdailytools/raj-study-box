import { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';

function normalizePair(a: string, b: string): string {
  // Always place uppercase dominant allele before lowercase recessive allele
  const list = [a, b].sort((x, y) => {
    const xUpper = x === x.toUpperCase();
    const yUpper = y === y.toUpperCase();
    if (xUpper && !yUpper) return -1;
    if (!xUpper && yUpper) return 1;
    return x.localeCompare(y);
  });
  return list.join('');
}

export function PunnettSquareCalculator() {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');

  const analysis = useMemo(() => {
    const p1 = parent1.trim().slice(0, 2);
    const p2 = parent2.trim().slice(0, 2);
    if (!/^[a-zA-Z]{2}$/.test(p1) || !/^[a-zA-Z]{2}$/.test(p2)) {
      return null;
    }

    const g1 = [p1[0], p1[1]];
    const g2 = [p2[0], p2[1]];
    const cells = g1.map((a) => g2.map((b) => normalizePair(a, b)));
    const flat = cells.flat();

    const genoCounts: Record<string, number> = {};
    flat.forEach((geno) => {
      genoCounts[geno] = (genoCounts[geno] ?? 0) + 1;
    });

    let dominantCount = 0;
    let recessiveCount = 0;
    flat.forEach((geno) => {
      if (geno[0] === geno[0].toUpperCase() || geno[1] === geno[1].toUpperCase()) {
        dominantCount += 1;
      } else {
        recessiveCount += 1;
      }
    });

    return { g1, g2, cells, genoCounts, dominantCount, recessiveCount };
  }, [parent1, parent2]);

  return (
    <div className="space-y-6">
      <div className="rsb-glass-card rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label htmlFor="p1-input" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Parent 1 Genotype (2 alleles)
            </label>
            <input
              id="p1-input"
              type="text"
              maxLength={2}
              value={parent1}
              onChange={(e) => setParent1(e.target.value)}
              placeholder="e.g. Aa"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-lg font-bold text-[#1E1B4B] dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="p2-input" className="block text-xs font-semibold text-[#64748B] dark:text-indigo-200/75 mb-1.5">
              Parent 2 Genotype (2 alleles)
            </label>
            <input
              id="p2-input"
              type="text"
              maxLength={2}
              value={parent2}
              onChange={(e) => setParent2(e.target.value)}
              placeholder="e.g. Aa"
              className="w-full px-3.5 py-3 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 font-mono text-lg font-bold text-[#1E1B4B] dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ['Aa', 'Aa'],
              ['AA', 'aa'],
              ['Aa', 'aa'],
            ].map(([a, b]) => (
              <button
                key={`${a}-${b}`}
                type="button"
                onClick={() => {
                  setParent1(a);
                  setParent2(b);
                }}
                className="px-3 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-xs font-mono font-bold text-[#10B981] hover:border-[#10B981]"
              >
                {a} × {b}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setParent1('Aa');
                setParent2('Aa');
              }}
              aria-label="Reset genotypes"
              className="p-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/70 dark:border-indigo-400/20 text-[#64748B] dark:text-indigo-200"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!analysis ? (
          <p className="text-sm text-amber-600 dark:text-[#FACC15]">
            Enter exactly two letters per parent (for example: AA, Aa, or aa).
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {/* Punnett Grid */}
            <div className="lg:col-span-6">
              <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-3">
                Monohybrid Punnett Square
              </h2>
              <div className="grid grid-cols-3 gap-2 max-w-xs">
                <div className="h-14 rounded-xl bg-transparent" />
                {analysis.g2.map((allele, idx) => (
                  <div
                    key={`top-${idx}`}
                    className="h-14 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center font-mono text-xl font-extrabold text-[#059669] dark:text-[#4ADE80]"
                  >
                    {allele}
                  </div>
                ))}

                {analysis.g1.map((rowAllele, rIdx) => (
                  <div key={`row-${rIdx}`} className="contents">
                    <div className="h-20 rounded-xl bg-[#4F46E5]/15 border border-[#4F46E5]/40 flex items-center justify-center font-mono text-xl font-extrabold text-[#4F46E5] dark:text-[#818CF8]">
                      {rowAllele}
                    </div>
                    {analysis.cells[rIdx].map((geno, cIdx) => {
                      const isRecessive = geno === geno.toLowerCase();
                      return (
                        <div
                          key={`cell-${rIdx}-${cIdx}`}
                          className={`h-20 rounded-xl border flex flex-col items-center justify-center font-mono ${
                            isRecessive
                              ? 'bg-[#0B1020]/5 dark:bg-[#0B1020] border-indigo-200/70 dark:border-indigo-400/25 text-[#1E1B4B] dark:text-indigo-200'
                              : 'bg-[#10B981]/10 dark:bg-[#10B981]/15 border-[#10B981]/45 text-[#065F46] dark:text-[#6EE7B7]'
                          }`}
                        >
                          <span className="text-2xl font-extrabold">{geno}</span>
                          <span className="text-[11px] font-sans opacity-80">25%</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Probabilities */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-2.5">
                  Genotype Probabilities
                </h2>
                <div className="space-y-2">
                  {Object.entries(analysis.genoCounts).map(([geno, count]) => (
                    <div
                      key={geno}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20"
                    >
                      <span className="font-mono text-base font-bold text-[#1E1B4B] dark:text-white">
                        {geno}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#10B981] tabular-nums">
                        {count}/4 ({count * 25}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white mb-2.5">
                  Phenotype Ratio (Complete Dominance)
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[#10B981]/12 border border-[#10B981]/35">
                    <div className="text-xs font-semibold text-[#065F46] dark:text-[#6EE7B7]">
                      Dominant Trait
                    </div>
                    <div className="font-mono text-2xl font-extrabold text-[#1E1B4B] dark:text-white tabular-nums">
                      {analysis.dominantCount * 25}%
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-indigo-200/75">
                      {analysis.dominantCount} of 4 outcomes
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F4F5FF] dark:bg-[#0B1020] border border-indigo-200/60 dark:border-indigo-400/20">
                    <div className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/75">
                      Recessive Trait
                    </div>
                    <div className="font-mono text-2xl font-extrabold text-[#1E1B4B] dark:text-white tabular-nums">
                      {analysis.recessiveCount * 25}%
                    </div>
                    <div className="text-xs text-[#64748B] dark:text-indigo-200/75">
                      {analysis.recessiveCount} of 4 outcomes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
