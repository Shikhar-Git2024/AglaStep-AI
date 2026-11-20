import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, CheckCircle2 } from 'lucide-react';
import apiClient from '../../api/client';

export default function ResumeUploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleSimulate = async () => {
    setAnalyzing(true);
    try {
      await apiClient.post('/resume/upload');
    } catch (e) {
      // Dev fallback
    }
    setTimeout(() => {
      setAnalyzing(false);
      navigate('/resume/results/84920');
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-R01 · RESUME INTELLIGENCE</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Upload Resume for SDE-1 ATS Analysis</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Our AI parser extracts verified skills, scans for missing high-frequency keywords, and benchmarks against your target role.
          </p>
        </div>

        <div className="p-8 border-2 border-dashed border-navy-800/20 rounded-3xl bg-ivory-100 text-center space-y-4">
          <div className="w-14 h-14 bg-teal-light text-teal-brand rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <UploadCloud className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-navy-800">Drag & Drop Resume PDF here</h3>
            <p className="text-xs text-navy-800/60 mt-0.5">Supports PDF and DOCX up to 10MB</p>
          </div>
          <button
            type="button"
            onClick={handleSimulate}
            disabled={analyzing}
            className="px-6 py-2.5 bg-navy-800 hover:bg-navy-900 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            {analyzing ? 'Extracting & Scanning ATS Benchmarks...' : 'Upload & Analyze Sample SDE Resume'}
          </button>
        </div>
      </div>
    </div>
  );
}
