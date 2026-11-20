import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-navy-800/10 rounded-2xl p-8 shadow-md space-y-6">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 hover:text-teal-brand transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>

        <div>
          <h2 className="text-2xl font-black text-navy-800">Reset Password</h2>
          <p className="text-xs text-navy-800/60 mt-1">Enter your registered college or personal email address to receive password reset instructions.</p>
        </div>

        {submitted ? (
          <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl font-medium space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Reset Link Sent!</span>
            </div>
            <p>If an account exists for {email}, a recovery link has been dispatched.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="student@college.edu"
                className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-brand hover:bg-teal-hover text-white font-bold text-xs rounded-lg shadow-sm transition-all"
            >
              Send Password Reset Link →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
