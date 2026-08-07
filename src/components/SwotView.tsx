import React, { useState } from 'react';
import { Shield, ShieldAlert, Compass, AlertOctagon, Layers } from 'lucide-react';
import { DecisionAnalysis } from '../types';

interface SwotViewProps {
  analysis: DecisionAnalysis;
}

export const SwotView: React.FC<SwotViewProps> = ({ analysis }) => {
  const [activeOptionId, setActiveOptionId] = useState<string>(
    analysis.options[0]?.id || ''
  );

  const activeOption = analysis.options.find((o) => o.id === activeOptionId) || analysis.options[0];
  const activeSwot = analysis.swotAnalysis.find((s) => s.optionId === activeOptionId) || {
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  };

  return (
    <div className="space-y-6">
      {/* Option Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto font-mono">
        <span className="text-xs font-semibold text-slate-400 shrink-0 mr-2 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-indigo-400" /> SELECT OPTION:
        </span>
        {analysis.options.map((opt) => {
          const isActive = opt.id === activeOptionId;
          return (
            <button
              key={opt.id}
              onClick={() => setActiveOptionId(opt.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                  : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
              }`}
            >
              {opt.name}
            </button>
          );
        })}
      </div>

      {/* Main Bento Container */}
      <div className="bg-[#141417] border border-white/5 rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/5 font-mono">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              04 / SWOT Framework Matrix
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-sans">{activeOption?.summary}</p>
          </div>
          <div className="px-2.5 py-1 bg-white/5 rounded text-[10px] font-mono text-indigo-300 border border-white/10 shrink-0">
            STRATEGIC FRAMEWORK
          </div>
        </div>

        {/* 4 Quadrants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
          {/* Strengths */}
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 flex flex-col">
            <p className="text-emerald-400 text-xs font-bold mb-3 underline underline-offset-4 flex items-center gap-1.5">
              <Shield className="w-4 h-4" /> STRENGTHS
            </p>
            <ul className="text-xs space-y-2 text-slate-300">
              {activeSwot.strengths.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span className="font-sans leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex flex-col">
            <p className="text-amber-400 text-xs font-bold mb-3 underline underline-offset-4 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" /> WEAKNESSES
            </p>
            <ul className="text-xs space-y-2 text-slate-300">
              {activeSwot.weaknesses.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span className="font-sans leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex flex-col">
            <p className="text-blue-400 text-xs font-bold mb-3 underline underline-offset-4 flex items-center gap-1.5">
              <Compass className="w-4 h-4" /> OPPORTUNITIES
            </p>
            <ul className="text-xs space-y-2 text-slate-300">
              {activeSwot.opportunities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-400 font-bold">•</span>
                  <span className="font-sans leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="bg-rose-500/5 border border-rose-500/20 rounded-xl p-4 flex flex-col">
            <p className="text-rose-400 text-xs font-bold mb-3 underline underline-offset-4 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4" /> THREATS
            </p>
            <ul className="text-xs space-y-2 text-slate-300">
              {activeSwot.threats.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span className="font-sans leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
