import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, User, Edit3, ArrowRight } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-brand text-white flex items-center justify-center font-black text-2xl shadow-sm">
              {user?.fullName?.charAt(0) || 'R'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-navy-800">{user?.fullName || 'Rahul Sharma'}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Student</span>
                </span>
              </div>
              <p className="text-xs text-navy-800/60 mt-0.5">{user?.collegeName || 'National Institute of Technology, Trichy'}</p>
            </div>
          </div>

          <Link
            to="/profile/edit"
            className="px-4 py-2 bg-ivory-200 border border-navy-800/15 hover:border-teal-brand text-navy-800 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </Link>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-navy-800">
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-navy-800/50">Academic Credentials</h3>
            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Roll Number / Student ID</span>
                <span className="font-bold">{user?.rollNumber || '2022CS0148'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Degree & Branch</span>
                <span className="font-bold">{user?.degree || 'B.Tech'} · {user?.branch || 'CSE'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Graduation Year</span>
                <span className="font-bold">{user?.gradYear || '2026'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Academic Standing</span>
                <span className="font-bold text-teal-brand">CGPA {user?.cgpa || '8.45'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-navy-800/50">Placement Calibration</h3>
            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Target Company</span>
                <span className="font-bold text-teal-brand">{user?.targetCompany || 'Amazon'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Target Role</span>
                <span className="font-bold">{user?.targetRole || 'SDE-1'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Preparation Horizon</span>
                <span className="font-bold">{user?.targetTimeline || '90 Days'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-navy-800/5">
                <span className="text-navy-800/60">Current Readiness</span>
                <span className="font-bold text-teal-brand">{user?.estimatedReadiness || 42}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
