import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function RecommendationsPage() {
  const recommendations = [
    {
      id: 'rec_01',
      priority: 'High',
      title: 'Practice Dynamic Programming on Trees',
      description: 'Your assessment telemetry shows a 45% accuracy in DP problems. Amazon OAs heavily feature tree traversal memoization.',
      actionLabel: 'Solve Course Schedule',
      actionUrl: '/dsa/course-schedule',
      badgeClass: 'bg-red-100 text-red-800'
    },
    {
      id: 'rec_02',
      priority: 'High',
      title: 'Review Banker’s Algorithm Safe State',
      description: 'Due for SRS review today in your Smart Revision Hub to reinforce deadlock prevention concepts.',
      actionLabel: 'Clear Due Error Log',
      actionUrl: '/revision',
      badgeClass: 'bg-amber-100 text-amber-800'
    },
    {
      id: 'rec_03',
      priority: 'Medium',
      title: 'Simulate Live SDE-1 Technical Round',
      description: 'Practice articulating latency trade-offs and Redis cache invalidation with the AI Interviewer.',
      actionLabel: 'Start Mock Interview',
      actionUrl: '/interview',
      badgeClass: 'bg-teal-light text-teal-brand'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-RC01 · ACTIONABLE NEXT STEPS</span>
        <h1 className="text-2xl font-black text-navy-800 mt-1">Recommended Next Steps</h1>
        <p className="text-xs text-navy-800/60 mt-1">
          Dynamic AI recommendations prioritize your study time for maximum placement score impact.
        </p>
      </div>

      <div className="space-y-4">
        {recommendations.map(r => (
          <div key={r.id} className="bg-white border border-navy-800/10 p-6 rounded-3xl shadow-sm flex items-center justify-between gap-6">
            <div className="space-y-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.badgeClass}`}>
                {r.priority} Priority
              </span>
              <h3 className="text-sm font-bold text-navy-800">{r.title}</h3>
              <p className="text-xs text-navy-800/70 leading-relaxed">{r.description}</p>
            </div>
            <Link
              to={r.actionUrl}
              className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0"
            >
              <span>{r.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
