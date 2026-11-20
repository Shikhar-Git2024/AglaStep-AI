import React, { useState } from 'react';
import { BarChart3, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = useState('30d');

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-P01 · READINESS ANALYTICS</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Placement Readiness Trajectory</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Tracking longitudinal progress from Day 1 baseline to current hiring bar alignment.
          </p>
        </div>

        {/* Timeframe pill switcher */}
        <div className="flex bg-ivory-300 p-1 rounded-xl border border-navy-800/10">
          {['7d', '30d', 'all'].map(t => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                timeframe === t ? 'bg-teal-brand text-white shadow-sm' : 'text-navy-800/70 hover:text-navy-800'
              }`}
            >
              {t === '7d' ? 'Last 7 Days' : t === '30d' ? 'Last 30 Days' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Trajectory Card with SVG curve */}
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-navy-800/60">Estimated Placement Readiness</div>
            <div className="text-4xl font-black text-navy-800 mt-1 flex items-center gap-3">
              <span>68%</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+26% from Baseline (42%)</span>
              </span>
            </div>
          </div>
          <div className="text-right text-xs text-navy-800/60 font-semibold">
            Target Hiring Bar: <strong className="text-teal-brand font-bold text-sm">75%</strong>
          </div>
        </div>

        {/* SVG Curve */}
        <div className="h-48 w-full bg-ivory-100 rounded-2xl p-4 flex items-end justify-between border border-navy-800/10">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 120">
            {/* Target line */}
            <line x1="0" y1="30" x2="500" y2="30" stroke="#168C83" strokeWidth="2" strokeDasharray="4" opacity="0.4" />
            <text x="440" y="24" fill="#168C83" fontSize="10" fontWeight="bold">Amazon 75%</text>

            {/* Trajectory line */}
            <path
              d="M 20 100 Q 150 80, 250 60 T 480 38"
              fill="none"
              stroke="#168C83"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Dots */}
            <circle cx="20" cy="100" r="5" fill="#18324B" />
            <circle cx="250" cy="60" r="5" fill="#18324B" />
            <circle cx="480" cy="38" r="6" fill="#168C83" />
          </svg>
        </div>
      </div>

      {/* Domain breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-navy-800/10 rounded-2xl shadow-sm space-y-1">
          <div className="text-xs font-bold text-navy-800/60">DSA Mastery</div>
          <div className="text-2xl font-black text-navy-800">72%</div>
          <div className="text-[10px] text-teal-brand font-bold">24 Solved</div>
        </div>
        <div className="p-5 bg-white border border-navy-800/10 rounded-2xl shadow-sm space-y-1">
          <div className="text-xs font-bold text-navy-800/60">Core CS</div>
          <div className="text-2xl font-black text-navy-800">65%</div>
          <div className="text-[10px] text-teal-brand font-bold">OS, DBMS, Networks</div>
        </div>
        <div className="p-5 bg-white border border-navy-800/10 rounded-2xl shadow-sm space-y-1">
          <div className="text-xs font-bold text-navy-800/60">Aptitude & Verbal</div>
          <div className="text-2xl font-black text-navy-800">78%</div>
          <div className="text-[10px] text-teal-brand font-bold">Avg across tests</div>
        </div>
        <div className="p-5 bg-white border border-navy-800/10 rounded-2xl shadow-sm space-y-1">
          <div className="text-xs font-bold text-navy-800/60">Mastered Mistakes</div>
          <div className="text-2xl font-black text-emerald-600">18</div>
          <div className="text-[10px] text-emerald-700 font-bold">Cleared via SRS</div>
        </div>
      </div>
    </div>
  );
}
