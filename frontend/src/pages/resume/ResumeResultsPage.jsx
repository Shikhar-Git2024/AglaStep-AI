import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function ResumeResultsPage() {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-R02 · ATS RESULTS</span>
            <h1 className="text-2xl font-black text-navy-800 mt-1">Resume Intelligence Report</h1>
            <p className="text-xs text-navy-800/60">Analysis #{id || '84920'} · Target: Amazon SDE-1</p>
          </div>
          <Link
            to="/skill-gaps"
            className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>View Skill-Gap Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-teal-brand">78/100</div>
            <div className="text-[11px] font-bold text-navy-800 uppercase tracking-wider">ATS Score</div>
          </div>

          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-navy-800">14</div>
            <div className="text-[11px] font-bold text-navy-800 uppercase tracking-wider">Verified Skills</div>
          </div>

          <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 text-center space-y-1">
            <div className="text-3xl font-black text-amber-600">4</div>
            <div className="text-[11px] font-bold text-navy-800 uppercase tracking-wider">Missing Keywords</div>
          </div>
        </div>

        {/* Actionable Feedback */}
        <div className="p-5 bg-ivory-100 rounded-2xl border border-navy-800/10 space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-navy-800">Actionable Enhancements for Amazon SDE-1</h3>
          <ul className="text-xs text-navy-800/80 space-y-2 list-disc pl-5">
            <li>Quantify results: Convert bullet points to measurable metrics (e.g. <em>"improved API response time by 42%"</em>).</li>
            <li>Incorporate high-frequency cloud keywords: Redis, Kafka, Distributed Tracing, AWS DynamoDB.</li>
            <li>Highlight automated unit tests & CI/CD workflow experience.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
