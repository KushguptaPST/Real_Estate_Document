import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface StepItem {
  step: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  result: string;
}

const STEPS: StepItem[] = [
  {
    step: 'Step 1',
    title: 'Buyer reaches out',
    headline: 'Every call and message lands in one place.',
    description:
      'Whether a buyer calls your number, messages on WhatsApp, or asks a question on your website, Eigen Estate picks it up right away—day or night.',
    highlights: ['Phone calls', 'WhatsApp', 'Website chat', 'Property portals'],
    result: 'No enquiry is ever missed or forgotten.',
  },
  {
    step: 'Step 2',
    title: 'Instant reply & brochure',
    headline: 'Answers buyer questions in under a minute.',
    description:
      'Eigen Estate asks what they are looking for—like budget, area, and number of bedrooms—and immediately sends matching floor plans and PDF brochures.',
    highlights: ['Budget & preferences', 'Property brochures', 'Natural voice or text'],
    result: 'Serious buyers stay engaged instead of calling someone else.',
  },
  {
    step: 'Step 3',
    title: 'Site visit booked',
    headline: 'Finds a free slot and puts it on your calendar.',
    description:
      'It checks when your team is free on Google Calendar or Outlook, confirms the visit time with the buyer, and sends them the location pin and reminders.',
    highlights: ['Google & Outlook Calendar', 'Map pin sent', 'Automatic reminders'],
    result: 'Your advisors walk into confirmed visits with all buyer notes ready.',
  },
  {
    step: 'Step 4',
    title: 'Closing dates tracked',
    headline: 'Reads your signed contract and watches every deadline.',
    description:
      'Once a buyer books a property, upload the agreement PDF. Eigen Estate finds every inspection, bank loan, RERA, and registration date and reminds everyone on time.',
    highlights: ['PDF contract reading', 'Exact page & line proof', 'Timely reminders'],
    result: 'Every deal closes smoothly with zero missed dates.',
  },
];

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <section
      id="workflow"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-white border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-3xl space-y-3 gsap-reveal">
          <p className="text-sm font-semibold text-[#047857]">How It Works</p>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
            Four simple steps from{' '}
            <span className="font-serif italic font-medium text-[#047857]">
              first hello to closing day.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-[54ch]">
            Click any step below to see how Eigen Estate helps your team at every stage.
          </p>
        </div>

        <div className="space-y-6 gsap-reveal">
          {/* Step Buttons */}
          <div
            role="tablist"
            aria-label="How Eigen Estate works"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111827] text-white border-[#111827]'
                      : 'bg-[#FAF9F5] text-zinc-800 border-zinc-200 hover:border-zinc-400 hover:bg-white'
                  }`}
                >
                  <div
                    className={`text-xs font-semibold mb-1.5 ${
                      active ? 'text-emerald-400' : 'text-zinc-500'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="text-base font-semibold">{item.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Step Card */}
          <div className="rounded-3xl border border-zinc-200 bg-[#FAF9F5] p-6 sm:p-10 shadow-[0_12px_36px_rgba(17,24,39,0.04)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-sm font-semibold text-[#047857]">
                    {current.step} · {current.title}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827] leading-snug">
                    {current.headline}
                  </h3>
                  <p className="text-base sm:text-[17px] text-zinc-600 leading-[1.65] max-w-[54ch]">
                    {current.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % STEPS.length)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#047857] transition-colors cursor-pointer"
                    >
                      <span>Next step</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-white border border-zinc-200 p-6 space-y-5 shadow-2xs">
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      Included in this step
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {current.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-3.5 py-1.5 rounded-full bg-[#FAF9F5] border border-zinc-200 text-sm font-medium text-zinc-800"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      What this means for you
                    </div>
                    <div className="text-base font-semibold text-[#047857]">{current.result}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
