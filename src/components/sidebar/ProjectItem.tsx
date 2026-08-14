import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Folder, FolderOpen, Plus, Trash2 } from 'lucide-react';
import { Project } from '../../types/workspace';
import { useWorkspace } from '../../context/useWorkspace';
import { PageItem } from './PageItem';

interface ProjectItemProps {
  project: Project;
  onOpenCreatePage: (projectId: string) => void;
  onOpenCreateVersion: (projectId: string, pageId: string) => void;
}

export const ProjectItem: React.FC<ProjectItemProps> = ({
  project,
  onOpenCreatePage,
  onOpenCreateVersion,
}) => {
  const { state, setActiveProject, deleteProject } = useWorkspace();
  const [isExpanded, setIsExpanded] = useState(true);

  const isCurrentActiveProject = state.activeProjectId === project.id;

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  };

  const handleSelectProject = () => {
    setActiveProject(project.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteProject(project.id);
  };

  const handleAddPage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenCreatePage(project.id);
  };

  return (
    <div className="flex flex-col mb-1">
      {/* Project Header Row */}
      <div
        onClick={handleSelectProject}
        className={`group flex items-center justify-between px-2 py-1.5 rounded-md cursor-pointer select-none text-xs transition ${
          isCurrentActiveProject
            ? 'bg-slate-800/90 text-white font-medium'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
        }`}
      >
        <div className="flex items-center gap-1.5 truncate">
          <button
            onClick={handleToggleExpand}
            className="p-0.5 hover:text-white text-slate-400 rounded"
          >
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
          {isExpanded ? (
            <FolderOpen className="w-4 h-4 text-indigo-400 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-indigo-400 shrink-0" />
          )}
          <span className="truncate font-semibold tracking-tight">{project.name}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleAddPage}
            title="Add Page to Project"
            className="p-1 hover:text-emerald-400 text-slate-400 hover:bg-slate-700/60 rounded"
          >
            <Plus className="w-3 h-3" />
          </button>
          <button
            onClick={handleDelete}
            title="Delete Project"
            className="p-1 hover:text-rose-400 text-slate-400 hover:bg-slate-700/60 rounded"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Pages List */}
      {isExpanded && (
        <div className="flex flex-col space-y-0.5 mt-0.5">
          {project.pages.map((page) => (
            <PageItem
              key={page.id}
              projectId={project.id}
              page={page}
              onOpenCreateVersion={onOpenCreateVersion}
            />
          ))}
          {project.pages.length === 0 && (
            <div className="pl-6 py-1 text-[11px] text-slate-600 italic">No pages created</div>
          )}
        </div>
      )}
    </div>
  );
};