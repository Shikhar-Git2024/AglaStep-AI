import React from 'react';

export default function PreparationDashboardPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Personalized Preparation Roadmap</h1>
      <p className="text-slate-400">Dynamically recommended learning and practice milestones based on your skill gaps.</p>
      <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-indigo-300">Recommended Next Steps</h3>
        <ul className="mt-4 space-y-3 text-slate-300">
          <li className="p-3 bg-slate-900 rounded border border-slate-700 flex justify-between items-center">
            <span>Practice DBMS Indexing & Query Optimization</span>
            <span className="px-2.5 py-1 text-xs bg-amber-900/50 text-amber-300 border border-amber-700 rounded">High Priority</span>
          </li>
          <li className="p-3 bg-slate-900 rounded border border-slate-700 flex justify-between items-center">
            <span>Review Operating System Process Scheduling</span>
            <span className="px-2.5 py-1 text-xs bg-blue-900/50 text-blue-300 border border-blue-700 rounded">Medium Priority</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
