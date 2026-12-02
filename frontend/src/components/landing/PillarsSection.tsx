import { Calendar, FileCheck2, MessageSquareText } from 'lucide-react';

const PILLARS = [
  {
    title: 'Instant Buyer Replies',
    description:
      'Answers phone calls, WhatsApp messages, and website chats in seconds—in natural English or Hindi—so no enquiry ever goes cold.',
    gradient:
      'linear-gradient(135deg, #D97706 0%, #F59E0B 45%, #FDE68A 100%)',
    icon: MessageSquareText,
    bullets: ['24/7 phone & WhatsApp replies', 'Understands English & Hinglish'],
  },
  {
    title: 'Site Visits & Brochures',
    description:
      'Understands what each buyer wants, sends matching floor plans and PDF brochures, and books conflict-free visits onto your calendar.',
    gradient:
      'linear-gradient(135deg, #065F46 0%, #059669 50%, #6EE7B7 100%)',
    icon: Calendar,
    bullets: ['Google & Outlook Calendar sync', 'Automatic map pins & reminders'],
  },
  {
    title: 'Closing & Contract Safety',
    description:
      'Reads your signed agreements, highlights the exact page and line for every deadline, and reminds your team before inspection, loan, or registration dates.',
    gradient:
      'linear-gradient(135deg, #1E293B 0%, #334155 55%, #64748B 100%)',
    icon: FileCheck2,
    bullets: ['50-State & RERA holiday rules', 'Complete, searchable deal history'],
  },
];

export function PillarsSection() {
  return (
    <section id="pillars" className="py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF9F5] border-y border-zinc-200/80">
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="max-w-2xl mx-auto text-center space-y-3 gsap-reveal">
          <h2 className="font-serif font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#111827] leading-[1.1]">
            Built for every stage of real estate
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            From the first phone call to the final registration day, every step works together seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="gsap-stagger-item rounded-3xl border border-zinc-200/90 bg-white overflow-hidden shadow-[0_14px_40px_rgba(17,24,39,0.04)] flex flex-col"
              >
                {/* Rich Textured Gradient Banner */}
                <div
                  className="h-44 relative flex items-center justify-center overflow-hidden"
                  style={{ background: pillar.gradient }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
                      backgroundSize: '16px 16px',
                    }}
                  />
                  <div className="relative h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/35 flex items-center justify-center text-white shadow-sm">
                    <Icon className="h-8 w-8" />
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-serif font-normal text-2xl text-[#111827]">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] text-zinc-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 space-y-1.5 text-sm font-medium text-zinc-700">
                    {pillar.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
