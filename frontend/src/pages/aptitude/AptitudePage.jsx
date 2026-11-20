import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function AptitudePage() {
  const topics = [
    { title: 'Permutations & Probability', level: 'Hard', count: '18 Problems' },
    { title: 'Time, Speed & Distance', level: 'Medium', count: '24 Problems' },
    { title: 'Data Interpretation & Graphs', level: 'Medium', count: '15 Problems' },
    { title: 'Profit, Loss & Percentages', level: 'Easy-Medium', count: '22 Problems' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-AP01 · APTITUDE MASTERY</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Quantitative & Logical Aptitude</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Calibrated for Tier 1 & Tier 2 campus recruitment preliminary rounds.
          </p>
        </div>
        <div className="px-3.5 py-1.5 bg-teal-light border border-teal-brand/30 text-teal-brand rounded-full text-xs font-bold">
          Mastery: 74%
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topics.map((t, i) => (
          <div key={i} className="bg-white border border-navy-800/10 p-6 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ivory-300 text-navy-800">{t.level}</span>
              <h3 className="text-sm font-bold text-navy-800">{t.title}</h3>
              <p className="text-xs text-navy-800/60">{t.count}</p>
            </div>
            <button className="px-4 py-2 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all">
              Practice
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
