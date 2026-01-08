
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  activeView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  const items = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: '🏠' },
    { id: AppView.WRITER, label: 'Writer', icon: '✍️' },
    { id: AppView.ART_STUDIO, label: 'Art Studio', icon: '🎨' },
    { id: AppView.CINEMA, label: 'Cinema', icon: '🎬' },
    { id: AppView.RADIO, label: 'Radio', icon: '📻' },
    { id: AppView.LIVE, label: 'Live', icon: '🎙️' },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shrink-0">B</div>
        <h1 className="hidden md:block text-xl font-bold tracking-tight text-white">Biniou<span className="text-zinc-500">.ai</span></h1>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeView === item.id 
              ? 'bg-zinc-900 text-indigo-400 border border-zinc-800' 
              : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="hidden md:block font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="hidden md:block p-3 bg-zinc-900/50 rounded-lg border border-zinc-800 text-xs text-zinc-500 space-y-1">
          <p>Model: Gemini 3.0-Flash</p>
          <p>Mode: Simulated Local</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-green-500 uppercase font-bold tracking-widest text-[10px]">Ready</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
