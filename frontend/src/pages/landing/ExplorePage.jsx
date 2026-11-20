import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, CheckCircle2 } from 'lucide-react';

export default function ExplorePage() {
  const benchmarks = [
    {
      company: 'Amazon',
      tier: 'Tier 1 Product',
      roles: ['Software Development Engineer I (SDE-1)', 'Backend Developer'],
      bar: '75% Readiness',
      coreTopics: 'Trees, Dynamic Programming, Graphs, System Design, Leadership Principles'
    },
    {
      company: 'Microsoft',
      tier: 'Tier 1 Product',
      roles: ['Software Engineer', 'Full Stack Developer'],
      bar: '72% Readiness',
      coreTopics: 'Data Structures, OS Concurrency, C++/C#, Scalability'
    },
    {
      company: 'Google',
      tier: 'Tier 1 Product',
      roles: ['Software Engineer (L3)', 'Systems Engineer'],
      bar: '82% Readiness',
      coreTopics: 'Advanced Graph Algorithms, Math & Logic, Optimal Time/Space Complexity'
    },
    {
      company: 'TCS Digital / Prime',
      tier: 'Tier 2 Enterprise',
      roles: ['Systems Engineer (Digital/Prime)', 'Developer'],
      bar: '65% Readiness',
      coreTopics: 'Advanced Coding (Strings, Arrays), Quantitative Aptitude, Core Java'
    },
    {
      company: 'Infosys / Cognizant',
      tier: 'Tier 2 Enterprise',
      roles: ['Specialist Programmer (SES)', 'Digital Specialist Engineer'],
      bar: '60% Readiness',
      coreTopics: 'Pseudocode, Data Structures Basics, Verbal Ability, SQL'
    }
  ];

  return (
    <div className="min-h-screen bg-ivory-200 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-navy-800 hover:text-teal-brand transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Home</span>
          </Link>
          <Link
            to="/onboarding"
            className="px-5 py-2 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            Start Student Onboarding →
          </Link>
        </div>

        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">ROLE & HIRING BAR EXPLORER</span>
          <h1 className="text-3xl font-black text-navy-800 mt-1">Target Company Placement Benchmarks</h1>
          <p className="text-xs text-navy-800/60 mt-1 max-w-2xl">
            Explore how AglaStep calibrates daily tasks, assessments, and mock interviews to specific campus recruitment hiring standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benchmarks.map((b, i) => (
            <div key={i} className="bg-white border border-navy-800/10 p-6 rounded-3xl shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">{b.tier}</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-ivory-300 text-navy-800">{b.bar}</span>
              </div>
              <div>
                <h3 className="text-base font-black text-navy-800">{b.company}</h3>
                <p className="text-xs text-navy-800/70 font-medium mt-0.5">{b.roles.join(' · ')}</p>
              </div>
              <div className="p-3 bg-ivory-100 rounded-xl text-xs text-navy-800/80 border border-navy-800/5">
                <span className="font-bold">Evaluation Focus: </span>
                <span>{b.coreTopics}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
