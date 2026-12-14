import { workshopData } from '../data/workshopData';

interface JourneyStepperProps {
  activeStageId: string;
  presentationMode: boolean;
  onSelectStage: (stageId: string) => void;
}

/**
 * Persistent teacher-presentation guide displaying current journey milestone:
 * 01 — INTRODUCTION | 02 — ENTER VR | 03 — EXPLORE | 04 — WORKSHOP | 05 — CONNECT
 */
export function JourneyStepper({
  activeStageId,
  presentationMode,
  onSelectStage,
}: JourneyStepperProps) {
  const activeStage =
    workshopData.journeyStages.find((s) => s.id === activeSectionToStage(activeStageId)) ||
    workshopData.journeyStages[0];

  return (
    <aside
      aria-label="Workshop presentation journey progress"
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        presentationMode ? 'scale-105' : ''
      }`}
    >
      <div className="glass-surface rounded-full px-4 py-2 border border-white/10 shadow-xl whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {workshopData.journeyStages.map((stage) => {
              const isCurrent = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onSelectStage(stage.id)}
                  title={`${stage.code} — ${stage.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-7 bg-[#FF782E]'
                      : 'w-2.5 bg-white/20 hover:bg-[#52B8FF]/60'
                  }`}
                  aria-label={`Jump to ${stage.code} ${stage.label}`}
                />
              );
            })}
          </div>

          <span className="text-[11px] sm:text-xs font-heading font-semibold tracking-[0.18em] text-[#F8FAFC]/90">
            <span className="text-[#FF782E]">{activeStage.code}</span>
            <span className="mx-1.5 text-white/30">—</span>
            <span>{activeStage.label}</span>
          </span>
        </div>
      </div>
    </aside>
  );
}

function activeSectionToStage(sectionId: string): string {
  switch (sectionId) {
    case 'home':
    case 'hero-outside':
      return 'hero-outside';
    case 'enter-vr':
      return 'enter-vr';
    case 'virtual-world':
    case 'experiences':
    case 'why-vr':
      return 'virtual-world';
    case 'workshop-intro':
    case 'inside-workshop':
    case 'watch-vr':
    case 'how-it-works':
    case 'testimonials':
    case 'gallery':
    case 'about':
    case 'faq':
      return 'workshop-intro';
    case 'contact':
    case 'school-cta':
      return 'school-cta';
    default:
      return 'hero-outside';
  }
}
