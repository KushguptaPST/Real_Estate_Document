import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Eye, FileText, Scale } from 'lucide-react';

const DEADLINE_RULES = [
  {
    id: 'rera',
    label: 'RERA & Registration',
    form: 'Allotment & Sale Agreement',
    cutoff: 'Bank-Day Rollover',
    rule: 'Keeps track of booking payment, RERA milestones, home loan approval, and stamp duty registration dates with automatic reminders.',
  },
  {
    id: 'wa',
    label: 'Washington',
    form: 'NWMLS Form 35',
    cutoff: '9:00 PM PST',
    rule: 'If a deadline falls on a Sunday or public holiday, it automatically moves to 9:00 PM on the next business day.',
  },
  {
    id: 'ca',
    label: 'California',
    form: 'CAR Agreement',
    cutoff: '11:59 PM PST',
    rule: 'Tracks active contingency removal dates so important inspection and loan deadlines are never overlooked.',
  },
  {
    id: 'tx',
    label: 'Texas',
    form: 'TREC Contract',
    cutoff: '5:00 PM CST',
    rule: 'Enforces the 5:00 PM local cutoff for option period and earnest money delivery.',
  },
];

const MILESTONES = [
  { day: 'Day 0', label: 'Agreement Signed', done: true },
  { day: 'Day 10', label: 'Home Inspection', done: true },
  { day: 'Day 21', label: 'Bank Loan Sanction', active: true },
  { day: 'Day 30', label: 'Registration', done: false },
];

