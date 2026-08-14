import React, { createContext, useEffect, useState, useMemo, useCallback } from 'react';
import {
  WorkspaceState,
  WorkspaceContextType,
  Project,
  Page,
  AIVersion,
  AIProvider,
  ViewportMode,
} from '../types/workspace';

const STORAGE_KEY = 'AI_WEBSITE_BUILDER_WORKSPACE_STATE_V1';

const VIEWPORT_PRESETS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 375, height: 812 },
};

const DEFAULT_SAMPLE_CODE = `import React from 'react';

export default function GeneratedPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          AI Workspace Active
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome to your AI Code Workspace
        </h1>
        <p className="text-slate-400 leading-relaxed">
          Paste your AI-generated React and Tailwind CSS components into the center editor to immediately inspect the live output.
        </p>
        <div className="flex gap-4 pt-2">
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg shadow-sm transition">
            Primary Action
          </button>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg border border-slate-700 transition">
            Secondary Action
          </button>
        </div>
      </div>
    </div>
  );
}`;

const SEED_DATA: WorkspaceState = {
  projects: [
    {
      id: 'proj-seed-1',
      name: 'Client SaaS Redesign',
      description: 'AI-generated code comparison for modern landing layout',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      activePageId: 'page-seed-1',
      pages: [
        {
          id: 'page-seed-1',
          name: 'Hero Section',
          slug: 'hero-section',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          activeVersionId: 'ver-seed-1',
          versions: [
            {
              id: 'ver-seed-1',
              name: 'Claude 3.7 - Variant A',
              provider: 'claude',
              code: DEFAULT_SAMPLE_CODE,
              createdAt: Date.now(),
              updatedAt: Date.now(),
              promptNotes: 'Initial output from screenshot upload',
            },
            {
              id: 'ver-seed-2',
              name: 'ChatGPT 4o - Variant B',
              provider: 'chatgpt',
              code: DEFAULT_SAMPLE_CODE.replace('Welcome to your AI Code Workspace', 'ChatGPT Generated Variant'),
              createdAt: Date.now(),
              updatedAt: Date.now(),
              promptNotes: 'Generated with high creative reasoning',
            },
          ],
        },
      ],
    },
  ],
  activeProjectId: 'proj-seed-1',
  activePageId: 'page-seed-1',
  activeVersionId: 'ver-seed-1',
  viewport: {
    mode: 'desktop',
    width: VIEWPORT_PRESETS.desktop.width,
    height: VIEWPORT_PRESETS.desktop.height,
    scale: 1,
    isRotated: false,
  },
  isSidebarCollapsed: false,
  isAutoSaveEnabled: true,
  lastSavedAt: Date.now(),
};

function loadInitialState(): WorkspaceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_DATA;
    const parsed = JSON.parse(raw) as WorkspaceState;
    if (!parsed.projects || !Array.isArray(parsed.projects) || parsed.projects.length === 0) {
      return SEED_DATA;
    }
    return parsed;
  } catch (error) {
    console.error('Failed to load workspace state from LocalStorage:', error);
    return SEED_DATA;
  }
}

