const COMMON_PROBLEMS = [
  {
    number: '1',
    title: 'Calls and messages arrive while you are busy',
    description:
      'When you are driving to a property or sitting with a client, new buyer enquiries come in on your phone, WhatsApp, and website—and sit unanswered.',
  },
  {
    number: '2',
    title: 'Buyers move on if nobody replies quickly',
    description:
      'Most home buyers message three or four agents at once. The first team to answer their questions and share floor plans usually wins the visit.',
  },
  {
    number: '3',
    title: 'Hours spent repeating the same answers',
    description:
      'Your best agents spend half their day answering basic questions about price, bedroom count, and sending the same brochure PDFs over and over.',
  },
  {
    number: '4',
    title: 'Closing and contract dates are easy to miss',
    description:
      'After a buyer books a home, inspection, bank loan, and registration dates are buried inside long PDF agreements and tracked by hand.',
  },
];

export function ProblemSection() {
  return (
    <section
      id="solutions"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-[#FAF9F5] border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Heading */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 gsap-reveal">
          <p className="text-sm font-semibold text-[#047857]">Why Teams Use Eigen Estate</p>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
            Good deals are lost when{' '}
            <span className="font-serif italic font-medium text-[#047857]">
              follow-ups and dates
            </span>{' '}
            slip through the cracks.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-[44ch]">
            Real estate teams juggle phone calls, WhatsApp chats, calendars, and long contracts every day. Eigen Estate puts all of that in one simple place.
          </p>
        </div>

        {/* Right Clean Numbered List */}
        <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {COMMON_PROBLEMS.map((item) => (
            <div
              key={item.number}
              className="gsap-stagger-item group py-7 sm:py-8 px-4 -mx-4 rounded-2xl hover:bg-white transition-colors duration-200 flex items-start gap-5 sm:gap-7"
            >
              <div className="h-9 w-9 rounded-full bg-white border border-zinc-300 group-hover:border-[#047857] group-hover:text-[#047857] text-sm font-semibold text-[#111827] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                {item.number}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold tracking-tight text-[#111827]">
                  {item.title}
                </h3>
                <p className="text-base text-zinc-600 leading-[1.65] max-w-[54ch]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
