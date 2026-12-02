import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Loader2,
  MessageSquare,
  Phone,
  PhoneCall,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { PublicHeader } from '@/components/landing/PublicHeader';
import { Footer } from '@/components/landing/Footer';
import {
  billingApi,
  walletApi,
  type SubscriptionStatusResponse,
  type WalletStateResponse,
} from '@/services/api';
import { openRazorpayCheckout } from '@/utils/razorpay';

const PRICING_FAQS = [
  {
    q: 'How does phone & voice calling billing work?',
    a: 'Every plan includes pre-loaded calling credits (₹6,000 / ₹19,200 / ₹48,000), billed at ₹15 per connected minute in fair 30-second pulses. Unanswered calls cost ₹0, and you can top up your wallet anytime in INR via Razorpay.',
  },
  {
    q: 'Which messaging channels are included?',
    a: 'Every plan supports your AI phone line, WhatsApp Business, Telegram, and Website Chat. Website Chat and Telegram incur zero extra channel fees.',
  },
  {
    q: 'Can my team step in and reply to buyers directly?',
    a: 'Yes. You can switch any chat to manual reply with one click, and if an advisor replies to a buyer on WhatsApp from their phone, the assistant pauses automatically.',
  },
  {
    q: 'How does contract & closing date tracking work?',
    a: 'Upload your signed purchase agreement PDF. Eigen Estate finds every inspection, bank loan, RERA, and registration deadline, accounts for weekends and holidays, and links each date to its exact page and line.',
  },
  {
    q: 'Can I import my existing buyer leads?',
    a: 'Yes. You can upload leads via CSV directly from your dashboard or connect your website forms and property portals.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'AI phone calling minutes included',
    solo: '500 mins / mo',
    team: '1,600 mins / mo',
    enterprise: '4,000 mins / mo',
  },
  {
    feature: 'WhatsApp, Website Chat & Telegram',
    solo: true,
    team: true,
    enterprise: true,
  },
  {
    feature: 'PDF brochure sharing & site visit booking',
    solo: true,
    team: true,
    enterprise: true,
  },
  {
    feature: 'Signed PDF contract & deadline tracking',
    solo: 'Up to 50 deals',
    team: 'Unlimited deals',
    enterprise: 'Unlimited deals',
  },
  {
    feature: 'Team member seats',
    solo: '1 seat',
    team: 'Up to 10 seats',
    enterprise: 'Up to 100 seats',
  },
  {
    feature: 'Bulk calling campaigns & CSV lead import',
    solo: true,
    team: true,
    enterprise: true,
  },
  {
    feature: 'Live call transfer to human advisor',
    solo: false,
    team: true,
    enterprise: true,
  },
  {
    feature: 'Complete deal audit trail & API access',
    solo: true,
    team: true,
    enterprise: true,
  },
];

