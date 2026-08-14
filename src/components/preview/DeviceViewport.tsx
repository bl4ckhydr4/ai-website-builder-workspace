import React, { useMemo } from 'react';
import { useWorkspace } from '../../context/useWorkspace';
import { AlertTriangle } from 'lucide-react';

export const DeviceViewport: React.FC = () => {
  const { activeCode, state } = useWorkspace();
  const { width, height, scale, mode } = state.viewport;

  // Construct an isolated HTML srcDoc document containing Tailwind CDN, React, and Babel runtime
  const srcDoc = useMemo(() => {
    // Sanitization: Remove ES module import statements to run standalone with React global in iframe
    const sanitizedCode = activeCode
      .replace(/import\s+.*?from\s+['"].*?['"];?/g, '')
      .replace(/export\s+default\s+function/, 'function App')
      .replace(/export\s+default\s+/, 'const App = ');

    return `<!DOCTYPE html>
<html lang="en" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
      body { margin: 0; padding: 0; background-color: #020617; color: #f8fafc; font-family: ui-sans-serif, system-ui, sans-serif; }
      #error-container { display: none; padding: 1.5rem; background-color: #450a0a; color: #fecaca; border: 1px solid #991b1b; border-radius: 0.5rem; margin: 1rem; font-family: monospace; font-size: 0.75rem; white-space: pre-wrap; word-break: break-all; }
    </style>
  </head>
  <body class="h-full antialiased">
    <div id="error-container"></div>
    <div id="root" class="min-h-full"></div>

    <script type="text/babel">
      window.onerror = function(message, source, lineno, colno, error) {
        const errorBox = document.getElementById('error-container');
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.textContent = 'Runtime Error: ' + message;
        }
      };

      try {
        ${sanitizedCode}

        if (typeof App !== 'undefined') {
          const rootElement = document.getElementById('root');
          const root = ReactDOM.createRoot(rootElement);
          root.render(React.createElement(App));
        } else {
          document.getElementById('error-container').style.display = 'block';
          document.getElementById('error-container').textContent = 'Error: No default exported component found. Please declare "export default function ComponentName() { ... }"';
        }
      } catch (err) {
        const errorBox = document.getElementById('error-container');
        if (errorBox) {
          errorBox.style.display = 'block';
          errorBox.textContent = 'Compilation Error: ' + err.message;
        }
      }
    </script>
  </body>
</html>`;
  }, [activeCode]);

  if (!activeCode) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
        <AlertTriangle className="w-8 h-8 text-amber-500 mb-2" />
        <p className="text-sm">No code available to preview.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-8 flex items-center justify-center bg-slate-950/60 relative">
      {/* Background dot grid pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Responsive Device Wrapper */}
      <div
        className="transition-all duration-200 ease-out origin-center shrink-0 flex flex-col items-center justify-center"
        style={{
          transform: `scale(${scale})`,
        }}
      >
        <div
          className={`relative bg-slate-900 border border-slate-700 shadow-2xl rounded-lg overflow-hidden transition-all duration-200 ${
            mode === 'mobile'
              ? 'rounded-[36px] border-4 border-slate-700 shadow-indigo-500/5'
              : mode === 'tablet'
              ? 'rounded-[20px] border-4 border-slate-700'
              : 'rounded-lg'
          }`}
          style={{
            width: `${width}px`,
            height: `${height}px`,
          }}
        >
          {/* Mobile Speaker / Camera Notch decoration */}
          {mode === 'mobile' && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-full z-20 pointer-events-none" />
          )}

          {/* Sandboxed Live iframe */}
          <iframe
            title="Live Preview Sandbox"
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            className="w-full h-full border-none bg-slate-950"
          />
        </div>
      </div>
    </div>
  );
};