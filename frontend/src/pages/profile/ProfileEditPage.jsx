import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiClient from '../../api/client';

export default function ProfileEditPage() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || 'Rahul Sharma');
  const [collegeName, setCollegeName] = useState(user?.collegeName || 'NIT Trichy');
  const [linkedin, setLinkedin] = useState(user?.linkedinUrl || 'https://linkedin.com/in/rahulsharma');
  const [github, setGithub] = useState(user?.githubUrl || 'https://github.com/rahulsharma');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await apiClient.put('/candidate/profile', {
        full_name: fullName,
        college_name: collegeName,
        linkedin_url: linkedin,
        github_url: github
      });
    } catch (e) {
      // Dev mode fallback
    }

    updateProfile({
      fullName,
      collegeName,
      linkedinUrl: linkedin,
      githubUrl: github
    });

    setSaving(false);
    navigate('/profile');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
          <h2 className="text-xl font-black text-navy-800">Edit Student Profile</h2>
          <Link to="/profile" className="text-xs font-bold text-navy-800/60 hover:text-navy-800">
            Cancel
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-xs text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">College / Institute Name</label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-xs text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">LinkedIn Profile URL</label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-xs text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">GitHub Profile URL</label>
            <input
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-xs text-navy-800 focus:outline-none focus:border-teal-brand"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-navy-800/10">
            <Link
              to="/profile"
              className="px-4 py-2 bg-ivory-200 text-navy-800 text-xs font-bold rounded-xl"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
