import {
  Atom,
  Globe,
  HeartPulse,
  Dna,
  Orbit,
  FlaskConical,
  Mountain,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { workshopData, type EducationalSubject } from '../data/workshopData';

interface EducationalExperiencesSectionProps {
  presentationMode: boolean;
  onSelectSubject: (subject: EducationalSubject) => void;
}

const SUBJECT_ICONS: Record<EducationalSubject['visualTheme'], typeof Atom> = {
  science: Compass,
  space: Orbit,
  anatomy: HeartPulse,
  biology: Dna,
  physics: Atom,
  chemistry: FlaskConical,
  geography: Mountain,
  other: Globe,
};

const THEME_ACCENTS: Record<EducationalSubject['visualTheme'], string> = {
  science: 'from-[#52B8FF]/25 via-[#9C7BFF]/10 to-[#080A0E]',
  space: 'from-[#9C7BFF]/30 via-[#52B8FF]/15 to-[#080A0E]',
  anatomy: 'from-[#FF782E]/25 via-[#9C7BFF]/10 to-[#080A0E]',
  biology: 'from-[#34D399]/20 via-[#52B8FF]/12 to-[#080A0E]',
  physics: 'from-[#52B8FF]/30 via-[#FF782E]/10 to-[#080A0E]',
  chemistry: 'from-[#9C7BFF]/25 via-[#FF782E]/15 to-[#080A0E]',
  geography: 'from-[#52B8FF]/20 via-[#38BDF8]/10 to-[#080A0E]',
  other: 'from-[#FF782E]/20 via-[#52B8FF]/15 to-[#080A0E]',
};

export function EducationalExperiencesSection({
  presentationMode,
  onSelectSubject,
}: EducationalExperiencesSectionProps) {
  return (
    <section
      id="experiences"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#9C7BFF] mb-3">
            Educational Experiences
          </span>
          <h2
            className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : 'text-3xl sm:text-4xl lg:text-5xl'
            }`}
          >
            {workshopData.educationalExperiences.heading}
          </h2>
          <p
            className={`text-[#F8FAFC]/75 leading-relaxed ${
              presentationMode ? 'text-xl' : 'text-base sm:text-lg'
            }`}
          >
            {workshopData.educationalExperiences.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workshopData.educationalExperiences.subjects.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.visualTheme];
            const grad = THEME_ACCENTS[subject.visualTheme];

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject)}
                className="group relative rounded-3xl glass-card border border-white/10 overflow-hidden flex flex-col text-left transition-[transform,border-color] duration-300 ease-out hover:border-[#52B8FF]/55 hover:-translate-y-1.5 cursor-pointer gpu-layer"
              >
                {/* Visual Header */}
                <div className={`relative w-full h-48 overflow-hidden bg-gradient-to-br ${grad}`}>
                  {subject.previewImage ? (
                    <img
                      src={subject.previewImage}
                      alt={`${subject.name} VR learning experience`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full relative flex items-center justify-center">
                      <div className="absolute w-32 h-32 rounded-full border border-white/10 group-hover:scale-125 group-hover:border-[#52B8FF]/35 transition-all duration-700" />
                      <div className="absolute w-24 h-24 rounded-full border border-dashed border-[#9C7BFF]/35 group-hover:rotate-45 transition-transform duration-700" />
                      <div className="relative z-10 w-14 h-14 rounded-2xl glass-surface border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-[#52B8FF] group-hover:text-[#FF782E] transition-colors" />
                      </div>
                      <span className="absolute bottom-2.5 right-3 text-[10px] font-heading tracking-wider uppercase text-[#F8FAFC]/55 inline-flex items-center gap-1">
                        <span>Inspect Modules</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <span className="text-[11px] font-heading tracking-[0.18em] uppercase text-[#FF782E]">
                      {subject.tagline}
                    </span>
                    <h3 className="text-xl font-display font-bold text-[#F8FAFC] mt-1 mb-2.5">
                      {subject.name}
                    </h3>
                    <p
                      className={`text-[#F8FAFC]/75 leading-relaxed mb-4 ${
                        presentationMode ? 'text-base' : 'text-sm'
                      }`}
                    >
                      {subject.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                    {subject.supportedTopics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] text-[#F8FAFC]/70"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
