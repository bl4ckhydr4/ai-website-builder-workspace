import React, { useCallback } from 'react';
import Editor, { OnMount, OnChange } from '@monaco-editor/react';
import { useWorkspace } from '../../context/useWorkspace';
import { EditorHeader } from './EditorHeader';
import { Code2 } from 'lucide-react';

export const CodeEditor: React.FC = () => {
  const { activeProject, activePage, activeVersion, activeCode, updateVersionCode } = useWorkspace();

  const handleEditorChange: OnChange = useCallback(
    (value) => {
      if (!activeProject || !activePage || !activeVersion) return;
      if (value !== undefined) {
        updateVersionCode(activeProject.id, activePage.id, activeVersion.id, value);
      }
    },
    [activeProject, activePage, activeVersion, updateVersionCode]
  );

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    // Enable JSX/TSX syntax defaults in Monaco
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.Latest,
      allowNonTextExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.languages.typescript.ModuleKind.CommonJS,
      noEmit: true,
      jsx: monaco.languages.typescript.JsxEmit.React,
      jsxFactory: 'React.createElement',
      reactNamespace: 'React',
      allowJs: true,
    });

    // Custom dark background matching Tailwind Slate 950
    monaco.editor.defineTheme('ai-workspace-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '64748b', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c084fc' },
        { token: 'string', foreground: '34d399' },
        { token: 'number', foreground: 'f59e0b' },
        { token: 'tag', foreground: '60a5fa' },
        { token: 'attribute.name', foreground: '93c5fd' },
      ],
      colors: {
        'editor.background': '#030712', // slate/gray-950
        'editor.foreground': '#e2e8f0',
        'editor.lineHighlightBackground': '#0f172a80',
        'editorCursor.foreground': '#6366f1',
        'editorLineNumber.foreground': '#475569',
        'editorLineNumber.activeForeground': '#94a3b8',
        'editorIndentGuide.background': '#1e293b',
        'editorIndentGuide.activeBackground': '#334155',
      },
    });

    monaco.editor.setTheme('ai-workspace-dark');
  };

  if (!activeVersion) {
    return (
      <div className="flex-1 h-full bg-slate-950 flex flex-col items-center justify-center text-slate-500 select-none">
        <Code2 className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
        <p className="text-sm font-medium text-slate-400">No version selected</p>
        <p className="text-xs text-slate-600 mt-1">
          Select or create an AI Version from the explorer sidebar to begin editing.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-full flex flex-col bg-slate-950 overflow-hidden border-r border-slate-800">
      <EditorHeader />
      <div className="flex-1 relative w-full h-full">
        <Editor
          height="100%"
          width="100%"
          defaultLanguage="typescript"
          language="typescript"
          path={`file:///${activeVersion.id}.tsx`}
          value={activeCode}
          theme="ai-workspace-dark"
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            fontSize: 13,
            lineHeight: 20,
            fontFamily: "JetBrains Mono, Menlo, Monaco, 'Courier New', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 2,
            lineNumbers: 'on',
            folding: true,
            glyphMargin: false,
            padding: { top: 12, bottom: 12 },
            renderLineHighlight: 'all',
            suggestOnTriggerCharacters: true,
            formatOnPaste: true,
            smoothScrolling: true,
          }}
        />
      </div>
    </div>
  );
};