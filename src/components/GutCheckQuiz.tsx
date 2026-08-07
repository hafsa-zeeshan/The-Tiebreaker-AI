import React, { useState } from 'react';
import { HeartHandshake, HelpCircle, Sparkles, RefreshCw } from 'lucide-react';
import { DecisionAnalysis } from '../types';

interface GutCheckQuizProps {
  analysis: DecisionAnalysis;
}

export const GutCheckQuiz: React.FC<GutCheckQuizProps> = ({ analysis }) => {
  const [answers, setAnswers] = useState<{ [qIndex: number]: 'A' | 'B' }>({});
  const { gutCheckQuestions, options } = analysis;

  const handleSelectAnswer = (qIdx: number, choice: 'A' | 'B') => {
    setAnswers((prev) => ({ ...prev, [qIdx]: choice }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  const totalQuestions = gutCheckQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === totalQuestions;

  // Calculate inclination towards Option 1 vs Option 2
  const countA = Object.values(answers).filter((v) => v === 'A').length;
  const countB = Object.values(answers).filter((v) => v === 'B').length;

  const optA = options[0]?.name || 'Option A';
  const optB = options[1]?.name || 'Option B';

  return (
    <div className="bg-[#141417] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 font-mono">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              05 / INTUITION DIAGNOSTIC
            </span>
            <h3 className="text-base font-bold text-white">Gut Check Quiz</h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Answer quick scenarios to check whether your emotional intuition matches data calculations.
            </p>
          </div>
        </div>

        {answeredCount > 0 && (
          <button
            onClick={handleResetQuiz}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium text-slate-400 hover:text-white bg-black/40 hover:bg-black/60 rounded-lg border border-white/10 transition-colors shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5 text-indigo-400" /> Reset Quiz
          </button>
        )}
      </div>

      {/* Questions list */}
      <div className="space-y-6">
        {gutCheckQuestions.map((q, idx) => {
          const selected = answers[idx];

          return (
            <div
              key={idx}
              className={`p-5 rounded-xl border transition-all ${
                selected
                  ? 'bg-black/40 border-indigo-500/50 shadow-md'
                  : 'bg-black/20 border-white/5'
              }`}
            >
              <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" /> QUESTION {idx + 1} OF {totalQuestions}
              </div>
              <h4 className="text-sm sm:text-base font-semibold text-slate-100 mb-4 font-sans">
                "{q.question}"
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
                {/* Choice A */}
                <button
                  onClick={() => handleSelectAnswer(idx, 'A')}
                  className={`p-3.5 rounded-xl text-left border transition-all flex items-start gap-3 ${
                    selected === 'A'
                      ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100 ring-1 ring-indigo-500/30'
                      : 'bg-[#141417] border-white/10 text-slate-300 hover:border-white/20 hover:bg-black/40'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                      selected === 'A'
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'border-white/20 text-slate-500'
                    }`}
                  >
                    A
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 mb-0.5">{optA}</div>
                    <div className="text-[11px] text-slate-400 font-sans">{q.optionAFeeling}</div>
                  </div>
                </button>

                {/* Choice B */}
                <button
                  onClick={() => handleSelectAnswer(idx, 'B')}
                  className={`p-3.5 rounded-xl text-left border transition-all flex items-start gap-3 ${
                    selected === 'B'
                      ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100 ring-1 ring-indigo-500/30'
                      : 'bg-[#141417] border-white/10 text-slate-300 hover:border-white/20 hover:bg-black/40'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                      selected === 'B'
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'border-white/20 text-slate-500'
                    }`}
                  >
                    B
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 mb-0.5">{optB}</div>
                    <div className="text-[11px] text-slate-400 font-sans">{q.optionBFeeling}</div>
                  </div>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Intuition Result Box */}
      {isComplete && (
        <div className="p-6 rounded-2xl bg-[#141417] border border-emerald-500/40 shadow-xl space-y-3 font-mono">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>INTUITION DIAGNOSTIC OUTCOME</span>
          </div>

          <h4 className="text-base font-extrabold text-white">
            {countA > countB
              ? `Gut Instinct Leans Toward: ${optA}`
              : countB > countA
              ? `Gut Instinct Leans Toward: ${optB}`
              : `Intuition Equally Divided Between ${optA} and ${optB}`}
          </h4>

          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {countA !== countB
              ? `Out of ${totalQuestions} diagnostic scenarios, ${
                  countA > countB ? countA : countB
                } aligned with ${countA > countB ? optA : optB}. When analytical criteria and gut feelings align, confidence in your decision is highest!`
              : `You are genuinely balanced between both paths. Consider adjusting criteria weights in the Comparison Matrix to break the final deadlock.`}
          </p>
        </div>
      )}
    </div>
  );
};
