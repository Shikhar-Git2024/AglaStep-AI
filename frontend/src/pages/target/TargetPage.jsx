import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Target, CheckCircle2 } from 'lucide-react';
import apiClient from '../../api/client';

export default function TargetPage() {
  const { user } = useAuth();
  const { calibrateTarget } = useWorkspace();

  const [company, setCompany] = useState(user?.targetCompany || 'Amazon');
  const [role, setRole] = useState(user?.targetRole || 'Software Development Engineer I (SDE-1)');
  const [timeline, setTimeline] = useState(user?.targetTimeline || '90 Days');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await apiClient.post('/candidate/target', {
        target_company: company,
        target_role: role,
        target_timeline: timeline
      });
    } catch (e) {
      // Dev mode fallback
    }

    setTimeout(() => {
      calibrateTarget(company, role, timeline);
      setSaving(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-F01 · TARGET CALIBRATION</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">Calibrate Your Placement Target</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Setting your target dynamically calibrates your preparation roadmap, diagnostic difficulty, and mock interview rubric.
          </p>
        </div>

        {success && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Target calibrated successfully! All workspace roadmaps and topbar badges have synchronized.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Target Company</label>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
            >
              <option value="Amazon">Amazon (Tier 1 Product)</option>
              <option value="Microsoft">Microsoft (Tier 1 Product)</option>
              <option value="Google">Google (Tier 1 Product)</option>
              <option value="TCS Digital / Prime">TCS Digital / Prime (Tier 2 Enterprise)</option>
              <option value="Infosys / Cognizant">Infosys / Cognizant (Tier 2 Enterprise)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Target Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
            >
              <option value="Software Development Engineer I (SDE-1)">Software Development Engineer I (SDE-1)</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Data Engineer">Data Engineer</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Preparation Horizon</label>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
            >
              <option value="30 Days">30 Days (Intensive Sprint)</option>
              <option value="60 Days">60 Days (Standard Placement Prep)</option>
              <option value="90 Days">90 Days (Comprehensive Mastery)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-teal-brand hover:bg-teal-hover text-white font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            {saving ? 'Recalibrating Benchmarks...' : 'Save Target & Recalibrate Workspace →'}
          </button>
        </form>
      </div>
    </div>
  );
}
