import React from 'react';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { WorkspaceLayout } from './components/layout/WorkspaceLayout';

export default function App() {
  return (
    <WorkspaceProvider>
      <div className="w-full h-full min-h-screen bg-slate-950 antialiased selection:bg-indigo-500 selection:text-white">
        <WorkspaceLayout />
      </div>
    </WorkspaceProvider>
  );
}