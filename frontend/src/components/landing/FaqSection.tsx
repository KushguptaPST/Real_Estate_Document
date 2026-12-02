import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Will I lose control of my buyer conversations?',
    a: 'Never. You can choose whether Eigen Estate replies automatically, prepares a draft for you to approve first, or pauses completely so you can reply yourself with one click.',
  },
  {
    q: 'Does it speak both English and Hindi?',
    a: 'Yes. On phone calls and WhatsApp, Eigen Estate understands and speaks naturally in English, Hindi, and everyday Hinglish—the way real buyers talk.',
  },
  {
    q: 'How does it know the details of my properties?',
    a: 'You simply upload your project brochures, floor plans, and price sheets. Eigen Estate reads them and answers buyer questions using your exact, verified information.',
  },
  {
    q: 'How does the closing and contract date tracker work?',
    a: 'Upload your signed purchase agreement PDF. Eigen Estate finds every inspection, bank loan, RERA, and registration deadline, adjusts for weekends and bank holidays, and shows you the exact page and line in the document.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'Most real estate teams set up their workspace, upload their first property brochure, and start their 14-day free trial in under 5 minutes.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8 bg-[#FAF9F5] border-b border-zinc-200/80">
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="text-center space-y-3 gsap-reveal">
          <h2 className="font-serif font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#111827]">
            Common questions
          </h2>
          <p className="text-base sm:text-lg text-zinc-600">
            Clear answers about how Eigen Estate works for your team.
          </p>
        </div>

        <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200 gsap-reveal">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-medium text-[#111827] group-hover:text-[#047857] transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#047857]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed pr-8">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
