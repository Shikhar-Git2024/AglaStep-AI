import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-slate-800 border-b border-slate-700 py-4 px-6 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-indigo-400">
        AglaStep AI
      </Link>
      <nav className="flex space-x-6 text-sm">
        <Link to="/dashboard" className="hover:text-indigo-400">Dashboard</Link>
        <Link to="/resume" className="hover:text-indigo-400">Resume Upload</Link>
        <Link to="/target" className="hover:text-indigo-400">Target Selection</Link>
        <Link to="/preparation" className="hover:text-indigo-400">Preparation</Link>
        <Link to="/assessment" className="hover:text-indigo-400">Assessment</Link>
        <Link to="/interview" className="hover:text-indigo-400">Interview</Link>
      </nav>
    </header>
  );
}
