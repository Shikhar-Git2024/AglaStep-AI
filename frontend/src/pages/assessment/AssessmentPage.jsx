import React from 'react';

export default function AssessmentPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Skill Assessment Engine</h1>
      <p className="text-slate-400">Complete domain-specific practice assessments to validate your proficiency.</p>
      <div className="p-6 bg-slate-800 rounded-lg border border-slate-700 text-center py-12">
        <p className="text-slate-300">Select a target role to launch an assessment tailored to your competency gaps.</p>
        <button type="button" className="mt-4 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold text-white">
          Start New Assessment
        </button>
      </div>
    </div>
  );
}
