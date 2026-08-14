import React, { useState } from 'react';
import { Save, Check, Code, Sparkles, ChevronRight, FileCode } from 'lucide-react';
import { useWorkspace } from '../../context/useWorkspace';
import { AIProvider } from '../../types/workspace';

const PROVIDER_COLORS: Record<AIProvider, string> = {
  claude: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  chatgpt: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  gemini: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  v0: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  deepseek: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  custom: 'text-slate-400 bg-slate-400/10 border-slate-400/20',
};

export const EditorHeader: React.FC = () => {
  const { activeProject, activePage, activeVersion, state, updateVersionCode } = useWorkspace();
  const [justSaved, setJustSaved] = useState(false);

  const handleManualSave = () => {
    if (!activeProject || !activePage || !activeVersion) return;
    updateVersionCode(activeProject.id, activePage.id, activeVersion.id, activeVersion.code);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1500);
  };

  if (!activeVersion || !activePage || !activeProject) {
    return (
      <div className="h-10 bg-slate-950 border-b border-slate-800 px-4 flex items-center text-xs text-slate-500">
        No active file selected
      </div>
    );
  }

  const badgeColor = PROVIDER_COLORS[activeVersion.provider] || PROVIDER_COLORS.custom;

  return (
    <div className="h-11 bg-slate-950 border-b border-slate-800 px-4 flex items-center justify-between select-none">
      {/* Breadcrumb Path */}
      <div className="flex items-center gap-1.5 text-xs text-slate-400 truncate max-w-[60%]">
        <span className="font-medium text-slate-300 truncate">{activeProject.name}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        <div className="flex items-center gap-1 truncate">
          <FileCode className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{activePage.name}</span>
        </div>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        <div className="flex items-center gap-1 font-semibold text-slate-200 truncate">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="truncate">{activeVersion.name}</span>
        </div>
        <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border ml-1 ${badgeColor}`}>
          {activeVersion.provider}
        </span>
      </div>

      {/* Status & Save Button */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>{state.isAutoSaveEnabled ? 'Auto-save Active' : 'Manual Save'}</span>
        </div>

        <button
          onClick={handleManualSave}
          disabled={justSaved}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition ${
            justSaved
              ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300'
              : 'bg-slate-900 border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-slate-600 active:scale-95'
          }`}
        >
          {justSaved ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Saved</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5 text-slate-400" />
              <span>Save</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};