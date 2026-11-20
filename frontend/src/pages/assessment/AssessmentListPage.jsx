import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckSquare, ArrowRight } from 'lucide-react';

export default function AssessmentListPage() {
  const tests = [
    {
      id: 'oa_amazon_01',
      title: 'Amazon Online Assessment (OA) Round 1 Simulator',
      duration: '60 Mins',
      questions: 15,
      tier: 'Product Tier 1',
      difficulty: 'Hard'
    },
    {
      id: 'oa_tcs_01',
      title: 'TCS Prime Advanced Coding & Aptitude Test',
      duration: '90 Mins',
      questions: 25,
      tier: 'Enterprise Tier 2',
      difficulty: 'Medium'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-AS01 · TIMED ASSESSMENTS</span>
        <h1 className="text-2xl font-black text-navy-800 mt-1">Company Online Assessment Simulators</h1>
        <p className="text-xs text-navy-800/60 mt-1">
          Strictly timed tests matching exact company patterns. Incorrect submissions automatically sync to your Smart Revision Hub.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tests.map(t => (
          <div key={t.id} className="bg-white border border-navy-800/10 p-6 rounded-3xl shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">{t.tier}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ivory-300 text-navy-800">{t.difficulty}</span>
              </div>
              <h3 className="text-base font-bold text-navy-800">{t.title}</h3>
              <div className="flex items-center gap-4 text-xs text-navy-800/60">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {t.duration}</span>
                <span className="flex items-center gap-1"><CheckSquare className="w-3.5 h-3.5" /> {t.questions} Questions</span>
              </div>
            </div>

            <Link
              to={`/assessment/timed/${t.id}`}
              className="w-full py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl text-center shadow-sm transition-all block"
            >
              Start Timed Test →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
