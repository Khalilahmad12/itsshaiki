import React, { useEffect, useRef } from 'react';

interface MusicPlayerProps {
  autoPlay?: boolean; // optional
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlay = true }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current
        .play()
        .catch(() => {
          console.log('Autoplay blocked by browser. Try clicking anywhere to start music.');
        });
    }
  }, [autoPlay]);

  return <audio ref={audioRef} src="/song.mp3" loop autoPlay />;
};
