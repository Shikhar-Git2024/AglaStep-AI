import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
      &copy; {new Date().getFullYear()} AglaStep AI. Your Personalized Path to Getting Hired.
    </footer>
  );
}
