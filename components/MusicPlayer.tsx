import React, { useState, useRef, useEffect } from 'react';

interface MusicPlayerProps {
  autoPlay?: boolean;
  onSecretTrigger?: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlay = false, onSecretTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Easter egg click state
  const clickCount = useRef(0);
  const lastClickTime = useRef(0);

  // Placeholder for a festive birthday track - User can replace this URL easily
  const audioUrl = "https://www.chosic.com/wp-content/uploads/2021/04/Happy-Birthday-To-You-Traditional.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.loop = true;
      if (autoPlay && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => console.log("Autoplay prevented:", err));
      }
    }
  }, [autoPlay]);

  const togglePlay = () => {
    // Secret trigger detection logic
    const now = Date.now();
    if (now - lastClickTime.current < 400) {
      clickCount.current += 1;
    } else {
      clickCount.current = 1;
    }
    lastClickTime.current = now;

    if (clickCount.current >= 7) {
      if (onSecretTrigger) {
        onSecretTrigger();
        // Silly effect: speed up the music briefly
        if (audioRef.current) {
          audioRef.current.playbackRate = 1.6;
          setTimeout(() => {
            if (audioRef.current) audioRef.current.playbackRate = 1.0;
          }, 5000);
        }
      }
      clickCount.current = 0;
    }

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <audio ref={audioRef} src={audioUrl} />
      
      {/* Volume Slider - expands on hover/tap */}
      <div 
        className={`flex items-center bg-slate-900/80 backdrop-blur-xl border border-white/10 p-2 rounded-full transition-all duration-300 overflow-hidden ${showVolume ? 'max-w-[150px] px-4' : 'max-w-0 p-0 border-0 opacity-0'}`}
      >
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={handleVolumeChange}
          className="w-24 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      <div className="flex flex-col gap-2">
        <button 
          onClick={() => setShowVolume(!showVolume)}
          className="w-12 h-12 flex items-center justify-center bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full text-white shadow-lg active:scale-95 transition-all"
        >
          <i className={`fas ${volume === 0 ? 'fa-volume-mute' : volume < 0.5 ? 'fa-volume-down' : 'fa-volume-up'}`}></i>
        </button>

        <button 
          onClick={togglePlay}
          className={`w-14 h-14 flex items-center justify-center rounded-full text-white shadow-xl shadow-blue-500/20 active:scale-90 transition-all ${isPlaying ? 'bg-gradient-to-tr from-pink-500 to-purple-600' : 'bg-gradient-to-tr from-blue-500 to-cyan-400'}`}
        >
          <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-xl ${!isPlaying && 'ml-1'}`}></i>
          
          {/* Animated rings when playing */}
          {isPlaying && (
            <>
              <span className="absolute w-full h-full rounded-full border-2 border-pink-500 animate-ping opacity-20"></span>
              <span className="absolute w-full h-full rounded-full border-2 border-purple-500 animate-ping opacity-10" style={{ animationDelay: '0.5s' }}></span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};