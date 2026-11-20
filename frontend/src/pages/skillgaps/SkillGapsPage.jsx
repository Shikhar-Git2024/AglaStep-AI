import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Target, ArrowRight } from 'lucide-react';

export default function SkillGapsPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-S01 · SKILL GAP MATRIX</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Placement Competency Matrix</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Comparing verified abilities against {user?.targetCompany || 'Amazon'} {user?.targetRole || 'SDE-1'} benchmark standards.
          </p>
        </div>
        <Link
          to="/roadmap"
          className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
        >
          <span>Open Roadmap</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Domains */}
        <div className="bg-white border border-navy-800/10 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-navy-800 uppercase tracking-wider border-b border-navy-800/10 pb-3">
            Technical Competencies
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-navy-800 mb-1">
                <span>Data Structures & Algorithms</span>
                <span className="text-teal-brand">72% / Target 85%</span>
              </div>
              <div className="w-full bg-ivory-300 rounded-full h-2">
                <div className="bg-teal-brand h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-navy-800 mb-1">
                <span>Operating Systems & Concurrency</span>
                <span className="text-teal-brand">65% / Target 70%</span>
              </div>
              <div className="w-full bg-ivory-300 rounded-full h-2">
                <div className="bg-teal-brand h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-navy-800 mb-1">
                <span>Database Management Systems (DBMS)</span>
                <span className="text-teal-brand">78% / Target 75%</span>
              </div>
              <div className="w-full bg-ivory-300 rounded-full h-2">
                <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-navy-800 mb-1">
                <span>High-Level System Design</span>
                <span className="text-amber-600">45% / Target 70%</span>
              </div>
              <div className="w-full bg-ivory-300 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Priority Gaps */}
        <div className="bg-white border border-navy-800/10 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-black text-navy-800 uppercase tracking-wider border-b border-navy-800/10 pb-3">
            Critical Actionable Gaps
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-navy-800">Dynamic Programming (DP on Trees)</div>
                <div className="text-[11px] text-red-700">Crucial for Amazon Online Assessment Round 1</div>
              </div>
              <Link to="/dsa" className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-sm">
                Practice
              </Link>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-navy-800">Cache Invalidation Strategies</div>
                <div className="text-[11px] text-amber-800">Frequent Amazon SDE-1 Technical Round question</div>
              </div>
              <Link to="/revision" className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow-sm">
                Revise
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
