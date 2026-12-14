import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Glasses, Sparkles, MessageSquareHeart } from 'lucide-react';
import { workshopData } from '../data/workshopData';

gsap.registerPlugin(ScrollTrigger);

interface HowItWorksSectionProps {
  presentationMode: boolean;
}

const STEP_ICONS = [Compass, Glasses, Sparkles, MessageSquareHeart];

export function HowItWorksSection({ presentationMode }: HowItWorksSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = progressLineRef.current;
    if (!container || !line) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      line.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0, force3D: true },
        {
          scaleY: 1,
          force3D: true,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: container,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.55,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#11151C] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#52B8FF] mb-3">
            How the VR Workshop Works
          </span>
          <h2
            className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : 'text-3xl sm:text-4xl lg:text-5xl'
            }`}
          >
            {workshopData.howItWorks.heading}
          </h2>
          <p
            className={`text-[#F8FAFC]/75 leading-relaxed ${
              presentationMode ? 'text-xl' : 'text-base sm:text-lg'
            }`}
          >
            {workshopData.howItWorks.subtitle}
          </p>
        </div>

        {/* Connected Animated Timeline */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Background track line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/10" />
          {/* Animated glowing foreground line */}
          <div
            ref={progressLineRef}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#FF782E] via-[#52B8FF] to-[#9C7BFF]"
          />

          <div className="space-y-12 md:space-y-16">
            {workshopData.howItWorks.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.number}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  {/* Step Node Badge on Center Timeline */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-[#080A0E] border-2 border-[#52B8FF] items-center justify-center shadow-[0_0_24px_rgba(82,184,255,0.4)]">
                    <span className="text-xs font-heading font-bold text-[#F8FAFC]">
                      {step.number}
                    </span>
                  </div>

                  {/* Text Card */}
                  <div
                    className={`md:col-span-5 ${
                      isEven ? 'md:col-start-1 md:text-right' : 'md:col-start-8 md:text-left'
                    }`}
                  >
                    <div className="glass-card rounded-3xl p-7 border border-white/10 hover:border-[#52B8FF]/40 transition-colors">
                      <div
                        className={`inline-flex items-center gap-2.5 mb-3 ${
                          isEven ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <span className="px-2.5 py-1 rounded-full bg-[#FF782E]/15 text-[#FF782E] text-xs font-heading font-bold">
                          STEP {step.number}
                        </span>
                        <Icon className="w-4 h-4 text-[#52B8FF]" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-[#F8FAFC] mb-2.5">
                        {step.title}
                      </h3>
                      <p
                        className={`text-[#F8FAFC]/80 leading-relaxed mb-4 ${
                          presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                        }`}
                      >
                        {step.description}
                      </p>
                      <p className="text-xs font-heading tracking-wide text-[#52B8FF]/80">
                        {step.editableNote}
                      </p>
                    </div>
                  </div>

                  {/* Visual Illustration or Real Photo */}
                  <div
                    className={`md:col-span-5 ${
                      isEven
                        ? 'md:col-start-8'
                        : 'md:col-start-1 md:row-start-1'
                    }`}
                  >
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/10] bg-[#080A0E]">
                      {step.imageSrc ? (
                        <>
                          <img
                            src={step.imageSrc}
                            alt={step.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E]/70 via-transparent to-transparent" />
                        </>
                      ) : (
                        /* Clean Step Illustration Placeholder */
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_center,rgba(82,184,255,0.16),rgba(156,123,255,0.08)_45%,#080A0E_90%)]">
                          <div className="w-16 h-16 rounded-2xl glass-surface border border-[#52B8FF]/30 flex items-center justify-center mb-3">
                            <Icon className="w-8 h-8 text-[#52B8FF]" />
                          </div>
                          <span className="text-xs font-heading tracking-[0.2em] uppercase text-[#F8FAFC]/80 mb-1">
                            Stage {step.number} Visual
                          </span>
                          <span className="text-[11px] text-[#F8FAFC]/45 max-w-xs">
                            {step.placeholderSlotLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
