import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useWorkspace } from '../../context/WorkspaceContext';

export default function AppLayout() {
  const { activeNotification } = useWorkspace();

  return (
    <div className="flex min-h-screen bg-ivory-200">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        
        {/* Banner notification if target changes */}
        {activeNotification && (
          <div className="bg-teal-brand text-white text-xs font-semibold py-2 px-6 flex items-center justify-between shadow-sm animate-fade-in">
            <span>✓ {activeNotification}</span>
          </div>
        )}

        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
