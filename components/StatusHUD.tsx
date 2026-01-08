
import React from 'react';
import { ResourceMetrics } from '../types';

interface StatusHUDProps {
  metrics: ResourceMetrics;
}

const StatusHUD: React.FC<StatusHUDProps> = ({ metrics }) => {
  return (
    <footer className="px-6 py-2 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between text-[11px] mono uppercase tracking-wider text-zinc-500">
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <span>CPU USAGE:</span>
          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${metrics.cpu}%` }}></div>
          </div>
          <span className="w-8">{metrics.cpu}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span>RAM USAGE (8GB):</span>
          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <div className="h-full bg-green-600 transition-all duration-1000" style={{ width: `${metrics.ram}%` }}></div>
          </div>
          <span className="w-8">{Math.floor((metrics.ram / 100) * 8)}GB</span>
        </div>
        <div className="flex items-center gap-2">
          <span>GPU/VRAM:</span>
          <div className="w-24 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <div className="h-full bg-zinc-700" style={{ width: `0%` }}></div>
          </div>
          <span>0 MB (N/A)</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="animate-pulse">● CONNECTED TO BINIOU CORE</span>
        <span>LATENCY: 42MS</span>
      </div>
    </footer>
  );
};

export default StatusHUD;
