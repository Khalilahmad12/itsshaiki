import React, { useState, useEffect, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Hero } from './components/Hero';
import { MemoryGallery } from './components/MemoryGallery';
import { AIWisdom } from './components/AIWisdom';
import { MessageWall } from './components/MessageWall';
import { CountdownTimer } from './components/CountdownTimer';
import { SurpriseSequence } from './components/SurpriseSequence';
import { MusicPlayer } from './components/MusicPlayer';

type AppState = 'initial' | 'sequence' | 'celebrating';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('initial');
  const [isDiscoMode, setIsDiscoMode] = useState(false);

  const triggerConfetti = (isSpecial = false) => {
    const duration = isSpecial ? 5 * 1000 : 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: isSpecial ? 45 : 30, spread: 360, ticks: isSpecial ? 100 : 60, zIndex: 1000 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = (isSpecial ? 100 : 50) * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      
      if (isSpecial) {
        confetti({ ...defaults, particleCount: 20, colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'], origin: { x: 0.5, y: 0.5 } });
      }
    }, 250);
  };

  const handleStart = () => {
    setAppState('sequence');
  };

  const triggerEasterEgg = useCallback(() => {
    if (isDiscoMode) return;
    setIsDiscoMode(true);
    triggerConfetti(true);
    
    // Play a silly sound effect for the Easter egg
    const sillySound = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3");
    sillySound.volume = 0.5;
    sillySound.play().catch(() => {});

    setTimeout(() => {
      setIsDiscoMode(false);
    }, 5000);
  }, [isDiscoMode]);

  const [balloons, setBalloons] = useState<any[]>([]);

  // Memoized Blob Data for efficiency with enhanced variety
  const festiveBlobs = useMemo(() => {
    const configs = [
      { color: 'rgba(96, 165, 250, 0.3)', size: '600px', pos: 'top-[-15%] left-[-15%]', anim: 'floatBlob1', duration: '22s', delay: '0s' },
      { color: 'rgba(167, 139, 250, 0.25)', size: '500px', pos: 'bottom-[-10%] right-[-5%]', anim: 'floatBlob2', duration: '28s', delay: '-4s' },
      { color: 'rgba(244, 114, 182, 0.2)', size: '450px', pos: 'top-[25%] right-[5%]', anim: 'floatBlob3', duration: '35s', delay: '-10s' },
      { color: 'rgba(52, 211, 153, 0.15)', size: '400px', pos: 'bottom-[30%] left-[10%]', anim: 'breathe', duration: '12s', delay: '-2s' },
      { color: 'rgba(251, 191, 36, 0.12)', size: '320px', pos: 'top-[50%] left-[45%]', anim: 'floatBlob1', duration: '30s', delay: '-15s' },
      { color: 'rgba(239, 68, 68, 0.15)', size: '380px', pos: 'top-[5%] left-[30%]', anim: 'floatBlob2', duration: '40s', delay: '-8s' },
      { color: 'rgba(129, 140, 248, 0.18)', size: '550px', pos: 'bottom-[-20%] left-[20%]', anim: 'floatBlob3', duration: '45s', delay: '-20s' },
      { color: 'rgba(16, 185, 129, 0.1)', size: '300px', pos: 'top-[70%] right-[20%]', anim: 'breathe', duration: '15s', delay: '-5s' },
    ];
    return configs;
  }, []);

  useEffect(() => {
    if (appState === 'celebrating') {
      const colors = [
        '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', 
        '#f87171', '#818cf8', '#c084fc', '#2dd4bf', '#fb923c',
        '#6366f1', '#ec4899', '#facc15', '#22c55e', '#ef4444'
      ];
      
      const newBalloons = Array.from({ length: 45 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: `${Math.random() * 25}s`, 
        duration: `${6 + Math.random() * 18}s`, 
        size: `${20 + Math.random() * 70}px` 
      }));
      setBalloons(newBalloons);
      triggerConfetti();
    }
  }, [appState]);

  if (appState === 'initial') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6 text-center">
        <div className="mb-8 animate-float">
          <i className="fas fa-gift text-6xl text-pink-500"></i>
        </div>
        <h1 className="text-4xl font-extrabold mb-4 gradient-text text-glow">Hey Brother!</h1>
        <p className="text-slate-400 mb-8 max-w-xs">Someone sent you a surprise message. Are you ready to open it?</p>
        <button 
          onClick={handleStart}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 px-10 rounded-full shadow-lg shadow-purple-500/50 transition-all transform hover:scale-105 active:scale-95"
        >
          OPEN THE SURPRISE 🎂
        </button>
      </div>
    );
  }

  if (appState === 'sequence') {
    return <SurpriseSequence onComplete={() => setAppState('celebrating')} />;
  }

  return (
    <div className={`min-h-screen pb-20 transition-all duration-300 ${isDiscoMode ? 'animate-shake' : ''}`}>
      {/* Background Music */}
      <MusicPlayer autoPlay={appState === 'celebrating'} onSecretTrigger={triggerEasterEgg} />

      {/* Easter Egg Overlay */}
      {isDiscoMode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none bg-blue-500/20 mix-blend-color-dodge overflow-hidden">
            <h2 className="text-5xl sm:text-7xl font-black text-white italic tracking-tighter animate-rainbow-glow drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] text-center px-4">
              ULTRA BROTHER MODE!!!
            </h2>
            {/* Spinning disco rays background */}
            <div className="absolute inset-0 opacity-30 animate-spin-slow">
               {Array.from({ length: 12 }).map((_, i) => (
                 <div key={i} className="absolute inset-0 bg-gradient-to-t from-transparent via-white to-transparent" style={{ transform: `rotate(${i * 30}deg)` }}></div>
               ))}
            </div>
        </div>
      )}

      {/* Enhanced Animated Background */}
      <div className="bg-mesh">
        {festiveBlobs.map((blob, idx) => (
          <div 
            key={idx}
            className={`bg-blob absolute ${blob.pos}`} 
            style={{ 
              width: blob.size, 
              height: blob.size, 
              background: blob.color,
              animation: `${blob.anim} ${blob.duration} infinite alternate ease-in-out`,
              animationDelay: blob.delay,
              opacity: 0.7 
            }}
          />
        ))}
      </div>

      {/* Floating Balloons */}
      {balloons.map(b => (
        <div 
          key={b.id} 
          className="balloon"
          style={{
            left: b.left,
            backgroundColor: b.color,
            width: b.size,
            height: `calc(${b.size} * 1.3)`,
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            animationDelay: b.delay,
            animationDuration: b.duration,
            boxShadow: `inset -5px -5px 10px rgba(0,0,0,0.2), 0 5px 15px ${b.color}44`
          }}
        />
      ))}

      <main className="max-w-md mx-auto px-4 pt-4 space-y-12 relative z-10">
        <Hero onCelebrate={triggerConfetti} />
        
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        
        <CountdownTimer />
        
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        
        <MemoryGallery />
        
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        
        <AIWisdom />
        
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        
        <MessageWall />

        <footer className="py-12 text-center text-slate-600 text-sm">
          Made with <span className="text-pink-500 cursor-pointer select-none active:scale-150 transition-transform inline-block" onClick={() => {
              // Secret tap counter for footer heart
              const now = Date.now();
              const taps = (window as any)._heartTaps || [];
              const recentTaps = [...taps, now].filter(t => now - t < 2000);
              (window as any)._heartTaps = recentTaps;
              if (recentTaps.length >= 5) {
                triggerEasterEgg();
                (window as any)._heartTaps = [];
              }
          }}>❤️</span> for the best brother
        </footer>
      </main>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .text-glow {
          text-shadow: 0 0 20px rgba(96, 165, 250, 0.4);
        }
      `}</style>
    </div>
  );
};

export default App;