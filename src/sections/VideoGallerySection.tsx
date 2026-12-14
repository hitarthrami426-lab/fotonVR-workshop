import { useEffect, useRef, useState } from 'react';
import { Play, MapPin, Film } from 'lucide-react';
import { workshopData, type VideoItem } from '../data/workshopData';

interface VideoGallerySectionProps {
  presentationMode: boolean;
  onSelectVideo: (video: VideoItem) => void;
}

const VIDEO_CATEGORIES = [
  'All',
  'VR Learning Experience',
  'Workshop Demonstration',
  'Students Using VR',
  'Inside the Virtual World',
] as const;

/**
 * Lazy-attaches local MP4 preview src only when scrolled near the viewport,
 * keeping opening 3D animations and scroll completely free of media buffering contention.
 */
function LazyVideoFrame({ src }: { src: string }) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={holderRef} className="w-full h-full bg-[#0B0E14]">
      {shouldLoad && (
        <video
          src={src}
          preload="metadata"
          muted
          playsInline
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (Number.isFinite(vid.duration)) {
              if (vid.duration > 7) vid.currentTime = 5.2;
              else if (vid.duration > 2.5) vid.currentTime = 2.0;
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none gpu-layer"
        />
      )}
    </div>
  );
}

export function VideoGallerySection({
  presentationMode,
  onSelectVideo,
}: VideoGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const videos = workshopData.videoSection.videos;
  const filteredVideos =
    selectedCategory === 'All'
      ? videos
      : videos.filter((v) => v.category === selectedCategory);

  return (
    <section
      id="watch-vr"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E] overflow-hidden"
    >
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full pointer-events-none opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #9C7BFF, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#FF782E] mb-3">
              Watch the VR Experience
            </span>
            <h2
              className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {workshopData.videoSection.heading}
            </h2>
            <p
              className={`text-[#F8FAFC]/75 leading-relaxed ${
                presentationMode ? 'text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {workshopData.videoSection.subtitle}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {VIDEO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-heading tracking-wide transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF782E] text-[#080A0E] font-bold'
                      : 'glass-surface text-[#F8FAFC]/75 hover:text-[#F8FAFC] hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Cinematic Two-Zone Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video, idx) => {
            const isFeatured = idx === 0 && selectedCategory === 'All';
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => onSelectVideo(video)}
                className={`group relative overflow-hidden rounded-3xl glass-card border border-white/10 text-left transition-[transform,border-color] duration-300 ease-out hover:border-[#FF782E]/55 hover:-translate-y-1 cursor-pointer flex flex-col gpu-layer ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                {/* Top Zone: Clean Media Frame with Centered Play Button */}
                <div
                  className={`relative w-full overflow-hidden bg-[#0B0E14] ${
                    isFeatured ? 'aspect-[16/9] max-h-[380px]' : 'aspect-video'
                  }`}
                >
                  {video.poster ? (
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 gpu-layer"
                    />
                  ) : video.src ? (
                    <LazyVideoFrame src={video.src} />
                  ) : (
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,120,46,0.16),#0B0E14_75%)] flex items-center justify-center">
                      <Film className="w-12 h-12 text-[#FF782E]/45" />
                    </div>
                  )}

                  {/* Subtle dark scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E]/80 via-[#080A0E]/20 to-black/30 pointer-events-none" />

                  {/* Top-left Category Badge */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-3 py-1 rounded-full glass-surface text-[10px] font-heading tracking-[0.16em] uppercase text-[#52B8FF] truncate">
                      {video.category}
                    </span>
                  </div>

                  {/* Centered Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FF782E]/95 text-[#080A0E] flex items-center justify-center shadow-[0_0_40px_rgba(255,120,46,0.55)] transition-transform duration-300 group-hover:scale-110 gpu-layer">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Bottom Zone: Clean Info Footer */}
                <div className="flex-1 p-5 sm:p-6 bg-[#11151C]/85 border-t border-white/10 flex flex-col justify-between gap-3">
                  <div>
                    {video.locationLabel && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-heading tracking-wide text-[#FF782E] mb-1.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{video.locationLabel}</span>
                      </div>
                    )}
                    <h3
                      className={`font-display font-bold text-[#F8FAFC] leading-snug mb-1.5 ${
                        isFeatured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {video.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8FAFC]/75 line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
