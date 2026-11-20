import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const { user, updateProfile } = useAuth();
  const [activeNotification, setActiveNotification] = useState(null);

  const calibrateTarget = (company, role, timeline) => {
    // Dynamic benchmark estimation calculation matching prototype
    let readinessBase = 42;
    if (company === 'Amazon') readinessBase = 45;
    if (company === 'Microsoft') readinessBase = 48;
    if (company === 'Google') readinessBase = 40;
    if (company === 'TCS Digital / Prime') readinessBase = 62;
    if (company === 'Infosys / Cognizant') readinessBase = 68;

    updateProfile({
      targetCompany: company,
      targetRole: role,
      targetTimeline: timeline,
      estimatedReadiness: readinessBase
    });

    setActiveNotification(`Target updated to ${company} · ${role} (${timeline})`);
    setTimeout(() => setActiveNotification(null), 3500);
  };

  return (
    <WorkspaceContext.Provider value={{ calibrateTarget, activeNotification }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
