import React, { useState } from 'react';
import { Sliders, Award, Info, RefreshCw, CheckCircle2 } from 'lucide-react';
import { DecisionAnalysis } from '../types';

interface ComparisonMatrixViewProps {
  analysis: DecisionAnalysis;
}

export const ComparisonMatrixView: React.FC<ComparisonMatrixViewProps> = ({ analysis }) => {
  // Map of criteriaId -> weight (default 1.0)
  const [weights, setWeights] = useState<{ [criteriaId: string]: number }>(() => {
    const initialWeights: { [criteriaId: string]: number } = {};
    analysis.criteriaList.forEach((c) => {
      initialWeights[c.id] = 1.0;
    });
    return initialWeights;
  });

  const handleWeightChange = (criteriaId: string, val: number) => {
    setWeights((prev) => ({ ...prev, [criteriaId]: val }));
  };

  const handleResetWeights = () => {
    const reset: { [criteriaId: string]: number } = {};
    analysis.criteriaList.forEach((c) => {
      reset[c.id] = 1.0;
    });
    setWeights(reset);
  };

  // Helper to get score for an option on a criteria
  const getRating = (optionId: string, criteriaId: string) => {
    return (
      analysis.matrixRatings.find(
        (r) => r.optionId === optionId && r.criteriaId === criteriaId
      ) || { score: 5, reason: 'N/A' }
    );
  };

  // Calculate weighted total score for each option
  const optionTotals = analysis.options.map((opt) => {
    let rawSum = 0;
    let weightedSum = 0;
    let totalWeight = 0;

    analysis.criteriaList.forEach((crit) => {
      const rating = getRating(opt.id, crit.id);
      const w = weights[crit.id] ?? 1.0;
      rawSum += rating.score;
      weightedSum += rating.score * w;
      totalWeight += w;
    });

    const normalizedScore = totalWeight > 0 ? (weightedSum / totalWeight).toFixed(1) : '0';

    return {
      optionId: opt.id,
      name: opt.name,
      weightedSum: Math.round(weightedSum * 10) / 10,
      normalizedScore: parseFloat(normalizedScore),
    };
  });

  // Find winning option
  const maxScore = Math.max(...optionTotals.map((o) => o.normalizedScore));
  const winner = optionTotals.find((o) => o.normalizedScore === maxScore);

  return (
    <div className="space-y-6">
      {/* Dynamic Weight Adjustment Bar */}
      <div className="bg-[#141417] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
              03.1 / INTERACTIVE WEIGHT ADJUSTER
            </span>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Priority Multipliers
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Slide to weigh priority metrics. Scores recalculate in real-time.
            </p>
          </div>
          <button
            onClick={handleResetWeights}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium text-slate-400 hover:text-white bg-black/40 hover:bg-black/60 rounded-lg border border-white/10 transition-colors shrink-0"
          >
            <RefreshCw className="w-3 h-3 text-indigo-400" /> Reset Weights (1.0x)
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {analysis.criteriaList.map((crit) => {
            const currentWeight = weights[crit.id] ?? 1.0;
            return (
              <div key={crit.id} className="p-3 rounded-xl bg-black/30 border border-white/5 font-mono">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-200 truncate pr-2" title={crit.name}>
                    {crit.name}
                  </span>
                  <span className="font-bold text-indigo-400 shrink-0">{currentWeight.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="3.0"
                  step="0.1"
                  value={currentWeight}
                  onChange={(e) => handleWeightChange(crit.id, parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="text-[10px] text-slate-500 line-clamp-1 mt-1 font-sans">{crit.description}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weighted Outcome Banner */}
      <div className="p-5 rounded-2xl bg-[#141417] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
              CURRENT LEADING OPTION
            </div>
            <div className="text-lg font-extrabold text-white flex items-center gap-2">
              <span>{winner?.name}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {winner?.normalizedScore} / 10
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-300">
          {optionTotals.map((opt) => (
            <div
              key={opt.optionId}
              className={`px-3 py-1.5 rounded-xl border ${
                opt.optionId === winner?.optionId
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-black/40 border-white/10 text-slate-400'
              }`}
            >
              <div className="font-semibold text-[11px]">{opt.name}</div>
              <div className="text-xs font-extrabold text-white mt-0.5">{opt.normalizedScore} / 10</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Matrix Table */}
      <div className="bg-[#141417] border border-white/10 rounded-2xl shadow-xl overflow-x-auto">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
            03.2 / Side-by-Side Comparison Matrix
          </h2>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-white/5 rounded text-slate-400">
            WEIGHTED ALGORITHM
          </span>
        </div>

        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-black/40 border-b border-white/10 text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-5 w-1/3">Evaluation Metric</th>
              <th className="py-3.5 px-3 text-center w-20">Weight</th>
              {analysis.options.map((opt) => (
                <th key={opt.id} className="py-3.5 px-5 text-center">
                  <div className="font-bold text-slate-100">{opt.name}</div>
                  <div className="text-[9px] text-slate-500 font-normal">SCORE (1-10)</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs font-mono">
            {analysis.criteriaList.map((crit) => {
              const weightVal = weights[crit.id] ?? 1.0;
              return (
                <tr key={crit.id} className="hover:bg-white/[0.02] transition-colors">
                  {/* Criteria name */}
                  <td className="py-4 px-5">
                    <div className="font-semibold text-slate-200">{crit.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 font-sans">{crit.description}</div>
                  </td>

                  {/* Weight multiplier */}
                  <td className="py-4 px-3 text-center">
                    <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 font-bold text-xs border border-indigo-500/20">
                      {weightVal.toFixed(1)}x
                    </span>
                  </td>

                  {/* Ratings for each option */}
                  {analysis.options.map((opt) => {
                    const rating = getRating(opt.id, crit.id);
                    const isTopScore = rating.score >= 8;

                    return (
                      <td key={opt.id} className="py-4 px-5 text-center align-top">
                        <div className="flex flex-col items-center">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span
                              className={`text-base font-extrabold ${
                                isTopScore ? 'text-emerald-400' : rating.score <= 4 ? 'text-amber-400' : 'text-slate-200'
                              }`}
                            >
                              {rating.score}
                            </span>
                            <span className="text-slate-500 text-xs">/10</span>
                          </div>

                          {/* Progress bar */}
                          <div className="w-24 bg-black/40 h-1.5 rounded-full overflow-hidden mb-2 border border-white/10">
                            <div
                              className={`h-full rounded-full ${
                                isTopScore
                                  ? 'bg-emerald-400'
                                  : rating.score <= 4
                                  ? 'bg-amber-400'
                                  : 'bg-indigo-500'
                              }`}
                              style={{ width: `${(rating.score / 10) * 100}%` }}
                            />
                          </div>

                          <p className="text-[11px] text-slate-400 leading-tight max-w-[180px] italic font-sans">
                            "{rating.reason}"
                          </p>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>

          {/* Matrix Footer Totals */}
          <tfoot>
            <tr className="bg-black/60 border-t border-white/10 font-mono text-slate-100">
              <td className="py-4 px-5 text-xs font-bold uppercase tracking-wider">
                <span>Weighted Score Sum</span>
              </td>
              <td className="py-4 px-3 text-center text-xs text-slate-500">—</td>
              {optionTotals.map((opt) => {
                const isWinner = opt.optionId === winner?.optionId;
                return (
                  <td key={opt.optionId} className="py-4 px-5 text-center">
                    <div
                      className={`inline-flex flex-col items-center px-4 py-2 rounded-xl border ${
                        isWinner
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                          : 'bg-black/40 border-white/10 text-slate-300'
                      }`}
                    >
                      <div className="text-xl font-extrabold flex items-center gap-1">
                        {isWinner && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        <span>{opt.normalizedScore}</span>
                        <span className="text-xs font-normal text-slate-500">/ 10</span>
                      </div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 mt-0.5">
                        {isWinner ? 'BEST MATCH' : 'RUNNER UP'}
                      </span>
                    </div>
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
