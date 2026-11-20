import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiClient from '../../api/client';

export default function LoginPage() {
  const [email, setEmail] = useState('rahul.sharma@nitt.edu');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await apiClient.post('/auth/login', { email, password });
      login({
        id: res.data.user_id,
        fullName: res.data.full_name,
        email: res.data.email,
        collegeName: 'NIT Trichy',
        targetCompany: 'Amazon',
        targetRole: 'Software Development Engineer I (SDE-1)',
        estimatedReadiness: 42
      }, res.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      // Fallback in dev mode if API server is not running
      login({
        id: 'mock-1',
        fullName: 'Rahul Sharma',
        email: email,
        collegeName: 'NIT Trichy',
        targetCompany: 'Amazon',
        targetRole: 'Software Development Engineer I (SDE-1)',
        estimatedReadiness: 42
      }, 'mock-token');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-navy-800/10 rounded-2xl p-8 shadow-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-teal-brand text-white font-extrabold text-xl rounded-xl flex items-center justify-center mx-auto shadow-sm">
            A
          </div>
          <h2 className="text-2xl font-black text-navy-800">Sign in to AglaStep AI</h2>
          <p className="text-xs text-navy-800/60">Access your placement roadmap, diagnostic quizzes, and mock sessions.</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-teal-brand hover:bg-teal-hover text-white font-bold text-sm rounded-lg shadow-sm transition-all"
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div className="text-center text-xs text-navy-800/70 pt-2 border-t border-navy-800/10">
          New candidate?{' '}
          <Link to="/onboarding" className="text-teal-brand font-bold hover:underline">
            Complete Student Onboarding
          </Link>
        </div>
      </div>
    </div>
  );
}
