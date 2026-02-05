
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

export const AIWisdom: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [fullText, setFullText] = useState<string | null>(null);
  const typingTimer = useRef<any>(null);

  const generateWisdom = async (type: 'roast' | 'wholesome' | 'advice') => {
    setLoading(true);
    setFullText(null);
    setDisplayedText("");
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let prompt = "";
      
      if (type === 'roast') {
        prompt = "Write a short, funny, lighthearted birthday roast for a brother. Use slang like 'bro', 'legend', 'chill'. Under 40 words.";
      } else if (type === 'wholesome') {
        prompt = "Write a heartfelt birthday wish for a brother. Mention he's the best. Under 40 words.";
      } else {
        prompt = "Give cool big brother life advice for someone's birthday. Modern, trendy vibe. Under 40 words.";
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const text = response.text || "AI is out for cake!";
      setFullText(text);
    } catch (error) {
      setFullText("The Oracle is busy partying! Happy Birthday!");
    } finally {
      setLoading(false);
    }
  };

  // Typing effect
  useEffect(() => {
    if (fullText) {
      let i = 0;
      setDisplayedText("");
      clearInterval(typingTimer.current);
      typingTimer.current = setInterval(() => {
        setDisplayedText((prev) => prev + fullText.charAt(i));
        i++;
        if (i >= fullText.length) {
          clearInterval(typingTimer.current);
        }
      }, 30);
    }
    return () => clearInterval(typingTimer.current);
  }, [fullText]);

  return (
    <section className="space-y-6 py-4">
      <div className="bg-slate-900/40 rounded-[2.5rem] p-8 border border-slate-800 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <i className="fas fa-brain text-6xl text-blue-500"></i>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="text-left space-y-1">
            <h2 className="text-2xl font-black text-white tracking-tight">GEMINI ORACLE</h2>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">Neural Birthday Intelligence</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'roast', icon: 'fa-fire', color: 'red' },
              { id: 'wholesome', icon: 'fa-heart', color: 'pink' },
              { id: 'advice', icon: 'fa-bolt', color: 'blue' }
            ].map((btn) => (
              <button 
                key={btn.id}
                onClick={() => generateWisdom(btn.id as any)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-${btn.color}-500/50 hover:bg-${btn.color}-500/10 transition-all active:scale-90`}
              >
                <i className={`fas ${btn.icon} text-${btn.color}-400 text-xl`}></i>
                <span className="text-[10px] font-black uppercase text-slate-400">{btn.id}</span>
              </button>
            ))}
          </div>

          <div className="min-h-[140px] p-6 bg-black/40 rounded-3xl border border-white/5 font-mono text-sm relative group">
            {/* Terminal Decorations */}
            <div className="flex gap-1.5 absolute top-3 left-4">
              <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
            </div>

            <div className="mt-4">
              {loading ? (
                <div className="flex items-center gap-2 text-blue-400">
                  <span className="animate-pulse">&gt; Initializing neural link...</span>
                  <div className="w-1.5 h-4 bg-blue-400 animate-blink"></div>
                </div>
              ) : displayedText ? (
                <div className="text-slate-300 leading-relaxed italic">
                  <span className="text-blue-400 mr-2 font-bold">$</span>
                  {displayedText}
                  <span className="w-2 h-4 bg-blue-500 inline-block ml-1 animate-blink align-middle"></span>
                </div>
              ) : (
                <p className="text-slate-600 italic mt-2">Select a neural path to begin...</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 0.8s infinite;
        }
      `}</style>
    </section>
  );
};
