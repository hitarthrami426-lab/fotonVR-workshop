import { Quote, School, CheckCircle2 } from 'lucide-react';
import { workshopData } from '../data/workshopData';

interface TestimonialsAndPartnersSectionProps {
  presentationMode: boolean;
}

export function TestimonialsAndPartnersSection({
  presentationMode,
}: TestimonialsAndPartnersSectionProps) {
  const data = workshopData.testimonialsAndPartners;

  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-[#080A0E] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <span className="inline-block text-xs font-heading tracking-[0.24em] uppercase text-[#FF782E] mb-3">
            Verified School Impact
          </span>
          <h2
            className={`font-display font-bold tracking-tight leading-[1.08] text-[#F8FAFC] mb-4 presentation-scale-heading ${
              presentationMode
                ? 'text-4xl sm:text-5xl lg:text-6xl'
                : 'text-3xl sm:text-4xl lg:text-5xl'
            }`}
          >
            {data.heading}
          </h2>
          <p
            className={`text-[#F8FAFC]/75 leading-relaxed ${
              presentationMode ? 'text-xl' : 'text-base sm:text-lg'
            }`}
          >
            {data.subtitle}
          </p>
        </div>

        {/* Official fotonVR.com Reported Outcome Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {data.officialMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-3xl glass-card p-6 border border-[#52B8FF]/20 text-center"
            >
              <div className="text-3xl sm:text-4xl font-display font-bold text-gradient-orange mb-1.5">
                {m.value}
              </div>
              <div className="text-xs sm:text-sm font-heading text-[#F8FAFC]/80">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Partner Schools & Institutional Deployments Strip */}
        <div className="rounded-3xl bg-[#11151C]/85 border border-white/10 p-6 sm:p-8 mb-14">
          <div className="flex items-center gap-2.5 text-xs font-heading tracking-[0.2em] uppercase text-[#52B8FF] mb-5">
            <School className="w-4 h-4" />
            <span>School Networks & Institutional Deployments (fotonVR.com)</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {data.partnerSchools.map((school) => (
              <span
                key={school}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-[#F8FAFC]/88"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF782E] shrink-0" />
                <span>{school}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Real Principal, Vice Principal, Trustee & Educator Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="rounded-3xl glass-card p-7 border border-white/10 hover:border-[#52B8FF]/35 transition-colors flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-[#FF782E]/55 mb-4" />
                <p
                  className={`text-[#F8FAFC]/85 leading-relaxed mb-6 ${
                    presentationMode ? 'text-lg' : 'text-sm sm:text-base'
                  }`}
                >
                  “{t.quote}”
                </p>
              </div>
              <footer className="pt-4 border-t border-white/10">
                <div className="font-display font-bold text-sm sm:text-base text-[#F8FAFC]">
                  {t.author}
                </div>
                <div className="text-xs text-[#52B8FF] mt-0.5">
                  {t.role} • {t.institution}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
