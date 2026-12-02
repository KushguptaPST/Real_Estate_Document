import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Pause, PhoneCall, Play, Volume2 } from 'lucide-react';

type LanguageStyle = 'english' | 'hinglish';

interface VoiceScenario {
  id: string;
  label: string;
  direction: string;
  duration: string;
  transcripts: Record<
    LanguageStyle,
    { speaker: 'Buyer' | 'Eigen Estate'; line: string }[]
  >;
  extracted: { label: string; value: string }[];
}

const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: 'inbound',
    label: 'New Buyer Calling',
    direction: 'Incoming Phone Call',
    duration: '0:42',
    transcripts: {
      english: [
        {
          speaker: 'Buyer',
          line: 'Hello, I saw your 3-bedroom flats online. When are they ready, and what is the price?',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Hi! They will be ready in 2027, and 3-bedroom homes start at ₹1.85 Cr. Are you buying for your family or as an investment?',
        },
        {
          speaker: 'Buyer',
          line: 'For my family. Our budget is up to ₹2.1 Cr, and we would like to visit this Sunday.',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Great. I have booked Sunday at 11:30 AM for you and sent the brochure and map location to your WhatsApp.',
        },
      ],
      hinglish: [
        {
          speaker: 'Buyer',
          line: 'Hello, maine aapke 3-bedroom flats dekhe the. Possession kab milega aur price kya hai?',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Namaste! Handover 2027 mein start hoga, aur 3 BHK ₹1.85 Cr se shuru hai. Aap family ke liye dekh rahe hain ya investment ke liye?',
        },
        {
          speaker: 'Buyer',
          line: 'Family ke liye. Budget ₹2.1 Cr tak hai, aur hum Sunday ko site visit karna chahte hain.',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Bahut badhiya. Maine Sunday subah 11:30 AM ka visit book kar diya hai aur brochure aapke WhatsApp par bhej diya hai.',
        },
      ],
    },
    extracted: [
      { label: 'Purpose', value: 'Family Home' },
      { label: 'Budget', value: 'Up to ₹2.1 Cr' },
      { label: 'Visit Time', value: 'Sunday · 11:30 AM' },
    ],
  },
  {
    id: 'outbound',
    label: 'Follow-Up Call',
    direction: 'Automatic Follow-Up',
    duration: '0:34',
    transcripts: {
      english: [
        {
          speaker: 'Eigen Estate',
          line: 'Hello Meera, calling about the 2-bedroom floor plan you looked at yesterday. Would you like to see which units are still open?',
        },
        {
          speaker: 'Buyer',
          line: 'Yes, we prefer a higher floor above the 10th floor with covered parking.',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Flats 1204 and 1502 match that and are open right now. Shall I book a quick visit for you this week?',
        },
      ],
      hinglish: [
        {
          speaker: 'Eigen Estate',
          line: 'Hello Meera ji, kal aapne jo 2 BHK floor plan dekha tha, uske baare mein call kiya hai. Kya aap available units dekhna chahengi?',
        },
        {
          speaker: 'Buyer',
          line: 'Haan, humein 10th floor ke upar aur covered parking ke saath chahiye.',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Flats 1204 aur 1502 bilkul match karte hain aur abhi open hain. Kya main is week aapka visit schedule kar doon?',
        },
      ],
    },
    extracted: [
      { label: 'Preference', value: '10th+ Floor · Parking' },
      { label: 'Available', value: 'Flats 1204 & 1502' },
      { label: 'Next Step', value: 'Visit Requested' },
    ],
  },
  {
    id: 'reminder',
    label: 'Visit Reminder',
    direction: '1-Day-Before Reminder',
    duration: '0:24',
    transcripts: {
      english: [
        {
          speaker: 'Eigen Estate',
          line: 'Good evening Vikram, just a quick reminder about your property visit tomorrow at 4:00 PM. Does that time still work for you?',
        },
        {
          speaker: 'Buyer',
          line: 'Yes, we will be there at 4 PM. Could you resend the address?',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Of course. I just sent the map link to your WhatsApp. Riya from our team will meet you at the entrance.',
        },
      ],
      hinglish: [
        {
          speaker: 'Eigen Estate',
          line: 'Good evening Vikram ji, kal shaam 4 baje aapke site visit ka ek chhota reminder tha. Kya aap 4 PM aa rahe hain?',
        },
        {
          speaker: 'Buyer',
          line: 'Haan bilkul, hum 4 baje pahunch jayenge. Location dobara bhej dijiye.',
        },
        {
          speaker: 'Eigen Estate',
          line: 'Ji zaroor, maine map link abhi aapke WhatsApp par bhej diya hai. Humari team se Riya aapko gate par milengi.',
        },
      ],
    },
    extracted: [
      { label: 'Visit Status', value: 'Confirmed · 4:00 PM' },
      { label: 'Advisor', value: 'Riya Sharma' },
      { label: 'Sent', value: 'Map Link on WhatsApp' },
    ],
  },
];

