import React, { useState } from 'react';
import { X, Dices, RotateCcw, Sparkles } from 'lucide-react';
import { DecisionOption } from '../types';

interface CoinFlipModalProps {
  options: DecisionOption[];
  onClose: () => void;
}

export const CoinFlipModal: React.FC<CoinFlipModalProps> = ({ options, onClose }) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [resultOption, setResultOption] = useState<DecisionOption | null>(null);
  const [userReaction, setUserReaction] = useState<'happy' | 'disappointed' | null>(null);

  const opt1 = options[0] || { name: 'Option A' };
  const opt2 = options[1] || { name: 'Option B' };

  const handleFlip = () => {
    setIsFlipping(true);
    setResultOption(null);
    setUserReaction(null);

    setTimeout(() => {
      const winner = Math.random() < 0.5 ? opt1 : opt2;
      setResultOption(winner);
      setIsFlipping(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 font-mono">
      <div className="bg-[#141417] border border-white/10 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 text-indigo-400 border border-white/10 text-[10px] font-bold uppercase tracking-widest mb-3">
          <Dices className="w-3.5 h-3.5" />
          PSYCHOLOGICAL COIN FLIP
        </div>

        <h3 className="text-xl font-extrabold text-white font-sans">Let Fate (and Your Gut) Decide</h3>

        <p className="text-xs text-slate-400 mt-1.5 font-sans leading-relaxed">
          When flipping a coin for a tough choice, the goal isn't just random chance—it's noticing <strong className="text-indigo-300">how you feel</strong> while it's in the air or when it lands.
        </p>

        {/* Coin Stage */}
        <div className="my-8 flex flex-col items-center justify-center min-h-[160px]">
          <div
            className={`w-28 h-28 rounded-full bg-indigo-600 p-1 shadow-2xl shadow-indigo-500/20 flex items-center justify-center transition-transform duration-700 ${
              isFlipping ? 'animate-spin scale-110' : ''
            }`}
          >
            <div className="w-full h-full bg-[#141417] rounded-full flex flex-col items-center justify-center p-3 text-center border-2 border-indigo-400/20">
              {isFlipping ? (
                <div className="text-xs font-bold text-indigo-300 animate-pulse">FLIPPING...</div>
              ) : resultOption ? (
                <div>
                  <div className="text-[9px] uppercase font-bold text-emerald-400">LAND RESULT</div>
                  <div className="text-xs font-bold text-white line-clamp-2 mt-0.5 font-sans">
                    {resultOption.name}
                  </div>
                </div>
              ) : (
                <div>
                  <Sparkles className="w-6 h-6 text-amber-400 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-slate-400 uppercase">READY</div>
                </div>
              )}
            </div>
          </div>

          {!resultOption && !isFlipping && (
            <p className="text-[11px] font-semibold text-amber-400/90 mt-4 italic font-sans">
              "Pay close attention to which result you hope it lands on while it spins!"
            </p>
          )}
        </div>

        {/* Actions / Reactions */}
        {!resultOption && (
          <button
            onClick={handleFlip}
            disabled={isFlipping}
            className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 border border-indigo-400 transition-all flex items-center justify-center gap-2"
          >
            <Dices className="w-4 h-4" />
            <span>FLIP THE COIN</span>
          </button>
        )}

        {resultOption && (
          <div className="space-y-4 font-mono">
            <p className="text-xs font-bold text-slate-200 font-sans">
              How did you feel when it landed on <span className="text-emerald-400">{resultOption.name}</span>?
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setUserReaction('happy')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                  userReaction === 'happy'
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300'
                    : 'bg-black/40 border-white/10 text-slate-300 hover:border-emerald-500/50'
                }`}
              >
                😊 Relieved / Happy
                <span className="block text-[10px] font-normal text-slate-400 mt-0.5 font-sans">
                  Your gut confirms this is your true choice!
                </span>
              </button>

              <button
                onClick={() => setUserReaction('disappointed')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                  userReaction === 'disappointed'
                    ? 'bg-rose-500/10 border-rose-500 text-rose-300'
                    : 'bg-black/40 border-white/10 text-slate-300 hover:border-rose-500/50'
                }`}
              >
                😔 Disappointed
                <span className="block text-[10px] font-normal text-slate-400 mt-0.5 font-sans">
                  Your gut secretly wanted the OTHER option!
                </span>
              </button>
            </div>

            <div className="pt-2 flex justify-center gap-2">
              <button
                onClick={handleFlip}
                className="px-4 py-2 text-xs font-bold text-slate-300 hover:text-white bg-black/40 border border-white/10 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-indigo-400" /> FLIP AGAIN
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
