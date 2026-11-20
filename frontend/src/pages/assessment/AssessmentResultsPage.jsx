import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function AssessmentResultsPage() {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-AS03 · SCORECARD</span>
            <h1 className="text-2xl font-black text-navy-800 mt-1">Assessment Performance Summary</h1>
            <p className="text-xs text-navy-800/60">Simulator #{id || 'oa_amazon_01'} · Amazon Hiring Bar</p>
          </div>
          <Link
            to="/revision"
            className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Open Revision Ledger</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-teal-brand">82%</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Score</div>
          </div>
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-navy-800">12/15</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Correct</div>
          </div>
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-navy-800">28m</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Time Spent</div>
          </div>
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-amber-600">3</div>
            <div className="text-[10px] font-bold text-navy-800 uppercase tracking-wider">Logged to SRS</div>
          </div>
        </div>

        <div className="p-5 bg-teal-light border border-teal-brand/20 rounded-2xl text-xs text-teal-brand font-medium">
          ✓ All 3 missed questions have been automatically dispatched to your <strong>Smart Revision Hub</strong> with a 1-day spaced review trigger.
        </div>
      </div>
    </div>
  );
}
