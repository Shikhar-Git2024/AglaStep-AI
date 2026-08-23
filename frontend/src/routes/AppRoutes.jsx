import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import ResumeUploadPage from '../pages/resume/ResumeUploadPage';
import ProfilePage from '../pages/profile/ProfilePage';
import TargetSelectionPage from '../pages/profile/TargetSelectionPage';
import PreparationDashboardPage from '../pages/preparation/PreparationDashboardPage';
import AssessmentPage from '../pages/assessment/AssessmentPage';
import InterviewPage from '../pages/interview/InterviewPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/resume" element={<ResumeUploadPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/target" element={<TargetSelectionPage />} />
      <Route path="/preparation" element={<PreparationDashboardPage />} />
      <Route path="/assessment" element={<AssessmentPage />} />
      <Route path="/interview" element={<InterviewPage />} />
    </Routes>
  );
}
