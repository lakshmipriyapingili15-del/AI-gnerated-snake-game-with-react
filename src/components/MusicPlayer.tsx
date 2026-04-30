import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, ListMusic } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthAura AI",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#ff00ff"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "PulseEngine AI",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#00f2ff"
  },
  {
    id: 3,
    title: "Quantum Funk",
    artist: "CoreMatrix AI",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#39ff14"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      const newTime = (newProgress / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(newProgress);
    }
  };

  return (
    <div className="w-full max-w-sm glass-panel p-6 rounded-3xl neon-border-blue flex flex-col gap-6">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        onLoadedMetadata={handleTimeUpdate}
      />

      <div className="flex justify-between items-center px-2">
        <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40">Now Streaming</span>
        <ListMusic className="w-4 h-4 text-white/40 cursor-pointer hover:text-white transition-colors" />
      </div>

      <div className="relative aspect-square overflow-hidden rounded-2xl group">
        <div 
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
          style={{ 
            background: `radial-gradient(circle at 50% 50%, ${currentTrack.color}33 0%, #050505 100%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
                key={currentTrackIndex}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 12 }}
                className="w-32 h-32 rounded-full border-2 flex items-center justify-center relative"
                style={{ borderColor: currentTrack.color, boxShadow: `0 0 20px ${currentTrack.color}66` }}
            >
                <Music className="w-12 h-12" style={{ color: currentTrack.color }} />
                
                {/* Visualizer bars mock */}
                {isPlaying && (
                    <div className="absolute inset-x-0 -bottom-12 flex justify-center items-end gap-1 h-8">
                        {[...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [8, Math.random() * 24 + 8, 8] }}
                                transition={{ repeat: Infinity, duration: 0.5 + Math.random() * 0.5 }}
                                className="w-1 rounded-t-sm"
                                style={{ backgroundColor: currentTrack.color }}
                            />
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-xl font-display font-medium tracking-tight mb-1">{currentTrack.title}</h3>
        <p className="text-xs uppercase tracking-widest text-white/40 font-mono italic">{currentTrack.artist}</p>
      </div>

      <div className="space-y-4">
        <div className="relative group">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-blue"
          />
          <div 
            className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 rounded-lg pointer-events-none"
            style={{ 
                width: `${progress}%`, 
                backgroundColor: currentTrack.color,
                boxShadow: `0 0 10px ${currentTrack.color}`
            }}
          />
        </div>

        <div className="flex items-center justify-center gap-8">
          <button onClick={skipBackward} className="text-white/60 hover:text-white hover:scale-110 transition-all">
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all shadow-xl"
            style={{ boxShadow: `0 10px 20px -5px ${currentTrack.color}aa` }}
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 fill-current ml-1" />
            )}
          </button>

          <button onClick={skipForward} className="text-white/60 hover:text-white hover:scale-110 transition-all">
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 px-2">
        <Volume2 className="w-4 h-4 text-white/30" />
        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-white/30 w-3/4 rounded-full" />
        </div>
      </div>
    </div>
  );
}
