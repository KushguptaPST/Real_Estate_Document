import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PublicHeader } from '@/components/landing/PublicHeader';
import { HeroSection } from '@/components/landing/HeroSection';
import { TrustStrip } from '@/components/landing/TrustStrip';
import { PlatformShowcase } from '@/components/landing/PlatformShowcase';
import { PillarsSection } from '@/components/landing/PillarsSection';
import { OnboardingSteps } from '@/components/landing/OnboardingSteps';
import { FaqSection } from '@/components/landing/FaqSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function LandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      heroTl
        .from('.gsap-hero-eyebrow', { opacity: 0, y: 8, duration: 0.3 })
        .from('.gsap-hero-title', { opacity: 0, y: 12, duration: 0.38 }, '-=0.18')
        .from('.gsap-hero-desc', { opacity: 0, y: 10, duration: 0.32 }, '-=0.22')
        .from('.gsap-hero-actions', { opacity: 0, y: 8, duration: 0.28 }, '-=0.2');

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 12,
          duration: 0.36,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger-item').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 10,
          duration: 0.3,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, rootRef);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950 overflow-x-hidden"
    >
      <PublicHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <PlatformShowcase />
        <PillarsSection />
        <OnboardingSteps />
        <FaqSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
