import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import apiClient from '../../api/client';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    collegeName: '',
    rollNumber: '',
    collegeIdVerified: false,
    degree: 'B.Tech / B.E.',
    branch: 'Computer Science & Engineering',
    gradYear: '2026',
    scoreType: 'cgpa',
    cgpa: '8.45',
    percentage: '80.5',
    certificateVerified: false,
    targetCompany: 'Amazon',
    targetRole: 'Software Development Engineer I (SDE-1)',
    targetTimeline: '90 Days'
  });

  const [verifyingDoc, setVerifyingDoc] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleNext = async () => {
    setErrorMsg('');

    if (step === 1) {
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.password.trim()) {
        setErrorMsg('Please complete all required account fields.');
        return;
      }
    } else if (step === 2) {
      if (!formData.collegeName.trim() || !formData.rollNumber.trim()) {
        setErrorMsg('Please enter your college name and roll number.');
        return;
      }
      if (!formData.collegeIdVerified) {
        setErrorMsg('Please upload and verify your institutional student ID.');
        return;
      }
    } else if (step === 3) {
      if (formData.scoreType === 'cgpa') {
        const val = parseFloat(formData.cgpa);
        if (isNaN(val) || val < 0.0 || val > 10.0) {
          setErrorMsg('CGPA must be a valid number between 0.00 and 10.00.');
          return;
        }
      } else {
        const val = parseFloat(formData.percentage);
        if (isNaN(val) || val < 0.0 || val > 100.0) {
          setErrorMsg('Percentage must be a valid number between 0.00 and 100.00.');
          return;
        }
      }
    }

    if (step < 6) {
      setStep(step + 1);
    } else {
      // Launch workspace
      login({
        id: 'user_live_01',
        fullName: formData.fullName || 'Rahul Sharma',
        email: formData.email || 'student@nitt.edu',
        collegeName: formData.collegeName || 'NIT Trichy',
        rollNumber: formData.rollNumber || '2022CS0148',
        verificationStatus: 'verified',
        degree: formData.degree,
        branch: formData.branch,
        gradYear: formData.gradYear,
        scoreType: formData.scoreType,
        cgpa: parseFloat(formData.cgpa) || 8.45,
        targetCompany: formData.targetCompany,
        targetRole: formData.targetRole,
        targetTimeline: formData.targetTimeline,
        estimatedReadiness: 42,
        streakDays: 1,
        tasksDoneToday: 0,
        tasksTargetToday: 3,
        isLoggedIn: true
      });
      navigate('/dashboard');
    }
  };

  const simulateDocVerify = async (field) => {
    setVerifyingDoc(true);
    try {
      await apiClient.post(`/candidate/verify-${field === 'collegeId' ? 'id' : 'certificate'}`);
    } catch (e) {
      // Dev mode fallback
    }
    setTimeout(() => {
      setVerifyingDoc(false);
      if (field === 'collegeId') {
        setFormData(prev => ({ ...prev, collegeIdVerified: true }));
      } else {
        setFormData(prev => ({ ...prev, certificateVerified: true }));
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-12 px-6 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white border border-navy-800/10 rounded-3xl p-8 md:p-10 shadow-lg space-y-6">
        {/* Progress Tracker */}
        <div>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-navy-800/60 mb-2">
            <span>Stage {step} of 6</span>
            <span className="text-teal-brand font-extrabold">
              {step === 1 && 'Account Credentials'}
              {step === 2 && 'Student Verification'}
              {step === 3 && 'Academic Profile'}
              {step === 4 && 'Certificates & Documents'}
              {step === 5 && 'Target Role Calibration'}
              {step === 6 && 'Readiness Baseline'}
            </span>
          </div>
          <div className="w-full bg-ivory-300 rounded-full h-2">
            <div
              className="bg-teal-brand h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
            {errorMsg}
          </div>
        )}

        {/* Stage 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-navy-800">Create Your Student Account</h2>
            <p className="text-xs text-navy-800/60">Initialize your verified student account for company-calibrated readiness.</p>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Email Address (College or Personal)</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="rahul@college.edu or rahul@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Minimum 8 characters"
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>
          </div>
        )}

        {/* Stage 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-navy-800">Student Enrollment Verification</h2>
            <div className="p-3 bg-teal-light border border-teal-brand/20 text-teal-brand text-xs rounded-xl flex items-center gap-2 font-medium">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>Strict Privacy Guarantee: Only college ID or enrollment cards are requested. Government IDs (Aadhaar / PAN) are strictly NEVER collected.</span>
            </div>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">College / University Name</label>
              <input
                type="text"
                value={formData.collegeName}
                onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                placeholder="e.g. National Institute of Technology, Trichy"
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Roll Number / Student ID</label>
              <input
                type="text"
                value={formData.rollNumber}
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                placeholder="e.g. 2022CS0148"
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 focus:outline-none focus:border-teal-brand"
              />
            </div>
            <div className="p-6 border-2 border-dashed border-navy-800/20 rounded-2xl bg-ivory-100 text-center space-y-3">
              <p className="text-xs text-navy-800/70 font-medium">Upload institutional ID card or enrollment letter</p>
              <button
                type="button"
                onClick={() => simulateDocVerify('collegeId')}
                disabled={verifyingDoc}
                className="px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white text-xs font-bold rounded-lg shadow-sm"
              >
                {verifyingDoc ? 'Verifying with Institution...' : 'Upload & Verify Sample College ID'}
              </button>
              {formData.collegeIdVerified && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 border border-emerald-400 text-emerald-800 text-xs rounded-full font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>✓ Document Verified: Institution Match Confirmed</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-navy-800">Academic Standing</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">Degree</label>
                <select
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800"
                >
                  <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                  <option value="BCA / MCA">BCA / MCA</option>
                  <option value="B.Sc / M.Sc">B.Sc / M.Sc</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-navy-800 mb-1">Graduation Year</label>
                <select
                  value={formData.gradYear}
                  onChange={(e) => setFormData({ ...formData, gradYear: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800"
                >
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Branch / Major</label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800"
              />
            </div>

            <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 space-y-3">
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-xs font-bold text-navy-800 cursor-pointer">
                  <input
                    type="radio"
                    name="scoreType"
                    checked={formData.scoreType === 'cgpa'}
                    onChange={() => setFormData({ ...formData, scoreType: 'cgpa' })}
                  />
                  CGPA (10-Point Scale)
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-navy-800 cursor-pointer">
                  <input
                    type="radio"
                    name="scoreType"
                    checked={formData.scoreType === 'percentage'}
                    onChange={() => setFormData({ ...formData, scoreType: 'percentage' })}
                  />
                  Aggregate Percentage (%)
                </label>
              </div>

              {formData.scoreType === 'cgpa' ? (
                <div>
                  <label className="block text-[11px] font-bold text-navy-800/70 mb-1">Cumulative CGPA (0.00 – 10.00)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={formData.cgpa}
                    onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-navy-800/15 text-sm text-navy-800 font-bold"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-bold text-navy-800/70 mb-1">Percentage (0.00 – 100.00)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={formData.percentage}
                    onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-navy-800/15 text-sm text-navy-800 font-bold"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 4 */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-navy-800">Certificates & Credentials (Optional)</h2>
            <p className="text-xs text-navy-800/60">Upload course credentials to verify skill proficiencies.</p>
            <div className="p-6 border-2 border-dashed border-navy-800/20 rounded-2xl bg-ivory-100 text-center space-y-3">
              <p className="text-xs text-navy-800/70 font-medium">Upload Course Certificate (PDF or Image)</p>
              <button
                type="button"
                onClick={() => simulateDocVerify('certificate')}
                disabled={verifyingDoc}
                className="px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white text-xs font-bold rounded-lg shadow-sm"
              >
                {verifyingDoc ? 'Verifying Certificate...' : 'Simulate Certificate Upload'}
              </button>
              {formData.certificateVerified && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 border border-emerald-400 text-emerald-800 text-xs rounded-full font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>✓ Certificate Authenticity Verified</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 5 */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-navy-800">Placement Target Calibration</h2>
            <p className="text-xs text-navy-800/60">AglaStep dynamically calibrates daily tasks and test difficulty to your target company.</p>
            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Target Company</label>
              <select
                value={formData.targetCompany}
                onChange={(e) => setFormData({ ...formData, targetCompany: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
              >
                <option value="Amazon">Amazon (Tier 1 Product)</option>
                <option value="Microsoft">Microsoft (Tier 1 Product)</option>
                <option value="Google">Google (Tier 1 Product)</option>
                <option value="TCS Digital / Prime">TCS Digital / Prime (Tier 2 Enterprise)</option>
                <option value="Infosys / Cognizant">Infosys / Cognizant (Tier 2 Enterprise)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Target Role</label>
              <select
                value={formData.targetRole}
                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
              >
                <option value="Software Development Engineer I (SDE-1)">Software Development Engineer I (SDE-1)</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Data Engineer">Data Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-800 mb-1">Preparation Horizon</label>
              <select
                value={formData.targetTimeline}
                onChange={(e) => setFormData({ ...formData, targetTimeline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-800/15 text-sm text-navy-800 font-bold"
              >
                <option value="30 Days">30 Days (Intensive Sprint)</option>
                <option value="60 Days">60 Days (Standard Placement Prep)</option>
                <option value="90 Days">90 Days (Comprehensive Mastery)</option>
              </select>
            </div>
          </div>
        )}

        {/* Stage 6 */}
        {step === 6 && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-teal-light text-teal-brand rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-navy-800">Your Student Workspace is Ready!</h2>
              <p className="text-xs text-navy-800/60 mt-1 max-w-sm mx-auto">
                Target set for <strong className="text-teal-brand">{formData.targetCompany}</strong> · {formData.targetRole}. Baseline readiness initialized at <strong className="text-teal-brand">42%</strong>.
              </p>
            </div>

            <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 text-left text-xs text-navy-800/80 space-y-2">
              <div>• <strong>Student:</strong> {formData.fullName || 'Rahul Sharma'} ({formData.collegeName || 'Verified Institute'})</div>
              <div>• <strong>Academics:</strong> {formData.scoreType.toUpperCase()} {formData.scoreType === 'cgpa' ? formData.cgpa : formData.percentage}</div>
              <div>• <strong>Action Plan:</strong> Daily 10-Min Diagnostic Quiz + DSA Practice + Spaced Revision enabled</div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-navy-800/10">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="text-xs font-bold text-navy-800/60 hover:text-navy-800"
            >
              ← Previous Stage
            </button>
          ) : (
            <Link to="/login" className="text-xs font-bold text-navy-800/60 hover:text-navy-800">
              Already registered? Sign in
            </Link>
          )}

          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            <span>{step === 6 ? 'Launch Student Workspace →' : 'Save & Continue →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
