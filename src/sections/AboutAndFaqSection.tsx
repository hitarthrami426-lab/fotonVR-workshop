import { useState } from 'react';
import { ChevronDown, ExternalLink, Building2, CheckCircle, Award } from 'lucide-react';
import { workshopData } from '../data/workshopData';
import { BrandLogo } from '../components/BrandLogo';

interface AboutAndFaqSectionProps {
  presentationMode: boolean;
}

export function AboutAndFaqSection({ presentationMode }: AboutAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    workshopData.faqs[0]?.id ?? null
  );

  return (
    <>
      {/* ABOUT fotonVR */}
      <section
        id="about"
        className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#11151C] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="mb-6">
                <BrandLogo size="lg" />
              </div>

              <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#FF782E] mb-3">
                {workshopData.company.positioning}
              </span>

              <h2
                className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-5 presentation-scale-heading ${
                  presentationMode
                    ? 'text-4xl sm:text-5xl lg:text-6xl'
                    : 'text-3xl sm:text-4xl lg:text-5xl'
                }`}
              >
                {workshopData.company.aboutHeadingPrefix}
                <span className="text-[#FF782E]">{workshopData.company.aboutHeadingBrand}</span>
              </h2>

              <p
                className={`text-[#F8FAFC]/85 leading-relaxed mb-4 ${
                  presentationMode ? 'text-xl' : 'text-base sm:text-lg'
                }`}
              >
                {workshopData.company.aboutDescription}
              </p>

              <p
                className={`text-[#F8FAFC]/70 leading-relaxed mb-6 ${
                  presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                }`}
              >
                {workshopData.company.aboutExtended}
              </p>

              {/* Official Certifications & Recognitions from fotonvr.com */}
              <div className="flex flex-wrap gap-2 mb-8">
                {workshopData.company.certificationsAndAwards.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#F8FAFC]/80"
                  >
                    <Award className="w-3.5 h-3.5 text-[#FF782E] shrink-0" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-surface border border-white/10 text-xs sm:text-sm text-[#F8FAFC]/85">
                  <Building2 className="w-4 h-4 text-[#52B8FF]" />
                  <span>{workshopData.company.legalName}</span>
                </div>

                <a
                  href={workshopData.company.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#52B8FF] hover:text-[#080A0E] text-xs sm:text-sm font-heading font-semibold text-[#F8FAFC] transition-colors"
                >
                  <span>Visit fotonVR.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={workshopData.company.labsPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FF782E]/40 hover:bg-[#FF782E] hover:text-[#080A0E] text-xs sm:text-sm font-heading font-semibold text-[#FF782E] transition-colors"
                >
                  <span>Explore School VR Labs</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Verified Reach & Impact Statistics from fotonvr.com */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workshopData.statistics.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-3xl glass-card p-6 border border-white/10 hover:border-[#52B8FF]/35 transition-colors flex flex-col justify-between min-h-[168px]"
                >
                  <span className="text-xs font-heading tracking-[0.18em] uppercase text-[#52B8FF]">
                    {stat.label}
                  </span>

                  {stat.confirmed && stat.value ? (
                    <div className="mt-3">
                      <div className="text-3xl sm:text-4xl font-display font-bold text-[#F8FAFC] mb-1.5">
                        {stat.value}
                      </div>
                      <p className="text-xs text-[#F8FAFC]/65 leading-relaxed mb-2">
                        {stat.fallbackQualitative}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#34D399]">
                        <CheckCircle className="w-3 h-3" /> fotonVR.com Verified
                      </span>
                    </div>
                  ) : (
                    <div className="mt-4">
                      <div className="text-xs font-heading tracking-wider uppercase text-[#FF782E]/90 mb-1">
                        Confirmed figure editable
                      </div>
                      <p className="text-xs text-[#F8FAFC]/60 leading-relaxed">
                        {stat.fallbackQualitative}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#9C7BFF] mb-3">
              For Principals & Educators
            </span>
            <h2
              className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-5xl'
                  : 'text-3xl sm:text-4xl lg:text-5xl'
              }`}
            >
              FREQUENTLY ASKED QUESTIONS.
            </h2>
          </div>

          <div className="space-y-3.5">
            {workshopData.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'glass-card border-[#52B8FF]/45'
                      : 'bg-[#11151C]/75 border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span
                      className={`font-display font-semibold text-[#F8FAFC] ${
                        presentationMode ? 'text-xl' : 'text-base sm:text-lg'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#52B8FF] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 border-t border-white/5">
                      <p
                        className={`text-[#F8FAFC]/80 leading-relaxed ${
                          presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                        }`}
                      >
                        {faq.answer}
                      </p>
                      {faq.editablePolicyField && (
                        <p className="mt-3 inline-block px-3 py-1.5 rounded-lg bg-[#52B8FF]/10 border border-[#52B8FF]/20 text-xs text-[#52B8FF]">
                          School Policy Note: {faq.editablePolicyField}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
