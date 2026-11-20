import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Flame, Bell, Target, CheckCircle2 } from 'lucide-react';

export default function Topbar() {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-navy-800/10 px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Active Target Role & Company selector pill */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-ivory-300 border border-navy-800/15 rounded-lg text-xs font-semibold text-navy-800">
          <Target className="w-4 h-4 text-teal-brand" />
          <span>Target: <strong className="font-bold text-teal-brand">{user?.targetCompany || 'Amazon'}</strong> · {user?.targetRole || 'SDE-1'}</span>
          <Link
            to="/target"
            className="ml-2 text-[11px] uppercase tracking-wider text-teal-brand hover:underline font-bold"
          >
            Change
          </Link>
        </div>
      </div>

      {/* Right: Study Streak pill, Daily Goal progress, Notification Bell */}
      <div className="flex items-center gap-4">
        {/* Streak Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-300 text-amber-800 rounded-full text-xs font-bold">
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>{user?.streakDays || 4}-Day Streak</span>
        </div>

        {/* Daily Goal Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-teal-light border border-teal-brand/30 text-teal-brand rounded-full text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-teal-brand" />
          <span>{user?.tasksDoneToday || 2}/{user?.tasksTargetToday || 3} Tasks Done Today</span>
        </div>

        {/* Notification Bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 text-navy-800/70 hover:text-navy-800 hover:bg-ivory-300 rounded-full transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-brand rounded-full ring-2 ring-white"></span>
        </button>
      </div>
    </header>
  );
}
