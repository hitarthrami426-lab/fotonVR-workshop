import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Layers } from 'lucide-react';
import { workshopData, type MediaSlot } from '../data/workshopData';
import { MediaSlotCard } from '../components/MediaSlotCard';

gsap.registerPlugin(ScrollTrigger);

interface WorkshopOverviewSectionProps {
  presentationMode: boolean;
  onOpenLightbox: (items: MediaSlot[], index: number) => void;
}

export function WorkshopOverviewSection({
  presentationMode,
  onOpenLightbox,
}: WorkshopOverviewSectionProps) {
  const photoRef = useRef<HTMLDivElement>(null);

  // Subtle GPU-composited 3D tilt-in scroll reveal on the split-screen workshop photo
  useEffect(() => {
    const el = photoRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { rotateY: -7, rotateX: 3, scale: 0.95, opacity: 0.55, force3D: true },
        {
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          force3D: true,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'top 38%',
            scrub: 0.65,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const showcaseItems = workshopData.insideWorkshopSection.showcaseItems;

  return (
    <>
      {/* SECTION A: WHAT IS A VR WORKSHOP? */}
      <section
        id="workshop-intro"
        className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E] overflow-hidden"
      >
        {/* Subtle ambient glow */}
        <div
          className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #52B8FF, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Split-Screen Left: Large Workshop Photograph with 3D Scroll Reveal */}
          <div className="lg:col-span-6 [perspective:1200px]">
            <div
              ref={photoRef}
              onClick={() =>
                onOpenLightbox(
                  [
                    {
                      id: 'featured-workshop',
                      title: 'Inside a fotonVR School Workshop',
                      caption: workshopData.whatIsWorkshop.featuredPhoto.caption,
                      category: 'Workshop',
                      src: workshopData.whatIsWorkshop.featuredPhoto.src,
                      alt: workshopData.whatIsWorkshop.featuredPhoto.alt,
                      placeholderSlotLabel:
                        workshopData.whatIsWorkshop.featuredPhoto.placeholderSlotLabel,
                    },
                  ],
                  0
                )
              }
              className="group relative rounded-3xl overflow-hidden border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.65)] cursor-pointer aspect-[4/3]"
            >
              <img
                src={workshopData.whatIsWorkshop.featuredPhoto.src}
                alt={workshopData.whatIsWorkshop.featuredPhoto.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-heading tracking-[0.2em] uppercase text-[#FF782E]">
                    Real School Workshop
                  </span>
                  <p className="text-sm text-[#F8FAFC]/90 font-medium mt-0.5">
                    {workshopData.whatIsWorkshop.featuredPhoto.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Split-Screen Right: Heading & Explanation */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface border border-[#FF782E]/30 text-xs font-heading tracking-[0.2em] uppercase text-[#FF782E] mb-6">
              <Layers className="w-3.5 h-3.5" />
              <span>Inside the VR Workshop</span>
            </div>

            <h2
              className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-6 presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {workshopData.whatIsWorkshop.heading}
            </h2>

            <p
              className={`text-[#F8FAFC]/80 leading-relaxed mb-8 ${
                presentationMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {workshopData.whatIsWorkshop.description}
            </p>

            <ul className="space-y-4">
              {workshopData.whatIsWorkshop.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#52B8FF] shrink-0 mt-0.5" />
                  <span
                    className={`text-[#F8FAFC]/85 ${
                      presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                    }`}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION B: SEE WHAT HAPPENS INSIDE THE WORKSHOP */}
      <section
        id="inside-workshop"
        className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#11151C]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#52B8FF] mb-3">
              Workshop Moments
            </span>
            <h2
              className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {workshopData.insideWorkshopSection.heading}
            </h2>
            <p
              className={`text-[#F8FAFC]/75 leading-relaxed ${
                presentationMode ? 'text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {workshopData.insideWorkshopSection.subtitle}
            </p>
          </div>

          {/* Large Asymmetric Visual Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {showcaseItems.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 1
                  ? 'md:col-span-6 h-[340px] sm:h-[410px]'
                  : idx === 2 || idx === 5
                  ? 'md:col-span-7 h-[300px] sm:h-[340px]'
                  : 'md:col-span-5 h-[300px] sm:h-[340px]';

              return (
                <MediaSlotCard
                  key={item.id}
                  item={item}
                  onClick={() => onOpenLightbox(showcaseItems, idx)}
                  className={spanClass}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
