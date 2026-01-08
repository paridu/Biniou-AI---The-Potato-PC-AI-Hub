
import React from 'react';
import { AppView } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const cards = [
    { id: AppView.WRITER, title: 'Chat Intelligence', desc: 'Ask questions, write code, analyze data.', icon: '✍️', color: 'border-blue-500/20 hover:border-blue-500/50' },
    { id: AppView.ART_STUDIO, title: 'Biniou Art', desc: 'Generate photorealistic imagery in seconds.', icon: '🎨', color: 'border-purple-500/20 hover:border-purple-500/50' },
    { id: AppView.CINEMA, title: 'Motion Video', desc: 'AI-driven cinematography for local creators.', icon: '🎬', color: 'border-pink-500/20 hover:border-pink-500/50' },
    { id: AppView.RADIO, title: 'Broadcast Voice', desc: 'Natural text-to-speech for your projects.', icon: '📻', color: 'border-orange-500/20 hover:border-orange-500/50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => setView(card.id)}
            className={`flex flex-col text-left p-6 bg-zinc-900 rounded-2xl border ${card.color} transition-all group`}
          >
            <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{card.icon}</span>
            <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-zinc-500 group-hover:text-indigo-400 uppercase tracking-widest">
              Launch Module →
            </div>
          </button>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold text-white">Why Biniou?</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Generative AI shouldn't require a $2,000 GPU. Biniou is designed to give you the powers of 
              <span className="text-indigo-400 font-medium"> Gemini 3.0</span> through a sleek, 
              local-feeling interface. We handle the heavy lifting in the cloud, while you manage the 
              creative flow on your potato PC.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-sm text-zinc-300 border border-zinc-700">8GB RAM Optimized</span>
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-sm text-zinc-300 border border-zinc-700">No GPU Required</span>
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-sm text-zinc-300 border border-zinc-700">Multi-Modal Hub</span>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-2xl flex items-center justify-center border border-indigo-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
            <div className="text-8xl select-none animate-pulse">🥔</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
