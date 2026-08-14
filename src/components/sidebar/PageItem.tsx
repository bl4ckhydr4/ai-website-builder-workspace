import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileCode, Plus, Trash2 } from 'lucide-react';
import { Page } from '../../types/workspace';
import { useWorkspace } from '../../context/useWorkspace';
import { VersionItem } from './VersionItem';

interface PageItemProps {
  projectId: string;
  page: Page;
  onOpenCreateVersion: (projectId: string, pageId: string) => void;
}

export const PageItem: React.FC<PageItemProps> = ({ projectId, page, onOpenCreateVersion }) => {
  const { state, setActiveProject, setActivePage, deletePage } = useWorkspace();
  const [isExpanded, setIsExpanded] = useState(true);

  const isCurrentActivePage = state.activeProjectId === projectId && state.activePageId === page.id;

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  };

  const handleSelectPage = () => {
    if (state.activeProjectId !== projectId) setActiveProject(projectId);
    setActivePage(page.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deletePage(projectId, page.id);
  };

  const handleAddVersion = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenCreateVersion(projectId, page.id);
  };

  return (
    <div className="flex flex-col">
      {/* Page Row */}
      <div
        onClick={handleSelectPage}
        className={`group flex items-center justify-between pl-4 pr-2 py-1.5 rounded-md cursor-pointer select-none text-xs transition ${
          isCurrentActivePage
            ? 'text-slate-100 bg-slate-800/70 font-medium'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
        }`}
      >
        <div className="flex items-center gap-1.5 truncate">
          <button
            onClick={handleToggleExpand}
            className="p-0.5 hover:text-white text-slate-500 rounded"
          >
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
          <FileCode className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{page.name}</span>
          <span className="text-[10px] text-slate-500 ml-1">({page.versions.length})</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleAddVersion}
            title="Add AI Version"
            className="p-1 hover:text-indigo-400 text-slate-400 hover:bg-slate-700/60 rounded"
          >
            <Plus className="w-3 h-3" />
          </button>
          <button
            onClick={handleDelete}
            title="Delete Page"
            className="p-1 hover:text-rose-400 text-slate-400 hover:bg-slate-700/60 rounded"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Nested Versions List */}
      {isExpanded && (
        <div className="flex flex-col space-y-0.5 my-0.5">
          {page.versions.map((ver) => (
            <VersionItem key={ver.id} projectId={projectId} pageId={page.id} version={ver} />
          ))}
          {page.versions.length === 0 && (
            <div className="pl-8 py-1 text-[11px] text-slate-600 italic">No versions yet</div>
          )}
        </div>
      )}
    </div>
  );
};