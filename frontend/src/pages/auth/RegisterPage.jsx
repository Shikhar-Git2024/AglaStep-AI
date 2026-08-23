import React from 'react';
import { Link } from 'react-router-dom';

export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto my-16 p-8 bg-slate-800 rounded-lg border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Create AglaStep AI Account</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input type="text" placeholder="Jane Doe" className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input type="email" placeholder="candidate@example.com" className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" placeholder="••••••••" className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-white" />
        </div>
        <button type="button" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold text-white transition-colors">
          Create Account
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-400">
        Already have an account? <Link to="/login" className="text-indigo-400 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
