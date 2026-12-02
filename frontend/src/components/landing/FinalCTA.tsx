import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function FinalCTA() {
  const { user } = useAuth();

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div
          className="gsap-reveal relative rounded-[32px] px-6 sm:px-14 py-16 sm:py-24 text-center overflow-hidden bg-[#0E131F] text-white shadow-[0_28px_70px_rgba(14,19,31,0.22)]"
          style={{
            backgroundImage:
              'radial-gradient(55% 65% at 20% 20%, rgba(217, 119, 6, 0.16) 0%, transparent 70%), radial-gradient(60% 70% at 85% 80%, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
          }}
        >
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif font-normal text-3xl sm:text-5xl lg:text-[54px] tracking-[-0.02em] text-white leading-[1.08]">
              Spend more time with buyers. Let Eigen Estate handle the rest.
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-[1.65] max-w-[46ch] mx-auto">
              Start your 14-day free trial in minutes—no credit card required.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={user ? '/deals' : '/signup'}
                className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-[#111827] text-[15px] font-semibold hover:bg-zinc-100 transition-colors shadow-sm"
              >
                <span>{user ? 'Open My Workspace' : 'Start 14-day free trial'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/pricing"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-white/25 bg-white/10 text-white text-[15px] font-medium hover:bg-white/15 transition-colors"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
