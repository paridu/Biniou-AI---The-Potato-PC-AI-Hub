
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { encodeAudio, decodeBase64, decodeAudioData } from '../services/geminiService';

const LiveSession: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const startSession = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              
              const pcmBlob = {
                data: encodeAudio(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };

              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const buffer = await decodeAudioData(decodeBase64(base64Audio), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = buffer;
              source.connect(outputCtx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => {
                try { s.stop(); } catch (e) {}
              });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }

            if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text;
              setTranscription(prev => {
                const newLines = [...prev];
                if (newLines.length > 0 && newLines[newLines.length - 1].startsWith("Gemini:")) {
                  newLines[newLines.length - 1] += text;
                } else {
                  newLines.push("Gemini: " + text);
                }
                return newLines.slice(-5);
              });
            }
          },
          onerror: (e) => console.error("Live Error", e),
          onclose: () => setIsActive(false),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { 
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } 
          },
          systemInstruction: 'You are Gemini Live. Be conversational, direct, and audio-first.',
          outputAudioTranscription: {}
        },
      });

      sessionRef.current = await sessionPromise;
      setIsActive(true);
    } catch (error) {
      console.error(error);
      alert("Failed to access microphone or connect to Live API.");
    }
  };

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    setIsActive(false);
  };

  useEffect(() => {
    return () => stopSession();
  }, []);

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-500">
      <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-700 relative ${
        isActive 
        ? 'bg-indigo-600 shadow-[0_0_80px_rgba(79,70,229,0.3)] animate-pulse scale-110' 
        : 'bg-zinc-800 scale-100 shadow-inner'
      }`}>
        <div className="text-5xl">{isActive ? '🎙️' : '💤'}</div>
        
        {isActive && (
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500/30 animate-[ping_2s_linear_infinite]"></div>
        )}
      </div>

      <div className="text-center space-y-2">
        <h3 className={`text-2xl font-bold transition-colors ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`}>
          {isActive ? 'Live Neural Link Established' : 'Voice Core Dormant'}
        </h3>
        <p className="text-sm text-zinc-500 max-w-xs mx-auto">
          Low-latency audio interaction powered by Gemini Native Audio. Optimized for zero-latency potato setups.
        </p>
      </div>

      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-6 min-h-[180px] flex flex-col justify-end shadow-2xl">
        <div className="space-y-3">
          {transcription.length === 0 ? (
            <p className="text-zinc-600 text-sm mono italic text-center py-8">Waiting for voice input or server response...</p>
          ) : (
            transcription.map((line, idx) => (
              <p key={idx} className="text-zinc-400 text-sm mono leading-relaxed animate-in fade-in slide-in-from-bottom-2">
                <span className="text-indigo-500 font-bold mr-2">_</span> {line}
              </p>
            ))
          )}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={isActive ? stopSession : startSession}
          className={`px-12 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl active:scale-95 ${
            isActive 
            ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/20' 
            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
          }`}
        >
          {isActive ? 'DISCONNECT LINK' : 'INITIALIZE LINK'}
        </button>

        <div className="flex items-center gap-4 text-[10px] mono text-zinc-600 uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-zinc-800'}`}></div>
            <span>Encrypted Stream</span>
          </div>
          <span>•</span>
          <span>16kHz IN / 24kHz OUT</span>
        </div>
      </div>
    </div>
  );
};

export default LiveSession;
