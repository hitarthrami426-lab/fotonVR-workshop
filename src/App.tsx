import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { JourneyStepper } from './components/JourneyStepper';
import { VRHeroExperience } from './components/VRHeroExperience';
import { MediaLightbox } from './components/MediaLightbox';
import { VideoModal } from './components/VideoModal';
import { SubjectPreviewModal } from './components/SubjectPreviewModal';
import { WorkshopOverviewSection } from './sections/WorkshopOverviewSection';
import { VideoGallerySection } from './sections/VideoGallerySection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { EducationalExperiencesSection } from './sections/EducationalExperiencesSection';
import { WhySchoolsSection } from './sections/WhySchoolsSection';
import { TestimonialsAndPartnersSection } from './sections/TestimonialsAndPartnersSection';
import { ExperienceGallerySection } from './sections/ExperienceGallerySection';
import { AboutAndFaqSection } from './sections/AboutAndFaqSection';
import { SchoolCtaFooterSection } from './sections/SchoolCtaFooterSection';
import type { EducationalSubject, MediaSlot, VideoItem } from './data/workshopData';

gsap.registerPlugin(ScrollToPlugin);

const SECTION_IDS = [
  'home',
  'workshop-intro',
  'inside-workshop',
  'watch-vr',
  'how-it-works',
  'experiences',
  'why-vr',
  'testimonials',
  'gallery',
  'about',
  'faq',
  'contact',
] as const;

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [journeyStage, setJourneyStage] = useState('hero-outside');
  const [presentationMode, setPresentationMode] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Lightbox, Video Modal & Subject Preview Modal state
  const [lightboxItems, setLightboxItems] = useState<MediaSlot[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [activeSubject, setActiveSubject] = useState<EducationalSubject | null>(null);
  const [preselectedSubject, setPreselectedSubject] = useState<string | null>(null);

  const cursorRef = useRef<HTMLDivElement>(null);
  const restartHeroFnRef = useRef<(() => void) | null>(null);
  const activeSectionRef = useRef('home');
  const backToTopRef = useRef(false);

  const registerRestart = useCallback((fn: () => void) => {
    restartHeroFnRef.current = fn;
  }, []);

  // Toggle presentation mode class on body + Esc / Arrow-key / Wireless Clicker stepping
  useEffect(() => {
    if (presentationMode) {
      document.body.classList.add('presentation-mode');
    } else {
      document.body.classList.remove('presentation-mode');
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!presentationMode || lightboxIndex !== null || activeVideo || activeSubject) return;

      if (e.key === 'Escape') {
        setPresentationMode(false);
        return;
      }

      const nextKeys = ['ArrowDown', 'PageDown', 'ArrowRight'];
      const prevKeys = ['ArrowUp', 'PageUp', 'ArrowLeft'];
      if (!nextKeys.includes(e.key) && !prevKeys.includes(e.key)) return;

      // Skip stepping if typing inside an input
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      e.preventDefault();
      const idx = SECTION_IDS.indexOf(activeSectionRef.current as (typeof SECTION_IDS)[number]);
      const cur = idx === -1 ? 0 : idx;
      const targetIdx = nextKeys.includes(e.key)
        ? Math.min(SECTION_IDS.length - 1, cur + 1)
        : Math.max(0, cur - 1);

      const targetId = SECTION_IDS[targetIdx];
      if (targetId === 'home') {
        gsap.killTweensOf(window);
        gsap.to(window, { duration: 0.9, scrollTo: { y: 0, autoKill: false }, ease: 'power2.inOut' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          gsap.killTweensOf(window);
          gsap.to(window, { duration: 0.9, scrollTo: { y: el, autoKill: false }, ease: 'power2.inOut' });
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentationMode, lightboxIndex, activeVideo, activeSubject]);

  // Cached offsetTop scroll-spy throttled to requestAnimationFrame
  useEffect(() => {
    let sectionOffsets: Array<{ id: string; top: number }> = [];
    let rafPending = false;

    const measureOffsets = () => {
      sectionOffsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Number.MAX_SAFE_INTEGER,
        };
      });
    };

    const initTimer = window.setTimeout(measureOffsets, 120);
    const resizeObserver = new ResizeObserver(measureOffsets);
    resizeObserver.observe(document.body);
    window.addEventListener('resize', measureOffsets, { passive: true });

    const evaluate = () => {
      rafPending = false;
      const y = window.scrollY;
      const nextBackToTop = y > window.innerHeight * 0.9;
      if (nextBackToTop !== backToTopRef.current) {
        backToTopRef.current = nextBackToTop;
        setShowBackToTop(nextBackToTop);
      }

      const triggerScroll = y + window.innerHeight * 0.45;
      let currentId = 'home';
      for (const s of sectionOffsets) {
        if (s.top <= triggerScroll) {
          currentId = s.id;
        }
      }

      if (currentId !== 'home' && currentId !== activeSectionRef.current) {
        activeSectionRef.current = currentId;
        setActiveSection(currentId);
        setJourneyStage(currentId);
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(evaluate);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureOffsets);
      resizeObserver.disconnect();
    };
  }, []);

  // Smooth rAF-lerped desktop-only optical halo cursor
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX - 18;
      targetY = e.clientY - 18;
      if (!visible && cursorRef.current) {
        visible = true;
        curX = targetX;
        curY = targetY;
        cursorRef.current.style.opacity = '1';
      }
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || !cursorRef.current) return;
      curX += (targetX - curX) * 0.25;
      curY += (targetY - curY) * 0.25;
      cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const handleHeroStageChange = useCallback((stageId: string) => {
    setJourneyStage(stageId);
    const nextSection = stageId === 'enter-vr' ? 'enter-vr' : 'home';
    activeSectionRef.current = nextSection;
    setActiveSection(nextSection);
  }, []);

  const handleEnterVRClick = () => {
    const heroEl = document.getElementById('home');
    const heroTop = heroEl ? heroEl.offsetTop : 0;
    const isCompact = window.innerWidth < 768;
    const scrollDist = isCompact ? 1800 : 3000;
    gsap.killTweensOf(window);
    gsap.to(window, {
      duration: 2.3,
      scrollTo: { y: heroTop + scrollDist * 0.94, autoKill: false },
      ease: 'power2.inOut',
    });
  };

  const handleRestartVR = () => {
    gsap.killTweensOf(window);
    if (restartHeroFnRef.current) {
      restartHeroFnRef.current();
    } else {
      gsap.to(window, {
        duration: 1.0,
        scrollTo: { y: 0, autoKill: false },
        ease: 'power2.inOut',
      });
    }
  };

  const handleSelectStage = (stageId: string) => {
    if (stageId === 'hero-outside') {
      handleRestartVR();
      return;
    }
    if (stageId === 'enter-vr') {
      gsap.killTweensOf(window);
      gsap.to(window, { duration: 1.4, scrollTo: { y: 1200, autoKill: false }, ease: 'power2.inOut' });
      return;
    }
    if (stageId === 'virtual-world') {
      handleEnterVRClick();
      return;
    }
    const target = document.getElementById(stageId);
    if (target) {
      gsap.killTweensOf(window);
      gsap.to(window, { duration: 1.0, scrollTo: { y: target, autoKill: false }, ease: 'power2.inOut' });
    }
  };

  const handleOpenLightbox = useCallback((items: MediaSlot[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleRequestSubjectDemo = useCallback((subjectName: string) => {
    setPreselectedSubject(subjectName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      gsap.killTweensOf(window);
      gsap.to(window, {
        duration: 1.0,
        scrollTo: { y: contactEl, autoKill: false },
        ease: 'power2.inOut',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080A0E] text-[#F8FAFC] relative selection:bg-[#FF782E]/35">
      {/* Subtle Desktop Optical Halo Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 rounded-full border border-[#52B8FF]/45 bg-[#52B8FF]/5 pointer-events-none z-[60] opacity-0 gpu-layer"
      />

      {/* Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        presentationMode={presentationMode}
        onTogglePresentationMode={() => setPresentationMode((prev) => !prev)}
        onRestartVR={handleRestartVR}
        onEnterVRClick={handleEnterVRClick}
      />

      {/* Main Immersive Storytelling Flow */}
      <main>
        {/* 1-3: Pinned 3D Meta Quest 3S Entrance Sequence */}
        <VRHeroExperience
          onStageChange={handleHeroStageChange}
          presentationMode={presentationMode}
          onRegisterRestart={registerRestart}
        />

        {/* 4: Inside the VR Workshop (Section A + Section B) */}
        <WorkshopOverviewSection
          presentationMode={presentationMode}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* 5: Watch the VR Experience (Section C Video Gallery) */}
        <VideoGallerySection
          presentationMode={presentationMode}
          onSelectVideo={(vid) => setActiveVideo(vid)}
        />

        {/* 6: How the VR Workshop Works (Animated 4-Step Timeline) */}
        <HowItWorksSection presentationMode={presentationMode} />

        {/* 7: Educational Experiences (Clickable Subject Preview Modals) */}
        <EducationalExperiencesSection
          presentationMode={presentationMode}
          onSelectSubject={(subj) => setActiveSubject(subj)}
        />

        {/* 8: Why Schools Should Experience VR + Official Kit Options */}
        <WhySchoolsSection presentationMode={presentationMode} />

        {/* 9: Verified School Impact, Partners & Real Testimonials */}
        <TestimonialsAndPartnersSection presentationMode={presentationMode} />

        {/* 10: The VR Experience Gallery */}
        <ExperienceGallerySection
          presentationMode={presentationMode}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* 11-12: About fotonVR & FAQs */}
        <AboutAndFaqSection presentationMode={presentationMode} />
      </main>

      {/* 13: Final School CTA, Scannable WhatsApp QR & Footer */}
      <SchoolCtaFooterSection
        presentationMode={presentationMode}
        preselectedSubject={preselectedSubject}
      />

      {/* Persistent Teacher Presentation Journey Stepper */}
      <JourneyStepper
        activeStageId={journeyStage}
        presentationMode={presentationMode}
        onSelectStage={handleSelectStage}
      />

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleRestartVR}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full glass-surface border border-white/15 hover:border-[#FF782E] hover:bg-[#FF782E] hover:text-[#080A0E] text-[#F8FAFC] flex items-center justify-center shadow-xl transition-[background-color,border-color,color] cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Full-Screen Media Lightbox */}
      <MediaLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />

      {/* Cinematic Modal Video Player */}
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />

      {/* Subject Module Preview Modal */}
      <SubjectPreviewModal
        subject={activeSubject}
        onClose={() => setActiveSubject(null)}
        onRequestDemo={handleRequestSubjectDemo}
      />
    </div>
  );
}

export default App;
