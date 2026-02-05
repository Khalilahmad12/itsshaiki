
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface SurpriseSequenceProps {
  onComplete: () => void;
}

const ITEMS = [
  "🎈", "🎂", "🕯️", "🎁", "🎇", "🎉", "🍰", "🥳", "✨", "🎀", "🎊", "🥂", "🎩", 
  "🧁", "🍭", "🍬", "👑", "🍕", "🎸", "🕶️", "💎", "🌈", "🎷", "🧨", "🧸", "🪁", 
  "⚡", "🌟", "🍿", "🍔", "🍦", "🍫", "🛸", "🍩", "🥤", "🪅", "🧨", "🎡", "🛹",
  "🥨", "🥓", "🍩", "🍪", "⚽", "🎮", "🕹️", "📱", "⌚", "🎧", "📀", "📷"
];

const HAT_COLORS = [
  '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#f87171'
];

// Festive sound effects
const POP_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3";
const CHIME_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3";
const TICK_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3";

export const SurpriseSequence: React.FC<SurpriseSequenceProps> = ({ onComplete }) => {
  const [count, setCount] = useState(10);
  const [phase, setPhase] = useState<'counting' | 'revealing'>('counting');
  const [revealedWords, setRevealedWords] = useState<number>(0);
  
  const finalMessage = "HAPPY BIRTHDAY MY BROTHER".split(" ");

  // Sound playing helper
  const playSound = useCallback((url: string, vol = 0.4) => {
    const audio = new Audio(url);
    audio.volume = vol;
    audio.play().catch(e => console.log("Audio play blocked", e));
  }, []);

  // Generate random data for floating hats (Mobile-optimized density)
  const floatingHats = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${8 + Math.random() * 6}s`,
      color: HAT_COLORS[Math.floor(Math.random() * HAT_COLORS.length)],
      size: 35 + Math.random() * 25,
      rotation: Math.random() * 20 - 10,
    }));
  }, []);

  // Generate random data for background sparkles (Stars instead of dots)
  const sparkles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 12 + 8,
      delay: `${Math.random() * 3}s`,
      duration: `${1.5 + Math.random() * 2}s`
    }));
  }, []);

  // Extra celebratory items for the grand finale rain - Increased count and variety
  const fallingItems = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      item: ITEMS[Math.floor(Math.random() * ITEMS.length)],
      delay: `${Math.random() * 5}s`,
      duration: `${3 + Math.random() * 6}s`,
      fontSize: `${20 + Math.random() * 40}px`,
      drift: `${(Math.random() - 0.5) * 60}px` 
    }));
  }, []);

  useEffect(() => {
    if (phase === 'counting') {
      if (count > 0) {
        const timer = setTimeout(() => {
          setCount(count - 1);
          triggerSmallBurst();
          playSound(TICK_SOUND_URL, 0.3);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        setPhase('revealing');
      }
    }
  }, [count, phase, playSound]);

  useEffect(() => {
    if (phase === 'revealing') {
      if (revealedWords < finalMessage.length) {
        const timer = setTimeout(() => {
          setRevealedWords(prev => prev + 1);
          triggerSmallBurst();
          playSound(POP_SOUND_URL);
        }, 600);
        return () => clearTimeout(timer);
      } else {
        playSound(CHIME_SOUND_URL);
        triggerGrandFinale();
        // Wait a bit longer for the effect to be enjoyed
        setTimeout(onComplete, 8500); 
      }
    }
  }, [phase, revealedWords, finalMessage.length, onComplete, playSound]);

  const triggerSmallBurst = () => {
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#60a5fa', '#a78bfa', '#f472b6', '#fbbf24']
    });
  };

  const triggerGrandFinale = () => {
    const end = Date.now() + 5000;
    const colors = ['#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    confetti({
      particleCount: 150,
      spread: 180,
      origin: { y: 0 },
      startVelocity: 45,
      gravity: 1,
      ticks: 300,
      colors: colors
    });
  };

  const isFullyRevealed = revealedWords === finalMessage.length;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 overflow-hidden">
      {/* Background Sparkles (Activated on Reveal) */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-2000 ${isFullyRevealed ? 'opacity-100' : 'opacity-0'}`}>
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute text-white animate-twinkle-star filter drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              fontSize: `${sparkle.size}px`,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.duration,
            }}
          >
            <i className="fas fa-star"></i>
          </div>
        ))}
      </div>

      {/* Falling Celebratory Items (Grand Finale Rain) */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${isFullyRevealed ? 'opacity-100' : 'opacity-0'}`}>
        {isFullyRevealed && fallingItems.map((item) => (
          <div
            key={item.id}
            className="absolute"
            style={{
              left: item.left,
              top: '-80px',
              fontSize: item.fontSize,
              animation: `rainFallDrift ${item.duration} linear infinite`,
              animationDelay: item.delay,
              ['--drift-x' as any]: item.drift
            }}
          >
            {item.item}
          </div>
        ))}
      </div>

      {/* Floating Birthday Hats */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingHats.map((hat) => (
          <div
            key={hat.id}
            className="absolute"
            style={{
              left: hat.left,
              bottom: '-150px',
              animation: `hatFloatSpecial ${hat.duration} linear infinite`,
              animationDelay: hat.delay,
            }}
          >
            <div className="relative" style={{ transform: `rotate(${hat.rotation}deg)` }}>
              <div 
                className="absolute -top-4 left-1/2 -translate-x-1/2 text-white pointer-events-none"
                style={{ 
                  animation: `hatSparklePop ${hat.duration} linear infinite`,
                  animationDelay: hat.delay 
                }}
              >
                <i className="fas fa-sparkles text-lg filter drop-shadow-[0_0_8px_white]"></i>
              </div>

              <svg
                width={hat.size}
                height={hat.size * 1.3}
                viewBox="0 0 100 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
              >
                <path
                  d="M50 10L5 110H95L50 10Z"
                  fill={hat.color}
                  stroke="white"
                  strokeWidth="2"
                  fillOpacity="0.5"
                />
                <circle cx="50" cy="45" r="5" fill="white" fillOpacity="0.5" />
                <circle cx="35" cy="70" r="4" fill="white" fillOpacity="0.4" />
                <circle cx="65" cy="70" r="4" fill="white" fillOpacity="0.4" />
                <circle cx="45" cy="95" r="5" fill="white" fillOpacity="0.5" />
                <circle cx="50" cy="10" r="10" fill="#ffffff" />
                <circle cx="50" cy="10" r="10" fill={`url(#pompomGrad-${hat.id})`} fillOpacity="0.8" />
                <defs>
                  <radialGradient id={`pompomGrad-${hat.id}`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 10) rotate(90) scale(10)">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor={hat.color} />
                  </radialGradient>
                </defs>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Countdown Phase */}
      {phase === 'counting' && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div 
              key={i}
              className="absolute text-4xl animate-bounce"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.max(0.1, (11 - count) / 10 * 0.4)
              }}
            >
              {ITEMS[i % ITEMS.length]}
            </div>
          ))}
        </div>
      )}

      {phase === 'counting' ? (
        <div className="text-center relative z-10 px-6">
          <h1 className="text-8xl sm:text-9xl font-black text-white italic drop-shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all transform scale-125">
            {count}
          </h1>
          <p className="text-blue-400 font-bold uppercase tracking-widest mt-8 animate-pulse text-xs sm:text-sm">
            Calculating Awesomeness Level...
          </p>
        </div>
      ) : (
        <div className="text-center px-4 relative z-10 w-full overflow-hidden">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {finalMessage.map((word, i) => (
              <span 
                key={i} 
                className={`text-4xl sm:text-7xl md:text-8xl font-black title-font gradient-text leading-tight ${i < revealedWords ? 'flying-word' : 'opacity-0'}`}
              >
                {word}
              </span>
            ))}
          </div>
          {isFullyRevealed && (
            <div className="mt-10 animate-fadeIn scale-110 sm:scale-150">
              <i className="fas fa-heart text-pink-500 text-5xl sm:text-6xl animate-pulseBig"></i>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes rainFallDrift {
          0% { transform: translateY(-100px) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(110vh) translateX(var(--drift-x, 20px)) rotate(720deg); opacity: 0; }
        }
        @keyframes twinkleStar {
          0%, 100% { transform: scale(0.4) rotate(0deg); opacity: 0.2; }
          50% { transform: scale(1.1) rotate(180deg); opacity: 1; }
        }
        @keyframes hatFloatSpecial {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0; }
          10% { opacity: 0.5; }
          80% { opacity: 0.5; transform: translateY(-90vh) rotate(10deg) scale(1); }
          90% { opacity: 0.8; transform: translateY(-105vh) rotate(-5deg) scale(1.3); }
          95% { opacity: 0.8; transform: translateY(-110vh) rotate(5deg) scale(1.1); }
          100% { transform: translateY(-130vh) rotate(10deg) scale(0.8); opacity: 0; }
        }
        @keyframes hatSparklePop {
          0%, 85% { opacity: 0; transform: scale(0); }
          90% { opacity: 1; transform: scale(2) rotate(45deg); }
          95% { opacity: 0.5; transform: scale(1.2) rotate(90deg); }
          100% { opacity: 0; transform: scale(0); }
        }
        .animate-twinkle-star {
          animation: twinkleStar linear infinite;
        }
        .animate-pulseBig {
          animation: pulseBig 1.2s infinite ease-in-out;
          filter: drop-shadow(0 0 20px rgba(236, 72, 153, 0.6));
        }
      `}</style>
    </div>
  );
};
