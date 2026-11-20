import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, Lock, ArrowRight } from 'lucide-react';

export default function RoadmapPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-M01 · PREPARATION ROADMAP</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Gated Placement Roadmap</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Calibrated for {user?.targetCompany || 'Amazon'} · {user?.targetRole || 'SDE-1'} ({user?.targetTimeline || '90 Days'})
          </p>
        </div>
        <Link
          to="/target"
          className="px-4 py-2 bg-white border border-navy-800/15 hover:border-teal-brand text-navy-800 text-xs font-bold rounded-xl transition-all"
        >
          Recalibrate Target
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Phase 1: Active */}
        <div className="bg-white border-2 border-teal-brand p-6 rounded-3xl shadow-sm space-y-4 relative">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">PHASE 1 · DAYS 1–30</span>
            <span className="px-2 py-0.5 bg-teal-light text-teal-brand font-bold text-[10px] rounded-full">ACTIVE</span>
          </div>
          <h3 className="text-base font-bold text-navy-800">Core CS & DSA Mastery</h3>
          <p className="text-xs text-navy-800/70 leading-relaxed">
            Trees, Graphs, Dynamic Programming, DBMS Indexing, and Operating Systems Concurrency.
          </p>
          <div className="pt-2">
            <div className="flex justify-between text-[11px] font-bold text-navy-800 mb-1">
              <span>Progress</span>
              <span className="text-teal-brand">68% Complete</span>
            </div>
            <div className="w-full bg-ivory-300 rounded-full h-2">
              <div className="bg-teal-brand h-2 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
          <Link
            to="/dsa"
            className="w-full py-2 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl text-center block shadow-sm transition-all"
          >
            Continue Phase 1 →
          </Link>
        </div>

        {/* Phase 2: Locked */}
        <div className="bg-white/60 border border-navy-800/10 p-6 rounded-3xl shadow-sm space-y-4 opacity-75">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy-800/40">PHASE 2 · DAYS 31–60</span>
            <span className="px-2 py-0.5 bg-ivory-300 text-navy-800/60 font-bold text-[10px] rounded-full flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>LOCKED</span>
            </span>
          </div>
          <h3 className="text-base font-bold text-navy-800">System Design & Company OAs</h3>
          <p className="text-xs text-navy-800/60 leading-relaxed">
            High-level architecture, caching, microservices, and timed Online Assessment simulations.
          </p>
          <div className="text-[11px] text-navy-800/50 italic pt-6">
            Unlocks automatically once Phase 1 DSA completion reaches 80%.
          </div>
        </div>

        {/* Phase 3: Locked */}
        <div className="bg-white/60 border border-navy-800/10 p-6 rounded-3xl shadow-sm space-y-4 opacity-75">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy-800/40">PHASE 3 · DAYS 61–90</span>
            <span className="px-2 py-0.5 bg-ivory-300 text-navy-800/60 font-bold text-[10px] rounded-full flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>LOCKED</span>
            </span>
          </div>
          <h3 className="text-base font-bold text-navy-800">Adaptive Mock Interviews & Polish</h3>
          <p className="text-xs text-navy-800/60 leading-relaxed">
            Live AI technical & behavioral rounds, Amazon Leadership Principles, and final placement day readiness.
          </p>
          <div className="text-[11px] text-navy-800/50 italic pt-6">
            Final stage before campus placement drives begin.
          </div>
        </div>
      </div>
    </div>
  );
}
