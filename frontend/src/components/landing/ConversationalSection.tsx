import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Check, CheckCheck, FileText, MessageSquare } from 'lucide-react';

type ChannelKey = 'whatsapp' | 'web' | 'telegram';

const CHANNEL_DATA: Record<
  ChannelKey,
  {
    name: string;
    badge: string;
    buyerPrompt: string;
    aiReply: string;
    attachment: string;
    attachmentMeta: string;
    followUp: string;
    quickAction: string;
    confirmedReply: string;
  }
> = {
  whatsapp: {
    name: 'WhatsApp',
    badge: 'Replies in seconds',
    buyerPrompt: 'Can you send me the 3-bedroom floor plan and price list for Tower B?',
    aiReply:
      'Sure! Here is the Tower B 3-bedroom brochure and payment plan. Units 1402 and 1404 are available right now.',
    attachment: 'Tower_B_3BHK_Brochure.pdf',
    attachmentMeta: '12 Pages · Floor Plans & Price Sheet',
    followUp: 'Would you like to visit the property this Saturday at 11:00 AM?',
    quickAction: 'Yes, book Saturday 11:00 AM',
    confirmedReply: 'Done! Your visit is booked for Saturday at 11:00 AM. I have sent the Google Maps pin.',
  },
  web: {
    name: 'Website Chat',
    badge: '24/7 on your site',
    buyerPrompt: 'How big are the corner 3-bedroom apartments, and when is handover?',
    aiReply:
      'The corner 3-bedroom homes are 1,480 sq. ft. carpet area, and handover is scheduled for mid-2027.',
    attachment: 'Project_Overview_Sheet.pdf',
    attachmentMeta: '6 Pages · Carpet Area & RERA Dates',
    followUp: 'Would you like to schedule a walkthrough with our advisor?',
    quickAction: 'Book a walkthrough',
    confirmedReply: 'Confirmed! Our senior advisor will meet you at the Experience Center.',
  },
  telegram: {
    name: 'Telegram',
    badge: 'Instant replies',
    buyerPrompt: 'What is the price difference between Tower A and Tower B on higher floors?',
    aiReply:
      'Tower A starts at ₹1.78 Cr with park views. Tower B starts at ₹1.85 Cr with larger balconies.',
    attachment: 'Tower_Price_Comparison.pdf',
    attachmentMeta: '4 Pages · Side-by-Side Pricing',
    followUp: 'Shall I hold a tentative site visit slot for this weekend?',
    quickAction: 'Hold weekend slot',
    confirmedReply: 'Tentative slot held for Saturday! You can change the time anytime.',
  },
};

export function ConversationalSection() {
  const [channel, setChannel] = useState<ChannelKey>('whatsapp');
  const [bookedInChat, setBookedInChat] = useState(false);
  const active = CHANNEL_DATA[channel];

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF9F5] border-b border-zinc-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Realistic Interactive Chat Window */}
        <div className="lg:col-span-6 order-2 lg:order-1 gsap-reveal">
          <div className="rounded-3xl border border-zinc-200 bg-white shadow-[0_22px_55px_rgba(17,24,39,0.07)] overflow-hidden">
            {/* Channel Tabs Bar */}
            <div className="px-5 py-3.5 bg-[#F8F7F3] border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {(['whatsapp', 'web', 'telegram'] as ChannelKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setChannel(key);
                      setBookedInChat(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      channel === key
                        ? 'bg-[#111827] text-white'
                        : 'bg-white border border-zinc-200 text-zinc-700 hover:text-[#111827]'
                    }`}
                  >
                    {CHANNEL_DATA[key].name}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                {active.badge}
              </span>
            </div>

            {/* Chat Canvas */}
            <div className="p-5 sm:p-6 space-y-4 bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={channel}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  {/* Buyer Bubble */}
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-zinc-400 mb-1">Buyer · 10:42 AM</span>
                    <div className="rounded-2xl rounded-tl-sm bg-zinc-100 px-4 py-3 text-[15px] text-zinc-800 leading-relaxed max-w-[88%]">
                      {active.buyerPrompt}
                    </div>
                  </div>

                  {/* Assistant Bubble */}
                  <div className="flex flex-col items-end space-y-2">
                    <span className="text-xs font-medium text-[#047857]">
                      Eigen Estate Assistant · 10:42 AM
                    </span>
                    <div className="rounded-2xl rounded-tr-sm bg-[#F3FAF6] border border-emerald-200/90 p-4 space-y-3 max-w-[92%]">
                      <p className="text-[15px] text-zinc-800 leading-relaxed">{active.aiReply}</p>

                      {/* Rich PDF Attachment Card */}
                      <div className="flex items-center gap-3 rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5 shadow-2xs">
                        <div className="h-9 w-9 rounded-lg bg-emerald-50 border border-emerald-200 text-[#047857] flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#111827] truncate">
                            {active.attachment}
                          </div>
                          <div className="text-xs text-zinc-500">{active.attachmentMeta}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <p className="text-sm text-zinc-700">{active.followUp}</p>
                        <CheckCheck className="h-4 w-4 text-[#059669] shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Quick Reply */}
                  {!bookedInChat ? (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => setBookedInChat(true)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#047857] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#047857] hover:bg-[#F3FAF6] transition-colors cursor-pointer shadow-2xs"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{active.quickAction}</span>
                      </button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-end space-y-1.5"
                    >
                      <div className="rounded-2xl rounded-tr-sm bg-[#111827] text-white px-4 py-2.5 text-sm">
                        {active.quickAction}
                      </div>
                      <div className="rounded-2xl rounded-tr-sm bg-[#F3FAF6] border border-emerald-200 px-4 py-2.5 text-sm text-[#065F46] font-medium">
                        {active.confirmedReply}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-5 py-3 bg-[#F8F7F3] border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-zinc-500">
              <span className="inline-flex items-center gap-1.5 text-[#047857]">
                <Check className="h-4 w-4" />
                Saved to buyer&apos;s timeline
              </span>
              <span>Try clicking the booking button above</span>
            </div>
          </div>
        </div>

        {/* Right Copy */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-5 gsap-reveal">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
            <MessageSquare className="h-4 w-4" />
            <span>WhatsApp &amp; Website Messages</span>
          </div>

          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
            Replies on WhatsApp and your website with{' '}
            <span className="font-serif italic font-medium text-[#047857]">
              the right brochure every time.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-[50ch]">
            When a buyer sends a message on WhatsApp, your website, or Telegram, Eigen Estate replies clearly using your actual property prices, floor plans, and brochures—and keeps everything in one place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="border-l-2 border-[#059669] pl-4 space-y-1">
              <div className="text-base font-semibold text-[#111827]">Always up-to-date details</div>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Answers come straight from the brochures and price sheets you upload.
              </p>
            </div>
            <div className="border-l-2 border-zinc-300 pl-4 space-y-1">
              <div className="text-base font-semibold text-[#111827]">Everything in one timeline</div>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Phone calls and WhatsApp chats for each buyer stay together in one view.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
