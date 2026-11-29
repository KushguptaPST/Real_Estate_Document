import { Link } from 'react-router-dom';
import { PublicHeader } from '@/components/landing/PublicHeader';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] font-sans antialiased">
      <PublicHeader />

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20 space-y-8">
        <div className="space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">
            Last updated: November 29, 2026 &bull; EigenEstate (Prop-Via) &bull; eigenestate.com
          </p>
        </div>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">1. Overview</h2>
          <p>
            EigenEstate (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operated by Prop-Via at{' '}
            <span className="font-medium text-zinc-900">https://www.eigenestate.com</span>, provides real estate
            workflow automation, lead management, voice/SMS notification tools, and transaction deadline tracking
            for real estate teams and property advisors.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">2. Information We Collect</h2>
          <p>
            We collect information you or your organization provide directly, including name, business email address,
            phone number, property inquiry details, and uploaded transaction documents. When you submit a property
            inquiry or request a tour, your contact details are used solely to respond to your request and provide
            requested updates.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">3. Voice &amp; SMS Communications Consent</h2>
          <p>
            Automated voice calls, text-to-speech reminders, and SMS notifications are sent only to leads and clients
            who have provided prior consent (such as submitting an inquiry form, requesting a property callback, or
            scheduling a site visit). We do not sell, rent, or share phone numbers or opt-in data with third parties
            for unrelated marketing.
          </p>
          <p>
            Recipients may opt out at any time by replying <span className="font-mono font-semibold">STOP</span> to
            any SMS message, requesting removal during a call, or emailing{' '}
            <a href="mailto:badalkumar@eigenestate.com" className="underline text-zinc-900">
              badalkumar@eigenestate.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">4. Data Security &amp; Retention</h2>
          <p>
            We use encrypted transport (HTTPS/TLS), role-based access controls, and audit logging to protect client
            and transaction records. Data is retained only as long as necessary to deliver our services or comply with
            applicable legal obligations.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">5. Contact Us</h2>
          <p>
            For privacy questions, data deletion requests, or compliance inquiries, contact us at{' '}
            <a href="mailto:badalkumar@eigenestate.com" className="underline font-medium text-zinc-900">
              badalkumar@eigenestate.com
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
