import React, { useState } from 'react';
import { RotateCcw, Clock, CheckCircle2 } from 'lucide-react';
import apiClient from '../../api/client';

export default function RevisionPage() {
  const [activeTab, setActiveTab] = useState('quiz'); // 'quiz' or 'mistakes'
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [mistakes, setMistakes] = useState([
    {
      id: 'err_101',
      title: "Deadlock Prevention: Banker's Algorithm Safe State",
      domain: 'Core CS (Operating Systems)',
      srs: '3 Days',
      due: 'Today'
    },
    {
      id: 'err_102',
      title: "Dijkstra's Algorithm with Negative Edge Weights",
      domain: 'DSA (Graphs)',
      srs: '1 Day',
      due: 'Today'
    }
  ]);

  const handleRetest = async (id) => {
    try {
      await apiClient.post(`/revision/retest/${id}`);
    } catch (e) {
      // Dev mode fallback
    }
    setMistakes(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-RV01 · SMART REVISION HUB</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Spaced Repetition & Error Ledger</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Re-testing missed questions using automated Spaced Repetition (SRS) prevents forgetting on placement day.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-ivory-300 p-1 rounded-xl border border-navy-800/10">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'quiz' ? 'bg-teal-brand text-white shadow-sm' : 'text-navy-800/70 hover:text-navy-800'
            }`}
          >
            10-Min Diagnostic Quiz
          </button>
          <button
            onClick={() => setActiveTab('mistakes')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'mistakes' ? 'bg-teal-brand text-white shadow-sm' : 'text-navy-800/70 hover:text-navy-800'
            }`}
          >
            Mistake Error Log ({mistakes.length} Due)
          </button>
        </div>
      </div>

      {activeTab === 'quiz' ? (
        <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">DIAGNOSTIC QUESTION 1 OF 5</span>
              <h3 className="text-base font-bold text-navy-800 mt-1">
                What is the average time complexity of searching in a B-Tree of order m?
              </h3>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-300 text-amber-800 text-xs font-mono font-bold rounded-full">
              <Clock className="w-3.5 h-3.5" />
              <span>09:42</span>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { id: 0, text: 'O(1)' },
              { id: 1, text: 'O(log_m n)' },
              { id: 2, text: 'O(n)' },
              { id: 3, text: 'O(m log n)' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setSelectedOpt(opt.id)}
                className={`w-full text-left p-4 rounded-xl border text-xs font-bold transition-all ${
                  selectedOpt === opt.id
                    ? 'border-teal-brand bg-teal-light text-navy-800'
                    : 'border-navy-800/15 bg-ivory-100 text-navy-800/80 hover:border-navy-800/30'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>

          {submitted && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl font-medium">
              ✓ Correct! A B-tree of order m with n keys has height O(log_m n). Binary search inside each node takes O(log m), resulting in overall search time O(log n).
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-navy-800/10">
            <button
              onClick={() => setSubmitted(true)}
              className="px-6 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              Submit Answer →
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {mistakes.length === 0 ? (
            <div className="p-12 text-center bg-white border border-navy-800/10 rounded-3xl space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="text-base font-bold text-navy-800">All Due Mistakes Cleared!</h3>
              <p className="text-xs text-navy-800/60">Your SRS ledger is up to date for today.</p>
            </div>
          ) : (
            mistakes.map(m => (
              <div key={m.id} className="p-5 bg-white border border-navy-800/10 rounded-2xl shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-navy-800">{m.title}</div>
                  <div className="text-xs text-navy-800/60 mt-0.5">{m.domain} · SRS Interval: {m.srs}</div>
                </div>
                <button
                  onClick={() => handleRetest(m.id)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-sm transition-all"
                >
                  Re-test Concept
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
