import React from 'react';

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white">Candidate Dashboard</h1>
        <p className="text-slate-400 mt-1">Track your personalized preparation progress and readiness score.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-sm font-semibold text-slate-400 uppercase">Readiness Score</h3>
          <p className="text-4xl font-extrabold text-indigo-400 mt-2">-- %</p>
        </div>
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-sm font-semibold text-slate-400 uppercase">Target Role</h3>
          <p className="text-xl font-bold text-white mt-2">Not Selected</p>
        </div>
        <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
          <h3 className="text-sm font-semibold text-slate-400 uppercase">Skill Gaps Identified</h3>
          <p className="text-xl font-bold text-amber-400 mt-2">Pending Resume Analysis</p>
        </div>
      </div>
    </div>
  );
}
