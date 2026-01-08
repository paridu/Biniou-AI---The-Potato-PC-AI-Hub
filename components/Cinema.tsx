
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const Cinema: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'generating' | 'downloading'>('idle');

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) return;
    setStatus('generating');
    setVideoUrl(null);

    try {
      let operation = await geminiService.startVideoGeneration(prompt);
      
      // Polling loop
      while (!operation.done) {
        await new Promise(r => setTimeout(r, 10000));
        operation = await geminiService.pollVideoStatus(operation);
      }

      setStatus('downloading');
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      }
    } catch (error) {
      console.error(error);
      alert("Video synthesis failed.");
    } finally {
      setStatus('idle');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-pink-500/20 text-pink-500 rounded-2xl flex items-center justify-center text-2xl">🎬</div>
          <div>
            <h3 className="text-xl font-bold text-white">Video Motion Lab</h3>
            <p className="text-sm text-zinc-500">Transform text into 720p motion content.</p>
          </div>
        </div>

        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the motion scene (e.g. A retro-style space shuttle landing on a pink neon moon)..."
            className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-sm focus:outline-none focus:border-pink-500 transition-colors resize-none"
          />
          <button
            onClick={handleGenerateVideo}
            disabled={status !== 'idle' || !prompt.trim()}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition-all shadow-lg ${
              status === 'idle' 
              ? 'bg-pink-600 hover:bg-pink-500 text-white shadow-pink-600/10' 
              : 'bg-zinc-800 text-zinc-500 cursor-wait'
            }`}
          >
            {status === 'generating' ? 'PROCESSING NEURAL MOTION (EST. 2-5 MINS)...' : 
             status === 'downloading' ? 'FINALIZING RENDER...' : 'START RENDER'}
          </button>
        </div>
      </div>

      <div className="aspect-video bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex items-center justify-center relative">
        {videoUrl ? (
          <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
        ) : (
          <div className="text-center p-12">
            <div className="text-6xl mb-6 grayscale opacity-20">📽️</div>
            <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">Waiting for source input</p>
          </div>
        )}

        {status !== 'idle' && (
          <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md flex flex-col items-center justify-center">
            <div className="w-64 h-2 bg-zinc-900 rounded-full overflow-hidden mb-6">
              <div className="h-full bg-pink-500 animate-[loading_2s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="mono text-xs text-pink-500 animate-pulse uppercase">Kinetic Compute Active</span>
              <p className="text-[10px] text-zinc-500 max-w-xs text-center">Video generation is heavy. Even cloud clusters take time to calculate light and motion vectors.</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  );
};

export default Cinema;
