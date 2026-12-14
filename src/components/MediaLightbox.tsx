import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import type { MediaSlot } from '../data/workshopData';

interface MediaLightboxProps {
  items: MediaSlot[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A0E]/92 backdrop-blur-xl p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-3xl glass-card border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <span className="text-[11px] font-heading tracking-[0.2em] uppercase text-[#52B8FF]">
              {item.category}
            </span>
            <h3 className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC]">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#FF782E] hover:text-[#080A0E] text-[#F8FAFC] transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image / Editable Placeholder Area */}
        <div className="relative bg-[#0B0E14] flex items-center justify-center min-h-[340px] max-h-[70vh]">
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              className="max-h-[68vh] w-auto object-contain mx-auto"
            />
          ) : (
            <div className="p-12 text-center max-w-lg">
              <div className="w-16 h-16 rounded-2xl bg-[#52B8FF]/10 border border-[#52B8FF]/30 flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-8 h-8 text-[#52B8FF]" />
              </div>
              <p className="text-lg font-display font-semibold text-[#F8FAFC] mb-2">
                Editable Media Slot
              </p>
              <p className="text-sm text-[#F8FAFC]/70 mb-4">{item.caption}</p>
              <code className="inline-block px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs text-[#FF782E]">
                {item.placeholderSlotLabel}
              </code>
            </div>
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                className="absolute left-3 sm:left-5 p-3 rounded-full glass-surface hover:bg-white/20 text-[#F8FAFC] transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="absolute right-3 sm:right-5 p-3 rounded-full glass-surface hover:bg-white/20 text-[#F8FAFC] transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer caption */}
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#11151C]">
          <p className="text-sm text-[#F8FAFC]/80">{item.caption}</p>
          <span className="text-xs font-heading text-[#F8FAFC]/50">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
