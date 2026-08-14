import React from 'react';
import { Sidebar } from '../sidebar/Sidebar';
import { CodeEditor } from '../editor/CodeEditor';
import { LivePreview } from '../preview/LivePreview';

export const WorkspaceLayout: React.FC = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Left Sidebar: Projects -> Pages -> AI Versions Navigation */}
      <Sidebar />

      {/* Main Workspace Area: Center Editor & Right Live Preview */}
      <main className="flex-1 flex flex-row min-w-0 h-full overflow-hidden">
        {/* Center Panel: Monaco Editor */}
        <div className="w-1/2 min-w-[320px] h-full flex flex-col">
          <CodeEditor />
        </div>

        {/* Right Panel: Live Preview & Viewport Controls */}
        <div className="w-1/2 min-w-[320px] h-full flex flex-col border-l border-slate-800">
          <LivePreview />
        </div>
      </main>
    </div>
  );
};