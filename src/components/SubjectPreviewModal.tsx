import { useEffect } from 'react';
import { X, Sparkles, BookOpen, ArrowRight, ImagePlus } from 'lucide-react';
import type { EducationalSubject } from '../data/workshopData';

interface SubjectPreviewModalProps {
  subject: EducationalSubject | null;
  onClose: () => void;
  onRequestDemo: (subjectName: string) => void;
}

export function SubjectPreviewModal({
  subject,
  onClose,
  onRequestDemo,
}: SubjectPreviewModalProps) {
  useEffect(() => {
    if (!subject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [subject, onClose]);

  if (!subject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A0E]/90 backdrop-blur-xl p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${subject.name} VR Modules`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl glass-card border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div>
            <span className="text-[11px] font-heading tracking-[0.2em] uppercase text-[#FF782E]">
              {subject.tagline}
            </span>
            <h3 className="text-2xl font-display font-bold text-[#F8FAFC]">
              {subject.name} in VR
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#FF782E] hover:text-[#080A0E] text-[#F8FAFC] transition-colors cursor-pointer"
            aria-label="Close subject preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Preview Image or Replaceable Module Slot */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0E14] aspect-[16/8] flex items-center justify-center">
            {subject.previewImage ? (
              <img
                src={subject.previewImage}
                alt={`${subject.name} 3D preview`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-6 max-w-md">
                <div className="w-12 h-12 rounded-2xl bg-[#52B8FF]/15 border border-[#52B8FF]/30 flex items-center justify-center mx-auto mb-3">
                  <ImagePlus className="w-6 h-6 text-[#52B8FF]" />
                </div>
                <p className="text-sm font-heading font-semibold text-[#F8FAFC]/90 mb-1">
                  3D Module Screenshot Slot
                </p>
                <p className="text-xs text-[#F8FAFC]/55">
                  {subject.placeholderSlotLabel}
                </p>
              </div>
            )}
          </div>

          <p className="text-sm sm:text-base text-[#F8FAFC]/82 leading-relaxed">
            {subject.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#080A0E]/65 border border-white/10 p-4">
              <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-wider text-[#52B8FF] mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Curriculum Scope</span>
              </div>
              <p className="text-xs sm:text-sm text-[#F8FAFC]/85">
                {subject.curriculumNote}
              </p>
            </div>

            <div className="rounded-2xl bg-[#080A0E]/65 border border-white/10 p-4">
              <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-wider text-[#FF782E] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured VR Experiences</span>
              </div>
              <ul className="space-y-1">
                {subject.sampleModules.map((mod) => (
                  <li key={mod} className="text-xs sm:text-sm text-[#F8FAFC]/80">
                    • {mod}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {subject.supportedTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] text-[#F8FAFC]/70"
                >
                  {topic}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestDemo(subject.name);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF782E] hover:bg-[#ff8a4c] text-[#080A0E] font-heading font-bold text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <span>Request Live Demo for {subject.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
