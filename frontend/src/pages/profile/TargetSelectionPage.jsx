import React from 'react';

export default function TargetSelectionPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Target Company & Role Selection</h1>
      <p className="text-slate-400">Select your target company and role so AglaStep AI can customize your preparation roadmap.</p>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Target Company</label>
          <input type="text" placeholder="e.g. Google, Amazon, Enterprise Corp" className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Target Role</label>
          <input type="text" placeholder="e.g. Software Engineer, Backend Developer" className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </div>
        <button type="button" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold text-white">
          Save Target Preferences
        </button>
      </form>
    </div>
  );
}
