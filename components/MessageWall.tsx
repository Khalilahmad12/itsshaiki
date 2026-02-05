
import React, { useState } from 'react';

export const MessageWall: React.FC = () => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const messages = [
    { from: 'Mom', text: 'To my first baby - keep shining brighter every year. We love you!', color: 'pink', icon: 'fa-heart' },
    { from: 'Dad', text: 'Focus on the goal, but enjoy the ride. Proud of you!', color: 'blue', icon: 'fa-crown' },
    { from: 'Sister', text: 'You are still my favorite annoying person. Happy bday nerd!', color: 'purple', icon: 'fa-ghost' },
    { from: 'Best Bro', text: 'Tonight is gonna be a movie. Get ready legend! 🎥', color: 'yellow', icon: 'fa-bolt' },
    { from: 'Grandpa', text: 'Strength and wisdom to you, my boy. Enjoy your day.', color: 'green', icon: 'fa-star' },
  ];

  const shareUrl = window.location.href;
  const shareText = "My brother's surprise page is live! Check the vibes: ";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) { console.error(err); }
  };

  return (
    <section className="space-y-8 py-8">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-3xl font-black text-white italic tracking-tighter">THE VIBE STREAM</h2>
        <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
      </div>

      <div className="columns-1 gap-4 space-y-4 px-2">
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`break-inside-avoid relative p-6 rounded-[2rem] bg-slate-900 border border-white/5 shadow-xl transition-all hover:scale-[1.02] animate-messagePop`}
            style={{ animationDelay: `${i * 150}ms` }}
          >
            {/* Unique Color Glow */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-${msg.color}-500/10 blur-[40px] -z-10`} />
            
            <div className="flex justify-between items-start mb-4">
              <span className={`text-${msg.color}-400 font-black text-sm tracking-widest uppercase`}>
                From {msg.from}
              </span>
              <i className={`fas ${msg.icon} text-${msg.color}-400/40`}></i>
            </div>
            
            <p className="text-slate-200 text-lg font-medium leading-relaxed mb-4">
              "{msg.text}"
            </p>

            <div className="flex gap-2">
              {['❤️', '🔥', '🙌'].map((emoji, idx) => (
                <span key={idx} className="bg-white/5 px-2 py-1 rounded-full text-xs hover:bg-white/10 cursor-pointer">
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <button 
          onClick={() => setShowShareModal(true)}
          className="group relative px-8 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10"
        >
          <div className="absolute inset-0 bg-blue-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 group-hover:text-white flex items-center gap-2">
            <i className="fas fa-paper-plane"></i>
            INVITE MORE VIBES
          </span>
        </button>
      </div>

      {/* Share Modal - Reuse existing logic but with better styling */}
      {showShareModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 w-full max-w-sm rounded-[3rem] border border-white/10 p-8 space-y-8 shadow-3xl">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black text-white italic tracking-tight">SHARE SURPRISE</h3>
              <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-white w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-black rounded-2xl border border-white/5 flex items-center gap-3">
                <span className="text-xs text-slate-500 truncate flex-1">{shareUrl}</span>
                <button onClick={handleCopy} className={`px-4 py-2 rounded-xl text-xs font-bold ${copied ? 'bg-green-500' : 'bg-blue-600'} text-white`}>
                  {copied ? 'DONE' : 'COPY'}
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <a href={`https://wa.me/?text=${encodeURIComponent(shareText + shareUrl)}`} className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex flex-col items-center gap-2 text-green-400 font-bold text-xs">
                  <i className="fab fa-whatsapp text-2xl"></i> WHATSAPP
                </a>
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`} className="p-4 bg-blue-400/10 border border-blue-400/20 rounded-2xl flex flex-col items-center gap-2 text-blue-400 font-bold text-xs">
                  <i className="fab fa-twitter text-2xl"></i> TWITTER
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes messagePop {
          from { transform: scale(0.9) translateY(20px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-messagePop {
          animation: messagePop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </section>
  );
};
