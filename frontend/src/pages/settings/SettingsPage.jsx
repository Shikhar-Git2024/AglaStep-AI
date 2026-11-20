import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  const [reminders, setReminders] = useState(true);
  const [strictTiming, setStrictTiming] = useState(true);
  const [resetDone, setResetDone] = useState(false);
  const [purgeDone, setPurgeDone] = useState(false);

  const handleReset = () => {
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2500);
  };

  const handlePurge = () => {
    setPurgeDone(true);
    setTimeout(() => setPurgeDone(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-ST01 · WORKSPACE PREFERENCES</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">System, Study & Privacy Preferences</h1>
          <p className="text-xs text-navy-800/60 mt-1">Configure study habits, assessment behaviors, and institutional document retention.</p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-navy-800">Daily Study Reminders</div>
              <div className="text-[11px] text-navy-800/60 mt-0.5">Receive morning notifications with your 3 prioritized practice tasks</div>
            </div>
            <input
              type="checkbox"
              checked={reminders}
              onChange={(e) => setReminders(e.target.checked)}
              className="w-4 h-4 text-teal-brand rounded cursor-pointer accent-teal-brand"
            />
          </div>

          <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-navy-800">Strict OA Timing Enforcement</div>
              <div className="text-[11px] text-navy-800/60 mt-0.5">Automatically lock and submit assessments when time expires</div>
            </div>
            <input
              type="checkbox"
              checked={strictTiming}
              onChange={(e) => setStrictTiming(e.target.checked)}
              className="w-4 h-4 text-teal-brand rounded cursor-pointer accent-teal-brand"
            />
          </div>

          <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-navy-800">Clear Local Session State</div>
              <div className="text-[11px] text-navy-800/60 mt-0.5">Reset cached mock interview drafts and diagnostic quiz answers</div>
            </div>
            <button
              onClick={handleReset}
              className="px-4 py-1.5 bg-ivory-300 hover:bg-ivory-400 text-navy-800 text-xs font-bold rounded-lg transition-colors"
            >
              {resetDone ? 'Cache Cleared!' : 'Clear Cache'}
            </button>
          </div>

          {/* Privacy & Document Purge */}
          <div className="p-5 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-red-900">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>Institutional Document Purge</span>
              </div>
              <div className="text-[11px] text-red-800 leading-relaxed">
                Permanently purge all uploaded College ID scans and certificate files from backend storage while retaining your verified student badge.
              </div>
            </div>
            <button
              onClick={handlePurge}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all shrink-0 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{purgeDone ? 'Documents Purged!' : 'Purge Uploaded Files'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
