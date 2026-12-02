import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Check, Clock, MapPin, Send, Shield, UserCheck } from 'lucide-react';

const TIME_SLOTS = [
  { id: '10:00', time: '10:00 AM', status: 'busy', note: 'Existing visit' },
  { id: '11:00', time: '11:00 AM', status: 'open', note: 'Available' },
  { id: '14:30', time: '2:30 PM', status: 'open', note: 'Available' },
  { id: '16:30', time: '4:30 PM', status: 'open', note: 'Available' },
] as const;

export function CapabilitiesSection() {
  const [selectedSlot, setSelectedSlot] = useState<string>('11:00');
  const [controlMode, setControlMode] = useState<'auto' | 'approve' | 'manual'>('auto');
  const [draftApproved, setDraftApproved] = useState(false);

  const activeTime = TIME_SLOTS.find((s) => s.id === selectedSlot)?.time ?? '11:00 AM';

  return (
    <section
      id="platform"
      className="py-24 sm:py-32 px-5 sm:px-8 bg-white border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto space-y-24 sm:space-y-32">
        {/* Row 1: Interactive Property Visit Scheduler */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-5 gsap-reveal">
            <p className="text-sm font-semibold text-[#047857]">Property Visits</p>
            <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
              Books property visits{' '}
              <span className="font-serif italic font-medium text-[#047857]">
                without double-booking
              </span>{' '}
              your day.
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 leading-[1.65]">
              Eigen Estate checks your Google or Outlook calendar, lets the buyer pick an open time, confirms the visit, and sends them the map pin and reminders.
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              {['Google Calendar', 'Outlook Calendar', 'Map Pin Sent', '1-Day Reminders'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF9F5] border border-zinc-200 text-sm font-medium text-zinc-700"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="lg:col-span-7 gsap-reveal">
            <div className="rounded-3xl border border-zinc-200 bg-[#FAF9F5] p-6 sm:p-8 shadow-[0_16px_45px_rgba(17,24,39,0.05)] space-y-5">
              {/* Calendar Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200/90">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#111827]">
                  <div className="h-8 w-8 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-[#047857]">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <div>Saturday · Advisor Calendar</div>
                    <div className="text-xs font-normal text-zinc-500">
                      Click an open time to preview booking
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#047857] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  Live Sync
                </span>
              </div>

              {/* Interactive Time Slot Picker */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const isBusy = slot.status === 'busy';
                  const isSelected = selectedSlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={isBusy}
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        isBusy
                          ? 'bg-zinc-100 border-zinc-200 text-zinc-400 cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#111827] border-[#111827] text-white shadow-sm cursor-pointer'
                            : 'bg-white border-zinc-200 text-[#111827] hover:border-[#047857] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-sm font-semibold">
                        <Clock className="h-3.5 w-3.5 opacity-75" />
                        <span>{slot.time}</span>
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          isBusy
                            ? 'text-zinc-400'
                            : isSelected
                              ? 'text-emerald-400'
                              : 'text-[#047857]'
                        }`}
                      >
                        {isSelected ? 'Selected' : slot.note}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Confirmation Preview */}
              <div className="rounded-2xl bg-white border border-zinc-200 p-5 space-y-3 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-[#111827]">
                    Confirmed for Saturday at {activeTime}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                    <Check className="h-3.5 w-3.5" />
                    Added to Riya&apos;s Calendar
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100 text-sm text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#047857]" />
                    Crestview Experience Center
                  </span>
                  <span className="text-xs font-medium text-zinc-500">
                    WhatsApp map pin &amp; reminder sent to buyer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Live Team Control Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 gsap-reveal">
            <div className="rounded-3xl border border-zinc-200 bg-[#FAF9F5] p-6 sm:p-8 shadow-[0_16px_45px_rgba(17,24,39,0.05)] space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                  <Shield className="h-4 w-4 text-[#047857]" />
                  <span>Choose how much the assistant handles</span>
                </div>
              </div>

              {/* 3-Mode Selector */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-zinc-200/80">
                {[
                  { id: 'auto', label: 'Reply for me' },
                  { id: 'approve', label: 'Ask me first' },
                  { id: 'manual', label: 'I will reply' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setControlMode(tab.id as 'auto' | 'approve' | 'manual');
                      setDraftApproved(false);
                    }}
                    className={`py-2.5 px-3 rounded-full text-sm font-medium transition-all cursor-pointer ${
                      controlMode === tab.id
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'text-zinc-600 hover:text-[#111827]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Live Preview */}
              <div className="rounded-2xl bg-white border border-zinc-200 p-5 min-h-[168px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {controlMode === 'auto' && (
                    <motion.div
                      key="auto"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857]">
                          <Check className="h-4 w-4" />
                          Sent Automatically in 24s
                        </span>
                        <span className="text-xs text-zinc-400">24/7 Active</span>
                      </div>
                      <p className="text-[15px] text-zinc-700 leading-relaxed bg-[#F4FAF7] border border-emerald-200 rounded-xl p-3.5">
                        &ldquo;Hi Aarav, the 3-bedroom brochure is attached. Would Saturday at 11:00 AM work for your visit?&rdquo;
                      </p>
                    </motion.div>
                  )}

                  {controlMode === 'approve' && (
                    <motion.div
                      key="approve"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-amber-800">
                          {draftApproved ? 'Approved & Sent!' : 'Waiting for your approval'}
                        </span>
                      </div>
                      <p className="text-[15px] text-zinc-700 leading-relaxed bg-amber-50/70 border border-amber-200 rounded-xl p-3.5">
                        &ldquo;Suggested reply: We can offer covered parking on Unit 1402 if booked this week.&rdquo;
                      </p>
                      <button
                        type="button"
                        onClick={() => setDraftApproved(true)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          draftApproved
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#111827] text-white hover:bg-zinc-800'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{draftApproved ? 'Sent to Buyer' : 'Approve & Send'}</span>
                      </button>
                    </motion.div>
                  )}

                  {controlMode === 'manual' && (
                    <motion.div
                      key="manual"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                        <UserCheck className="h-4 w-4 text-[#047857]" />
                        <span>Assistant Paused — You Are Replying</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-zinc-300 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-zinc-500">
                        <span className="flex-1">Write your personal message to Aarav...</span>
                        <span className="h-7 w-7 rounded-full bg-[#111827] text-white flex items-center justify-center">
                          <Send className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5 gsap-reveal">
            <p className="text-sm font-semibold text-[#047857]">You Stay in Charge</p>
            <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
              Let the assistant handle routine questions.{' '}
              <span className="font-serif italic font-medium text-[#047857]">
                Step in anytime.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-[50ch]">
              You never lose touch with your clients. Switch any conversation between automatic replies, draft approval, or taking over yourself with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
