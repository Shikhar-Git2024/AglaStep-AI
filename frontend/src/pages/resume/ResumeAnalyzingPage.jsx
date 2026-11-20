import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function ResumeAnalyzingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 600);
    const timer2 = setTimeout(() => setCurrentStep(3), 1200);
    const timer3 = setTimeout(() => {
      navigate(`/resume/results/${id || '84920'}`);
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [id, navigate]);

  return (
    <div className="max-w-xl mx-auto py-12 px-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm text-center space-y-6">
        <div className="w-16 h-16 bg-teal-light text-teal-brand rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>

        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">RESUME INTELLIGENCE ENGINE</span>
          <h2 className="text-xl font-black text-navy-800 mt-1">Analyzing SDE-1 ATS Alignment</h2>
          <p className="text-xs text-navy-800/60 mt-1">Processing document #{id || '84920'}</p>
        </div>

        <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 text-left text-xs space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-navy-800 font-semibold">1. PDF & DOCX text extraction completed</span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep >= 2 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 text-teal-brand animate-spin shrink-0" />
            )}
            <span className={currentStep >= 2 ? 'text-navy-800 font-semibold' : 'text-navy-800/60'}>
              2. Tagging technical competencies against canonical taxonomy
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep >= 3 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <div className="w-4 h-4 rounded-full border border-navy-800/30 shrink-0" />
            )}
            <span className={currentStep >= 3 ? 'text-navy-800 font-semibold' : 'text-navy-800/60'}>
              3. Benchmarking against Amazon hiring bar and generating ATS score
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
