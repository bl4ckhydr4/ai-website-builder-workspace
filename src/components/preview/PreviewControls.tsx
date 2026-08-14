import React from 'react';
import {
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';
import { useWorkspace } from '../../context/useWorkspace';
import { ViewportMode } from '../../types/workspace';

export const PreviewControls: React.FC = () => {
  const { state, setViewportMode, setViewportScale, toggleViewportRotation } = useWorkspace();
  const { mode, width, height, scale, isRotated } = state.viewport;

  const devices: { id: ViewportMode; label: string; icon: React.ReactNode }[] = [
    { id: 'desktop', label: 'Desktop', icon: <Monitor className="w-3.5 h-3.5" /> },
    { id: 'tablet', label: 'Tablet', icon: <Tablet className="w-3.5 h-3.5" /> },
    { id: 'mobile', label: 'Mobile', icon: <Smartphone className="w-3.5 h-3.5" /> },
  ];

  const handleZoomIn = () => setViewportScale(Math.min(scale + 0.1, 1.5));
  const handleZoomOut = () => setViewportScale(Math.max(scale - 0.1, 0.4));
  const handleResetZoom = () => setViewportScale(1.0);

  return (
    <div className="h-11 bg-slate-950 border-b border-slate-800 px-4 flex items-center justify-between select-none">
      {/* Device Mode Switcher */}
      <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
        {devices.map((device) => {
          const isActive = mode === device.id;
          return (
            <button
              key={device.id}
              onClick={() => setViewportMode(device.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {device.icon}
              <span>{device.label}</span>
            </button>
          );
        })}
      </div>

      {/* Viewport Dimension Metrics */}
      <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
        <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-slate-300">
          {width} × {height}px
        </span>
        <span className="text-slate-500">({Math.round(scale * 100)}%)</span>
      </div>

      {/* Orientation & Zoom Toolbar */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={toggleViewportRotation}
          title="Rotate Viewport Orientation"
          className={`p-1.5 rounded-md border transition ${
            isRotated
              ? 'bg-indigo-950/60 border-indigo-600/50 text-indigo-400'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <div className="h-4 w-px bg-slate-800 mx-0.5" />

        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-md transition"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleResetZoom}
          title="Reset Zoom (100%)"
          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-md transition text-xs font-mono"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-md transition"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};