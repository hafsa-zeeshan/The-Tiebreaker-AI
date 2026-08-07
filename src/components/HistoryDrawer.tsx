import React from 'react';
import { X, History, Trash2, Download, ArrowRight, Clock, Award } from 'lucide-react';
import { DecisionAnalysis } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedDecisions: DecisionAnalysis[];
  onSelectDecision: (analysis: DecisionAnalysis) => void;
  onDeleteDecision: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  savedDecisions,
  onSelectDecision,
  onDeleteDecision,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(savedDecisions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `the_tiebreaker_decisions_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#141417] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto">
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 font-mono">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <History className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
                  06 / HISTORICAL ARCHIVE
                </span>
                <h3 className="text-base font-bold text-white">Decision Log</h3>
                <span className="text-[11px] text-slate-400">{savedDecisions.length} SAVED ANALYSES</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Decisions */}
          {savedDecisions.length === 0 ? (
            <div className="text-center py-12 px-4 text-slate-500 font-mono">
              <History className="w-12 h-12 mx-auto mb-3 opacity-30 text-indigo-400" />
              <p className="text-sm font-bold text-slate-400">NO SAVED DECISIONS YET</p>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Analyses you generate will automatically be saved here so you can review them anytime.
              </p>
            </div>
          ) : (
            <div className="space-y-3 font-mono">
              {savedDecisions.map((item) => {
                const winner = item.options.find((o) => o.id === item.executiveSummary.recommendedOptionId);
                const dateStr = new Date(item.timestamp).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-black/30 border border-white/5 hover:border-indigo-500/40 transition-all group relative"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1 uppercase">
                        <Clock className="w-3 h-3 text-indigo-400" /> {dateStr}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteDecision(item.id);
                        }}
                        className="text-slate-600 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete from history"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="text-xs font-bold text-slate-100 line-clamp-2 mb-2 group-hover:text-indigo-300 font-sans transition-colors">
                      {item.title}
                    </h4>

                    {winner && (
                      <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold mb-3">
                        <Award className="w-3.5 h-3.5" /> LEADER: {winner.name}
                      </div>
                    )}

                    <button
                      onClick={() => {
                        onSelectDecision(item);
                        onClose();
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-black/40 hover:bg-indigo-600 border border-white/10 hover:border-indigo-400 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>OPEN ANALYSIS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {savedDecisions.length > 0 && (
          <div className="pt-4 border-t border-white/10 space-y-2 mt-6 font-mono">
            <button
              onClick={handleExportJSON}
              className="w-full py-2.5 px-4 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4 text-emerald-400" /> EXPORT HISTORY (JSON)
            </button>

            <button
              onClick={onClearAll}
              className="w-full py-2 px-4 rounded-xl text-rose-400 hover:bg-rose-500/10 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> CLEAR ALL SAVED HISTORY
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
