import React from 'react';
import { Scale, History, Sparkles, BookOpen, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onOpenHistory: () => void;
  onSelectPreset: () => void;
  onReset: () => void;
  historyCount: number;
  hasActiveDecision: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHistory,
  onSelectPreset,
  onReset,
  historyCount,
  hasActiveDecision,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-white/10 text-slate-100 px-4 sm:px-8 py-4 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <div 
          onClick={onReset}
          className="flex items-center gap-3 cursor-pointer group"
          title="Return to Home / New Decision"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#141417] border border-white/10 group-hover:border-indigo-500/50 transition-colors">
            <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)] group-hover:scale-125 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-indigo-400">
                DECISION ENGINE
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-light tracking-tight text-slate-300">
              The <span className="font-bold text-white">Tiebreaker</span>
            </h1>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {hasActiveDecision && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 hover:text-white bg-[#141417] hover:bg-slate-800 border border-white/10 transition-colors"
              title="Start a new decision analysis"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden md:inline uppercase">New Query</span>
            </button>
          )}

          <button
            onClick={onSelectPreset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-indigo-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 transition-colors"
            title="Try sample preset scenarios"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span className="uppercase">Presets</span>
          </button>

          <button
            onClick={onOpenHistory}
            className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-200 hover:text-white bg-[#141417] hover:bg-slate-800 border border-white/10 transition-colors"
          >
            <History className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline uppercase">Saved</span>
            {historyCount > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
