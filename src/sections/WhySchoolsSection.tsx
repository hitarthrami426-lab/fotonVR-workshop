import {
  Eye,
  Compass,
  Hand,
  Sparkles,
  Box,
  Lightbulb,
  ShieldCheck,
  Briefcase,
  Users,
  Award,
  ArrowRight,
} from 'lucide-react';
import { workshopData } from '../data/workshopData';

interface WhySchoolsSectionProps {
  presentationMode: boolean;
}

const PILLAR_ICONS = [Eye, Compass, Hand, Sparkles, Box, Lightbulb];
const LEADERSHIP_ICONS = [Briefcase, Users, ShieldCheck, Award];

export function WhySchoolsSection({ presentationMode }: WhySchoolsSectionProps) {
  return (
    <section
      id="why-vr"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#11151C] overflow-hidden"
    >
      {/* Subtle rotating geometric ambient accent */}
      <div
        className="absolute -right-40 top-20 w-[520px] h-[520px] rounded-full border border-[#52B8FF]/10 pointer-events-none animate-spin gpu-layer"
        style={{ animationDuration: '48s' }}
      >
        <div className="absolute inset-12 rounded-full border border-dashed border-[#9C7BFF]/15" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-4xl mb-16">
          <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#FF782E] mb-3">
            Why Schools Choose Experiential VR
          </span>
          <h2
            className={`font-display font-bold tracking-tight leading-[1.06] text-[#F8FAFC] mb-5 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : 'text-3xl sm:text-4xl lg:text-[3.25rem]'
            }`}
          >
            {workshopData.whySchoolsSection.heading}
          </h2>
          <p
            className={`text-[#F8FAFC]/75 leading-relaxed max-w-2xl ${
              presentationMode ? 'text-xl' : 'text-base sm:text-lg'
            }`}
          >
            {workshopData.whySchoolsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshopData.whySchoolsSection.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.id}
                className="group relative rounded-3xl glass-card p-7 sm:p-8 border border-white/10 hover:border-[#9C7BFF]/45 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#52B8FF]/20 to-[#9C7BFF]/15 border border-[#52B8FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#52B8FF]" />
                  </div>
                  <span className="text-3xl font-display font-bold text-white/10 group-hover:text-[#FF782E]/35 transition-colors">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F8FAFC] leading-snug mb-3">
                  {pillar.title}
                </h3>

                <p
                  className={`text-[#F8FAFC]/75 leading-relaxed ${
                    presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                  }`}
                >
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Executive Decision-Maker Spotlight for School Owners, Principals & Management */}
        <div className="mt-16 rounded-[2rem] bg-gradient-to-br from-[#171E2B] via-[#11151C] to-[#0B0E14] border border-[#FF782E]/30 p-8 sm:p-11 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF782E]/15 border border-[#FF782E]/35 text-[11px] font-heading tracking-[0.2em] uppercase text-[#FF782E] mb-4">
                {workshopData.leadershipHighlights.badge}
              </span>
              <h3
                className={`font-display font-bold tracking-tight text-[#F8FAFC] leading-tight mb-3 ${
                  presentationMode ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                {workshopData.leadershipHighlights.heading}
              </h3>
              <p className="text-sm sm:text-base text-[#F8FAFC]/75 leading-relaxed">
                {workshopData.leadershipHighlights.subtitle}
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FF782E] hover:bg-[#ff8a4c] text-[#080A0E] font-heading font-bold text-xs sm:text-sm tracking-wide transition-all shrink-0 w-fit vr-glow-orange"
            >
              <span>Schedule a Principal / Campus Demo</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {workshopData.leadershipHighlights.cards.map((item, idx) => {
              const Icon = LEADERSHIP_ICONS[idx % LEADERSHIP_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#080A0E]/65 border border-white/10 p-5 hover:border-[#52B8FF]/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#52B8FF]/10 border border-[#52B8FF]/25 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#52B8FF]" />
                  </div>
                  <h4 className="text-base sm:text-lg font-display font-bold text-[#F8FAFC] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F8FAFC]/72 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Official School Program & VR Kit Configurations (from fotonvr.com) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
            {workshopData.leadershipHighlights.kitOptions.map((kit) => (
              <div
                key={kit.id}
                className="rounded-2xl bg-[#0B0E14]/90 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FF782E]/15 text-[#FF782E] text-[11px] font-heading font-bold uppercase tracking-wider mb-3">
                    {kit.size}
                  </span>
                  <h4 className="text-lg font-display font-bold text-[#F8FAFC] mb-2">
                    {kit.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F8FAFC]/75 leading-relaxed mb-4">
                    {kit.description}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-white/10">
                  {kit.includes.map((inc) => (
                    <li key={inc} className="text-xs text-[#52B8FF]/90">
                      ✓ {inc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Official Meta Quest Compliance & Eye-Safety Note */}
          <p className="text-xs text-[#F8FAFC]/60 leading-relaxed px-4 py-3 rounded-xl bg-[#080A0E]/60 border border-white/5">
            {workshopData.leadershipHighlights.complianceNote}
          </p>
        </div>
      </div>
    </section>
  );
}
