import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ArrowDown, Sparkles, Compass, Eye } from 'lucide-react';
import { workshopData } from '../data/workshopData';
import { VRHeadset3DCanvas } from './VRHeadset3DCanvas';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

interface VRHeroExperienceProps {
  onStageChange?: (stageId: string) => void;
  presentationMode?: boolean;
  onRegisterRestart?: (fn: () => void) => void;
}

export function VRHeroExperience({
  onStageChange,
  presentationMode = false,
  onRegisterRestart,
}: VRHeroExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isActiveRef = useRef(true);
  const lastStageRef = useRef('hero-outside');

  // Direct DOM refs for 60 FPS GPU-composited updates without React re-renders
  const ambientBgRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const reticleOuterRef = useRef<HTMLDivElement>(null);
  const reticleInnerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const lensLabelRef = useRef<HTMLSpanElement>(null);

  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect viewport size & reduced motion preference
  useEffect(() => {
    const checkViewport = () => {
      setIsCompactViewport(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      mediaQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Mouse parallax tracking (desktop)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // GSAP ScrollTrigger pinned scroll choreography (scrub: true -> rAF handles silky damping)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const scrollDistance = isCompactViewport ? 1800 : 3000;
    let stInstance: ScrollTrigger | null = null;

    const ctx = gsap.context(() => {
      stInstance = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: `+=${scrollDistance}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
          // Keep 3D canvas active while inside or immediately near pinned hero
          isActiveRef.current = self.isActive || window.scrollY <= self.end + 250;
        },
      });
    }, sectionRef);

    // Unified rAF loop to damp progress and mutate DOM transform/opacity directly at 60 FPS
    let rafId = 0;
    let lastTime = performance.now();
    let lastBgMode: 'outside' | 'inside' = 'outside';
    let lastLabelMode: 'align' | 'enter' = 'align';

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (stInstance) {
        isActiveRef.current = stInstance.isActive || window.scrollY <= stInstance.end + 250;
      }

      const dampFactor = reducedMotion ? 1 : 1 - Math.exp(-11.5 * dt);
      const nextP =
        smoothProgressRef.current +
        (targetProgressRef.current - smoothProgressRef.current) * dampFactor;

      // Snap tiny residuals cleanly
      const p = Math.abs(targetProgressRef.current - nextP) < 0.0002 ? targetProgressRef.current : nextP;
      smoothProgressRef.current = p;

      // Discrete stage notifications (only fires on state transition, never per-frame!)
      const stageId = p < 0.25 ? 'hero-outside' : p < 0.72 ? 'enter-vr' : 'virtual-world';
      if (stageId !== lastStageRef.current) {
        lastStageRef.current = stageId;
        onStageChange?.(stageId);
      }

      // Compute GPU-only opacity & transform curves
      const scene1Opacity = Math.max(0, 1 - p / 0.22);
      const scene2Opacity =
        p > 0.18 && p < 0.7
          ? Math.min(1, (p - 0.18) / 0.12) * Math.min(1, (0.7 - p) / 0.12)
          : 0;
      // Luminous, smooth iris transition without harsh white flash
      const portalOpacity =
        p > 0.56 && p < 0.74
          ? Math.sin(((p - 0.56) / 0.18) * Math.PI) * 0.62
          : 0;
      const scene3Opacity = p > 0.72 ? Math.min(1, (p - 0.72) / 0.15) : 0;

      if (scene1Ref.current) {
        scene1Ref.current.style.opacity = String(scene1Opacity);
        scene1Ref.current.style.transform = `translate3d(0, ${-p * 85}px, 0)`;
        scene1Ref.current.style.pointerEvents = scene1Opacity > 0.15 ? 'auto' : 'none';
      }

      if (scene2Ref.current) {
        scene2Ref.current.style.opacity = String(scene2Opacity);
      }

      if (reticleOuterRef.current) {
        reticleOuterRef.current.style.transform = `scale(${0.75 + p * 0.5})`;
      }

      if (reticleInnerRef.current) {
        reticleInnerRef.current.style.transform = `rotate(${p * 180}deg)`;
      }

      const seqPct = Math.min(100, Math.round((p / 0.72) * 100));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${seqPct / 100})`;
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = `${seqPct}%`;
      }
      if (lensLabelRef.current) {
        const nextLabel = p < 0.45 ? 'align' : 'enter';
        if (nextLabel !== lastLabelMode) {
          lastLabelMode = nextLabel;
          lensLabelRef.current.textContent =
            nextLabel === 'align' ? 'Aligning Optical Lenses' : 'Entering the VR Lens Portal';
        }
      }

      if (portalRef.current) {
        portalRef.current.style.opacity = String(portalOpacity);
      }

      if (scene3Ref.current) {
        scene3Ref.current.style.opacity = String(scene3Opacity);
        scene3Ref.current.style.transform = `translate3d(0, ${(1 - scene3Opacity) * 28}px, 0)`;
        scene3Ref.current.style.pointerEvents = scene3Opacity > 0.25 ? 'auto' : 'none';
      }

      if (fallbackRef.current) {
        fallbackRef.current.style.transform = `scale(${1 + p * 2.8})`;
        fallbackRef.current.style.opacity = String(
          p < 0.72 ? 1 : Math.max(0, 1 - (p - 0.72) * 5)
        );
      }

      if (ambientBgRef.current) {
        const bgMode = p < 0.68 ? 'outside' : 'inside';
        if (bgMode !== lastBgMode) {
          lastBgMode = bgMode;
          ambientBgRef.current.style.background =
            bgMode === 'outside'
              ? 'radial-gradient(circle at 65% 45%, rgba(82,184,255,0.13) 0%, rgba(156,123,255,0.08) 32%, rgba(8,10,14,0) 70%)'
              : 'radial-gradient(circle at 50% 45%, rgba(156,123,255,0.22) 0%, rgba(82,184,255,0.14) 38%, rgba(8,10,14,0.96) 80%)';
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isCompactViewport, onStageChange, reducedMotion]);

  // Smoothly animate scroll through Scene 2 -> Scene 3 when user clicks "ENTER THE VR EXPERIENCE"
  const handleEnterExperience = () => {
    const el = sectionRef.current;
    const scrollDistance = isCompactViewport ? 1800 : 3000;
    const st = el ? ScrollTrigger.getAll().find((t) => t.trigger === el) : undefined;
    const targetY = st
      ? st.start + (st.end - st.start) * 0.94
      : (el?.offsetTop ?? 0) + scrollDistance * 0.94;

    gsap.killTweensOf(window);
    gsap.to(window, {
      duration: reducedMotion ? 0.25 : 2.3,
      scrollTo: { y: targetY, autoKill: false },
      ease: 'power2.inOut',
    });
  };

  // Register restart callback for navbar / floating controls
  useEffect(() => {
    if (!onRegisterRestart) return;
    onRegisterRestart(() => {
      gsap.killTweensOf(window);
      gsap.to(window, {
        duration: 1.0,
        scrollTo: { y: 0, autoKill: false },
        ease: 'power2.inOut',
      });
    });
  }, [onRegisterRestart]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#080A0E]"
      aria-label="fotonVR 3D Entrance Experience"
    >
      {/* Ambient Radial Lighting Backdrop */}
      <div
        ref={ambientBgRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-500"
        style={{
          background:
            'radial-gradient(circle at 65% 45%, rgba(82,184,255,0.13) 0%, rgba(156,123,255,0.08) 32%, rgba(8,10,14,0) 70%)',
        }}
      />

      {/* 3D WebGL Canvas OR Lightweight Fallback */}
      {!webglUnsupported ? (
        <VRHeadset3DCanvas
          smoothProgressRef={smoothProgressRef}
          mouseRef={mouseRef}
          isActiveRef={isActiveRef}
          onWebGLUnsupported={() => setWebglUnsupported(true)}
          reducedMotion={reducedMotion}
          isCompactViewport={isCompactViewport}
        />
      ) : (
        /* WebGL Fallback: Sleek CSS Meta Quest 3S & Lens Portal Transition */
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div ref={fallbackRef} className="relative gpu-layer">
            <div className="w-72 sm:w-96 h-40 sm:h-48 rounded-[42px] bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] border border-white/80 shadow-[0_0_90px_rgba(82,184,255,0.28)] flex items-center justify-between px-10">
              {[0, 1].map((side) => (
                <div key={side} className="flex flex-col items-center gap-2">
                  <div className="flex gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#11151C] border-2 border-[#334155] shadow-inner" />
                    <div className="w-6 h-6 rounded-full bg-[#11151C] border-2 border-[#334155] shadow-inner" />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#11151C] border-2 border-[#334155] shadow-inner" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Smooth Luminous Optical Lens Portal Bloom during headset entry */}
      <div
        ref={portalRef}
        className="absolute inset-0 pointer-events-none z-20 gpu-layer"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle at center, rgba(224,242,254,0.85) 0%, rgba(82,184,255,0.68) 28%, rgba(156,123,255,0.48) 58%, rgba(8,10,14,0.92) 95%)',
        }}
      />

      {/* ===================================================
          SCENE 1: OUTSIDE THE VR WORLD
      ==================================================== */}
      <div
        ref={scene1Ref}
        className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-end pb-20 lg:justify-center lg:pb-0 gpu-layer"
      >
        <div className="max-w-xl rounded-3xl bg-[#080A0E]/55 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-5 sm:p-6 lg:p-0 border border-white/5 lg:border-0">
          {/* Small top label (preserves exact "fotonVR" casing) */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface mb-5 border border-[#52B8FF]/25">
            <span className="w-2 h-2 rounded-full bg-[#FF782E] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-heading tracking-[0.16em] text-[#F8FAFC]/85">
              <span className="font-bold text-[#FF782E] normal-case">
                {workshopData.hero.brandLabel}
              </span>{' '}
              <span className="uppercase">{workshopData.hero.labelSuffix}</span>
            </span>
          </div>

          <h1
            className={`font-display font-bold tracking-tight leading-[1.03] text-[#F8FAFC] mb-5 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-6xl lg:text-7xl'
                : 'text-3xl sm:text-5xl lg:text-[4.15rem]'
            }`}
          >
            THE FUTURE OF <span className="text-gradient-vr">LEARNING</span> IS HERE.
          </h1>

          <p
            className={`text-[#F8FAFC]/82 leading-relaxed max-w-lg mb-7 ${
              presentationMode ? 'text-xl sm:text-2xl' : 'text-sm sm:text-lg'
            }`}
          >
            {workshopData.hero.subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleEnterExperience}
              className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#FF782E] hover:bg-[#ff8847] text-[#080A0E] font-heading font-bold text-sm sm:text-base tracking-wide transition-[background-color,transform] duration-200 vr-glow-orange cursor-pointer"
            >
              <Eye className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span>{workshopData.hero.primaryCta}</span>
            </button>

            <a
              href="#workshop-intro"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-surface text-xs sm:text-sm font-heading tracking-wider uppercase text-[#F8FAFC]/85 hover:text-[#52B8FF] hover:border-[#52B8FF]/40 transition-colors"
            >
              <span>Workshop Overview</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-heading tracking-[0.22em] uppercase text-[#52B8FF]">
              <span className="inline-flex h-6 w-4 rounded-full border border-[#52B8FF]/45 items-start justify-center p-0.5">
                <span className="w-1 h-1.5 rounded-full bg-[#52B8FF] animate-bounce" />
              </span>
              <span>{workshopData.hero.scrollPrompt}</span>
            </div>

            <span className="text-[11px] font-heading tracking-[0.14em] uppercase text-[#F8FAFC]/60 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              {workshopData.hero.hardwareBadge}
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================
          SCENE 2 HUD: APPROACHING & ENTERING THE LENS
      ==================================================== */}
      <div
        id="enter-vr"
        ref={scene2Ref}
        className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-between py-24 px-6 gpu-layer"
        style={{ opacity: 0 }}
      >
        <div className="glass-surface px-4 py-2 rounded-full border border-[#52B8FF]/30 flex items-center gap-3">
          <Compass className="w-4 h-4 text-[#52B8FF] animate-spin" style={{ animationDuration: '6s' }} />
          <span
            ref={lensLabelRef}
            className="text-xs font-heading tracking-[0.22em] uppercase text-[#F8FAFC]/90"
          >
            Aligning Optical Lenses
          </span>
        </div>

        <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
          <div
            ref={reticleOuterRef}
            className="absolute inset-0 rounded-full border border-[#52B8FF]/30 gpu-layer"
          />
          <div
            ref={reticleInnerRef}
            className="absolute inset-6 rounded-full border border-dashed border-[#9C7BFF]/45 gpu-layer"
          />
        </div>

        <div className="w-full max-w-xs text-center">
          <div className="flex justify-between text-[11px] font-heading tracking-widest text-[#F8FAFC]/70 mb-2">
            <span>IMMERSION SEQUENCE</span>
            <span ref={progressPctRef}>0%</span>
          </div>
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#FF782E] via-[#52B8FF] to-[#9C7BFF] gpu-layer"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      {/* ===================================================
          SCENE 3: INSIDE THE VIRTUAL EDUCATIONAL WORLD
      ==================================================== */}
      <div
        id="virtual-world"
        ref={scene3Ref}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 sm:px-10 gpu-layer"
        style={{ opacity: 0, pointerEvents: 'none' }}
      >
        <div className="max-w-3xl glass-card rounded-3xl px-7 py-10 sm:px-12 sm:py-12 border border-[#52B8FF]/25 shadow-[0_24px_90px_rgba(8,10,14,0.75)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#9C7BFF]/15 border border-[#9C7BFF]/35 text-[#F8FAFC] text-xs font-heading tracking-[0.22em] uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#52B8FF]" />
            <span>{workshopData.hero.insideWorldTagline}</span>
          </div>

          <h2
            className={`font-display font-bold tracking-tight leading-[1.06] text-[#F8FAFC] mb-5 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : 'text-3xl sm:text-5xl lg:text-[3.4rem]'
            }`}
          >
            {workshopData.hero.insideWorldHeading}
          </h2>

          <p
            className={`text-[#F8FAFC]/82 leading-relaxed max-w-2xl mx-auto mb-8 ${
              presentationMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {workshopData.hero.insideWorldDescription}
          </p>

          <a
            href="#workshop-intro"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F8FAFC] text-[#080A0E] font-heading font-bold text-sm tracking-wide hover:bg-[#52B8FF] transition-colors"
          >
            <span>Explore Inside the VR Workshop</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
