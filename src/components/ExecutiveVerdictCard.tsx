import React, { useState } from 'react';
import { Award, AlertTriangle, Sparkles, CheckCircle2, Copy, Check, Dices, ArrowRight } from 'lucide-react';
import { DecisionAnalysis } from '../types';

interface ExecutiveVerdictCardProps {
  analysis: DecisionAnalysis;
  onOpenCoinFlip: () => void;
  onJumpToMatrix: () => void;
}

export const ExecutiveVerdictCard: React.FC<ExecutiveVerdictCardProps> = ({
  analysis,
  onOpenCoinFlip,
  onJumpToMatrix,
}) => {
  const [copied, setCopied] = useState(false);
  const { executiveSummary, options } = analysis;

  const winnerOption = options.find((o) => o.id === executiveSummary.recommendedOptionId) || options[0];

  const handleCopyVerdict = () => {
    const summaryText = `THE TIEBREAKER VERDICT for: "${analysis.title}"\n\nRecommended: ${winnerOption?.name} (${executiveSummary.confidenceScore}% Confidence)\n\nVerdict: ${executiveSummary.verdictTitle}\n\nKey Deciding Factor: ${executiveSummary.keyTiebreakerFactor}\n\nBlind Spots:\n${executiveSummary.blindSpotsToConsider.map((b) => `- ${b}`).join('\n')}`;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-[#141417] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden mb-8">
      {/* Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
            01 / Executive Recommendation
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyVerdict}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            title="Copy Verdict to Clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={onOpenCoinFlip}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 transition-colors"
            title="Try Psychological Coin Flip"
          >
            <Dices className="w-3.5 h-3.5 text-indigo-400" />
            <span>Coin Flip</span>
          </button>
        </div>
      </div>

      {/* Main Indigo Highlight Bento Card */}
      <div className="bg-indigo-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden mb-6">
        <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
          <svg width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 8v4l3 3"></path>
          </svg>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/20">
          <div>
            <p className="text-[10px] uppercase font-mono font-bold tracking-[0.3em] opacity-80 mb-1">
              Top Recommended Path
            </p>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight italic flex items-center gap-2">
              <CheckCircle2 className="w-8 h-8 text-white shrink-0" />
              <span>{winnerOption?.name || 'Recommended Option'}</span>
            </h3>
          </div>

          {/* Confidence Score Pill */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 min-w-[170px]">
            <div className="flex items-center justify-between text-xs font-mono mb-1">
              <span className="opacity-90">Confidence</span>
              <span className="font-bold text-white">{executiveSummary.confidenceScore}%</span>
            </div>
            <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-1000"
                style={{ width: `${executiveSummary.confidenceScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Verdict Headline */}
        <p className="text-base sm:text-xl font-medium leading-relaxed opacity-95 mb-6">
          "{executiveSummary.verdictTitle}"
        </p>

        {/* Key Tiebreaker Factor */}
        <div className="p-4 rounded-xl bg-black/20 border border-white/10 text-xs sm:text-sm font-sans text-indigo-100">
          <div className="font-mono font-bold text-xs uppercase tracking-wider text-indigo-200 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Decisive Tiebreaker Factor:</span>
          </div>
          <p className="leading-relaxed opacity-90">{executiveSummary.keyTiebreakerFactor}</p>
        </div>
      </div>

      {/* Blind Spots & Warnings Bento Box */}
      {executiveSummary.blindSpotsToConsider && executiveSummary.blindSpotsToConsider.length > 0 && (
        <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/20 font-mono text-slate-200">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <AlertTriangle className="w-4 h-4" />
            <span>Critical Blind Spots to Review</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pl-1">
            {executiveSummary.blindSpotsToConsider.map((blindspot, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="text-amber-400 font-bold">•</span>
                <span className="font-sans leading-relaxed">{blindspot}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Footer CTA */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={onJumpToMatrix}
          className="text-xs font-mono font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 group transition-colors"
        >
          <span>EXPLORE WEIGHTED COMPARISON MATRIX</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
