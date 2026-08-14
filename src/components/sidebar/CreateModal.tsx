import React, { useState, useEffect } from 'react';
import { X, Sparkles, FolderPlus, FilePlus } from 'lucide-react';
import { useWorkspace } from '../../context/useWorkspace';
import { AIProvider } from '../../types/workspace';

export type CreateModalMode = 'project' | 'page' | 'version' | null;

interface CreateModalProps {
  mode: CreateModalMode;
  targetProjectId?: string;
  targetPageId?: string;
  onClose: () => void;
}

export const CreateModal: React.FC<CreateModalProps> = ({
  mode,
  targetProjectId,
  targetPageId,
  onClose,
}) => {
  const { state, createProject, createPage, createVersion } = useWorkspace();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [slug, setSlug] = useState('');
  const [provider, setProvider] = useState<AIProvider>('claude');
  const [initialCode, setInitialCode] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(targetProjectId || state.projects[0]?.id || '');
  const [selectedPageId, setSelectedPageId] = useState(targetPageId || '');

  useEffect(() => {
    if (targetProjectId) setSelectedProjectId(targetProjectId);
  }, [targetProjectId]);

  useEffect(() => {
    if (targetPageId) {
      setSelectedPageId(targetPageId);
    } else {
      const proj = state.projects.find((p) => p.id === selectedProjectId);
      setSelectedPageId(proj?.pages[0]?.id || '');
    }
  }, [targetPageId, selectedProjectId, state.projects]);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (mode === 'project') {
      createProject(name.trim(), description.trim());
    } else if (mode === 'page') {
      if (!selectedProjectId) return;
      createPage(selectedProjectId, name.trim(), slug.trim() || undefined);
    } else if (mode === 'version') {
      if (!selectedProjectId || !selectedPageId) return;
      createVersion(
        selectedProjectId,
        selectedPageId,
        name.trim(),
        provider,
        initialCode.trim() ? initialCode : undefined
      );
    }

    onClose();
  };

  const getTitle = () => {
    switch (mode) {
      case 'project':
        return { text: 'Create New Project', icon: <FolderPlus className="w-5 h-5 text-indigo-400" /> };
      case 'page':
        return { text: 'Add Page', icon: <FilePlus className="w-5 h-5 text-emerald-400" /> };
      case 'version':
        return { text: 'Add AI Variant Version', icon: <Sparkles className="w-5 h-5 text-amber-400" /> };
    }
  };

  const modalInfo = getTitle();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2.5 font-semibold text-slate-100 text-sm">
            {modalInfo.icon}
            <span>{modalInfo.text}</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 transition p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {mode !== 'project' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Target Project</label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-hidden focus:border-indigo-500 transition"
              >
                {state.projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    {proj.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mode === 'version' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Target Page</label>
              <select
                value={selectedPageId}
                onChange={(e) => setSelectedPageId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-hidden focus:border-indigo-500 transition"
              >
                {state.projects
                  .find((p) => p.id === selectedProjectId)
                  ?.pages.map((pg) => (
                    <option key={pg.id} value={pg.id}>
                      {pg.name}
                    </option>
                  ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              {mode === 'project' ? 'Project Name' : mode === 'page' ? 'Page Name' : 'Version Label'}
            </label>
            <input
              type="text"
              autoFocus
              required
              placeholder={
                mode === 'project'
                  ? 'e.g. E-Commerce Redesign'
                  : mode === 'page'
                  ? 'e.g. Pricing Table'
                  : 'e.g. Claude 3.7 - High Contrast'
              }
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 transition"
            />
          </div>

          {mode === 'project' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Description (Optional)</label>
              <textarea
                rows={2}
                placeholder="Client design sprint notes or context..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 transition resize-none"
              />
            </div>
          )}

          {mode === 'page' && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Slug / URL Key (Optional)</label>
              <input
                type="text"
                placeholder="e.g. pricing-table"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 transition"
              />
            </div>
          )}

          {mode === 'version' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">AI Provider</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['claude', 'chatgpt', 'gemini', 'v0', 'deepseek', 'custom'] as AIProvider[]).map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={() => setProvider(prov)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border text-center transition capitalize ${
                        provider === prov
                          ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {prov}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Initial Code (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Paste JSX / React code directly or leave blank for boilerplate..."
                  value={initialCode}
                  onChange={(e) => setInitialCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-300 placeholder-slate-600 focus:outline-hidden focus:border-indigo-500 transition resize-none"
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-sm"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};