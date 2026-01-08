
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  activeView: AppView;
}

const Header: React.FC<HeaderProps> = ({ activeView }) => {
  const titles: Record<AppView, string> = {
    [AppView.DASHBOARD]: 'System Overview',
    [AppView.WRITER]: 'Text Intelligence',
    [AppView.ART_STUDIO]: 'Visual Synthesis',
    [AppView.CINEMA]: 'Kinetic Motion',
    [AppView.RADIO]: 'Audio Transmission',
    [AppView.LIVE]: 'Neural Flux (Live)',
  };

  const descriptions: Record<AppView, string> = {
    [AppView.DASHBOARD]: 'Monitor your potato-powered AI cluster.',
    [AppView.WRITER]: 'Draft articles, code, and logical proofs.',
    [AppView.ART_STUDIO]: 'Generate 2K assets on zero VRAM hardware.',
    [AppView.CINEMA]: 'Motion generation via cloud-hybrid processing.',
    [AppView.RADIO]: 'Clean, multi-speaker text-to-speech engine.',
    [AppView.LIVE]: 'Real-time low-latency neural conversation.',
  };

  return (
    <header className="px-8 pt-8 pb-4 border-b border-zinc-900">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100">{titles[activeView]}</h2>
          <p className="text-zinc-500 mt-1">{descriptions[activeView]}</p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            <span className="text-zinc-400">Node: Local-01</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-zinc-400">Sync Active</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
