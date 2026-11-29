import { Link } from 'react-router-dom';
import { PublicHeader } from '@/components/landing/PublicHeader';
import { ArrowLeft } from 'lucide-react';

export function TermsPage() {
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
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Terms of Service</h1>
          <p className="text-sm text-zinc-500">
            Last updated: November 29, 2026 &bull; EigenEstate (Prop-Via) &bull; eigenestate.com
          </p>
        </div>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using EigenEstate (<span className="font-medium text-zinc-900">eigenestate.com</span>),
            operated by Prop-Via, you agree to these Terms of Service and all applicable local, national, and
            telecommunications regulations.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">2. Permitted Use &amp; Messaging Compliance</h2>
          <p>
            EigenEstate provides real estate CRM, AI-assisted buyer communication, automated voice/SMS notifications,
            and closing deadline tracking. Customers using voice or messaging workflows must obtain explicit user
            consent before initiating automated calls or SMS notifications, honor opt-out requests immediately, and
            comply with applicable telecom rules (including TRAI/DLT regulations in India and TCPA/A2P rules where
            applicable).
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">3. Prohibited Activities</h2>
          <p>
            Unsolicited bulk calling, spam messaging, deceptive caller IDs, or any unlawful use of telephony and
            messaging integrations is strictly prohibited and will result in immediate account suspension.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
          <h2 className="text-lg font-semibold text-zinc-900">4. Contact</h2>
          <p>
            Questions regarding these Terms may be directed to{' '}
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
