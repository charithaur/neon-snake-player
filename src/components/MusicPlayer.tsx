import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cyberpunk Synthesis",
    artist: "AI Gen Labs",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "AI Gen Labs",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "AI Gen Labs",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.log('Audio play error:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const track = TRACKS[currentTrackIndex];

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 w-full flex flex-col transition-all">
      <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
        Music Player
      </h2>

      <div className="bg-white/10 rounded-xl border border-white/20 p-4 mb-6">
        <div className="flex justify-between items-start mb-1">
          <span className="text-sm font-semibold truncate">{track.title}</span>
          {isPlaying && (
            <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded uppercase">Active</span>
          )}
        </div>
        <p className="text-xs text-gray-400 tracking-wider mb-4">{track.artist}</p>

        {/* Equalizer animation dummy */}
        <div className="flex items-end gap-[3px] h-8 w-full mt-2 overflow-hidden items-center justify-center">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 bg-cyan-400 rounded-t-sm opacity-80"
              style={{
                height: isPlaying ? `${Math.random() * 80 + 20}%` : '10%',
                transition: 'height 0.2s ease',
                animation: isPlaying ? `bounce ${0.4 + Math.random()}s infinite alternate` : 'none',
                animationDelay: `${Math.random() * 0.5}s`
              }}
            />
          ))}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={track.url}
        onEnded={handleNext}
        loop={false}
      />

      <div className="flex items-center justify-between w-full px-2 gap-4">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`transition-colors ${isMuted ? 'text-red-500 hover:text-red-400' : 'text-gray-400 hover:text-white'}`}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        <div className="flex items-center gap-6">
          <button
            onClick={handlePrev}
            className="text-gray-400 hover:text-white transition-all transform active:scale-95"
          >
            <SkipBack size={20} />
          </button>

          <button
            onClick={handlePlayPause}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 transform active:scale-95"
          >
            {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current ml-1" />}
          </button>

          <button
            onClick={handleNext}
            className="text-gray-400 hover:text-white transition-all transform active:scale-95"
          >
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="w-5"></div>
      </div>
    </div>
  );
}
