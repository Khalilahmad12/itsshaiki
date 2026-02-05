
import React, { useMemo, useState } from 'react';

interface HeroProps {
  onCelebrate: () => void;
}

const RAIN_ITEMS = [
  "🎈", "🎁", "🎉", "🎊", "🥳", "✨", "🎀", "🎩", "🍰", "🍭", "🍬", "👑", "🎸", "🧨", "🌟", "🍿"
];

export const Hero: React.FC<HeroProps> = ({ onCelebrate }) => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.href;
  const shareText = "Check out this awesome birthday surprise for my brother! 🎂✨";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Birthday Surprise',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Share cancelled or failed', err);
      }
    } else {
      setShowShareModal(true);
    }
  };

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      color: 'bg-[#25D366]',
      url: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      color: 'bg-[#1DA1F2]',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    }
  ];

  // Localized floating hats for the hero section to add extra flair
  const heroHats = useMemo(() => {
    const colors = ['#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#f87171'];
    return Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 90}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${8 + Math.random() * 6}s`,
      color: colors[i % colors.length],
      size: 25 + Math.random() * 20,
      rotation: Math.random() * 30 - 15
    }));
  }, []);

  // Falling rain items specifically for Hero
  const fallingItems = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      item: RAIN_ITEMS[Math.floor(Math.random() * RAIN_ITEMS.length)],
      delay: `${Math.random() * 5}s`,
      duration: `${4 + Math.random() * 5}s`,
      fontSize: `${16 + Math.random() * 24}px`,
      drift: `${(Math.random() - 0.5) * 50}px`
    }));
  }, []);

  return (
    <section className="relative text-center py-6 space-y-8 animate-fadeIn overflow-hidden">
      {/* Background Falling Celebratory Rain */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
        {fallingItems.map((item) => (
          <div
            key={item.id}
            className="absolute"
            style={{
              left: item.left,
              top: '-50px',
              fontSize: item.fontSize,
              animation: `heroRainFall ${item.duration} linear infinite`,
              animationDelay: item.delay,
              ['--drift-x' as any]: item.drift
            }}
          >
            {item.item}
          </div>
        ))}
      </div>

      {/* Hero-specific floating hats */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {heroHats.map((hat) => (
          <div
            key={hat.id}
            className="absolute"
            style={{
              left: hat.left,
              bottom: '-50px',
              animation: `hatFloatHero ${hat.duration} linear infinite`,
              animationDelay: hat.delay,
            }}
          >
            <div className="relative" style={{ transform: `rotate(${hat.rotation}deg)` }}>
              {/* Refined 'Pop' Sparkle Effect */}
              <div 
                className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center justify-center opacity-0 pointer-events-none z-20"
                style={{ 
                  animation: `sparklePopHeroRefined ${hat.duration} linear infinite`,
                  animationDelay: hat.delay 
                }}
              >
                <div className="relative flex items-center justify-center">
                   <div className="absolute w-12 h-12 bg-white rounded-full blur-xl opacity-80 scale-0 animate-popFlash"></div>
                   <i className="fas fa-sparkle text-xs text-yellow-300 mr-2"></i>
                   <i className="fas fa-certificate text-2xl text-white filter drop-shadow-[0_0_10px_white]"></i>
                   <i className="fas fa-sparkle text-xs text-yellow-300 ml-2"></i>
                </div>
              </div>

              <svg
                width={hat.size}
                height={hat.size * 1.3}
                viewBox="0 0 100 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-60 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-all duration-300"
                style={{
                  animation: `hatFlashRefined ${hat.duration} linear infinite`,
                  animationDelay: hat.delay
                }}
              >
                <path
                  d="M50 10L5 110H95L50 10Z"
                  fill={hat.color}
                  stroke="white"
                  strokeWidth="2"
                  fillOpacity="0.7"
                />
                <circle cx="50" cy="10" r="10" fill="#ffffff" />
                <circle cx="50" cy="45" r="4" fill="white" fillOpacity="0.5" />
                <circle cx="35" cy="70" r="3" fill="white" fillOpacity="0.4" />
                <circle cx="65" cy="70" r="3" fill="white" fillOpacity="0.4" />
                <path d="M25 90 Q50 80 75 90" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 space-y-8">
        <div className="relative inline-block mt-4">
          <img 
            src="https://picsum.photos/seed/brother/400/400" 
            alt="Brother" 
            className="w-48 h-48 rounded-full border-4 border-blue-500 object-cover shadow-2xl shadow-blue-500/20 mx-auto"
          />
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-slate-900 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg animate-bounce">
            🎉
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="title-font text-5xl text-white leading-tight">HAPPY BIRTHDAY BRO!</h1>
          
          <div className="space-y-6">
            <p className="text-slate-400 text-lg px-4">Today is all about you. We've built this space to celebrate the legend you are!</p>
            
            {/* New Share Button */}
            <div className="px-4">
              <button 
                onClick={handleNativeShare}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-full text-white text-sm font-semibold transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
              >
                <i className="fas fa-share-nodes text-blue-400"></i>
                <span>Share this surprise! 🚀</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 px-2">
          <div className="bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700">
            <span className="block text-2xl font-bold text-blue-400">Level</span>
            <span className="text-slate-500 text-sm uppercase">Upgraded</span>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700">
            <span className="block text-2xl font-bold text-pink-400">XP</span>
            <span className="text-slate-500 text-sm uppercase">Legendary</span>
          </div>
        </div>

        <div className="px-4">
          <button 
            onClick={onCelebrate}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl border-b-4 border-blue-900 transition-all active:border-b-0 active:translate-y-1 shadow-xl shadow-blue-500/20"
          >
            CLICK FOR FIREWORKS 🎆
          </button>
        </div>

        <div className="pt-4">
          <p className="text-slate-500 italic">"A brother is a friend given by Nature."</p>
        </div>
      </div>

      {/* Share Modal - Integrated directly into Hero for context */}
      {showShareModal && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 w-full max-w-sm rounded-3xl border border-slate-800 shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-6 space-y-6 text-left">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Share the Joy</h3>
                <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-white p-2">
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-slate-400 text-sm">Copy magic link:</p>
                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="flex-1 text-xs text-slate-500 truncate">{shareUrl}</span>
                  <button 
                    onClick={handleCopy}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${copied ? 'bg-green-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'}`}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl ${link.color} text-white transition-all hover:opacity-90 active:scale-95`}
                  >
                    <i className={`${link.icon} text-2xl`}></i>
                    <span className="text-xs font-bold">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes hatFloatHero {
          0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          75% { transform: translateY(-300px) scale(1) rotate(5deg); opacity: 0.6; }
          85% { transform: translateY(-320px) scale(1.15) rotate(-5deg); opacity: 0.8; }
          95% { transform: translateY(-340px) scale(1.3) rotate(2deg); opacity: 0.9; }
          100% { transform: translateY(-380px) scale(0.4) rotate(15deg); opacity: 0; }
        }
        @keyframes sparklePopHeroRefined {
          0%, 90% { opacity: 0; transform: scale(0) translateY(0); }
          93% { opacity: 1; transform: scale(1.8) translateY(-10px); }
          97% { opacity: 1; transform: scale(2.2) translateY(-20px); }
          100% { opacity: 0; transform: scale(0.2) translateY(-40px); }
        }
        @keyframes hatFlashRefined {
          0%, 90% { filter: brightness(1) drop-shadow(0 2px 4px rgba(0,0,0,0.3)); }
          94% { filter: brightness(2) drop-shadow(0 0 15px white); }
          100% { filter: brightness(1) drop-shadow(0 0 0 white); }
        }
        @keyframes heroRainFall {
          0% { transform: translateY(-50px) translateX(0) rotate(0deg); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(110vh) translateX(var(--drift-x, 20px)) rotate(360deg); opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </section>
  );
};
