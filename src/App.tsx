/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DecisionForm } from './components/DecisionForm';
import { ExecutiveVerdictCard } from './components/ExecutiveVerdictCard';
import { ProsConsView } from './components/ProsConsView';
import { ComparisonMatrixView } from './components/ComparisonMatrixView';
import { SwotView } from './components/SwotView';
import { GutCheckQuiz } from './components/GutCheckQuiz';
import { CoinFlipModal } from './components/CoinFlipModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SAMPLE_PREBUILT_ANALYSIS, PRESET_SCENARIOS } from './data/presets';
import { DecisionAnalysis, ViewTab, PresetScenario } from './types';
import { Award, ThumbsUp, Table, Compass, HeartHandshake, RotateCcw, AlertCircle, Sparkles } from 'lucide-react';

const STORAGE_KEY = 'the_tiebreaker_saved_history_v1';

export default function App() {
  const [activeAnalysis, setActiveAnalysis] = useState<DecisionAnalysis | null>(null);
  const [history, setHistory] = useState<DecisionAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ViewTab>('summary');

  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isCoinFlipOpen, setIsCoinFlipOpen] = useState<boolean>(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to load history from localStorage', e);
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (newAnalysis: DecisionAnalysis) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== newAnalysis.id);
      const updated = [newAnalysis, ...filtered];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save to localStorage', e);
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed to clear localStorage', e);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to update localStorage', e);
      }
      return updated;
    });
  };

  // Submit form and generate analysis via backend Gemini API
  const handleAnalyzeDecision = async (formData: {
    title: string;
    options: string[];
    context: string;
    customCriteria: string[];
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-decision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || errJson.details || `Server error: ${response.status}`);
      }

      const result: DecisionAnalysis = await response.json();
      result.id = `decision-${Date.now()}`;
      result.timestamp = Date.now();

      setActiveAnalysis(result);
      saveToHistory(result);
      setActiveTab('summary');
    } catch (err: any) {
      console.error('Failed to analyze decision:', err);
      setError(
        err.message || 'Failed to generate analysis. Please check your network or try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Load Preset Scenario
  const handleLoadPreset = (preset: PresetScenario) => {
    if (preset.prebuiltAnalysis) {
      setActiveAnalysis(preset.prebuiltAnalysis);
      saveToHistory(preset.prebuiltAnalysis);
      setActiveTab('summary');
      return;
    }

    // Trigger API call with preset params
    handleAnalyzeDecision({
      title: preset.title,
      options: preset.options,
      context: preset.context,
      customCriteria: preset.customCriteria,
    });
  };

  // Reset to form
  const handleReset = () => {
    setActiveAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        onOpenHistory={() => setIsHistoryOpen(true)}
        onSelectPreset={() => handleLoadPreset(PRESET_SCENARIOS[0])}
        onReset={handleReset}
        historyCount={history.length}
        hasActiveDecision={!!activeAnalysis}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-sm flex items-start gap-3 shadow-lg font-mono">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-bold block uppercase tracking-wider text-xs">ANALYSIS ERROR</span>
              <span className="font-sans text-xs">{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-rose-400 hover:text-white font-bold text-xs"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* View 1: Decision Input Form (When no active analysis) */}
        {!activeAnalysis && (
          <div>
            <DecisionForm
              onSubmit={handleAnalyzeDecision}
              isLoading={isLoading}
              onLoadPreset={handleLoadPreset}
            />

            {/* Quick Demo Prebuilt Button */}
            <div className="text-center mt-4 font-mono">
              <button
                onClick={() => {
                  setActiveAnalysis(SAMPLE_PREBUILT_ANALYSIS as DecisionAnalysis);
                  setActiveTab('summary');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-indigo-300 hover:text-white bg-black/40 hover:bg-black/60 border border-white/10 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>LOAD PREBUILT SAMPLE ANALYSIS ("Remote Job vs Hybrid Offer")</span>
              </button>
            </div>
          </div>
        )}

        {/* View 2: Active Decision Dashboard */}
        {activeAnalysis && (
          <div className="space-y-6">
            {/* Top Title & Overview Header */}
            <div className="bg-[#141417] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 block mb-1">
                  02 / ACTIVE DECISION RECORD
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight font-sans">
                  {activeAnalysis.title}
                </h2>
                {activeAnalysis.userContext && (
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 font-sans">
                    Context: {activeAnalysis.userContext}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white bg-black/40 hover:bg-black/60 border border-white/10 transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
                  <span>NEW DECISION</span>
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 overflow-x-auto scrollbar-none font-mono">
              <button
                onClick={() => setActiveTab('summary')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeTab === 'summary'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
                }`}
              >
                <Award className="w-4 h-4 text-emerald-400" />
                <span>VERDICT & OVERVIEW</span>
              </button>

              <button
                onClick={() => setActiveTab('proscons')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeTab === 'proscons'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
                }`}
              >
                <ThumbsUp className="w-4 h-4 text-indigo-400" />
                <span>PROS & CONS</span>
              </button>

              <button
                onClick={() => setActiveTab('matrix')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeTab === 'matrix'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
                }`}
              >
                <Table className="w-4 h-4 text-amber-400" />
                <span>MATRIX SCORING</span>
              </button>

              <button
                onClick={() => setActiveTab('swot')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeTab === 'swot'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
                }`}
              >
                <Compass className="w-4 h-4 text-blue-400" />
                <span>SWOT FRAMEWORK</span>
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeTab === 'quiz'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-[#141417] text-slate-400 hover:text-slate-200 border-white/10'
                }`}
              >
                <HeartHandshake className="w-4 h-4 text-rose-400" />
                <span>GUT CHECK QUIZ</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div>
              {activeTab === 'summary' && (
                <ExecutiveVerdictCard
                  analysis={activeAnalysis}
                  onOpenCoinFlip={() => setIsCoinFlipOpen(true)}
                  onJumpToMatrix={() => setActiveTab('matrix')}
                />
              )}

              {activeTab === 'proscons' && (
                <ProsConsView
                  analysis={activeAnalysis}
                  onUpdateAnalysis={(updated) => {
                    setActiveAnalysis(updated);
                    saveToHistory(updated);
                  }}
                />
              )}

              {activeTab === 'matrix' && (
                <ComparisonMatrixView analysis={activeAnalysis} />
              )}

              {activeTab === 'swot' && (
                <SwotView analysis={activeAnalysis} />
              )}

              {activeTab === 'quiz' && (
                <GutCheckQuiz analysis={activeAnalysis} />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0B] py-6 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>THE TIEBREAKER — BENTO GRID DECISION ARCHITECTURE</span>
          <span className="text-slate-600">POWERED BY GEMINI 2.5 FLASH</span>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        savedDecisions={history}
        onSelectDecision={(item) => {
          setActiveAnalysis(item);
          setActiveTab('summary');
        }}
        onDeleteDecision={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />

      {isCoinFlipOpen && activeAnalysis && (
        <CoinFlipModal
          options={activeAnalysis.options}
          onClose={() => setIsCoinFlipOpen(false)}
        />
      )}
    </div>
  );
}
