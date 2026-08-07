import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Plus, Trash2, Filter, Layers } from 'lucide-react';
import { DecisionAnalysis, DecisionOption, ProConItem } from '../types';

interface ProsConsViewProps {
  analysis: DecisionAnalysis;
  onUpdateAnalysis: (updated: DecisionAnalysis) => void;
}

export const ProsConsView: React.FC<ProsConsViewProps> = ({
  analysis,
  onUpdateAnalysis,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [newItemTexts, setNewItemTexts] = useState<{ [optionId: string]: string }>({});
  const [newItemTypes, setNewItemTypes] = useState<{ [optionId: string]: 'pro' | 'con' }>({});
  const [newItemWeights, setNewItemWeights] = useState<{ [optionId: string]: number }>({});

  // Collect all unique categories across options
  const allCategories = Array.from(
    new Set(
      analysis.options.flatMap((opt) => [
        ...opt.pros.map((p) => p.category),
        ...opt.cons.map((c) => c.category),
      ])
    )
  ).filter(Boolean);

  const calculateNetScore = (opt: DecisionOption) => {
    const proSum = opt.pros.reduce((acc, p) => acc + Math.abs(p.weight), 0);
    const conSum = opt.cons.reduce((acc, c) => acc + Math.abs(c.weight), 0);
    return proSum - conSum;
  };

  const calculateRatio = (opt: DecisionOption) => {
    const proSum = opt.pros.reduce((acc, p) => acc + Math.abs(p.weight), 0);
    const conSum = opt.cons.reduce((acc, c) => acc + Math.abs(c.weight), 0);
    const total = proSum + conSum || 1;
    const proPercent = Math.round((proSum / total) * 100);
    const conPercent = 100 - proPercent;
    return { proPercent, conPercent, proSum, conSum };
  };

  const handleAddItem = (optionId: string) => {
    const text = newItemTexts[optionId]?.trim();
    if (!text) return;

    const type = newItemTypes[optionId] || 'pro';
    const weightVal = newItemWeights[optionId] || (type === 'pro' ? 3 : -3);

    const updatedOptions = analysis.options.map((opt) => {
      if (opt.id !== optionId) return opt;

      const newItem: ProConItem = {
        text,
        weight: type === 'pro' ? Math.abs(weightVal) : -Math.abs(weightVal),
        category: 'Custom',
      };

      return {
        ...opt,
        pros: type === 'pro' ? [...opt.pros, newItem] : opt.pros,
        cons: type === 'con' ? [...opt.cons, newItem] : opt.cons,
      };
    });

    onUpdateAnalysis({
      ...analysis,
      options: updatedOptions,
    });

    // Reset input for option
    setNewItemTexts({ ...newItemTexts, [optionId]: '' });
  };

  const handleDeleteItem = (optionId: string, itemText: string, type: 'pro' | 'con') => {
    const updatedOptions = analysis.options.map((opt) => {
      if (opt.id !== optionId) return opt;
      return {
        ...opt,
        pros: type === 'pro' ? opt.pros.filter((p) => p.text !== itemText) : opt.pros,
        cons: type === 'con' ? opt.cons.filter((c) => c.text !== itemText) : opt.cons,
      };
    });

    onUpdateAnalysis({
      ...analysis,
      options: updatedOptions,
    });
  };

  return (
    <div className="space-y-6">
      {/* Category Filter Bar */}
      {allCategories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none font-mono text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Category Filter:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg font-medium shrink-0 transition-colors border ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
            }`}
          >
            All Categories
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg font-medium shrink-0 transition-colors border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Bento Options Grid */}
      <div className={`grid grid-cols-1 ${analysis.options.length >= 2 ? 'lg:grid-cols-2' : ''} gap-6`}>
        {analysis.options.map((option, optionIdx) => {
          const netScore = calculateNetScore(option);
          const { proPercent, conPercent } = calculateRatio(option);

          const filteredPros = selectedCategory === 'all'
            ? option.pros
            : option.pros.filter((p) => p.category === selectedCategory);

          const filteredCons = selectedCategory === 'all'
            ? option.cons
            : option.cons.filter((c) => c.category === selectedCategory);

          return (
            <div
              key={option.id}
              className="bg-[#141417] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
                      02.{optionIdx + 1} / OPTION ANALYSIS
                    </span>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Layers className="w-5 h-5 text-indigo-400" />
                      {option.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{option.summary}</p>
                  </div>

                  {/* Net weighted score badge */}
                  <div className="shrink-0 text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-xs font-mono font-bold border ${
                        netScore > 0
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : netScore < 0
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          : 'bg-slate-800 text-slate-300 border-white/10'
                      }`}
                    >
                      {netScore > 0 ? `+${netScore}` : netScore} PTS
                    </span>
                    <div className="text-[10px] font-mono text-slate-500 mt-0.5">NET WEIGHTED</div>
                  </div>
                </div>

                {/* Ratio Bar */}
                <div className="mb-6 p-3 rounded-xl bg-black/40 border border-white/5 font-mono">
                  <div className="flex justify-between items-center text-[11px] font-bold mb-1.5">
                    <span className="text-indigo-400">PROS ({proPercent}%)</span>
                    <span className="text-rose-400">CONS ({conPercent}%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full flex overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${proPercent}%` }} />
                    <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: `${conPercent}%` }} />
                  </div>
                </div>

                {/* Pros Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 mb-3">
                    <ThumbsUp className="w-4 h-4 text-emerald-400" />
                    <span>Pros ({filteredPros.length})</span>
                  </div>
                  {filteredPros.length === 0 ? (
                    <div className="text-xs font-mono text-slate-500 italic p-3 rounded-xl bg-black/20 border border-white/5">
                      No pros match category filter.
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {filteredPros.map((pro, idx) => (
                        <li
                          key={idx}
                          className="flex items-start justify-between gap-2 p-3 rounded-xl bg-black/30 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors group"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="shrink-0 text-emerald-400 font-bold mt-0.5">•</span>
                            <div>
                              <span className="text-xs sm:text-sm text-slate-200 block leading-snug">
                                {pro.text}
                              </span>
                              <span className="inline-block mt-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                {pro.category}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-400">
                              +{Math.abs(pro.weight)}
                            </span>
                            <button
                              onClick={() => handleDeleteItem(option.id, pro.text, 'pro')}
                              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition-opacity p-1"
                              title="Delete pro"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Cons Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-rose-400 mb-3">
                    <ThumbsDown className="w-4 h-4 text-rose-400" />
                    <span>Cons ({filteredCons.length})</span>
                  </div>
                  {filteredCons.length === 0 ? (
                    <div className="text-xs font-mono text-slate-500 italic p-3 rounded-xl bg-black/20 border border-white/5">
                      No cons match category filter.
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {filteredCons.map((con, idx) => (
                        <li
                          key={idx}
                          className="flex items-start justify-between gap-2 p-3 rounded-xl bg-black/30 border border-rose-500/20 hover:border-rose-500/40 transition-colors group"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="shrink-0 text-rose-400 font-bold mt-0.5">•</span>
                            <div>
                              <span className="text-xs sm:text-sm text-slate-200 block leading-snug">
                                {con.text}
                              </span>
                              <span className="inline-block mt-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                                {con.category}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-400">
                              -{Math.abs(con.weight)}
                            </span>
                            <button
                              onClick={() => handleDeleteItem(option.id, con.text, 'con')}
                              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition-opacity p-1"
                              title="Delete con"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Add Custom Factor Box */}
              <div className="p-3 rounded-xl bg-black/40 border border-white/10 mt-4">
                <div className="flex items-center gap-2 mb-2 font-mono">
                  <select
                    value={newItemTypes[option.id] || 'pro'}
                    onChange={(e) =>
                      setNewItemTypes({ ...newItemTypes, [option.id]: e.target.value as 'pro' | 'con' })
                    }
                    className="bg-[#141417] border border-white/10 text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="pro">+ Pro</option>
                    <option value="con">- Con</option>
                  </select>

                  <select
                    value={newItemWeights[option.id] || (newItemTypes[option.id] === 'con' ? -3 : 3)}
                    onChange={(e) =>
                      setNewItemWeights({ ...newItemWeights, [option.id]: parseInt(e.target.value) })
                    }
                    className="bg-[#141417] border border-white/10 text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500"
                  >
                    <option value={1}>Impact 1 (Low)</option>
                    <option value={2}>Impact 2</option>
                    <option value={3}>Impact 3 (Medium)</option>
                    <option value={4}>Impact 4</option>
                    <option value={5}>Impact 5 (High)</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newItemTexts[option.id] || ''}
                    onChange={(e) => setNewItemTexts({ ...newItemTexts, [option.id]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddItem(option.id))}
                    placeholder="Add factor..."
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#141417] border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  <button
                    onClick={() => handleAddItem(option.id)}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-mono font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
