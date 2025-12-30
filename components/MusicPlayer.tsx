import React, { useEffect, useRef } from 'react';
import { Music, VolumeX, Volume2 } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  togglePlay: () => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, togglePlay }) => {
  // Cinematic Emotional Piano Music
  // Using a reliable high-quality source suitable for romantic settings
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/03/09/audio_c8c90e3e4a.mp3?filename=cinematic-piano-112678.mp3"; 
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5; // Start at reasonable volume
    }

    if (isPlaying) {
      // Fade in effect
      audioRef.current.volume = 0;
      audioRef.current.play().then(() => {
        // Smooth volume fade in
        const fadeAudio = setInterval(() => {
          if (audioRef.current && audioRef.current.volume < 0.5) {
            audioRef.current.volume = Math.min(0.5, audioRef.current.volume + 0.05);
          } else {
            clearInterval(fadeAudio);
          }
        }, 200);
      }).catch((e) => {
        console.warn("Autoplay blocked, waiting for interaction", e);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  return (
    <button 
      onClick={togglePlay}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 shadow-lg group flex items-center gap-2 overflow-hidden"
      aria-label={isPlaying ? "Mute Music" : "Play Music"}
    >
      <div className={`transition-transform duration-500 ${isPlaying ? 'rotate-180' : ''}`}>
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-pink-300" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400" />
        )}
      </div>
      <span className={`text-xs font-medium tracking-wide transition-all duration-500 ${isPlaying ? 'w-auto opacity-100 ml-1' : 'w-0 opacity-0'}`}>
        Music On
      </span>
    </button>
  );
};

export default MusicPlayer;