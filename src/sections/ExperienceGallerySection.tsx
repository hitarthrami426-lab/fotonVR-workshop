import { useState } from 'react';
import { workshopData, type MediaSlot } from '../data/workshopData';
import { MediaSlotCard } from '../components/MediaSlotCard';

interface ExperienceGallerySectionProps {
  presentationMode: boolean;
  onOpenLightbox: (items: MediaSlot[], index: number) => void;
}

export function ExperienceGallerySection({
  presentationMode,
  onOpenLightbox,
}: ExperienceGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const items = workshopData.gallerySection.items;
  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#52B8FF] mb-3">
              The VR Experience Exhibition
            </span>
            <h2
              className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {workshopData.gallerySection.heading}
            </h2>
            <p
              className={`text-[#F8FAFC]/75 leading-relaxed ${
                presentationMode ? 'text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {workshopData.gallerySection.subtitle}
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {workshopData.gallerySection.categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-heading tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'bg-[#52B8FF] text-[#080A0E] font-bold'
                      : 'glass-surface text-[#F8FAFC]/75 hover:text-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Visual Exhibition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => {
            const isLarge = item.featured || idx === 0;
            const spanClass = isLarge
              ? 'md:col-span-6 h-[340px] sm:h-[420px]'
              : 'md:col-span-6 lg:col-span-3 h-[320px] sm:h-[340px]';

            // Adjust span smoothly when filtered subset is small
            const gridSpan =
              filteredItems.length <= 2
                ? 'md:col-span-6 h-[360px] sm:h-[420px]'
                : spanClass;

            return (
              <MediaSlotCard
                key={item.id}
                item={item}
                onClick={() => onOpenLightbox(filteredItems, idx)}
                className={gridSpan}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
