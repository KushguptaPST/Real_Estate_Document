import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Check,
  CheckCheck,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Mic,
  Pause,
  PhoneCall,
  Play,
  Scale,
} from 'lucide-react';

type ShowcaseTab = 'voice' | 'whatsapp' | 'visits' | 'contracts';
type VoiceScenarioId = 'inbound' | 'outbound' | 'reminder';
type LanguageStyle = 'english' | 'hinglish';

const VOICE_SCENARIOS: Record<
  VoiceScenarioId,
  {
    title: string;
    subtitle: string;
    transcripts: Record<LanguageStyle, { who: 'Buyer' | 'Eigen Estate'; text: string }[]>;
  }
> = {
  inbound: {
    title: 'New Buyer Calling',
    subtitle: 'Answers incoming calls & books visits',
    transcripts: {
      english: [
        {
          who: 'Buyer',
          text: 'Hello, I saw your 3-bedroom flats online. When are they ready, and what is the price?',
        },
        {
          who: 'Eigen Estate',
          text: 'Hi! Handover begins in 2027, and 3-bedroom homes start at ₹1.85 Cr. Are you buying for your family or investment?',
        },
        {
          who: 'Buyer',
          text: 'For my family. Our budget is up to ₹2.1 Cr, and we want to visit this Sunday.',
        },
        {
          who: 'Eigen Estate',
          text: 'Booked Sunday at 11:30 AM for you! I have also sent the brochure and map pin to your WhatsApp.',
        },
      ],
      hinglish: [
        {
          who: 'Buyer',
          text: 'Hello, maine aapke 3-bedroom flats dekhe the. Possession kab milega aur price kya hai?',
        },
        {
          who: 'Eigen Estate',
          text: 'Namaste! Handover 2027 mein start hoga, aur 3 BHK ₹1.85 Cr se shuru hai. Aap family ke liye dekh rahe hain?',
        },
        {
          who: 'Buyer',
          text: 'Haan, budget ₹2.1 Cr tak hai, aur hum Sunday ko site visit karna chahte hain.',
        },
        {
          who: 'Eigen Estate',
          text: 'Bahut badhiya! Maine Sunday 11:30 AM ka visit book kar diya hai aur brochure WhatsApp par bhej diya hai.',
        },
      ],
    },
  },
  outbound: {
    title: 'Follow-Up Call',
    subtitle: 'Calls back leads who have not replied',
    transcripts: {
      english: [
        {
          who: 'Eigen Estate',
          text: 'Hello Meera, calling about the 2-bedroom floor plan you downloaded yesterday. Would you like to see open units?',
        },
        {
          who: 'Buyer',
          text: 'Yes, we prefer a higher floor above the 10th floor with covered parking.',
        },
        {
          who: 'Eigen Estate',
          text: 'Units 1204 and 1502 match that and are open right now. Shall I book a visit this week?',
        },
      ],
      hinglish: [
        {
          who: 'Eigen Estate',
          text: 'Hello Meera ji, kal aapne jo 2 BHK floor plan dekha tha, uske baare mein call kiya hai. Kya aap open units dekhna chahengi?',
        },
        {
          who: 'Buyer',
          text: 'Haan, humein 10th floor ke upar aur covered parking ke saath chahiye.',
        },
        {
          who: 'Eigen Estate',
          text: 'Flats 1204 aur 1502 bilkul match karte hain. Kya main is week aapka visit schedule kar doon?',
        },
      ],
    },
  },
  reminder: {
    title: 'Visit Reminder',
    subtitle: 'Confirms upcoming site visits',
    transcripts: {
      english: [
        {
          who: 'Eigen Estate',
          text: 'Good evening Vikram, just a quick reminder about your property visit tomorrow at 4:00 PM.',
        },
        {
          who: 'Buyer',
          text: 'Yes, we will be there at 4 PM. Could you resend the address?',
        },
        {
          who: 'Eigen Estate',
          text: 'Sent! Riya from our team will meet you at the main entrance.',
        },
      ],
      hinglish: [
        {
          who: 'Eigen Estate',
          text: 'Good evening Vikram ji, kal shaam 4 baje aapke site visit ka reminder tha. Kya aap aa rahe hain?',
        },
        {
          who: 'Buyer',
          text: 'Haan bilkul, hum 4 baje pahunch jayenge. Location dobara bhej dijiye.',
        },
        {
          who: 'Eigen Estate',
          text: 'Ji zaroor, map link WhatsApp par bhej diya hai. Humari team se Riya aapko gate par milengi.',
        },
      ],
    },
  },
};

