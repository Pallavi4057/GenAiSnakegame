/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MusicPlayerProps {
  currentTrackIndex: number;
  onTrackChange: (index: number) => void;
  gameColor: string;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentTrackIndex,
  onTrackChange,
  gameColor
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    onTrackChange((currentTrackIndex + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    onTrackChange((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="flex flex-col gap-4 font-mono">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Album Art Container */}
      <div className="relative aspect-square border-2 border-white/20 overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.img
            key={track.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            src={track.coverUrl}
            className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
          />
        </AnimatePresence>
        
        {/* Overlay Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black to-transparent">
          <span className="text-[10px] text-neon-cyan leading-tight uppercase font-bold tracking-tighter">Now_Decrypting:</span>
          <h3 className="text-xl font-black italic tracking-tighter text-white uppercase glitch-text" data-text={track.title}>{track.title}</h3>
        </div>
      </div>

      {/* Track Info */}
      <div className="flex flex-col gap-1 border-l-2 border-neon-magenta pl-2">
        <span className="text-[9px] text-neon-magenta font-bold uppercase tracking-widest">Digital_Artist</span>
        <span className="text-sm font-black text-white uppercase">{track.artist}</span>
      </div>

      {/* ProgressBar */}
      <div className="h-1 w-full bg-white/10 relative">
        <div 
          className="absolute left-0 h-full transition-all duration-300 shadow-[0_0_10px_currentColor]"
          style={{ width: `${progress}%`, backgroundColor: gameColor, color: gameColor }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex gap-2">
          <button onClick={prevTrack} className="p-2 border border-white/20 hover:border-neon-cyan hover:text-neon-cyan transition-colors">
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button onClick={togglePlay} className="px-4 py-2 bg-white text-black font-black italic border-b-4 border-r-4 border-gray-400 active:translate-y-1 active:border-0 hover:bg-neon-cyan hover:text-black transition-all">
            {isPlaying ? 'STOP' : 'RUN'}
          </button>
          <button onClick={nextTrack} className="p-2 border border-white/20 hover:border-neon-cyan hover:text-neon-cyan transition-colors">
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>
        
        <Activity className={`w-5 h-5 text-neon-green ${isPlaying ? 'animate-pulse' : 'opacity-20'}`} />
      </div>
    </div>
  );
};

export default MusicPlayer;
