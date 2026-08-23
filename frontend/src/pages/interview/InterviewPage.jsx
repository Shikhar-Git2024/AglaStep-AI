import React from 'react';

export default function InterviewPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Adaptive Mock Interview Session</h1>
      <p className="text-slate-400">Simulate real-world candidate interviews with AI-evaluated responses.</p>
      <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 text-center py-12">
        <p className="text-slate-300">Ready to begin your mock interview session for your target company and role?</p>
        <button type="button" className="mt-4 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold text-white">
          Launch Mock Interview
        </button>
      </div>
    </div>
  );
}
