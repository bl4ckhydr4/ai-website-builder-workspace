import React from 'react';
import { Copy, Trash2, Sparkles } from 'lucide-react';
import { AIVersion, AIProvider } from '../../types/workspace';
import { useWorkspace } from '../../context/useWorkspace';

interface VersionItemProps {
  projectId: string;
  pageId: string;
  version: AIVersion;
}

const PROVIDER_BADGES: Record<AIProvider, { label: string; style: string }> = {
  claude: { label: 'Claude', style: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  chatgpt: { label: 'ChatGPT', style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  gemini: { label: 'Gemini', style: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
  v0: { label: 'v0', style: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  deepseek: { label: 'DeepSeek', style: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' },
  custom: { label: 'Custom', style: 'bg-slate-500/10 text-slate-400 border-slate-500/30' },
};

export const VersionItem: React.FC<VersionItemProps> = ({ projectId, pageId, version }) => {
  const { state, setActiveProject, setActivePage, setActiveVersion, deleteVersion, duplicateVersion } =
    useWorkspace();

  const isCurrentActive =
    state.activeProjectId === projectId &&
    state.activePageId === pageId &&
    state.activeVersionId === version.id;

  const handleSelect = () => {
    if (state.activeProjectId !== projectId) setActiveProject(projectId);
    if (state.activePageId !== pageId) setActivePage(pageId);
    setActiveVersion(version.id);
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateVersion(projectId, pageId, version.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteVersion(projectId, pageId, version.id);
  };

  const badge = PROVIDER_BADGES[version.provider] || PROVIDER_BADGES.custom;

  return (
    <div
      onClick={handleSelect}
      className={`group relative flex items-center justify-between pl-8 pr-2 py-1.5 cursor-pointer select-none rounded-md text-xs transition ${
        isCurrentActive
          ? 'bg-indigo-600/20 text-white font-medium border-l-2 border-indigo-500'
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
      }`}
    >
      <div className="flex items-center gap-2 truncate pr-2">
        <Sparkles
          className={`w-3.5 h-3.5 shrink-0 ${
            isCurrentActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-400'
          }`}
        />
        <span className="truncate">{version.name}</span>
        <span className={`text-[10px] px-1.5 py-0.2 shrink-0 rounded border ${badge.style}`}>
          {badge.label}
        </span>
      </div>

      {/* Action Hover Controls */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleDuplicate}
          title="Duplicate Version"
          className="p-1 hover:text-slate-100 text-slate-400 hover:bg-slate-700/60 rounded"
        >
          <Copy className="w-3 h-3" />
        </button>
        <button
          onClick={handleDelete}
          title="Delete Version"
          className="p-1 hover:text-rose-400 text-slate-400 hover:bg-slate-700/60 rounded"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};