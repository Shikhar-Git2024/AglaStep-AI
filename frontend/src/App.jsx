import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';

// Module 1 & 2 Pages
import LandingPage from './pages/landing/LandingPage';
import ExplorePage from './pages/landing/ExplorePage';
import LoginPage from './pages/auth/LoginPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import OnboardingPage from './pages/onboarding/OnboardingPage';

// Module 3, 4 & 5 Pages
import ResumeUploadPage from './pages/resume/ResumeUploadPage';
import ResumeAnalyzingPage from './pages/resume/ResumeAnalyzingPage';
import ResumeResultsPage from './pages/resume/ResumeResultsPage';
import TargetPage from './pages/target/TargetPage';
import SkillGapsPage from './pages/skillgaps/SkillGapsPage';
import RoadmapPage from './pages/roadmap/RoadmapPage';
import DashboardPage from './pages/dashboard/DashboardPage';

// Module 6, 7 & 8 Pages
import RevisionPage from './pages/revision/RevisionPage';
import AssessmentListPage from './pages/assessment/AssessmentListPage';
import AssessmentTimedPage from './pages/assessment/AssessmentTimedPage';
import AssessmentResultsPage from './pages/assessment/AssessmentResultsPage';
import AptitudePage from './pages/aptitude/AptitudePage';
import VerbalPage from './pages/verbal/VerbalPage';

// Module 9 & 10 Pages
import DsaListPage from './pages/dsa/DsaListPage';
import DsaEditorPage from './pages/dsa/DsaEditorPage';
import InterviewLandingPage from './pages/interview/InterviewLandingPage';
import InterviewSessionPage from './pages/interview/InterviewSessionPage';
import InterviewResultsPage from './pages/interview/InterviewResultsPage';

// Module 11 Pages
import AnalyticsPage from './pages/analytics/AnalyticsPage';
import RecommendationsPage from './pages/recommendations/RecommendationsPage';
import ProfilePage from './pages/profile/ProfilePage';
import ProfileEditPage from './pages/profile/ProfileEditPage';
import SettingsPage from './pages/settings/SettingsPage';

export default function App() {
  return (
    <Routes>
      {/* Module 1: Public Experience & Auth */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Module 2: 6-Stage Student Onboarding */}
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route path="/register" element={<OnboardingPage />} />

      {/* Authenticated Workspace wrapped in AppLayout */}
      <Route element={<AppLayout />}>
        {/* Module 3: Resume Intelligence */}
        <Route path="/resume" element={<ResumeUploadPage />} />
        <Route path="/resume/upload" element={<ResumeUploadPage />} />
        <Route path="/resume/analyzing/:id" element={<ResumeAnalyzingPage />} />
        <Route path="/resume/results/:id" element={<ResumeResultsPage />} />

        {/* Module 4: Target Alignment, Skill Gaps & Roadmap */}
        <Route path="/target" element={<TargetPage />} />
        <Route path="/skill-gaps" element={<SkillGapsPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />

        {/* Module 5: Main Preparation Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Module 6: Smart Revision Hub */}
        <Route path="/revision" element={<RevisionPage />} />

        {/* Module 7: Timed Assessments */}
        <Route path="/assessment" element={<AssessmentListPage />} />
        <Route path="/assessment/session/:id" element={<AssessmentTimedPage />} />
        <Route path="/assessment/timed/:id" element={<AssessmentTimedPage />} />
        <Route path="/assessment/results/:id" element={<AssessmentResultsPage />} />

        {/* Module 8: Aptitude & Verbal */}
        <Route path="/aptitude" element={<AptitudePage />} />
        <Route path="/verbal" element={<VerbalPage />} />

        {/* Module 9: DSA Coding Workspace */}
        <Route path="/dsa" element={<DsaListPage />} />
        <Route path="/dsa/:problemId" element={<DsaEditorPage />} />

        {/* Module 10: Adaptive Mock Interviews */}
        <Route path="/interview" element={<InterviewLandingPage />} />
        <Route path="/interview/session/:id" element={<InterviewSessionPage />} />
        <Route path="/interview/feedback/:id" element={<InterviewResultsPage />} />
        <Route path="/interview/results/:id" element={<InterviewResultsPage />} />

        {/* Module 11: Analytics, Recommendations, Profile & Settings */}
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/edit" element={<ProfileEditPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
