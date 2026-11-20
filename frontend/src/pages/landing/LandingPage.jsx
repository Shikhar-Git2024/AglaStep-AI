import React from 'react';
import { Link } from 'react-router-dom';
import { Target, CheckCircle, Code, Bot, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ivory-200 text-navy-800 flex flex-col">
      {/* Public Navbar */}
      <nav className="h-20 border-b border-navy-800/10 px-8 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-brand flex items-center justify-center text-white font-black text-xl shadow-md">
            A
          </div>
          <div>
            <div className="font-extrabold text-navy-800 text-lg leading-none">AglaStep AI</div>
            <div className="text-xs text-teal-brand font-semibold">Tier 1 & Tier 2 Placement Readiness</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-5 py-2 text-xs font-bold text-navy-800 hover:text-teal-brand transition-colors">
            Student Login
          </Link>
          <Link
            to="/onboarding"
            className="px-5 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-lg shadow-sm transition-all"
          >
            Start Student Onboarding →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center space-y-6">
        {/* High Contrast Banner Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-brand text-navy-800 font-extrabold text-xs shadow-sm">
          <span>STUDENT EDITION LIVE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-navy-800"></span>
          <span>CAMPUS RECRUITMENT 2026</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-navy-800 tracking-tight leading-tight">
          Bridge the Gap to Your <span className="text-teal-brand">Dream Tech Placement</span>
        </h1>
        
        <p className="text-base md:text-lg text-navy-800/70 max-w-2xl mx-auto">
          Calibrate your skills directly against hiring bars for Amazon, Microsoft, Google, TCS Digital, and Infosys with AI-powered resume intelligence, diagnostic quizzes, and adaptive mock interviews.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            to="/onboarding"
            className="px-8 py-3.5 bg-teal-brand hover:bg-teal-hover text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <span>Launch Free Student Readiness Check</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="px-6 py-3.5 bg-white border border-navy-800/15 hover:border-teal-brand text-navy-800 font-bold text-sm rounded-xl shadow-sm transition-all"
          >
            Sign In to Workspace
          </Link>
        </div>
      </section>

      {/* 4 Uniform Feature Cards */}
      <section id="features" className="py-16 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-800">Everything You Need to Clear Placement Day</h2>
          <p className="text-sm text-navy-800/60 mt-1">4 core pillars designed specifically for engineering undergraduates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white border border-navy-800/10 hover:border-teal-brand p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">FEATURE 01</span>
              <h3 className="text-base font-bold text-navy-800">Target Role Calibration</h3>
              <p className="text-xs text-navy-800/70 leading-relaxed">
                Select your target company tier and role to benchmark your skills against actual campus hiring rubrics.
              </p>
            </div>
            <Link to="/onboarding" className="mt-6 text-xs font-bold text-teal-brand hover:underline flex items-center gap-1">
              Explore Target Role →
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-navy-800/10 hover:border-teal-brand p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">FEATURE 02</span>
              <h3 className="text-base font-bold text-navy-800">Resume ATS Intelligence</h3>
              <p className="text-xs text-navy-800/70 leading-relaxed">
                Instant ATS score, missing keyword extraction, and concrete bullet improvements for SDE roles.
              </p>
            </div>
            <Link to="/onboarding" className="mt-6 text-xs font-bold text-teal-brand hover:underline flex items-center gap-1">
              Explore Resume Analysis →
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-navy-800/10 hover:border-teal-brand p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">FEATURE 03</span>
              <h3 className="text-base font-bold text-navy-800">Adaptive Mock Interviews</h3>
              <p className="text-xs text-navy-800/70 leading-relaxed">
                Simulate rigorous technical and behavioral rounds with instant scoring on technical depth and communication.
              </p>
            </div>
            <Link to="/onboarding" className="mt-6 text-xs font-bold text-teal-brand hover:underline flex items-center gap-1">
              Explore Mock Interviews →
            </Link>
          </div>

          {/* Card 4 (Exact same uniform styling) */}
          <div className="bg-white border border-navy-800/10 hover:border-teal-brand p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">FEATURE 04</span>
              <h3 className="text-base font-bold text-navy-800">Smart Revision & Error Log</h3>
              <p className="text-xs text-navy-800/70 leading-relaxed">
                Spaced repetition system that automatically logs missed questions and schedules timely re-testing.
              </p>
            </div>
            <Link to="/onboarding" className="mt-6 text-xs font-bold text-teal-brand hover:underline flex items-center gap-1">
              Explore Smart Revision →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-navy-800/10 bg-white py-8 px-6 text-center text-xs text-navy-800/60">
        AglaStep AI © 2026 · Institutional Student Placement Preparation Engine
      </footer>
    </div>
  );
}
