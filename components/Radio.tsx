
import React, { useState, useRef } from 'react';
import { geminiService, decodeBase64, decodeAudioData } from '../services/geminiService';

const Radio: React.FC = () => {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState('Kore');
  const [isGenerating, setIsGenerating] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const voices = [
    { id: 'Kore', name: 'Kore (Male / Neutral)' },
    { id: 'Puck', name: 'Puck (Brisk / Energetic)' },
    { id: 'Charon', name: 'Charon (Deep / Narrative)' },
    { id: 'Fenrir', name: 'Fenrir (Dark / Intense)' },
  ];

  const handlePlay = async () => {
    if (!text.trim() || isGenerating) return;
    setIsGenerating(true);

    try {
      const base64Audio = await geminiService.textToSpeech(text, voice);
      
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const ctx = audioContextRef.current;
      const bytes = decodeBase64(base64Audio);
      const audioBuffer = await decodeAudioData(bytes, ctx, 24000, 1);
      
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    } catch (error) {
      console.error(error);
      alert("Voice synthesis failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-6 shadow-2xl">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-orange-500/20 text-orange-500 rounded-2xl flex items-center justify-center text-2xl">📻</div>
          <div>
            <h3 className="text-xl font-bold text-white">Broadcast Audio</h3>
            <p className="text-sm text-zinc-500">Neural text-to-speech (PCM 24kHz).</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Select Voice</label>
            <div className="grid grid-cols-2 gap-2">
              {voices.map(v => (
                <button
                  key={v.id}
                  onClick={() => setVoice(v.id)}
                  className={`px-4 py-3 rounded-xl text-left text-sm font-medium border transition-all ${
                    voice === v.id 
                    ? 'bg-orange-600/20 border-orange-500 text-orange-400' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Message</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to speak..."
              className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
            />
          </div>

          <button
            onClick={handlePlay}
            disabled={isGenerating || !text.trim()}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-3 ${
              isGenerating 
              ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' 
              : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/10'
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ENCODING SIGNAL...
              </>
            ) : (
              <>
                <span>▶</span> BROADCAST MESSAGE
              </>
            )}
          </button>
        </div>
      </div>

      <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center gap-6">
        {[...Array(24)].map((_, i) => (
          <div 
            key={i} 
            className={`w-1 bg-orange-500/40 rounded-full transition-all duration-300 ${isGenerating ? 'animate-[pulse_0.5s_infinite]' : 'h-2'}`}
            style={{ 
              height: isGenerating ? `${Math.random() * 40 + 10}px` : '4px',
              animationDelay: `${i * 0.05}s` 
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Radio;
