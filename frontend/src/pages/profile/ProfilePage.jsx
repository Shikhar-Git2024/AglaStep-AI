import React from 'react';

export default function ProfilePage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Candidate Profile</h1>
      <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-400">Experience Level</label>
          <p className="text-lg text-white font-medium">Fresher / Entry Level</p>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-400">Identified Competency Domains</label>
          <div className="flex space-x-2 mt-2">
            <span className="px-3 py-1 bg-indigo-900/50 text-indigo-300 rounded border border-indigo-700 text-sm">Python</span>
            <span className="px-3 py-1 bg-indigo-900/50 text-indigo-300 rounded border border-indigo-700 text-sm">JavaScript</span>
          </div>
        </div>
      </div>
    </div>
  );
}
