import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bot, ArrowRight, Mic } from 'lucide-react';
import apiClient from '../../api/client';

export default function InterviewLandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStart = async () => {
    navigate('/interview/session/891');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6 text-center">
        <div className="w-16 h-16 bg-teal-light text-teal-brand rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <Bot className="w-8 h-8" />
        </div>

        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-IN01 · ADAPTIVE MOCK INTERVIEW</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Live Technical & Behavioral Interviewer</h1>
          <p className="text-xs text-navy-800/60 mt-2 max-w-md mx-auto">
            Simulate a real 15-minute technical round with our conversational AI calibrated to {user?.targetCompany || 'Amazon'} hiring standards.
          </p>
        </div>

        <div className="p-6 bg-ivory-100 rounded-2xl border border-navy-800/10 text-left text-xs text-navy-800/80 space-y-2 max-w-md mx-auto">
          <div className="font-bold text-navy-800 mb-1">What to expect:</div>
          <div>• <strong>Round:</strong> System Design, Architecture Trade-offs & Leadership Principles</div>
          <div>• <strong>Format:</strong> Interactive multi-turn conversational dialogue with follow-up probes</div>
          <div>• <strong>Feedback:</strong> Instant scoring on technical accuracy, clarity, and depth</div>
        </div>

        <button
          onClick={handleStart}
          className="px-8 py-3.5 bg-teal-brand hover:bg-teal-hover text-white font-bold text-xs rounded-xl shadow-md transition-all inline-flex items-center gap-2"
        >
          <span>Start Mock Interview Session</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