export function OperationalSection() {
  const [selectedRuleId, setSelectedRuleId] = useState('rera');
  const [lensActive, setLensActive] = useState(false);

  const selectedRule =
    DEADLINE_RULES.find((r) => r.id === selectedRuleId) ?? DEADLINE_RULES[0];

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF9F5] border-b border-zinc-200">
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="max-w-3xl space-y-4 gsap-reveal">
          <p className="text-sm font-semibold text-[#047857]">After the Sale</p>
          <h2 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.025em] text-[#111827] leading-[1.12]">
            Reads your contract so you{' '}
            <span className="font-serif italic font-medium text-[#047857]">
              never miss a closing date.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-[56ch]">
            Once a buyer books a property, Eigen Estate tracks every agreement, loan deadline, RERA milestone, and registration date—and shows you the exact line in your PDF where each date comes from.
          </p>
        </div>

        {/* Connected Deal Milestone Strip */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(17,24,39,0.04)] gsap-reveal">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-zinc-100">
            <div className="text-sm font-semibold text-[#111827]">
              Example Deal Timeline · Crestview Unit 1402
            </div>
            <span className="text-xs font-semibold text-[#047857] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Automatic Reminders Active
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {MILESTONES.map((m) => (
              <div
                key={m.day}
                className={`rounded-2xl border p-4 transition-colors ${
                  m.active
                    ? 'bg-[#F3FAF6] border-[#059669]'
                    : m.done
                      ? 'bg-[#FAF9F5] border-zinc-200'
                      : 'bg-white border-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-semibold ${
                      m.active ? 'text-[#047857]' : 'text-zinc-500'
                    }`}
                  >
                    {m.day}
                  </span>
                  {m.done ? (
                    <span className="h-5 w-5 rounded-full bg-emerald-100 text-[#047857] flex items-center justify-center">
                      <Check className="h-3 w-3" />
                    </span>
                  ) : m.active ? (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#059669] animate-pulse" />
                  ) : (
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  )}
                </div>
                <div className="text-sm font-semibold text-[#111827]">{m.label}</div>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {m.done ? 'Completed' : m.active ? 'Reminder sent' : 'Scheduled'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Automatic Deadline Rules */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_12px_36px_rgba(17,24,39,0.04)] gsap-reveal">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827]">
                  <Scale className="h-4 w-4 text-[#047857]" />
                  <span>Automatic Deadline Rules</span>
                </div>
                <span className="text-xs font-semibold text-[#047857] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  Holidays Included
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-[#111827]">
                No more counting days by hand.
              </h3>

              <p className="text-[15px] text-zinc-600 leading-relaxed">
                Pick a region below to see how Eigen Estate adjusts for weekends, bank holidays, and local cutoff times automatically.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {DEADLINE_RULES.map((rule) => {
                  const active = rule.id === selectedRuleId;
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => setSelectedRuleId(rule.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#111827] text-white border-[#111827] shadow-xs'
                          : 'bg-[#FAF9F5] text-zinc-800 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-tight">{rule.label}</div>
                      <div
                        className={`text-xs mt-1 ${
                          active ? 'text-emerald-400' : 'text-zinc-500'
                        }`}
                      >
                        {rule.cutoff}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#FAF9F5] border border-zinc-200 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
                  <span>{selectedRule.form}</span>
                  <span className="text-[#047857] font-semibold">Cutoff: {selectedRule.cutoff}</span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">{selectedRule.rule}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-xs sm:text-sm text-zinc-500">
                50-State &amp; RERA rules built in
              </span>
              <Link
                to="/contracts-library"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#047857] transition-colors"
              >
                <span>See all rules</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: Realistic Lined PDF Proof Viewer */}
          <div className="lg:col-span-6 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_12px_36px_rgba(17,24,39,0.04)] gsap-reveal">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827]">
                  <FileText className="h-4 w-4 text-[#047857]" />
                  <span>Direct PDF Proof</span>
                </div>
                <span className="text-xs text-[#047857] font-semibold flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  Hover or tap document
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-[#111827]">
                See the exact page and line for every date.
              </h3>

              {/* Lined Document Sheet */}
              <div
                onMouseEnter={() => setLensActive(true)}
                onMouseLeave={() => setLensActive(false)}
                onClick={() => setLensActive((p) => !p)}
                className="rounded-2xl bg-[#FAF9F5] border border-zinc-200 overflow-hidden cursor-pointer"
              >
                <div className="px-4 py-2.5 bg-zinc-100/90 border-b border-zinc-200 flex items-center justify-between text-xs font-medium text-zinc-600">
                  <span>Signed_Agreement.pdf</span>
                  <span className="text-[#047857] font-semibold">Page 4 · Line 18</span>
                </div>

                <div className="bg-white divide-y divide-zinc-100 text-sm">
                  <div className="flex gap-3 px-4 py-2.5 text-zinc-400">
                    <span className="w-6 text-xs font-mono text-zinc-300 select-none">16</span>
                    <span>...and earnest money deposit shall be held in escrow...</span>
                  </div>
                  <div className="flex gap-3 px-4 py-2.5 text-zinc-400">
                    <span className="w-6 text-xs font-mono text-zinc-300 select-none">17</span>
                    <span>...upon mutual signing of this agreement...</span>
                  </div>
                  <div
                    className={`flex gap-3 px-4 py-3 transition-colors duration-200 ${
                      lensActive
                        ? 'bg-emerald-50 text-[#065F46] font-semibold'
                        : 'bg-[#F4FAF7] text-[#111827] font-medium'
                    }`}
                  >
                    <span className="w-6 text-xs font-mono text-[#047857] font-bold select-none">
                      18
                    </span>
                    <span>
                      Buyer has 10 calendar days to complete home inspection and bank loan check prior to 9:00 PM.
                    </span>
                  </div>
                  <div className="flex gap-3 px-4 py-2.5 text-zinc-400">
                    <span className="w-6 text-xs font-mono text-zinc-300 select-none">19</span>
                    <span>...delivered in writing to Seller&apos;s representative...</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#047857]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Every reminder and change is saved in your deal history</span>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-xs sm:text-sm text-zinc-500">Safe, complete deal record</span>
              <Link
                to="/security"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#047857] transition-colors"
              >
                <span>Security details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
