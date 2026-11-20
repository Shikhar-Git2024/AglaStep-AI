import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aglastep_user');
    return saved ? JSON.parse(saved) : {
      id: 'mock-student-1',
      fullName: 'Rahul Sharma',
      email: 'rahul.sharma@nitt.edu',
      collegeName: 'NIT Trichy',
      rollNumber: '2022CS0148',
      verificationStatus: 'verified',
      degree: 'B.Tech / B.E.',
      branch: 'Computer Science & Engineering',
      gradYear: '2026',
      cgpa: 8.45,
      targetCompany: 'Amazon',
      targetRole: 'Software Development Engineer I (SDE-1)',
      targetTimeline: '90 Days',
      estimatedReadiness: 42,
      streakDays: 4,
      tasksDoneToday: 2,
      tasksTargetToday: 3,
      isLoggedIn: true
    };
  });

  const login = (userData, token) => {
    localStorage.setItem('aglastep_token', token || 'mock-jwt-token');
    localStorage.setItem('aglastep_user', JSON.stringify({ ...userData, isLoggedIn: true }));
    setUser({ ...userData, isLoggedIn: true });
  };

  const logout = () => {
    localStorage.removeItem('aglastep_token');
    localStorage.removeItem('aglastep_user');
    setUser(prev => ({ ...prev, isLoggedIn: false }));
  };

  const updateProfile = (updates) => {
    setUser(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('aglastep_user', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
