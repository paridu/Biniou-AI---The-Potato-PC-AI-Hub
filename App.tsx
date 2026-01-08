
import React, { useState, useEffect } from 'react';
import { AppView, ResourceMetrics } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatusHUD from './components/StatusHUD';
import Dashboard from './components/Dashboard';
import Writer from './components/Writer';
import ArtStudio from './components/ArtStudio';
import Cinema from './components/Cinema';
import Radio from './components/Radio';
import LiveSession from './components/LiveSession';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [metrics, setMetrics] = useState<ResourceMetrics>({ cpu: 12, ram: 42, vram: 0 });

  // Simulate local resource usage for flavor
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.floor(Math.random() * 15) + 5,
        ram: Math.min(prev.ram + (Math.random() > 0.5 ? 0.1 : -0.1), 95),
        vram: 0 // Potato PC has no dedicated GPU!
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard setView={setCurrentView} />;
      case AppView.WRITER: return <Writer />;
      case AppView.ART_STUDIO: return <ArtStudio />;
      case AppView.CINEMA: return <Cinema />;
      case AppView.RADIO: return <Radio />;
      case AppView.LIVE: return <LiveSession />;
      default: return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar activeView={currentView} setView={setCurrentView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeView={currentView} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {renderView()}
          </div>
        </main>

        {/* Footer Status Bar */}
        <StatusHUD metrics={metrics} />
      </div>
    </div>
  );
};

export default App;