const VOICE_BARS = [
  24, 48, 34, 72, 90, 56, 40, 82, 96, 62,
  46, 76, 88, 52, 36, 70, 92, 66, 44, 78,
  54, 38, 68, 84, 58, 42, 62, 34,
];

export function VoiceAISection() {
  const [selectedId, setSelectedId] = useState<string>('inbound');
  const [language, setLanguage] = useState<LanguageStyle>('english');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(32);

  const scenario = VOICE_SCENARIOS.find((s) => s.id === selectedId) ?? VOICE_SCENARIOS[0];
  const lines = scenario.transcripts[language];

  useEffect(() => {
    setIsPlaying(false);
    setProgress(28);
  }, [selectedId, language]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 4;
      });
    }, 160);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#0E131F] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 78% 25%, rgba(16, 185, 129, 0.14) 0%, transparent 70%), radial-gradient(45% 40% at 15% 80%, rgba(217, 119, 6, 0.08) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-5 space-y-5 gsap-reveal">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
            <PhoneCall className="h-4 w-4" />
            <span>Phone &amp; Voice Calls</span>
          </div>

          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-white leading-[1.12]">
            Answers your phone calls in{' '}
            <span className="font-serif italic font-medium text-emerald-400">
              natural English or Hindi.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 leading-[1.65] max-w-[46ch]">
            When your team cannot pick up, Eigen Estate answers politely, understands how people naturally speak, follows up with leads, and books visits on your calendar.
          </p>

          <ul className="space-y-3 pt-1 text-[15px] text-zinc-200">
            {[
              'Picks up incoming calls with zero wait time',
              'Understands natural Hinglish and Indian accents',
              'Calls back leads who have not replied yet',
              'Sends the brochure and map link right after the call',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#111827] hover:bg-zinc-100 transition-colors"
            >
              <span>Try Phone &amp; Voice AI</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Interactive Call Preview */}
        <div className="lg:col-span-7 gsap-reveal">
          <div className="rounded-3xl border border-zinc-800 bg-[#1A2232] p-5 sm:p-7 space-y-5 shadow-xl">
            {/* Top Controls: Scenario + Language Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-700/80">
              <div className="flex flex-wrap gap-2">
                {VOICE_SCENARIOS.map((item) => {
                  const active = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#111827]'
                          : 'bg-[#111827] text-zinc-300 border border-zinc-700 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Language Toggle */}
              <div className="inline-flex items-center p-1 rounded-full bg-[#111827] border border-zinc-700">
                <button
                  type="button"
                  onClick={() => setLanguage('english')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    language === 'english'
                      ? 'bg-emerald-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hinglish')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    language === 'hinglish'
                      ? 'bg-emerald-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Hinglish
                </button>
              </div>
            </div>

            {/* Audio Player */}
            <div className="rounded-2xl bg-[#111827] border border-zinc-700/80 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <Volume2 className="h-4 w-4" />
                  {scenario.direction}
                </span>
                <span>{scenario.duration}</span>
              </div>

              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause call example' : 'Play call example'}
                  className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer shrink-0"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="flex items-center gap-1 flex-1 h-9 overflow-hidden">
                  {VOICE_BARS.map((h, i) => {
                    const pct = (i / VOICE_BARS.length) * 100;
                    return (
                      <div
                        key={i}
                        className={`w-1 rounded-full transition-colors duration-100 ${
                          pct <= progress ? 'bg-emerald-400' : 'bg-zinc-700'
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Conversation */}
            <div className="space-y-2.5">
              {lines.map((turn, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    turn.speaker === 'Eigen Estate'
                      ? 'bg-emerald-950/60 border border-emerald-700/50 text-zinc-100'
                      : 'bg-[#111827] border border-zinc-700/70 text-zinc-200'
                  }`}
                >
                  <span
                    className={`block text-xs font-semibold mb-1 ${
                      turn.speaker === 'Eigen Estate' ? 'text-emerald-400' : 'text-zinc-400'
                    }`}
                  >
                    {turn.speaker}
                  </span>
                  {turn.line}
                </div>
              ))}
            </div>

            {/* Saved Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-zinc-700/80">
              {scenario.extracted.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#111827] border border-zinc-700/80 px-3.5 py-2.5"
                >
                  <div className="text-xs text-zinc-400">{item.label}</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
