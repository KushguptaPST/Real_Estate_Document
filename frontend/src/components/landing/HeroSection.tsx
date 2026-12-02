import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function HeroSection() {
  const { user } = useAuth();

  return (
    <section className="relative pt-36 sm:pt-44 pb-20 sm:pb-28 px-5 sm:px-8 overflow-hidden bg-white">
      {/* Sarvam-inspired Atmospheric Radial Halo (Warm Sandstone to Misty Emerald on Pure White) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            'radial-gradient(48% 55% at 32% 18%, rgba(245, 194, 138, 0.24) 0%, rgba(245, 194, 138, 0) 72%), radial-gradient(48% 55% at 68% 22%, rgba(110, 231, 183, 0.22) 0%, rgba(110, 231, 183, 0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        <div className="gsap-hero-eyebrow inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-4 py-1.5 text-[13px] font-medium text-zinc-600 shadow-2xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
          <span>Built for Real Estate Teams, Brokers &amp; Developers</span>
        </div>

        <h1 className="gsap-hero-title font-serif font-normal text-[2.75rem] sm:text-6xl lg:text-[72px] tracking-[-0.025em] text-[#111827] leading-[1.06]">
          Every buyer answered.
          <br />
          Every deal closed on time.
        </h1>

        <p className="gsap-hero-desc text-base sm:text-[19px] text-zinc-600 max-w-[52ch] mx-auto leading-[1.65] font-normal">
          Eigen Estate picks up your phone calls and WhatsApp messages, sends property brochures, books site visits on your calendar, and reminds you before every contract deadline.
        </p>

        <div className="gsap-hero-actions flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            to={user ? '/deals' : '/signup'}
            className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#111827] text-white text-[15px] font-medium hover:bg-zinc-800 transition-all shadow-[0_8px_24px_rgba(17,24,39,0.14)]"
          >
            <span>{user ? 'Open My Workspace' : 'Start 14-day free trial'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <a
            href="#showcase"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-zinc-200 bg-zinc-100/80 text-[#111827] text-[15px] font-medium hover:bg-zinc-200/70 transition-colors"
          >
            See how it works
          </a>
        </div>

        <p className="gsap-hero-actions text-[13px] text-zinc-500 pt-1">
          14-day free trial · No credit card needed · Set up in minutes
        </p>
      </div>
    </section>
  );
}
