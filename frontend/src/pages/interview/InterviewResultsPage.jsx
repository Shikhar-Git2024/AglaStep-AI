import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function InterviewResultsPage() {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-IN03 · RUBRIC REPORT</span>
            <h1 className="text-2xl font-black text-navy-800 mt-1">Mock Interview Performance Scorecard</h1>
            <p className="text-xs text-navy-800/60">Session #{id || '891'} · Amazon SDE-1 Rubric</p>
          </div>
          <Link
            to="/analytics"
            className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>View Analytics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-teal-brand">84%</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Overall Score</div>
          </div>
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-navy-800">82%</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Technical Depth</div>
          </div>
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-emerald-600">88%</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Communication Clarity</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
            <h3 className="text-xs font-black text-emerald-900 uppercase tracking-wider">Key Strengths Identified</h3>
            <ul className="text-xs text-emerald-800 space-y-1 list-disc pl-5">
              <li>Structured explanation of database read replicas and caching layers</li>
              <li>Clear articulation of system bottlenecks under concurrent traffic</li>
              <li>Strong alignment with Amazon Customer Obsession leadership principle</li>
            </ul>
          </div>

          <div className="p-5 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
            <h3 className="text-xs font-black text-amber-900 uppercase tracking-wider">Areas for Improvement</h3>
            <ul className="text-xs text-amber-800 space-y-1 list-disc pl-5">
              <li>Explicitly state time and space complexity during initial code walkthrough</li>
              <li>Provide concrete SLA/latency figures when describing past optimizations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
