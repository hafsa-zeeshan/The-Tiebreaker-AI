import React, { useState } from 'react';
import { Sparkles, Plus, X, ArrowRight, Lightbulb, HelpCircle, Layers } from 'lucide-react';
import { PRESET_SCENARIOS } from '../data/presets';
import { PresetScenario } from '../types';

interface DecisionFormProps {
  onSubmit: (data: {
    title: string;
    options: string[];
    context: string;
    customCriteria: string[];
  }) => void;
  isLoading: boolean;
  onLoadPreset: (preset: PresetScenario) => void;
}

export const DecisionForm: React.FC<DecisionFormProps> = ({
  onSubmit,
  isLoading,
  onLoadPreset,
}) => {
  const [title, setTitle] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [context, setContext] = useState('');
  const [customCriteria, setCustomCriteria] = useState<string[]>([]);
  const [newCriterion, setNewCriterion] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const addOption = () => {
    if (options.length < 5) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleAddCriterion = () => {
    if (newCriterion.trim() && !customCriteria.includes(newCriterion.trim())) {
      setCustomCriteria([...customCriteria, newCriterion.trim()]);
      setNewCriterion('');
    }
  };

  const handleRemoveCriterion = (item: string) => {
    setCustomCriteria(customCriteria.filter((c) => c !== item));
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const filteredOptions = options.map((o) => o.trim()).filter((o) => o.length > 0);
    onSubmit({
      title: title.trim(),
      options: filteredOptions,
      context: context.trim(),
      customCriteria,
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      <div className="bg-[#141417] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 relative overflow-hidden">
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-8 font-mono">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 text-indigo-400 border border-white/10 text-[10px] font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            01 / DECISION MATRIX ENGINE
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
            Facing a tough choice? Let’s break the tie.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 font-sans">
            Enter your decision dilemma below. AI will construct an objective Pros & Cons matrix, side-by-side criteria scoring, SWOT analysis, and a definitive verdict.
          </p>
        </div>

        {/* Preset scenario pills */}
        <div className="mb-6 font-mono">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2.5">
            <span className="flex items-center gap-1.5 text-slate-300 uppercase tracking-wider text-[11px]">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> SAMPLE DECISIONS TO TEST IMMEDIATELY:
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRESET_SCENARIOS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onLoadPreset(preset)}
                className="flex items-start text-left gap-3 p-3 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all group"
              >
                <div className="p-2 rounded bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-200 group-hover:text-indigo-300 transition-colors truncate">
                    {preset.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans line-clamp-1 mt-0.5">
                    {preset.context}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <hr className="border-white/10 my-6" />

        {/* Form */}
        <form onSubmit={handleSubmitForm} className="space-y-6">
          {/* Title / Decision query */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-2 flex items-center justify-between">
              <span>What decision do you need help breaking? <span className="text-emerald-400">*</span></span>
              <span className="text-[10px] text-slate-500 font-normal">e.g. Job A vs Job B</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Should I accept Job Offer A ($140k remote) or Job Offer B ($165k hybrid)?"
              className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base font-sans transition-all"
            />
          </div>

          {/* Option Cards (Optional specification) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <span>Specific Options to Compare</span>
                <span className="text-[10px] font-normal text-slate-500 font-sans">(Optional - AI will identify options if empty)</span>
              </label>
              {options.length < 5 && (
                <button
                  type="button"
                  onClick={addOption}
                  className="text-xs font-mono font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" /> ADD OPTION
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
              {options.map((opt, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-indigo-400">
                      #{index + 1}
                    </span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`Option ${index + 1} (e.g. ${index === 0 ? 'Offer A: Remote $140k' : 'Offer B: Hybrid $165k'})`}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-sans"
                    />
                  </div>
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                      title="Remove option"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Toggle Advanced / Extra context */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs font-mono font-medium text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
              {showAdvanced ? 'HIDE PRIORITIES & EXTRA CONTEXT' : '+ ADD PERSONAL PRIORITIES & FOCUS CRITERIA'}
            </button>
          </div>

          {showAdvanced && (
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-4 font-mono">
              {/* Context textarea */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1">
                  Personal Priorities, Concerns or Constraints
                </label>
                <textarea
                  rows={2}
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g. I have a young kid and hate long commutes, but we want to save for a house down payment in 2 years..."
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
                />
              </div>

              {/* Custom criteria chips */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1">
                  Key Criteria to Score (e.g. Salary, Commute, Work-life balance)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCriterion}
                    onChange={(e) => setNewCriterion(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCriterion())}
                    placeholder="e.g. Work-Life Balance"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  <button
                    type="button"
                    onClick={handleAddCriterion}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold transition-colors"
                  >
                    ADD
                  </button>
                </div>
                {customCriteria.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {customCriteria.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-mono"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() => handleRemoveCriterion(item)}
                          className="hover:text-rose-400"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Submit button */}
          <div className="pt-2 font-mono">
            <button
              type="submit"
              disabled={isLoading || !title.trim()}
              className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg ${
                isLoading || !title.trim()
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/10'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20 active:scale-[0.99] border border-indigo-400'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>ANALYZING DECISION FACTORS & BUILDING MATRIX...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  <span>ANALYZE DECISION & BREAK THE TIE</span>
                  <ArrowRight className="w-4 h-4 ml-1 text-slate-200" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
