const ONBOARDING_STEPS = [
  {
    number: '1',
    title: 'Connect your channels',
    description:
      'Link your phone number, WhatsApp Business, and Google or Outlook calendar in a couple of clicks.',
  },
  {
    number: '2',
    title: 'Upload your brochures',
    description:
      'Add your property floor plans, price sheets, and project details so Eigen Estate answers accurately.',
  },
  {
    number: '3',
    title: 'Go live in full control',
    description:
      'Start replying to buyers automatically—and step into any conversation yourself with one click.',
  },
];

export function OnboardingSteps() {
  return (
    <section id="how-it-works" className="py-24 sm:py-28 px-5 sm:px-8 bg-white border-b border-zinc-100">
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="text-center space-y-3 gsap-reveal">
          <h2 className="font-serif font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#111827]">
            Live in minutes, not months
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 max-w-[46ch] mx-auto">
            No complex setup or technical team required.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 gsap-reveal">
          {/* Connecting Hairline Rule (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[16%] right-[16%] h-px bg-zinc-200"
          />

          {ONBOARDING_STEPS.map((step) => (
            <div key={step.number} className="relative text-center space-y-4">
              <div className="relative z-10 mx-auto h-12 w-12 rounded-2xl bg-[#FAF9F5] border border-zinc-200 text-[#111827] font-serif text-xl flex items-center justify-center shadow-2xs">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-[#111827]">{step.title}</h3>
              <p className="text-[15px] text-zinc-600 leading-relaxed max-w-[32ch] mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
