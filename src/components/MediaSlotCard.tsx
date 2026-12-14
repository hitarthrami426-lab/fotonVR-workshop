import { Expand, ImagePlus } from 'lucide-react';
import type { MediaSlot } from '../data/workshopData';

interface MediaSlotCardProps {
  item: MediaSlot;
  onClick: () => void;
  className?: string;
}

/**
 * Renders either a real photograph with cinematic hover zoom
 * or a high-craft replaceable media slot placeholder (never a broken img icon).
 */
export function MediaSlotCard({ item, onClick, className = '' }: MediaSlotCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden rounded-3xl glass-card border border-white/10 text-left transition-[transform,border-color] duration-300 ease-out hover:border-[#52B8FF]/45 focus:outline-none focus:ring-2 focus:ring-[#52B8FF] cursor-pointer flex flex-col justify-between gpu-layer ${className}`}
    >
      {item.src ? (
        <>
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E] via-[#080A0E]/45 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
        </>
      ) : (
        /* Futuristic Editable Media Slot Placeholder (cleanly zoned in upper area) */
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(82,184,255,0.16),rgba(156,123,255,0.08)_45%,#0D1118_90%)]">
          <div className="h-[52%] flex flex-col items-center justify-center px-5 pt-4 text-center">
            <div className="w-11 h-11 rounded-2xl bg-white/5 border border-[#52B8FF]/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
              <ImagePlus className="w-5 h-5 text-[#52B8FF]" />
            </div>
            <span className="text-[10px] font-heading tracking-[0.18em] uppercase text-[#52B8FF]">
              Editable Media Slot
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E] via-[#080A0E]/65 to-transparent pointer-events-none" />
        </div>
      )}

      {/* Top row: Category pill & Expand button */}
      <div className="relative z-10 flex items-center justify-between gap-2 p-5 pb-0">
        <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-heading tracking-[0.18em] uppercase text-[#52B8FF]">
          {item.category}
        </span>

        <div className="w-9 h-9 rounded-full glass-surface flex items-center justify-center text-[#F8FAFC]/80 opacity-85 group-hover:opacity-100 group-hover:bg-[#FF782E] group-hover:text-[#080A0E] transition-all shrink-0">
          <Expand className="w-4 h-4" />
        </div>
      </div>

      {/* Bottom text */}
      <div className="relative z-10 p-5 sm:p-6 pt-2">
        <h3 className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC] leading-snug mb-1">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#F8FAFC]/75 line-clamp-2">
          {item.caption}
        </p>
      </div>
    </button>
  );
}