const TIME_SLOTS = [
  { id: '10:00', time: '10:00 AM', busy: true },
  { id: '11:00', time: '11:00 AM', busy: false },
  { id: '14:30', time: '2:30 PM', busy: false },
  { id: '16:30', time: '4:30 PM', busy: false },
];

const DEADLINE_RULES = [
  {
    id: 'rera',
    label: 'RERA & Registration',
    cutoff: 'Bank-Day Rollover',
    rule: 'Tracks booking payment, RERA milestones, home loan sanction, and stamp duty registration dates with automatic reminders.',
  },
  {
    id: 'wa',
    label: 'Washington (NWMLS)',
    cutoff: '9:00 PM PST',
    rule: 'If a deadline falls on a Sunday or legal holiday, it automatically rolls forward to 9:00 PM on the next business day.',
  },
  {
    id: 'ca',
    label: 'California (CAR)',
    cutoff: '11:59 PM PST',
    rule: 'Tracks active contingency removal dates so critical inspection and loan dates are never overlooked.',
  },
  {
    id: 'tx',
    label: 'Texas (TREC)',
    cutoff: '5:00 PM CST',
    rule: 'Enforces the 5:00 PM local cutoff for option period and earnest money delivery.',
  },
];

export function PlatformShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('voice');
  const [scenarioId, setScenarioId] = useState<VoiceScenarioId>('inbound');
  const [language, setLanguage] = useState<LanguageStyle>('english');
  const [isPlaying, setIsPlaying] = useState(false);
  const [bookedInChat, setBookedInChat] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [selectedRuleId, setSelectedRuleId] = useState('rera');

  useEffect(() => {
    setIsPlaying(false);
  }, [scenarioId, language, activeTab]);

  const currentScenario = VOICE_SCENARIOS[scenarioId];
  const currentTranscript = currentScenario.transcripts[language];
  const selectedRule =
    DEADLINE_RULES.find((r) => r.id === selectedRuleId) ?? DEADLINE_RULES[0];

  return (
    <section
      id="showcase"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Centered Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-3 gsap-reveal">
          <h2 className="font-serif font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#111827] leading-[1.1]">
            Everything your team needs, in one calm workspace
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            Try each part of Eigen Estate below—from answering phone calls to tracking signed contract dates.
          </p>
        </div>

        {/* Luminous Atmospheric Halo Container */}
        <div className="relative gsap-reveal">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 sm:-inset-10 rounded-[48px] opacity-85"
            style={{
              background:
                'radial-gradient(60% 60% at 25% 50%, rgba(245, 194, 138, 0.25) 0%, transparent 70%), radial-gradient(60% 60% at 75% 50%, rgba(16, 185, 129, 0.2) 0%, transparent 70%)',
            }}
          />

          <div className="relative rounded-3xl border border-zinc-200/90 bg-white shadow-[0_28px_80px_-12px_rgba(17,24,39,0.1)] overflow-hidden">
            {/* Clean Horizontal Tab Strip */}
            <div className="px-4 sm:px-8 pt-4 border-b border-zinc-200/90 bg-[#FAF9F5]/70 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'voice', label: 'Phone & Voice', icon: PhoneCall },
                  { id: 'whatsapp', label: 'WhatsApp & Brochures', icon: MessageSquare },
                  { id: 'visits', label: 'Site Visits', icon: Calendar },
                  { id: 'contracts', label: 'Closing Dates', icon: FileText },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-[#111827] font-semibold' : 'text-zinc-500 hover:text-[#111827]'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-[#047857]' : 'text-zinc-400'}`} />
                    <span>{tab.label}</span>
                    {active && (
                      <motion.span
                        layoutId="showcase-tab-underline"
                        className="absolute inset-x-2 bottom-0 h-[2px] bg-[#047857] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Stage */}
            <div className="p-6 sm:p-10 min-h-[430px]">
              <AnimatePresence mode="wait">
                {/* ── TAB 1: VOICE CALLS (Sarvam 3-Column Orb Layout) ── */}
                {activeTab === 'voice' && (
                  <motion.div
                    key="voice"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                  >
                    {/* Left Column: Scenario & Language */}
                    <div className="lg:col-span-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Call Scenarios
                        </span>
                        <div className="inline-flex p-0.5 rounded-full bg-zinc-100 border border-zinc-200">
                          {(['english', 'hinglish'] as const).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => setLanguage(lang)}
                              className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                                language === lang
                                  ? 'bg-white text-[#111827] shadow-2xs'
                                  : 'text-zinc-500 hover:text-[#111827]'
                              }`}
                            >
                              {lang}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {(Object.keys(VOICE_SCENARIOS) as VoiceScenarioId[]).map((key) => {
                          const item = VOICE_SCENARIOS[key];
                          const active = scenarioId === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setScenarioId(key)}
                              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#FAF9F5] border-[#047857] shadow-2xs'
                                  : 'bg-white border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <div className="text-sm font-semibold text-[#111827]">
                                {item.title}
                              </div>
                              <div className="text-xs text-zinc-500 mt-0.5">{item.subtitle}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Center Column: Dotted Canvas + Glowing Voice Orb */}
                    <div
                      className="lg:col-span-4 rounded-2xl border border-zinc-200/90 p-6 flex flex-col items-center justify-center text-center min-h-[280px] relative overflow-hidden"
                      style={{
                        backgroundColor: '#FCFCFA',
                        backgroundImage:
                          'radial-gradient(rgba(17, 24, 39, 0.1) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    >
                      <div className="relative flex items-center justify-center">
                        {isPlaying && (
                          <>
                            <span className="absolute h-44 w-44 rounded-full bg-emerald-400/20 animate-ping" />
                            <span className="absolute h-36 w-36 rounded-full bg-emerald-400/25 animate-pulse" />
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          className="relative h-32 w-32 rounded-full flex flex-col items-center justify-center gap-1.5 text-[#065F46] font-semibold text-sm shadow-[0_12px_36px_rgba(16,185,129,0.22)] border border-emerald-200/90 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                          style={{
                            background:
                              'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #D1FAE5 55%, #A7F3D0 100%)',
                          }}
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-5 w-5 fill-current" />
                              <span>Playing...</span>
                            </>
                          ) : (
                            <>
                              <Mic className="h-5 w-5" />
                              <span>Listen to Call</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="mt-6 text-xs font-medium text-zinc-500 max-w-[24ch]">
                        {isPlaying
                          ? `Speaking in ${language === 'hinglish' ? 'Hindi + English' : 'English'}...`
                          : 'Click the orb to preview how Eigen Estate speaks'}
                      </p>
                    </div>

                    {/* Right Column: Live Transcript */}
                    <div className="lg:col-span-4 rounded-2xl border border-zinc-200 bg-[#FAF9F5] p-4 space-y-2.5 flex flex-col justify-center">
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 px-1">
                        Live Call Transcript
                      </div>
                      {currentTranscript.map((line, i) => (
                        <div
                          key={i}
                          className={`rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                            line.who === 'Eigen Estate'
                              ? 'bg-[#F3FAF6] border border-emerald-200 text-[#111827]'
                              : 'bg-white border border-zinc-200 text-zinc-700'
                          }`}
                        >
                          <span
                            className={`block text-[11px] font-semibold mb-0.5 ${
                              line.who === 'Eigen Estate' ? 'text-[#047857]' : 'text-zinc-400'
                            }`}
                          >
                            {line.who}
                          </span>
                          {line.text}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ── TAB 2: WHATSAPP & BROCHURES ── */}
                {activeTab === 'whatsapp' && (
                  <motion.div
                    key="whatsapp"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-4">
                      <h3 className="font-serif text-3xl text-[#111827] leading-tight">
                        Replies on WhatsApp with your exact brochures.
                      </h3>
                      <p className="text-[15px] text-zinc-600 leading-relaxed">
                        Buyers get instant answers about floor plans, pricing, and availability—without waiting for an advisor to finish a meeting.
                      </p>
                      <div className="space-y-2 text-sm text-zinc-700 pt-1">
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-[#047857]" />
                          <span>Sends matching PDF brochures automatically</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-[#047857]" />
                          <span>Works on WhatsApp, Website Chat &amp; Telegram</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-[#FAF9F5] p-5 sm:p-6 space-y-4">
                      <div className="flex flex-col items-start">
                        <span className="text-xs text-zinc-400 mb-1">Buyer · 10:42 AM</span>
                        <div className="rounded-2xl rounded-tl-sm bg-white border border-zinc-200 px-4 py-3 text-sm text-zinc-800 max-w-[85%]">
                          Can you send me the 3-bedroom floor plan and price list for Tower B?
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-2">
                        <span className="text-xs font-medium text-[#047857]">
                          Eigen Estate · Replied in 24s
                        </span>
                        <div className="rounded-2xl rounded-tr-sm bg-[#F3FAF6] border border-emerald-200 p-4 space-y-3 max-w-[90%]">
                          <p className="text-sm text-zinc-800 leading-relaxed">
                            Here is the Tower B 3-bedroom brochure and payment schedule. Units 1402 and 1404 are open right now.
                          </p>
                          <div className="flex items-center gap-3 rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5">
                            <FileText className="h-4 w-4 text-[#047857] shrink-0" />
                            <div className="text-xs">
                              <div className="font-semibold text-[#111827]">
                                Tower_B_3BHK_Brochure.pdf
                              </div>
                              <div className="text-zinc-500">12 Pages · Floor Plans &amp; Pricing</div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs text-zinc-600">
                            <span>Would you like to visit Saturday at 11:00 AM?</span>
                            <CheckCheck className="h-4 w-4 text-[#059669]" />
                          </div>
                        </div>
                      </div>

                      {!bookedInChat ? (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => setBookedInChat(true)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#111827] text-white px-4 py-2 text-xs font-semibold hover:bg-zinc-800 transition-colors cursor-pointer"
                          >
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Yes, book Saturday 11:00 AM</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-end">
                          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-semibold text-[#065F46]">
                            Visit confirmed for Saturday 11:00 AM! Google Maps pin sent.
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* ── TAB 3: SITE VISITS ── */}
                {activeTab === 'visits' && (
                  <motion.div
                    key="visits"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-4">
                      <h3 className="font-serif text-3xl text-[#111827] leading-tight">
                        Books site visits straight into your calendar.
                      </h3>
                      <p className="text-[15px] text-zinc-600 leading-relaxed">
                        Checks Google Calendar or Outlook for open times, confirms the appointment with the buyer, and sends reminders so nobody forgets.
                      </p>
                      <div className="flex items-center gap-2 text-sm font-medium text-[#047857]">
                        <MapPin className="h-4 w-4" />
                        <span>Map pin &amp; advisor details sent automatically</span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-[#FAF9F5] p-5 sm:p-6 space-y-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Click an open time slot
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const active = selectedSlot === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={slot.busy}
                              onClick={() => setSelectedSlot(slot.id)}
                              className={`p-3 rounded-xl border text-left transition-all ${
                                slot.busy
                                  ? 'bg-zinc-100 border-zinc-200 text-zinc-400 cursor-not-allowed'
                                  : active
                                    ? 'bg-[#111827] border-[#111827] text-white cursor-pointer'
                                    : 'bg-white border-zinc-200 text-[#111827] hover:border-[#047857] cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 text-sm font-semibold">
                                <Clock className="h-3.5 w-3.5" />
                                <span>{slot.time}</span>
                              </div>
                              <div
                                className={`text-xs mt-1 ${
                                  slot.busy
                                    ? 'text-zinc-400'
                                    : active
                                      ? 'text-emerald-400'
                                      : 'text-[#047857]'
                                }`}
                              >
                                {slot.busy ? 'Busy' : active ? 'Booked' : 'Open'}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="rounded-xl bg-white border border-zinc-200 p-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-[#111827]">
                          Confirmed: Saturday at{' '}
                          {TIME_SLOTS.find((s) => s.id === selectedSlot)?.time}
                        </span>
                        <span className="text-xs font-semibold text-[#047857]">
                          Synced to Google Calendar
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── TAB 4: CLOSING DATES ── */}
                {activeTab === 'contracts' && (
                  <motion.div
                    key="contracts"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-6 space-y-4">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#047857]">
                        <Scale className="h-4 w-4" />
                        <span>50-State &amp; RERA Rules</span>
                      </div>
                      <h3 className="font-serif text-3xl text-[#111827] leading-tight">
                        Reads your PDF contract and tracks every date.
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {DEADLINE_RULES.map((rule) => (
                          <button
                            key={rule.id}
                            type="button"
                            onClick={() => setSelectedRuleId(rule.id)}
                            className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                              selectedRuleId === rule.id
                                ? 'bg-[#111827] text-white border-[#111827]'
                                : 'bg-[#FAF9F5] text-zinc-800 border-zinc-200 hover:border-zinc-400'
                            }`}
                          >
                            <div className="text-xs font-semibold">{rule.label}</div>
                            <div
                              className={`text-[11px] mt-0.5 ${
                                selectedRuleId === rule.id ? 'text-emerald-400' : 'text-zinc-500'
                              }`}
                            >
                              {rule.cutoff}
                            </div>
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-zinc-600 leading-relaxed">{selectedRule.rule}</p>
                    </div>

                    <div className="lg:col-span-6 rounded-2xl border border-zinc-200 bg-[#FAF9F5] overflow-hidden">
                      <div className="px-4 py-2.5 bg-zinc-100 border-b border-zinc-200 flex items-center justify-between text-xs font-medium text-zinc-600">
                        <span>Signed_Agreement.pdf</span>
                        <span className="text-[#047857] font-semibold">Page 4 · Line 18</span>
                      </div>
                      <div className="bg-white divide-y divide-zinc-100 text-sm">
                        <div className="flex gap-3 px-4 py-2.5 text-zinc-400">
                          <span className="w-5 text-xs font-mono text-zinc-300">17</span>
                          <span>...upon mutual signing of this agreement...</span>
                        </div>
                        <div className="flex gap-3 px-4 py-3 bg-[#F3FAF6] text-[#065F46] font-medium">
                          <span className="w-5 text-xs font-mono text-[#047857] font-bold">18</span>
                          <span>
                            Buyer has 10 calendar days to complete home inspection and bank loan check prior to 9:00 PM.
                          </span>
                        </div>
                        <div className="flex gap-3 px-4 py-2.5 text-zinc-400">
                          <span className="w-5 text-xs font-mono text-zinc-300">19</span>
                          <span>...delivered in writing to Seller&apos;s advisor...</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
