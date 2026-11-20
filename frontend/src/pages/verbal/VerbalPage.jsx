import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function VerbalPage() {
  const topics = [
    { title: 'Reading Comprehension Passages', level: 'Medium', count: '12 Passages' },
    { title: 'Sentence Correction & Grammar', level: 'Easy-Medium', count: '30 Questions' },
    { title: 'Para Jumbles & Critical Reasoning', level: 'Hard', count: '16 Questions' },
    { title: 'Vocabulary & Contextual Usage', level: 'Medium', count: '25 Questions' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-VB01 · VERBAL ABILITY</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Verbal Ability & Reading Comprehension</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Essential communication & aptitude evaluation for enterprise and product placement drives.
          </p>
        </div>
        <div className="px-3.5 py-1.5 bg-teal-light border border-teal-brand/30 text-teal-brand rounded-full text-xs font-bold">
          Mastery: 81%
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
            <button className="px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow-sm transition-all">
              Practice
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
