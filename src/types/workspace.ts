export type AIProvider = 'claude' | 'chatgpt' | 'gemini' | 'v0' | 'deepseek' | 'custom';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface AIVersion {
  id: string;
  name: string;
  provider: AIProvider;
  code: string;
  createdAt: number;
  updatedAt: number;
  promptNotes?: string;
}

export interface Page {
  id: string;
  name: string;
  slug: string;
  versions: AIVersion[];
  activeVersionId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  pages: Page[];
  activePageId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface ViewportState {
  mode: ViewportMode;
  width: number;
  height: number;
  scale: number;
  isRotated: boolean;
}

export interface WorkspaceState {
  projects: Project[];
  activeProjectId: string | null;
  activePageId: string | null;
  activeVersionId: string | null;
  viewport: ViewportState;
  isSidebarCollapsed: boolean;
  isAutoSaveEnabled: boolean;
  lastSavedAt: number | null;
}

export interface WorkspaceContextType {
  state: WorkspaceState;
  activeProject: Project | null;
  activePage: Page | null;
  activeVersion: AIVersion | null;
  activeCode: string;
  
  // Project Actions
  createProject: (name: string, description?: string) => string;
  updateProject: (projectId: string, updates: Partial<Pick<Project, 'name' | 'description'>>) => void;
  deleteProject: (projectId: string) => void;
  setActiveProject: (projectId: string) => void;

  // Page Actions
  createPage: (projectId: string, name: string, slug?: string) => string;
  updatePage: (projectId: string, pageId: string, updates: Partial<Pick<Page, 'name' | 'slug'>>) => void;
  deletePage: (projectId: string, pageId: string) => void;
  setActivePage: (pageId: string) => void;

  // Version Actions
  createVersion: (
    projectId: string,
    pageId: string,
    name: string,
    provider: AIProvider,
    initialCode?: string
  ) => string;
  updateVersionCode: (projectId: string, pageId: string, versionId: string, code: string) => void;
  updateVersion: (
    projectId: string,
    pageId: string,
    versionId: string,
    updates: Partial<Pick<AIVersion, 'name' | 'provider' | 'promptNotes'>>
  ) => void;
  deleteVersion: (projectId: string, pageId: string, versionId: string) => void;
  duplicateVersion: (projectId: string, pageId: string, versionId: string) => string;
  setActiveVersion: (versionId: string) => void;

  // Viewport & UI Actions
  setViewportMode: (mode: ViewportMode) => void;
  setViewportScale: (scale: number) => void;
  toggleViewportRotation: () => void;
  toggleSidebar: () => void;
  setAutoSave: (enabled: boolean) => void;
  resetWorkspaceToDefault: () => void;
}