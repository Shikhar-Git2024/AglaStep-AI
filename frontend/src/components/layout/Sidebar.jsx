import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Target,
  FileText,
  RotateCcw,
  Code2,
  CheckSquare,
  Bot,
  BrainCircuit,
  MessageSquare,
  BarChart3,
  Lightbulb,
  Settings,
  User,
  LogOut
} from 'lucide-react';

export default function Sidebar() {
  const { user, logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
      isActive
        ? 'bg-teal-brand text-white shadow-sm'
        : 'text-navy-800/80 hover:bg-ivory-300 hover:text-navy-800'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-navy-800/10 flex flex-col h-screen sticky top-0">
      {/* Brand Header */}
      <div className="h-16 border-b border-navy-800/10 flex items-center px-6">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-brand flex items-center justify-center text-white font-black text-lg">
            A
          </div>
          <div>
            <div className="font-extrabold text-navy-800 text-base tracking-tight">AglaStep AI</div>
            <div className="text-[10px] text-teal-brand font-semibold tracking-wide">Placement Readiness</div>
          </div>
        </Link>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        {/* GROUP 1: DAILY WORKSPACE */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-wider text-navy-800/50">
            Daily Workspace
          </div>
          <div className="space-y-1">
            <NavLink to="/dashboard" className={navLinkClass}>
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/skill-gaps" className={navLinkClass}>
              <Target className="w-4 h-4" />
              <span>Skill Gaps</span>
            </NavLink>
            <NavLink to="/revision" className={navLinkClass}>
              <RotateCcw className="w-4 h-4" />
              <span>Smart Revision</span>
            </NavLink>
            <NavLink to="/target" className={navLinkClass}>
              <Target className="w-4 h-4" />
              <span>Target Role</span>
            </NavLink>
          </div>
        </div>

        {/* GROUP 2: PRACTICE & INTERVIEWS */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-wider text-navy-800/50">
            Practice & Interviews
          </div>
          <div className="space-y-1">
            <NavLink to="/dsa" className={navLinkClass}>
              <Code2 className="w-4 h-4" />
              <span>DSA Practice</span>
            </NavLink>
            <NavLink to="/assessment" className={navLinkClass}>
              <CheckSquare className="w-4 h-4" />
              <span>Assessments</span>
            </NavLink>
            <NavLink to="/interview" className={navLinkClass}>
              <Bot className="w-4 h-4" />
              <span>Mock Interviews</span>
            </NavLink>
            <NavLink to="/aptitude" className={navLinkClass}>
              <BrainCircuit className="w-4 h-4" />
              <span>Aptitude</span>
            </NavLink>
            <NavLink to="/verbal" className={navLinkClass}>
              <MessageSquare className="w-4 h-4" />
              <span>Verbal Ability</span>
            </NavLink>
          </div>
        </div>

        {/* GROUP 3: INSIGHTS & ACCOUNT */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-wider text-navy-800/50">
            Insights & Account
          </div>
          <div className="space-y-1">
            <NavLink to="/analytics" className={navLinkClass}>
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </NavLink>
            <NavLink to="/recommendations" className={navLinkClass}>
              <Lightbulb className="w-4 h-4" />
              <span>Recommendations</span>
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </NavLink>
          </div>
        </div>
      </div>

      {/* Pinned User Footer */}
      <div className="p-4 border-t border-navy-800/10 bg-ivory-100 flex items-center justify-between">
        <Link to="/profile" className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-teal-brand/15 text-teal-brand flex items-center justify-center font-bold text-xs shrink-0">
            {user?.fullName?.charAt(0) || 'R'}
          </div>
          <div className="truncate">
            <div className="text-xs font-bold text-navy-800 truncate">{user?.fullName || 'Rahul Sharma'}</div>
            <div className="text-[10px] text-navy-800/60 truncate">{user?.collegeName || 'NIT Trichy'}</div>
          </div>
        </Link>
        <button
          onClick={logout}
          title="Sign Out"
          className="p-1.5 text-navy-800/60 hover:text-red-600 rounded transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