export const WorkspaceContext = createContext<WorkspaceContextType | null>(null);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<WorkspaceState>(loadInitialState);

  // Sync to LocalStorage on every state mutation
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to persist workspace state to LocalStorage:', error);
    }
  }, [state]);

  // Derived Active Entities
  const activeProject = useMemo(() => {
    return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0] || null;
  }, [state.projects, state.activeProjectId]);

  const activePage = useMemo(() => {
    if (!activeProject) return null;
    return activeProject.pages.find((p) => p.id === state.activePageId) || activeProject.pages[0] || null;
  }, [activeProject, state.activePageId]);

  const activeVersion = useMemo(() => {
    if (!activePage) return null;
    return activePage.versions.find((v) => v.id === state.activeVersionId) || activePage.versions[0] || null;
  }, [activePage, state.activeVersionId]);

  const activeCode = useMemo(() => {
    return activeVersion ? activeVersion.code : '';
  }, [activeVersion]);

  // Project Actions
  const createProject = useCallback((name: string, description?: string): string => {
    const newProjectId = `proj-${Date.now()}`;
    const newPageId = `page-${Date.now()}`;
    const newVersionId = `ver-${Date.now()}`;

    const newVersion: AIVersion = {
      id: newVersionId,
      name: 'Claude - V1',
      provider: 'claude',
      code: DEFAULT_SAMPLE_CODE,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const newPage: Page = {
      id: newPageId,
      name: 'Main Page',
      slug: 'main',
      versions: [newVersion],
      activeVersionId: newVersionId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const newProject: Project = {
      id: newProjectId,
      name,
      description,
      pages: [newPage],
      activePageId: newPageId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
      activeProjectId: newProjectId,
      activePageId: newPageId,
      activeVersionId: newVersionId,
      lastSavedAt: Date.now(),
    }));

    return newProjectId;
  }, []);

  const updateProject = useCallback((projectId: string, updates: Partial<Pick<Project, 'name' | 'description'>>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, ...updates, updatedAt: Date.now() } : p
      ),
      lastSavedAt: Date.now(),
    }));
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setState((prev) => {
      const filtered = prev.projects.filter((p) => p.id !== projectId);
      const nextProject = filtered[0] || null;
      const nextPage = nextProject?.pages[0] || null;
      const nextVersion = nextPage?.versions[0] || null;

      return {
        ...prev,
        projects: filtered,
        activeProjectId: nextProject ? nextProject.id : null,
        activePageId: nextPage ? nextPage.id : null,
        activeVersionId: nextVersion ? nextVersion.id : null,
        lastSavedAt: Date.now(),
      };
    });
  }, []);

  const setActiveProject = useCallback((projectId: string) => {
    setState((prev) => {
      const targetProject = prev.projects.find((p) => p.id === projectId);
      if (!targetProject) return prev;
      const targetPage = targetProject.pages.find((p) => p.id === targetProject.activePageId) || targetProject.pages[0];
      const targetVersion = targetPage?.versions.find((v) => v.id === targetPage.activeVersionId) || targetPage?.versions[0];

      return {
        ...prev,
        activeProjectId: projectId,
        activePageId: targetPage ? targetPage.id : null,
        activeVersionId: targetVersion ? targetVersion.id : null,
      };
    });
  }, []);

  // Page Actions
  const createPage = useCallback((projectId: string, name: string, slug?: string): string => {
    const newPageId = `page-${Date.now()}`;
    const newVersionId = `ver-${Date.now()}`;
    const sanitizedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newVersion: AIVersion = {
      id: newVersionId,
      name: 'Claude - V1',
      provider: 'claude',
      code: DEFAULT_SAMPLE_CODE,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const newPage: Page = {
      id: newPageId,
      name,
      slug: sanitizedSlug,
      versions: [newVersion],
      activeVersionId: newVersionId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          pages: [...p.pages, newPage],
          activePageId: newPageId,
          updatedAt: Date.now(),
        };
      }),
      activeProjectId: projectId,
      activePageId: newPageId,
      activeVersionId: newVersionId,
      lastSavedAt: Date.now(),
    }));

    return newPageId;
  }, []);

  const updatePage = useCallback((projectId: string, pageId: string, updates: Partial<Pick<Page, 'name' | 'slug'>>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          pages: p.pages.map((pg) => (pg.id === pageId ? { ...pg, ...updates, updatedAt: Date.now() } : pg)),
          updatedAt: Date.now(),
        };
      }),
      lastSavedAt: Date.now(),
    }));
  }, []);

  const deletePage = useCallback((projectId: string, pageId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const remainingPages = p.pages.filter((pg) => pg.id !== pageId);
        const fallbackPage = remainingPages[0] || null;
        return {
          ...p,
          pages: remainingPages,
          activePageId: fallbackPage ? fallbackPage.id : null,
          updatedAt: Date.now(),
        };
      }),
      lastSavedAt: Date.now(),
    }));
  }, []);

  const setActivePage = useCallback((pageId: string) => {
    setState((prev) => {
      const currentProj = prev.projects.find((p) => p.id === prev.activeProjectId);
      if (!currentProj) return prev;
      const targetPage = currentProj.pages.find((pg) => pg.id === pageId);
      if (!targetPage) return prev;
      const targetVersion = targetPage.versions.find((v) => v.id === targetPage.activeVersionId) || targetPage.versions[0];

      return {
        ...prev,
        activePageId: pageId,
        activeVersionId: targetVersion ? targetVersion.id : null,
        projects: prev.projects.map((p) =>
          p.id === prev.activeProjectId ? { ...p, activePageId: pageId } : p
        ),
      };
    });
  }, []);

  // Version Actions
  const createVersion = useCallback(
    (projectId: string, pageId: string, name: string, provider: AIProvider, initialCode?: string): string => {
      const newVersionId = `ver-${Date.now()}`;
      const newVersion: AIVersion = {
        id: newVersionId,
        name,
        provider,
        code: initialCode !== undefined ? initialCode : DEFAULT_SAMPLE_CODE,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            pages: p.pages.map((pg) => {
              if (pg.id !== pageId) return pg;
              return {
                ...pg,
                versions: [...pg.versions, newVersion],
                activeVersionId: newVersionId,
                updatedAt: Date.now(),
              };
            }),
            updatedAt: Date.now(),
          };
        }),
        activeVersionId: newVersionId,
        lastSavedAt: Date.now(),
      }));

      return newVersionId;
    },
    []
  );

  const updateVersionCode = useCallback((projectId: string, pageId: string, versionId: string, code: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          pages: p.pages.map((pg) => {
            if (pg.id !== pageId) return pg;
            return {
              ...pg,
              versions: pg.versions.map((v) => (v.id === versionId ? { ...v, code, updatedAt: Date.now() } : v)),
              updatedAt: Date.now(),
            };
          }),
        };
      }),
      lastSavedAt: Date.now(),
    }));
  }, []);

  const updateVersion = useCallback(
    (
      projectId: string,
      pageId: string,
      versionId: string,
      updates: Partial<Pick<AIVersion, 'name' | 'provider' | 'promptNotes'>>
    ) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            pages: p.pages.map((pg) => {
              if (pg.id !== pageId) return pg;
              return {
                ...pg,
                versions: pg.versions.map((v) => (v.id === versionId ? { ...v, ...updates, updatedAt: Date.now() } : v)),
                updatedAt: Date.now(),
              };
            }),
          };
        }),
        lastSavedAt: Date.now(),
      }));
    },
    []
  );

  const deleteVersion = useCallback((projectId: string, pageId: string, versionId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          pages: p.pages.map((pg) => {
            if (pg.id !== pageId) return pg;
            const filteredVersions = pg.versions.filter((v) => v.id !== versionId);
            const fallbackVersion = filteredVersions[0] || null;
            return {
              ...pg,
              versions: filteredVersions,
              activeVersionId: fallbackVersion ? fallbackVersion.id : null,
              updatedAt: Date.now(),
            };
          }),
        };
      }),
      lastSavedAt: Date.now(),
    }));
  }, []);

  const duplicateVersion = useCallback((projectId: string, pageId: string, versionId: string): string => {
    const newVersionId = `ver-${Date.now()}`;
    let createdVersion: AIVersion | null = null;

    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          pages: p.pages.map((pg) => {
            if (pg.id !== pageId) return pg;
            const sourceVersion = pg.versions.find((v) => v.id === versionId);
            if (!sourceVersion) return pg;

            createdVersion = {
              ...sourceVersion,
              id: newVersionId,
              name: `${sourceVersion.name} (Copy)`,
              createdAt: Date.now(),
              updatedAt: Date.now(),
            };

            return {
              ...pg,
              versions: [...pg.versions, createdVersion],
              activeVersionId: newVersionId,
              updatedAt: Date.now(),
            };
          }),
        };
      }),
      activeVersionId: newVersionId,
      lastSavedAt: Date.now(),
    }));

    return newVersionId;
  }, []);

  const setActiveVersion = useCallback((versionId: string) => {
    setState((prev) => {
      return {
        ...prev,
        activeVersionId: versionId,
        projects: prev.projects.map((p) => {
          if (p.id !== prev.activeProjectId) return p;
          return {
            ...p,
            pages: p.pages.map((pg) => {
              if (pg.id !== prev.activePageId) return pg;
              return { ...pg, activeVersionId: versionId };
            }),
          };
        }),
      };
    });
  }, []);

  // Viewport & UI Actions
  const setViewportMode = useCallback((mode: ViewportMode) => {
    setState((prev) => ({
      ...prev,
      viewport: {
        ...prev.viewport,
        mode,
        width: VIEWPORT_PRESETS[mode].width,
        height: VIEWPORT_PRESETS[mode].height,
      },
    }));
  }, []);

  const setViewportScale = useCallback((scale: number) => {
    setState((prev) => ({
      ...prev,
      viewport: {
        ...prev.viewport,
        scale: Math.max(0.25, Math.min(2.0, scale)),
      },
    }));
  }, []);

  const toggleViewportRotation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      viewport: {
        ...prev.viewport,
        isRotated: !prev.viewport.isRotated,
        width: prev.viewport.height,
        height: prev.viewport.width,
      },
    }));
  }, []);

  const toggleSidebar = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isSidebarCollapsed: !prev.isSidebarCollapsed,
    }));
  }, []);

  const setAutoSave = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      isAutoSaveEnabled: enabled,
    }));
  }, []);

  const resetWorkspaceToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(SEED_DATA);
  }, []);

  const value: WorkspaceContextType = {
    state,
    activeProject,
    activePage,
    activeVersion,
    activeCode,
    createProject,
    updateProject,
    deleteProject,
    setActiveProject,
    createPage,
    updatePage,
    deletePage,
    setActivePage,
    createVersion,
    updateVersionCode,
    updateVersion,
    deleteVersion,
    duplicateVersion,
    setActiveVersion,
    setViewportMode,
    setViewportScale,
    toggleViewportRotation,
    toggleSidebar,
    setAutoSave,
    resetWorkspaceToDefault,
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
};