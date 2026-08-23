import React from 'react';

export default function ResumeUploadPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white">Upload Your Resume</h1>
      <p className="text-slate-400">Our Resume Intelligence engine will extract your experience, skills, and projects to build your structured competency profile.</p>
      <div className="p-12 border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-lg text-center bg-slate-800/50 cursor-pointer">
        <p className="text-slate-300 font-medium">Click to select or drag and drop your PDF / Word resume file here</p>
        <p className="text-xs text-slate-500 mt-2">Maximum file size: 10MB</p>
      </div>
    </div>
  );
}
