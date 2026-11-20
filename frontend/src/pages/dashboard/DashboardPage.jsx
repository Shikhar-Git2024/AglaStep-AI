import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Target, RotateCcw, Code2, Bot, ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Welcome Card matching finalized wireframe */}
      <div className="bg-gradient-to-r from-navy-800 to-teal-brand text-white rounded-3xl p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-brand text-navy-800 font-extrabold text-xs shadow-sm">
            <span>TARGET CALIBRATED</span>
            <span>•</span>
            <span>{user?.targetCompany || 'Amazon'} {user?.targetRole || 'SDE-1'}</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight">
            Welcome back, {user?.fullName || 'Rahul'}!
          </h1>
          <p className="text-xs text-white/80 leading-relaxed">
            Your current estimated readiness is <strong className="text-gold-brand font-bold text-sm">{user?.estimatedReadiness || 42}%</strong> against the {user?.targetCompany || 'Amazon'} hiring bar. Complete today's 3 tasks to advance towards placement readiness.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <Link
              to="/revision"
              className="px-5 py-2.5 bg-white text-navy-800 text-xs font-bold rounded-xl shadow-sm hover:bg-ivory-100 transition-colors flex items-center gap-2"
            >
              <span>Take Daily Diagnostic Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/skill-gaps"
              className="px-5 py-2.5 bg-black/20 hover:bg-black/30 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Review Skill Gaps
            </Link>
          </div>
        </div>

        {/* Decorative Readiness Circular Dial */}
        <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center justify-center w-36 h-36 rounded-full border-4 border-gold-brand/40 bg-white/10 backdrop-blur">
          <div className="text-4xl font-black text-white">{user?.estimatedReadiness || 42}%</div>
          <div className="text-[10px] font-bold text-gold-brand uppercase tracking-wider">Readiness</div>
        </div>
      </div>

      {/* 3 Quick Tasks for Today */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-navy-800">Today's Priority Tasks</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-navy-800/10 p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">Task 1 · Revision</span>
              <h3 className="text-sm font-bold text-navy-800">10-Min Diagnostic Quiz</h3>
              <p className="text-xs text-navy-800/60">5 quick questions on OS Process Scheduling & B-Trees.</p>
            </div>
            <Link
              to="/revision"
              className="w-full py-2 bg-ivory-200 hover:bg-teal-brand hover:text-white text-navy-800 text-xs font-bold rounded-lg text-center transition-all"
            >
              Start Quiz →
            </Link>
          </div>

          <div className="bg-white border border-navy-800/10 p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">Task 2 · Coding</span>
              <h3 className="text-sm font-bold text-navy-800">Solve Course Schedule (Graphs)</h3>
              <p className="text-xs text-navy-800/60">High-frequency Amazon interview question on Topological Sort.</p>
            </div>
            <Link
              to="/dsa/course-schedule"
              className="w-full py-2 bg-ivory-200 hover:bg-teal-brand hover:text-white text-navy-800 text-xs font-bold rounded-lg text-center transition-all"
            >
              Open Editor →
            </Link>
          </div>

          <div className="bg-white border border-navy-800/10 p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">Task 3 · Error Review</span>
              <h3 className="text-sm font-bold text-navy-800">Clear 2 Due SRS Mistakes</h3>
              <p className="text-xs text-navy-800/60">Re-test Banker's Algorithm and Dijkstra negative edges.</p>
            </div>
            <Link
              to="/revision"
              className="w-full py-2 bg-ivory-200 hover:bg-teal-brand hover:text-white text-navy-800 text-xs font-bold rounded-lg text-center transition-all"
            >
              Review Mistakes →
            </Link>
          </div>
        </div>
      </div>

      {/* Fast Shortcuts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/resume" className="p-4 bg-white border border-navy-800/10 rounded-2xl hover:border-teal-brand transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-brand flex items-center justify-center font-bold">📄</div>
          <div>
            <div className="text-xs font-bold text-navy-800">Resume Upload</div>
            <div className="text-[10px] text-navy-800/60">ATS Scanner</div>
          </div>
        </Link>

        <Link to="/assessment" className="p-4 bg-white border border-navy-800/10 rounded-2xl hover:border-teal-brand transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-brand flex items-center justify-center font-bold">⏱️</div>
          <div>
            <div className="text-xs font-bold text-navy-800">Timed Assessments</div>
            <div className="text-[10px] text-navy-800/60">OA Simulators</div>
          </div>
        </Link>

        <Link to="/interview" className="p-4 bg-white border border-navy-800/10 rounded-2xl hover:border-teal-brand transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-brand flex items-center justify-center font-bold">🎙️</div>
          <div>
            <div className="text-xs font-bold text-navy-800">Mock Interviews</div>
            <div className="text-[10px] text-navy-800/60">AI Voice & Chat</div>
          </div>
        </Link>

        <Link to="/analytics" className="p-4 bg-white border border-navy-800/10 rounded-2xl hover:border-teal-brand transition-all flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-brand flex items-center justify-center font-bold">📈</div>
          <div>
            <div className="text-xs font-bold text-navy-800">Analytics</div>
            <div className="text-[10px] text-navy-800/60">Trajectory Track</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
