import { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Film } from 'lucide-react';
import type { VideoItem } from '../data/workshopData';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!video) return;
    setIsPlaying(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  if (!video) return null;

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleFullscreen = () => {
    const el = videoRef.current || playerWrapperRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A0E]/92 backdrop-blur-xl p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        ref={playerWrapperRef}
        className="w-full max-w-5xl rounded-3xl glass-card border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <span className="text-[11px] font-heading tracking-[0.2em] uppercase text-[#FF782E]">
              {video.category} {video.locationLabel ? `• ${video.locationLabel}` : ''}
            </span>
            <h3 className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC]">
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#FF782E] hover:text-[#080A0E] text-[#F8FAFC] transition-colors cursor-pointer"
            aria-label="Close video player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Player Body */}
        <div className="relative bg-black aspect-video flex items-center justify-center">
          {video.externalUrl ? (
            <iframe
              src={video.externalUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : video.src ? (
            <>
              <video
                ref={videoRef}
                src={video.src}
                poster={video.poster || undefined}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-contain bg-black"
              />
            </>
          ) : (
            <div className="p-10 text-center max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-[#FF782E]/15 border border-[#FF782E]/35 flex items-center justify-center mx-auto mb-4">
                <Film className="w-8 h-8 text-[#FF782E]" />
              </div>
              <p className="text-lg font-display font-semibold text-[#F8FAFC] mb-2">
                Video Slot Ready
              </p>
              <p className="text-sm text-[#F8FAFC]/70 mb-4">{video.description}</p>
              <code className="inline-block px-3 py-1.5 rounded-lg bg-[#11151C] border border-white/10 text-xs text-[#52B8FF]">
                {video.placeholderNote}
              </code>
            </div>
          )}
        </div>

        {/* Custom Quick Controls & Description */}
        <div className="px-6 py-4 bg-[#11151C] border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">{video.description}</p>

          {video.src && !video.externalUrl && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FF782E] text-[#080A0E] font-heading font-bold text-xs cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] cursor-pointer"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8FAFC] cursor-pointer"
                aria-label="Fullscreen video"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
