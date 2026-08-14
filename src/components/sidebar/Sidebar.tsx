import React, { useState } from 'react';
import { PanelLeftClose, PanelLeftOpen, FolderPlus, Layers, RotateCcw } from 'lucide-react';
import { useWorkspace } from '../../context/useWorkspace';
import { ProjectItem } from './ProjectItem';
import { CreateModal, CreateModalMode } from './CreateModal';

export const Sidebar: React.FC = () => {
  const { state, toggleSidebar, resetWorkspaceToDefault } = useWorkspace();
  const [modalMode, setModalMode] = useState<CreateModalMode>(null);
  const [targetProjectId, setTargetProjectId] = useState<string | undefined>(undefined);
  const [targetPageId, setTargetPageId] = useState<string | undefined>(undefined);

  const openCreateProject = () => {
    setTargetProjectId(undefined);
    setTargetPageId(undefined);
    setModalMode('project');
  };

  const openCreatePage = (projectId: string) => {
    setTargetProjectId(projectId);
    setTargetPageId(undefined);
    setModalMode('page');
  };

  const openCreateVersion = (projectId: string, pageId: string) => {
    setTargetProjectId(projectId);
    setTargetPageId(pageId);
    setModalMode('version');
  };

  const handleReset = () => {
    if (window.confirm('Reset all projects back to factory sample state?')) {
      resetWorkspaceToDefault();
    }
  };

  if (state.isSidebarCollapsed) {
    return (
      <div className="w-12 h-full bg-slate-950 border-r border-slate-800 flex flex-col items-center py-3 justify-between select-none">
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={toggleSidebar}
            title="Expand Explorer"
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
          <button
            onClick={openCreateProject}
            title="New Project"
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition"
          >
            <FolderPlus className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={handleReset}
          title="Reset Defaults"
          className="p-2 text-slate-500 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <>
      <aside className="w-72 h-full bg-slate-950 border-r border-slate-800 flex flex-col justify-between select-none shrink-0 overflow-hidden">
        {/* Top Header */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-950/80">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Explorer
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={openCreateProject}
                title="New Project"
                className="p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-md transition"
              >
                <FolderPlus className="w-4 h-4" />
              </button>
              <button
                onClick={toggleSidebar}
                title="Collapse Sidebar"
                className="p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-md transition"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Project Hierarchy Tree */}
          <div className="p-2 overflow-y-auto max-h-[calc(100vh-100px)] space-y-1">
            {state.projects.map((project) => (
              <ProjectItem
                key={project.id}
                project={project}
                onOpenCreatePage={openCreatePage}
                onOpenCreateVersion={openCreateVersion}
              />
            ))}

            {state.projects.length === 0 && (
              <div className="text-center py-8 px-4">
                <p className="text-xs text-slate-500 mb-3">No projects in workspace</p>
                <button
                  onClick={openCreateProject}
                  className="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-medium transition"
                >
                  Create Project
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer / Utilities */}
        <div className="px-3 py-2.5 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>{state.projects.length} Project{state.projects.length !== 1 ? 's' : ''}</span>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 hover:text-slate-300 transition"
            title="Reset to default seed data"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </aside>

      {/* Modal for creation interactions */}
      {modalMode && (
        <CreateModal
          mode={modalMode}
          targetProjectId={targetProjectId}
          targetPageId={targetPageId}
          onClose={() => setModalMode(null)}
        />
      )}
    </>
  );
};