export function PricingPage() {
  const [searchParams] = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { toast } = useToast();

  const [isAnnual, setIsAnnual] = useState(true);
  const [subscription, setSubscription] = useState<SubscriptionStatusResponse | null>(null);
  const [loadingCheckout, setLoadingCheckout] = useState<string | null>(null);

  // Metered Wallet State
  const [wallet, setWallet] = useState<WalletStateResponse | null>(null);
  const [depositingAmount, setDepositingAmount] = useState<number | null>(null);
  const [updatingAutoRecharge, setUpdatingAutoRecharge] = useState(false);
  const [simulatingDebit, setSimulatingDebit] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const checkoutSuccess = searchParams.get('checkout') === 'success';
  const walletSuccess = searchParams.get('wallet') === 'success';

  const loadWallet = useCallback(async () => {
    try {
      const data = await walletApi.getWallet();
      setWallet(data);
    } catch (err) {
      console.warn('Failed to load wallet data:', err);
    }
  }, []);

  useEffect(() => {
    if (user?.organizationId) {
      billingApi
        .getSubscription()
        .then(setSubscription)
        .catch((err) => console.warn('Failed to load subscription status:', err));
      loadWallet();
    }
  }, [user, loadWallet]);

  const handleDeposit = async (amountInr: number) => {
    setDepositingAmount(amountInr);
    try {
      const order = await billingApi.createRazorpayOrder({
        type: 'WALLET_TOPUP',
        amountInr,
      });
      const rzpResponse = await openRazorpayCheckout(order);
      const verified = await billingApi.verifyRazorpayPayment({
        ...rzpResponse,
        type: 'WALLET_TOPUP',
        amountInr,
      });
      await loadWallet();
      toast.success(
        'Wallet Credited via Razorpay',
        `Added ₹${amountInr.toLocaleString('en-IN')}. New balance: ₹${(
          verified.newBalance ?? amountInr
        ).toLocaleString('en-IN')}.`,
      );
    } catch (err: any) {
      toast.error('Deposit Failed', err.message || 'Could not process deposit');
    } finally {
      setDepositingAmount(null);
    }
  };

  const handleToggleAutoRecharge = async () => {
    if (!wallet) return;
    setUpdatingAutoRecharge(true);
    try {
      const nextEnabled = !wallet.autoRecharge.enabled;
      await walletApi.updateAutoRecharge({ enabled: nextEnabled });
      await loadWallet();
      toast.success(
        'Auto-Recharge Updated',
        nextEnabled
          ? `Auto-recharge enabled. Balance will top up by ₹${wallet.autoRecharge.rechargeAmount.toLocaleString('en-IN')} if it falls below ₹${wallet.autoRecharge.threshold.toLocaleString('en-IN')}.`
          : 'Auto-recharge disabled.',
      );
    } catch (err: any) {
      toast.error('Update Failed', err.message);
    } finally {
      setUpdatingAutoRecharge(false);
    }
  };

  const handleSimulateDebit = async (type: 'VOICE_CALL' | 'WHATSAPP_QUALIFICATION') => {
    setSimulatingDebit(true);
    try {
      const res = await walletApi.simulateDeduction({
        type,
        durationSeconds: type === 'VOICE_CALL' ? 184 : undefined,
        leadName: type === 'VOICE_CALL' ? 'Rajesh Rao (Simulated)' : 'Deepa Menon (Simulated)',
      });
      await loadWallet();
      toast.success(
        type === 'VOICE_CALL' ? 'Call Minutes Billed' : 'WhatsApp Lead Billed',
        `New balance: ₹${res.currentBalance.toLocaleString('en-IN')}`,
      );
    } catch (err: any) {
      toast.error('Simulation Failed', err.message);
    } finally {
      setSimulatingDebit(false);
    }
  };

  const handleCheckout = async (plan: 'SOLO' | 'TEAM' | 'ENTERPRISE') => {
    if (!user) {
      window.location.href = `/signup?plan=${plan}&annual=${isAnnual}`;
      return;
    }
    setLoadingCheckout(plan);
    try {
      const order = await billingApi.createRazorpayOrder({
        type: 'SUBSCRIPTION_PLAN',
        plan,
        isAnnual,
      });
      const rzpResponse = await openRazorpayCheckout(order);
      await billingApi.verifyRazorpayPayment({
        ...rzpResponse,
        type: 'SUBSCRIPTION_PLAN',
        plan,
        isAnnual,
      });
      const sub = await billingApi.getSubscription();
      setSubscription(sub);
      await refreshUser();
      await loadWallet();
      toast.success('Plan Activated', `Your ${plan} subscription is now active via Razorpay.`);
    } catch (err: any) {
      toast.error('Checkout Error', err.message || 'Failed to initiate Razorpay checkout');
    } finally {
      setLoadingCheckout(null);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-emerald-100 selection:text-emerald-950">
      <PublicHeader />

      {/* ── Hero Header with Atmospheric Halo ── */}
      <section className="relative pt-36 sm:pt-44 pb-14 px-5 sm:px-8 overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
          style={{
            background:
              'radial-gradient(48% 55% at 30% 18%, rgba(245, 194, 138, 0.22) 0%, transparent 72%), radial-gradient(48% 55% at 70% 22%, rgba(110, 231, 183, 0.2) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-4 py-1.5 text-[13px] font-medium text-zinc-600 shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" />
            <span>14-day free trial · Simple billing in INR</span>
          </div>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.025em] text-[#111827] leading-[1.08]">
            Simple, transparent pricing
          </h1>

          <p className="text-base sm:text-[19px] text-zinc-600 max-w-[50ch] mx-auto leading-[1.6]">
            Choose the plan that fits your team. Every plan includes AI phone calling, WhatsApp &amp; website chat, site visit booking, and contract deadline tracking.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-2 inline-flex items-center p-1 rounded-full bg-zinc-100 border border-zinc-200">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-[#111827] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                isAnnual
                  ? 'bg-[#111827] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              <span>Annual</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ── Success Banners ── */}
      {checkoutSuccess && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mb-8">
          <div className="p-4 rounded-2xl bg-[#F3FAF6] border border-emerald-200 flex items-center gap-3 text-[#065F46] text-sm">
            <CheckCircle2 className="h-5 w-5 text-[#047857] shrink-0" />
            <div>
              <span className="font-semibold block">Subscription Activated</span>
              <span className="text-zinc-700">
                Your workspace is now upgraded with full calling, WhatsApp, and deadline tracking.
              </span>
            </div>
          </div>
        </section>
      )}

      {walletSuccess && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mb-8">
          <div className="p-4 rounded-2xl bg-[#F3FAF6] border border-emerald-200 flex items-center gap-3 text-[#065F46] text-sm">
            <CheckCircle2 className="h-5 w-5 text-[#047857] shrink-0" />
            <div>
              <span className="font-semibold block">Wallet Credits Added</span>
              <span className="text-zinc-700">Your pre-paid calling &amp; WhatsApp balance is updated.</span>
            </div>
          </div>
        </section>
      )}

      {/* ── Active Subscription Strip (Signed-In User) ── */}
      {user && subscription && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mb-10">
          <div className="bg-[#FAF9F5] rounded-2xl p-5 border border-zinc-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 text-[#047857] border border-emerald-200 flex items-center justify-center shrink-0">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold text-[#111827]">
                    {subscription.organizationName}
                  </span>
                  <Badge
                    variant="neutral"
                    className="bg-emerald-50 text-[#047857] border border-emerald-200 text-xs px-2.5 py-0.5 font-semibold"
                  >
                    {subscription.tier} ({subscription.status})
                  </Badge>
                </div>
                <p className="text-sm text-zinc-600 mt-0.5">
                  Manage your plan, team seats, and invoices inside your workspace.
                </p>
              </div>
            </div>
            <Link
              to="/billing"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] text-white text-sm font-medium px-5 py-2.5 hover:bg-zinc-800 transition-colors shrink-0"
            >
              <span>Open Workspace Billing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* ── 3 Plan Cards ── */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {/* Plan 1: Solo */}
          <div
            className={`rounded-3xl bg-white p-8 border flex flex-col justify-between transition-shadow ${
              subscription?.tier === 'SOLO'
                ? 'border-2 border-[#111827] shadow-md'
                : 'border-zinc-200 shadow-[0_12px_36px_rgba(17,24,39,0.04)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-normal text-2xl text-[#111827]">
                  Solo Channel Partner
                </h2>
                <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">
                  1 Seat
                </span>
              </div>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                For individual advisors and channel partners managing active buyers.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold text-[#111827] tracking-tight">
                  ₹{isAnnual ? '5,999' : '7,499'}
                </span>
                <span className="text-sm text-zinc-500">/ month</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {isAnnual ? '₹71,988 billed annually (+18% GST)' : 'Billed monthly (+18% GST)'}
              </p>

              <ul className="mt-7 pt-6 border-t border-zinc-100 space-y-3.5 text-[14.5px] text-zinc-700">
                {[
                  '500 AI phone calling minutes / month',
                  '₹0 charged on unanswered calls',
                  'WhatsApp, Website Chat & Telegram replies',
                  'PDF brochure sharing & site visit booking',
                  'Up to 50 active deals & contract date reminders',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#047857] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleCheckout('SOLO')}
              disabled={loadingCheckout === 'SOLO' || subscription?.tier === 'SOLO'}
              className={`mt-8 w-full h-11 rounded-full text-sm font-medium transition-colors flex items-center justify-center cursor-pointer ${
                subscription?.tier === 'SOLO'
                  ? 'bg-zinc-100 text-zinc-500 cursor-default'
                  : 'bg-[#111827] text-white hover:bg-zinc-800'
              }`}
            >
              {loadingCheckout === 'SOLO' ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : subscription?.tier === 'SOLO' ? (
                'Current Plan'
              ) : user ? (
                'Switch to Solo'
              ) : (
                'Start 14-day free trial'
              )}
            </button>
          </div>

          {/* Plan 2: Brokerage Team (Most Popular) */}
          <div
            className={`relative rounded-3xl bg-[#FAF9F5] p-8 border-2 flex flex-col justify-between shadow-[0_20px_50px_rgba(17,24,39,0.08)] ${
              subscription?.tier === 'TEAM' ? 'border-[#047857]' : 'border-[#111827]'
            }`}
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-block bg-[#047857] text-white text-xs font-semibold px-3.5 py-1 rounded-full shadow-xs">
                Most Popular for Teams
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mt-1">
                <h2 className="font-serif font-normal text-2xl text-[#111827]">
                  Brokerage Team
                </h2>
                <span className="text-xs font-semibold text-[#047857] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Up to 10 Seats
                </span>
              </div>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                Complete phone, WhatsApp, and closing tracker for growing sales teams.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold text-[#111827] tracking-tight">
                  ₹{isAnnual ? '17,599' : '21,999'}
                </span>
                <span className="text-sm text-zinc-500">/ month</span>
              </div>
              <p className="text-xs text-zinc-500 mt-1">
                {isAnnual ? '₹2,11,188 billed annually (+18% GST)' : 'Billed monthly (+18% GST)'}
              </p>

              <ul className="mt-7 pt-6 border-t border-zinc-200/80 space-y-3.5 text-[14.5px] text-zinc-800">
                {[
                  '1,600 AI phone calling minutes / month',
                  'Unlimited active deals & contract reminders',
                  'Up to 10 team seats with role permissions',
                  'Auto-pauses AI when an advisor replies on mobile',
                  'Bulk calling campaigns & CSV lead import',
                  'Live call transfer to senior advisors',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#047857] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleCheckout('TEAM')}
              disabled={loadingCheckout === 'TEAM' || subscription?.tier === 'TEAM'}
              className={`mt-8 w-full h-11 rounded-full text-sm font-medium transition-colors flex items-center justify-center cursor-pointer ${
                subscription?.tier === 'TEAM'
                  ? 'bg-emerald-700 text-white cursor-default'
                  : 'bg-[#047857] text-white hover:bg-[#065F46]'
              }`}
            >
              {loadingCheckout === 'TEAM' ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : subscription?.tier === 'TEAM' ? (
                'Current Plan'
              ) : user ? (
                'Upgrade to Team'
              ) : (
                'Start 14-day free trial'
              )}
            </button>
          </div>

          {/* Plan 3: Enterprise */}
          <div
            className={`rounded-3xl bg-white p-8 border flex flex-col justify-between transition-shadow ${
              subscription?.tier === 'ENTERPRISE'
                ? 'border-2 border-[#111827] shadow-md'
                : 'border-zinc-200 shadow-[0_12px_36px_rgba(17,24,39,0.04)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-normal text-2xl text-[#111827]">
                  Enterprise Platform
                </h2>
                <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">
                  Up to 100 Seats
                </span>
              </div>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                For real estate developers, mandate centers, and multi-office brokerages.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold text-[#111827] tracking-tight">
                  ₹{isAnnual ? '43,999' : '54,999'}
                </span>
                <span className="text-sm text-zinc-500">/ month</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {isAnnual
                  ? '₹5,27,988 billed annually (+18% GST)'
                  : 'Includes 4,000 calling mins (+18% GST)'}
              </p>

              <ul className="mt-7 pt-6 border-t border-zinc-100 space-y-3.5 text-[14.5px] text-zinc-700">
                {[
                  '4,000 AI phone calling minutes / month',
                  'Up to 100 team seats with office routing',
                  'Multi-project RERA inventory & brochure search',
                  'Dedicated calling line & KYC setup',
                  'API keys & custom CRM webhooks',
                  'Priority support & full audit trail',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#047857] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleCheckout('ENTERPRISE')}
              disabled={loadingCheckout === 'ENTERPRISE' || subscription?.tier === 'ENTERPRISE'}
              className={`mt-8 w-full h-11 rounded-full text-sm font-medium transition-colors flex items-center justify-center cursor-pointer ${
                subscription?.tier === 'ENTERPRISE'
                  ? 'bg-zinc-100 text-zinc-500 cursor-default'
                  : 'border border-zinc-300 bg-white text-[#111827] hover:bg-zinc-50'
              }`}
            >
              {loadingCheckout === 'ENTERPRISE' ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : subscription?.tier === 'ENTERPRISE' ? (
                'Current Plan'
              ) : user ? (
                'Upgrade to Enterprise'
              ) : (
                'Start 14-day free trial'
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ── Signed-In Pre-Paid Calling & WhatsApp Wallet ── */}
      {user && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
          <div className="rounded-3xl border border-zinc-200 bg-[#FAF9F5] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-zinc-200">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-2xl bg-emerald-50 text-[#047857] border border-emerald-200 flex items-center justify-center shrink-0">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#111827]">
                    Calling &amp; WhatsApp Wallet
                  </h2>
                  <p className="text-sm text-zinc-600">
                    Pay-as-you-go balance for voice calls and WhatsApp sessions.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSimulateDebit('VOICE_CALL')}
                  disabled={simulatingDebit}
                  className="rounded-full text-xs border-zinc-300 bg-white hover:bg-zinc-50 h-8"
                >
                  <Phone className="mr-1.5 h-3 w-3 text-[#047857]" />
                  Test Call (-₹15)
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSimulateDebit('WHATSAPP_QUALIFICATION')}
                  disabled={simulatingDebit}
                  className="rounded-full text-xs border-zinc-300 bg-white hover:bg-zinc-50 h-8"
                >
                  <MessageSquare className="mr-1.5 h-3 w-3 text-[#047857]" />
                  Test WhatsApp (-₹3)
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white border border-zinc-200 p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    Available Balance
                  </div>
                  <div className="mt-2 text-3xl font-semibold text-[#111827]">
                    ₹{(wallet?.balance ?? 0).toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">
                    ~{wallet ? Math.floor(wallet.balance / (wallet.unitRates.voicePerMinute || 12)) : 0} voice minutes available
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100">
                  <div className="text-xs font-medium text-zinc-600 mb-2">Quick Top-Up (Razorpay)</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1000, 2500, 5000, 10000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleDeposit(amt)}
                        disabled={depositingAmount !== null}
                        className="py-1.5 px-2 rounded-lg text-xs font-semibold border border-zinc-200 bg-[#FAF9F5] hover:bg-zinc-100 text-[#111827] cursor-pointer"
                      >
                        {depositingAmount === amt ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin mx-auto" />
                        ) : (
                          `+₹${amt.toLocaleString('en-IN')}`
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-zinc-200 p-5 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Standard Usage Rates
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                    <span className="flex items-center gap-2 text-zinc-700">
                      <PhoneCall className="h-4 w-4 text-[#047857]" />
                      AI Voice Call
                    </span>
                    <span className="font-semibold text-[#111827]">
                      ₹{wallet?.unitRates.voicePerMinute ?? 12} / min
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                    <span className="flex items-center gap-2 text-zinc-700">
                      <MessageSquare className="h-4 w-4 text-[#047857]" />
                      WhatsApp Session
                    </span>
                    <span className="font-semibold text-[#111827]">
                      ₹{wallet?.unitRates.whatsappPerLead ?? 3} / lead
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-700">Website Chat &amp; Telegram</span>
                    <span className="font-semibold text-[#047857]">Free</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-zinc-200 p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      Auto-Recharge
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleAutoRecharge}
                      disabled={updatingAutoRecharge}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                        wallet?.autoRecharge.enabled ? 'bg-[#047857]' : 'bg-zinc-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                          wallet?.autoRecharge.enabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                    Automatically tops up your balance so active buyer calls never drop.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF9F5] border border-zinc-200 p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">When below:</span>
                    <span className="font-semibold text-[#111827]">
                      ₹{(wallet?.autoRecharge.threshold ?? 500).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Top-up amount:</span>
                    <span className="font-semibold text-[#047857]">
                      +₹{(wallet?.autoRecharge.rechargeAmount ?? 2000).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Clean Plan Comparison Table ── */}
      <section className="py-20 px-5 sm:px-8 bg-[#FAF9F5] border-y border-zinc-200/80">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#111827]">
              Compare what&apos;s included
            </h2>
            <p className="text-base text-zinc-600">
              Every feature across all three plans at a glance.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-zinc-700 border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-zinc-200 text-[#111827] font-semibold">
                    <th className="py-4 px-6">Feature</th>
                    <th className="py-4 px-4 text-center">Solo</th>
                    <th className="py-4 px-4 text-center text-[#047857] bg-emerald-50/50">
                      Brokerage Team
                    </th>
                    <th className="py-4 px-4 text-center">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-4 px-6 font-medium text-[#111827]">{row.feature}</td>
                      {(['solo', 'team', 'enterprise'] as const).map((tier) => {
                        const val = row[tier];
                        return (
                          <td
                            key={tier}
                            className={`py-4 px-4 text-center ${
                              tier === 'team' ? 'bg-emerald-50/25 font-medium text-[#047857]' : ''
                            }`}
                          >
                            {typeof val === 'boolean' ? (
                              val ? (
                                <Check className="h-4 w-4 text-[#047857] mx-auto" />
                              ) : (
                                <span className="text-zinc-300">—</span>
                              )
                            ) : (
                              val
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Accordion ── */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#111827]">
              Questions about pricing
            </h2>
            <p className="text-base text-zinc-600">
              Clear answers on calling minutes, channels, and billing.
            </p>
          </div>

          <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-medium text-[#111827] group-hover:text-[#047857] transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#047857]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── High-Contrast Closing CTA ── */}
      <section className="pb-20 sm:pb-24 px-5 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-[32px] px-6 sm:px-14 py-16 sm:py-20 text-center bg-[#0E131F] text-white shadow-[0_24px_64px_rgba(14,19,31,0.2)]"
            style={{
              backgroundImage:
                'radial-gradient(55% 65% at 20% 20%, rgba(217, 119, 6, 0.16) 0%, transparent 70%), radial-gradient(60% 70% at 85% 80%, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
            }}
          >
            <div className="max-w-2xl mx-auto space-y-5">
              <h2 className="font-serif font-normal text-3xl sm:text-5xl text-white leading-[1.1]">
                Ready to start your 14-day free trial?
              </h2>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                Set up your workspace, upload your first property brochure, and start answering buyers in minutes.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to={user ? '/deals' : '/signup'}
                  className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white text-[#111827] text-[15px] font-semibold hover:bg-zinc-100 transition-colors"
                >
                  <span>{user ? 'Open Workspace' : 'Start 14-day free trial'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/#showcase"
                  className="inline-flex items-center h-12 px-7 rounded-full border border-white/25 bg-white/10 text-white text-[15px] font-medium hover:bg-white/15 transition-colors"
                >
                  Explore Platform
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
