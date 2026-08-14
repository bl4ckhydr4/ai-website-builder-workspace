import React from 'react';
import { PreviewControls } from './PreviewControls';
import { DeviceViewport } from './DeviceViewport';

export const LivePreview: React.FC = () => {
  return (
    <section className="flex-1 h-full flex flex-col bg-slate-950 overflow-hidden select-none">
      {/* Top Preview Controls Bar */}
      <PreviewControls />

      {/* Main Viewport Workspace */}
      <DeviceViewport />
    </section>
  );
};