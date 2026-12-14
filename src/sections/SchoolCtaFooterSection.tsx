import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Mail,
  MessageCircle,
  Phone,
  Globe,
  ArrowUpRight,
  Sparkles,
  Check,
  Building2,
  QrCode,
  Printer,
} from 'lucide-react';
import { workshopData } from '../data/workshopData';
import { BrandLogo } from '../components/BrandLogo';

interface SchoolCtaFooterSectionProps {
  presentationMode: boolean;
  preselectedSubject?: string | null;
}

const ROLES = ['Principal', 'School Owner / Trustee', 'Academic Coordinator', 'Teacher'] as const;
const NEEDS = [
  { id: 'workshop', label: 'Host a School VR Workshop' },
  { id: 'demo', label: 'Live Principal & Staff Demo' },
  { id: 'lab', label: 'Turnkey VR Kit (5–20 Headsets)' },
] as const;
const GRADES = ['Primary (1–5)', 'Middle (6–8)', 'High School (9–12)'] as const;

export function SchoolCtaFooterSection({
  presentationMode,
  preselectedSubject,
}: SchoolCtaFooterSectionProps) {
  const [role, setRole] = useState<string>('Principal');
  const [need, setNeed] = useState<'workshop' | 'demo' | 'lab'>('workshop');
  const [selectedGrades, setSelectedGrades] = useState<string[]>([
    'Middle (6–8)',
    'High School (9–12)',
  ]);
  const [contactName, setContactName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [city, setCity] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const toggleGrade = (grade: string) => {
    setSelectedGrades((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    );
  };

  const buildComposedMessage = () => {
    const needLabel = NEEDS.find((n) => n.id === need)?.label || 'VR Workshop';
    const lines = [
      `Hello fotonVR team,`,
      `I am connecting as a ${role} regarding: ${needLabel}.`,
    ];
    if (preselectedSubject) {
      lines.push(`Subject Focus: ${preselectedSubject}`);
    }
    if (selectedGrades.length > 0) {
      lines.push(`Target Grades: ${selectedGrades.join(', ')}`);
    }
    if (contactName.trim()) lines.push(`Name: ${contactName.trim()}`);
    if (schoolName.trim()) lines.push(`School / Institution: ${schoolName.trim()}`);
    if (city.trim()) lines.push(`City / State: ${city.trim()}`);
    lines.push('Please share available workshop dates and details for our school.');
    return lines.join('\n');
  };

  const mailtoBookingHref = `mailto:${workshopData.contact.email}?subject=${encodeURIComponent(
    `${NEEDS.find((n) => n.id === need)?.label || 'VR Workshop'} Inquiry${
      schoolName.trim() ? ` — ${schoolName.trim()}` : ''
    }`
  )}&body=${encodeURIComponent(buildComposedMessage())}`;

  const whatsappHref = workshopData.contact.whatsappConfigured
    ? `https://wa.me/${workshopData.contact.whatsappNumber}?text=${encodeURIComponent(
        buildComposedMessage()
      )}`
    : '#contact';

  // Generate crisp scannable WhatsApp QR code dynamically
  useEffect(() => {
    if (!workshopData.contact.whatsappConfigured) return;
    let cancelled = false;
    QRCode.toDataURL(whatsappHref, {
      width: 220,
      margin: 2,
      color: { dark: '#080A0E', light: '#F8FAFC' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [whatsappHref]);

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 pb-12 px-6 sm:px-10 bg-[#080A0E] overflow-hidden border-t border-white/10"
    >
      {/* Dramatic Futuristic Ambient Portal Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(82,184,255,0.18) 0%, rgba(156,123,255,0.12) 34%, rgba(8,10,14,0.98) 74%)',
        }}
      />

      <div id="school-cta" className="max-w-6xl mx-auto relative z-10">
        {/* Main VIP School Partnership Card */}
        <div className="relative rounded-[2.25rem] glass-card border border-[#52B8FF]/30 p-7 sm:p-12 lg:p-14 overflow-hidden shadow-[0_32px_120px_rgba(0,0,0,0.75)]">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[240px] rounded-full bg-gradient-to-r from-[#FF782E]/20 via-[#52B8FF]/25 to-[#9C7BFF]/20 blur-3xl" />

          {/* Header */}
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/15 mb-6">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#080A0E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#080A0E]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#080A0E]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#52B8FF]" />
              </span>
              <span className="text-[11px] font-heading tracking-[0.18em] uppercase text-[#F8FAFC]/90">
                Meta Quest 3S &amp; <span className="normal-case font-bold text-[#FF782E]">fotonVR</span> School Labs
              </span>
            </div>

            <h2
              className={`font-display font-bold tracking-tight leading-[1.05] text-[#F8FAFC] mb-5 presentation-scale-heading ${
                presentationMode
                  ? 'text-4xl sm:text-6xl'
                  : 'text-3xl sm:text-5xl lg:text-[3.4rem]'
              }`}
            >
              {workshopData.finalCta.heading}
            </h2>

            <p
              className={`text-[#F8FAFC]/82 leading-relaxed max-w-2xl mx-auto mb-9 ${
                presentationMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {workshopData.finalCta.subheading}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <a
                href={whatsappHref}
                target={workshopData.contact.whatsappConfigured ? '_blank' : undefined}
                rel={workshopData.contact.whatsappConfigured ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#FF782E] hover:bg-[#ff8a4c] text-[#080A0E] font-heading font-bold text-sm sm:text-base tracking-wide transition-colors vr-glow-orange"
              >
                <span>{workshopData.finalCta.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${workshopData.contact.email}?subject=${encodeURIComponent(
                  'Request a Live fotonVR Demonstration'
                )}&body=${encodeURIComponent(workshopData.contact.defaultDemoMessage)}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full glass-surface border border-[#52B8FF]/45 hover:bg-[#52B8FF]/15 text-[#F8FAFC] font-heading font-semibold text-sm sm:text-base tracking-wide transition-colors"
              >
                <span>{workshopData.finalCta.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* 1-Tap Direct Connect Cards */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
            <a
              href={whatsappHref}
              target={workshopData.contact.whatsappConfigured ? '_blank' : undefined}
              rel={workshopData.contact.whatsappConfigured ? 'noopener noreferrer' : undefined}
              className="group rounded-2xl bg-[#0B0E14]/90 border border-[#25D366]/30 hover:border-[#25D366]/70 p-4 flex items-center gap-4 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-heading uppercase tracking-wider text-[#25D366]">
                  Instant WhatsApp
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                  {workshopData.contact.whatsappDisplay}
                </div>
              </div>
            </a>

            <a
              href={workshopData.contact.phoneHref}
              className="group rounded-2xl bg-[#0B0E14]/90 border border-[#52B8FF]/25 hover:border-[#52B8FF]/65 p-4 flex items-center gap-4 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#52B8FF]/15 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#52B8FF]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-heading uppercase tracking-wider text-[#52B8FF]">
                  Call Directly
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                  {workshopData.contact.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={mailtoBookingHref}
              className="group rounded-2xl bg-[#0B0E14]/90 border border-[#FF782E]/25 hover:border-[#FF782E]/65 p-4 flex items-center gap-4 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FF782E]/15 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#FF782E]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-heading uppercase tracking-wider text-[#FF782E]">
                  Email Proposal
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                  {workshopData.contact.email}
                </div>
              </div>
            </a>
          </div>

          {/* Interactive School Workshop Request Builder + Scannable Projector QR Code */}
          <div className="relative z-10 max-w-5xl mx-auto rounded-3xl bg-[#080A0E]/88 border border-white/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FF782E]/15 border border-[#FF782E]/30 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-[#FF782E]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-[#F8FAFC]">
                      Tailor Your School Workshop Request
                    </h3>
                    <p className="text-xs text-[#F8FAFC]/60">
                      {preselectedSubject
                        ? `Selected subject interest: ${preselectedSubject}`
                        : 'Select your school preferences and launch WhatsApp or Email.'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-heading uppercase tracking-wider text-[#52B8FF]">
                  <Sparkles className="w-3.5 h-3.5" /> 1-Click Handoff
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-[11px] font-heading uppercase tracking-wider text-[#F8FAFC]/60 mb-2">
                    Your Role
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`px-3 py-1.5 rounded-full text-xs font-heading transition-colors cursor-pointer ${
                          role === r
                            ? 'bg-[#F8FAFC] text-[#080A0E] font-bold'
                            : 'bg-white/5 text-[#F8FAFC]/75 hover:bg-white/10'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-heading uppercase tracking-wider text-[#F8FAFC]/60 mb-2">
                    Program Need
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {NEEDS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setNeed(item.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-heading transition-colors cursor-pointer ${
                          need === item.id
                            ? 'bg-[#FF782E] text-[#080A0E] font-bold'
                            : 'bg-white/5 text-[#F8FAFC]/75 hover:bg-white/10'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-[11px] font-heading uppercase tracking-wider text-[#F8FAFC]/60 mb-2">
                  Student Grade Groups
                </label>
                <div className="flex flex-wrap gap-2">
                  {GRADES.map((g) => {
                    const active = selectedGrades.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggleGrade(g)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#52B8FF]/20 border border-[#52B8FF]/60 text-[#52B8FF] font-semibold'
                            : 'bg-white/5 border border-transparent text-[#F8FAFC]/70 hover:bg-white/10'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        <span>{g}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name (Optional)"
                  aria-label="Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#11151C] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:outline-none focus:border-[#52B8FF]"
                />
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="School / Institution Name"
                  aria-label="School or Institution Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#11151C] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:outline-none focus:border-[#52B8FF]"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City / State"
                  aria-label="City or State"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#11151C] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:outline-none focus:border-[#52B8FF]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                {workshopData.contact.whatsappConfigured && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#2be270] text-[#080A0E] text-xs sm:text-sm font-heading font-bold transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Connect on WhatsApp</span>
                  </a>
                )}

                <a
                  href={mailtoBookingHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-heading font-semibold text-[#F8FAFC] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF782E]" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-heading text-[#F8FAFC]/80 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#52B8FF]" />
                  <span>Print / Save Overview</span>
                </button>
              </div>
            </div>

            {/* Scannable Projector QR Code Card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-[#11151C]/90 border border-white/10 p-6 text-center">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-heading uppercase tracking-wider text-[#52B8FF] mb-3">
                <QrCode className="w-3.5 h-3.5" />
                <span>Scan on Projector</span>
              </div>
              {qrDataUrl ? (
                <div className="p-2.5 rounded-2xl bg-[#F8FAFC] shadow-lg mb-3">
                  <img
                    src={qrDataUrl}
                    alt="Scan QR code to connect with fotonVR on WhatsApp"
                    className="w-36 h-36 object-contain"
                  />
                </div>
              ) : (
                <div className="w-40 h-40 rounded-2xl bg-white/5 flex items-center justify-center mb-3 text-xs text-[#F8FAFC]/45">
                  Generating QR...
                </div>
              )}
              <p className="text-xs text-[#F8FAFC]/75 leading-relaxed">
                Principals &amp; trustees can scan directly with their phone to launch WhatsApp with your school inquiry.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <BrandLogo size="sm" />
            <div className="text-xs text-[#F8FAFC]/60">
              <p className="font-medium text-[#F8FAFC]/85">
                {workshopData.company.legalName} • Support: {workshopData.contact.schoolSupportEmail}
              </p>
              <p>{workshopData.company.positioning}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-heading text-[#F8FAFC]/65">
            <a href="#home" className="hover:text-[#F8FAFC] transition-colors">
              Home
            </a>
            <a href="#workshop-intro" className="hover:text-[#F8FAFC] transition-colors">
              Workshop
            </a>
            <a href="#experiences" className="hover:text-[#F8FAFC] transition-colors">
              Experiences
            </a>
            <a href="#testimonials" className="hover:text-[#F8FAFC] transition-colors">
              Schools
            </a>
            <a href="#gallery" className="hover:text-[#F8FAFC] transition-colors">
              Gallery
            </a>
            <a href="#about" className="hover:text-[#F8FAFC] transition-colors">
              About
            </a>
            <a
              href={workshopData.company.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#52B8FF] hover:underline"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>fotonVR.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
