import { useEffect, useRef, useState } from 'react';
import { Menu, X, Presentation, RotateCcw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  onRestartVR: () => void;
  onEnterVRClick: () => void;
}

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'enter-vr', label: 'Enter VR', href: '#enter-vr' },
  { id: 'workshop-intro', label: 'Workshop', href: '#workshop-intro' },
  { id: 'experiences', label: 'Experiences', href: '#experiences' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({
  activeSection,
  presentationMode,
  onTogglePresentationMode,
  onRestartVR,
  onEnterVRClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);

  // Zero-re-render GPU scroll progress bar + threshold-only scrolled state
  useEffect(() => {
    let maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    let rafPending = false;

    const measure = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.documentElement);
    window.addEventListener('resize', measure, { passive: true });

    const update = () => {
      rafPending = false;
      const y = window.scrollY;
      const nextScrolled = y > 60;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (progressBarRef.current) {
        const ratio = Math.min(1, Math.max(0, y / maxScroll));
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      resizeObserver.disconnect();
    };
  }, []);

  if (presentationMode) {
    return (
      <>
        {/* Top Progress Line */}
        <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#FF782E] via-[#52B8FF] to-[#9C7BFF] gpu-layer"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* Minimal Floating Exit & Clicker Slide Counter in Presentation Mode */}
        <div className="fixed top-4 right-5 z-50 flex items-center gap-2 rounded-full bg-[#080A0E]/88 backdrop-blur-xl p-1.5 border border-white/15 shadow-2xl">
          <span className="hidden md:inline-block px-3 text-[11px] font-heading tracking-wider uppercase text-[#52B8FF]">
            Use ↑ / ↓ or Clicker
          </span>
          <button
            type="button"
            onClick={onRestartVR}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs font-heading tracking-wider uppercase text-[#F8FAFC]/90 hover:text-[#52B8FF] transition-colors cursor-pointer"
            title="Restart 3D VR Entrance"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restart VR</span>
          </button>

          <button
            type="button"
            onClick={onTogglePresentationMode}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF782E] text-[#080A0E] font-heading font-bold text-xs tracking-wider uppercase shadow-lg hover:bg-[#ff8a4d] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Exit Presentation Mode</span>
          </button>
        </div>
      </>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-[background-color,transform] duration-300">
      {/* Scroll progress indicator (GPU scaleX transform) */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#FF782E] via-[#52B8FF] to-[#9C7BFF] gpu-layer"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div
        className={`mx-auto transition-[margin,background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'mt-3 max-w-[1260px] px-5 py-2.5 rounded-full glass-surface shadow-[0_12px_40px_rgba(0,0,0,0.55)] mx-4 xl:mx-auto'
            : 'max-w-7xl px-6 sm:px-10 py-5 bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center shrink-0 focus:outline-none">
            <BrandLogo size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              if (link.id === 'enter-vr') {
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={onEnterVRClick}
                    className={`px-3 py-1.5 rounded-full text-xs font-heading tracking-wider uppercase whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#52B8FF] bg-[#52B8FF]/12 border border-[#52B8FF]/30'
                        : 'text-[#F8FAFC]/75 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-heading tracking-wider uppercase whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#F8FAFC] bg-white/10 border border-white/15'
                      : 'text-[#F8FAFC]/75 hover:text-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRestartVR}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading whitespace-nowrap text-[#F8FAFC]/75 hover:text-[#52B8FF] hover:bg-white/5 transition-colors cursor-pointer"
              title="Restart VR Entrance"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">Restart VR</span>
            </button>

            <button
              type="button"
              onClick={onTogglePresentationMode}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#52B8FF]/35 bg-[#11151C]/80 hover:bg-[#52B8FF]/15 text-xs font-heading font-semibold tracking-wide whitespace-nowrap text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Presentation className="w-3.5 h-3.5 text-[#52B8FF] shrink-0" />
              <span>Presentation Mode</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF782E] hover:bg-[#ff8a4c] text-[#080A0E] text-xs font-heading font-bold tracking-wide whitespace-nowrap transition-colors"
            >
              <span>Book Demo</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full glass-surface text-[#F8FAFC] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-4 rounded-2xl glass-surface p-5 shadow-2xl border border-white/10">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (link.id === 'enter-vr') {
                    e.preventDefault();
                    onEnterVRClick();
                  }
                }}
                className="px-4 py-2.5 rounded-xl text-sm font-heading tracking-wide text-[#F8FAFC]/90 hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onTogglePresentationMode();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#52B8FF]/15 border border-[#52B8FF]/35 text-sm font-heading font-semibold text-[#F8FAFC]"
              >
                <Presentation className="w-4 h-4 text-[#52B8FF]" />
                <span>Presentation Mode</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRestartVR();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-sm font-heading text-[#F8FAFC]/80"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart VR Experience</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
