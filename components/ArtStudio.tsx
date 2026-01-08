
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const ArtStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "9:16">("1:1");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const url = await geminiService.generateImage(prompt, aspectRatio);
      setGeneratedImage(url);
    } catch (error) {
      console.error(error);
      alert("Failed to synthesize image.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl space-y-6">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A futuristic potato floating in cyber-space, 4k, neon lights"
              className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Aspect Ratio</label>
            <div className="grid grid-cols-3 gap-2">
              {(["1:1", "16:9", "9:16"] as const).map(ratio => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                    aspectRatio === ratio 
                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-600 rounded-2xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/10"
          >
            {isLoading ? 'SYNTHESIZING...' : 'GENERATE ART'}
          </button>
        </div>

        <div className="p-4 bg-indigo-900/10 border border-indigo-500/20 rounded-2xl">
          <p className="text-xs text-indigo-400 leading-relaxed">
            <span className="font-bold">Optimization:</span> Biniou uses remote tensor cores for generation. This process bypasses your local CPU limitations entirely.
          </p>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl h-[600px] flex items-center justify-center overflow-hidden relative group">
          {generatedImage ? (
            <>
              <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
              <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                  href={generatedImage} 
                  download="biniou-art.png"
                  className="px-4 py-2 bg-black/60 backdrop-blur-md rounded-lg text-xs font-bold text-white hover:bg-indigo-600 transition-colors"
                >
                  DOWNLOAD
                </a>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center text-center p-12">
              <div className="w-24 h-24 rounded-3xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-5xl mb-6 shadow-inner">🖼️</div>
              <h3 className="text-xl font-bold text-white mb-2">Art Canvas</h3>
              <p className="text-zinc-500 max-w-sm">Enter a description and hit generate to see the neural network's visual output.</p>
            </div>
          )}

          {isLoading && (
            <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <span className="mono text-xs text-indigo-400 animate-pulse tracking-widest">CALCULATING VECTORS...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtStudio;
