"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import {
  ArrowRight,
  Zap,
  Target,
  Activity,
  TrendingUp,
  CheckCircle2,
  Radio,
  ShieldCheck,
  Gauge,
  DollarSign,
  Clock,
  BarChart3,
  X,
  Check,
} from "lucide-react";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

/* Shared scroll-reveal motion presets — fast + snappy, fires once. */
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.35, ease: "easeOut" },
};

const fadeUpDelay = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.35, ease: "easeOut", delay },
});

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const PROOF_METRICS = [
  {
    icon: TrendingUp,
    value: "3.8x",
    label: "ROI — Blended across every active account, not our best one.",
    detail: "Trailing 90-day return, weighted across the full portfolio.",
  },
  {
    icon: Zap,
    value: "<1s",
    label:
      "From Conversion To Dashboard (real-time, webhook-fired)",
    detail: "Time from conversion event to dashboard reflection.",
  },
  {
    icon: Target,
    value: "62%",
    label:
      "Of leads pre-qualified before they reach your sales team — not after.",
    detail: "Leads scored and filtered ahead of the sales call, not during it.",
  },
  {
    icon: DollarSign,
    value: "$41M+",
    label: "Pipeline attributed YTD",
    detail: "Revenue directly traceable to managed campaigns.",
  },
];

const TIERS = [
  {
    id: "starter",
    range: "$10K – $25K",
    label: "/mo ad spend",
    model: "Foundation Sprint",
    fit: 62,
    subhead:
      "For operators who've proven a channel works and need it systemized before scaling spend.",
    deliverables: [
      "Full-funnel tracking + attribution rebuild",
      "2 paid channels, managed weekly",
      "Bi-weekly performance war room",
      "Creative testing cadence (6 assets/mo)",
    ],
    diagnostics: [
      "What's your current cost per acquired customer?",
      "Is your tracking attributing revenue at the order level?",
      "Which channel has already proven a positive return?",
    ],
  },
  {
    id: "scale",
    range: "$25K – $75K",
    label: "/mo ad spend",
    model: "Scale Engine",
    fit: 85,
    subhead:
      "For brands with a working model that needs the reporting and controls that cap CAC thresholds as ad spend scales past $25K/mo.",
    deliverables: [
      "Media buying across 3–5 channels, run as one system",
      "Dedicated media buyer + analyst pod",
      "Weekly performance war room + Slack channel",
      "Creative testing cadence (14 assets/mo)",
      "Custom LTV & cohort reporting dashboard",
    ],
    diagnostics: [
      "What's your current blended CAC-to-LTV ratio?",
      "Do you have a documented offer/creative testing process?",
      "What's blocking you from putting more into your best channel?",
    ],
  },
  {
    id: "domination",
    range: "$75K+",
    label: "/mo ad spend",
    model: "Domination System",
    fit: 97,
    subhead:
      "For category leaders who've outgrown vendors. You get a strategist, buyer, analyst, and creative lead who report to your growth targets — not to an account manager's quota.",
    deliverables: [
      "Full acquisition infrastructure across all channels",
      "Embedded pod: strategist, buyer, analyst, creative lead",
      "Daily performance monitoring + same-day reallocation",
      "Unlimited creative testing velocity",
      "Custom attribution modeling & MMM integration",
      "Direct line to founding account lead, not account manager",
    ],
    diagnostics: [
      "What's currently capping your monthly spend growth?",
      "Do you have in-house media ops, or is it fully outsourced?",
      "What would a 30% efficiency gain be worth to you this year?",
    ],
  },
];

const QUALIFICATION_CHECKLIST = [
  "You're currently spending $10K+/month on paid acquisition",
  "You have a proven offer with existing conversion data",
  "You can greenlight budget changes without a 6-week approval chain",
  "You want someone accountable for the number, not the deliverable",
];

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function Marketing71MediaLanding() {
  const [activeTier, setActiveTier] = useState(TIERS[1].id);
  const tier = useMemo(
    () => TIERS.find((t) => t.id === activeTier) ?? TIERS[1],
    [activeTier]
  );

  return (
    <div
      className={`${display.variable} ${mono.variable} min-h-screen bg-slate-950 font-sans text-slate-50 antialiased`}
      style={{ fontFamily: "var(--font-display), ui-sans-serif, system-ui" }}
    >
      {/* ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <Nav />

      <main className="relative">
        <Hero />
        <ProofGrid />
        <GrowthConsole tier={tier} activeTier={activeTier} setActiveTier={setActiveTier} />
        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* NAV                                                                 */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="relative z-20 border-b border-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-cyan-400">
            <span className="text-sm font-bold text-slate-950">71</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            71<span className="text-slate-400">Media</span>
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex">
          <a href="#model" className="transition hover:text-slate-50">
            The Model
          </a>
          <a href="#proof" className="transition hover:text-slate-50">
            Proof
          </a>
          <a href="#apply" className="transition hover:text-slate-50">
            Apply
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* HERO                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
      <motion.div
        {...fadeUp}
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span
            className="text-xs font-medium uppercase tracking-wider text-emerald-300"
            style={{ fontFamily: "var(--font-mono), ui-monospace" }}
          >
            Accepting Q3 Accounts
          </span>
        </div>

        <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl lg:text-7xl">
          Your Media Spend Is Working.{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            It&apos;s Just Not Working For You.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          71Media runs the acquisition infrastructure for operators spending{" "}
          <span className="text-slate-200">$10K–$75K+/month</span> —
          engineered for four new accounts a quarter, not a client roster.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#apply"
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-5px_rgba(99,102,241,0.6)] transition hover:shadow-[0_0_40px_-5px_rgba(99,102,241,0.8)]"
          >
            Apply Now
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#model"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 px-6 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-slate-700 hover:text-slate-50"
          >
            See The Model
          </a>
        </div>

        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-slate-500"
          style={{ fontFamily: "var(--font-mono), ui-monospace" }}
        >
          <span className="flex items-center gap-2">
            <DollarSign className="h-3.5 w-3.5 text-cyan-400" />
            $41M+ pipeline attributed
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span className="flex items-center gap-2">
            <BarChart3 className="h-3.5 w-3.5 text-cyan-400" />
            3.8x avg. ROI multiplier
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
            4 new accounts / quarter
          </span>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PROOF GRID                                                          */
/* ------------------------------------------------------------------ */

function ProofGrid() {
  return (
    <section id="proof" className="relative z-10 border-t border-slate-900 bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <motion.div {...fadeUp} className="mx-auto mb-14 max-w-2xl text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
            style={{ fontFamily: "var(--font-mono), ui-monospace" }}
          >
            The Infrastructure Behind Every Number
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Every Number On This Page Is Live In Your Dashboard, Not Ours.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Live dashboard access on day 1 — raw platform data, zero altered
            reporting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              {...fadeUpDelay(Math.min(i * 0.1, 0.3))}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition duration-300 hover:border-indigo-500/50 hover:bg-slate-900/70"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-indigo-500/0 blur-2xl transition duration-500 group-hover:bg-indigo-500/20" />
              <m.icon className="h-5 w-5 text-cyan-400" strokeWidth={2} />
              <div
                className="mt-5 text-4xl font-bold tracking-tight text-slate-50"
                style={{ fontFamily: "var(--font-mono), ui-monospace" }}
              >
                {m.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-200">
                {m.label}
              </div>
              <div className="mt-1.5 text-sm leading-relaxed text-slate-500">
                {m.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* GROWTH ENGINE CONSOLE — the interactive lead qualifier              */
/* ------------------------------------------------------------------ */

function GrowthConsole({ tier, activeTier, setActiveTier }) {
  return (
    <section id="model" className="relative z-10 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <motion.div {...fadeUp} className="mx-auto mb-14 max-w-2xl text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
            style={{ fontFamily: "var(--font-mono), ui-monospace" }}
          >
            The Model
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Select Your Revenue Tier. Get Your Engine.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            No discovery call required to find out what you need. Pick your
            current monthly ad spend — we&apos;ll show you the exact model,
            deliverables, and diagnostic questions we use to qualify an
            account.
          </p>
        </motion.div>

        <motion.div
          {...fadeUpDelay(0.1)}
          className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 shadow-[0_0_60px_-15px_rgba(99,102,241,0.25)]"
        >
          {/* console header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-5 py-3.5">
            <div
              className="flex items-center gap-2 text-xs text-slate-500"
              style={{ fontFamily: "var(--font-mono), ui-monospace" }}
            >
              <Radio className="h-3.5 w-3.5 text-emerald-400" />
              GROWTH_ENGINE.CONSOLE
            </div>
            <div
              className="flex items-center gap-1.5 text-xs text-emerald-400"
              style={{ fontFamily: "var(--font-mono), ui-monospace" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              LIVE
            </div>
          </div>

          {/* tier tabs */}
          <div className="grid grid-cols-1 gap-2 border-b border-slate-800 p-3 sm:grid-cols-3">
            {TIERS.map((t, i) => {
              const active = t.id === activeTier;
              return (
                <motion.button
                  key={t.id}
                  {...fadeUpDelay(Math.min(i * 0.1, 0.3))}
                  onClick={() => setActiveTier(t.id)}
                  className={`rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    active
                      ? "border-indigo-500/70 bg-gradient-to-br from-indigo-500/15 to-cyan-400/10 shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)]"
                      : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                  }`}
                >
                  <div
                    className={`text-xs uppercase tracking-wider ${
                      active ? "text-cyan-300" : "text-slate-500"
                    }`}
                    style={{ fontFamily: "var(--font-mono), ui-monospace" }}
                  >
                    Tier {TIERS.indexOf(t) + 1}
                  </div>
                  <div className="mt-1 text-base font-semibold text-slate-50">
                    {t.range}{" "}
                    <span className="text-sm font-normal text-slate-500">
                      {t.label}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* dynamic content */}
          <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-5 lg:p-8">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-indigo-400" />
                <span
                  className="text-xs uppercase tracking-wider text-slate-500"
                  style={{ fontFamily: "var(--font-mono), ui-monospace" }}
                >
                  Recommended Model
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-50">
                {tier.model}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {tier.subhead}
              </p>

              <div className="mt-6 space-y-2.5">
                {tier.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="text-sm text-slate-300">{d}</span>
                  </div>
                ))}
              </div>

              {/* fit meter */}
              <div className="mt-7 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="uppercase tracking-wider text-slate-500"
                    style={{ fontFamily: "var(--font-mono), ui-monospace" }}
                  >
                    Projected Engine Fit
                  </span>
                  <span
                    className="font-semibold text-cyan-300"
                    style={{ fontFamily: "var(--font-mono), ui-monospace" }}
                  >
                    High Match
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500 ease-out"
                    style={{ width: `${tier.fit}%` }}
                  />
                </div>
              </div>
            </div>

            {/* diagnostic readout */}
            <div className="lg:col-span-2">
              <div
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
                style={{ fontFamily: "var(--font-mono), ui-monospace" }}
              >
                <div className="mb-4 text-xs uppercase tracking-wider text-slate-500">
                  Intake Diagnostic — Preview
                </div>
                <div className="space-y-4">
                  {tier.diagnostics.map((q, i) => (
                    <div key={q} className="text-sm leading-relaxed">
                      <span className="text-indigo-400">
                        {String(i + 1).padStart(2, "0")}{" "}
                      </span>
                      <span className="text-slate-300">{q}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-slate-800 pt-4 text-xs text-slate-600">
                  Full 12-question diagnostic unlocks after application.
                </div>
              </div>

              <a
                href="#apply"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* BOOKING / CTA SECTION                                               */
/* ------------------------------------------------------------------ */

function BookingSection() {
  return (
    <section
      id="apply"
      className="relative z-10 border-t border-slate-900 bg-gradient-to-b from-slate-950 to-slate-900/50"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <motion.div {...fadeUp} className="lg:col-span-2">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
              style={{ fontFamily: "var(--font-mono), ui-monospace" }}
            >
              We Reject More Applicants Than We Accept.
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Rejection Protects Your Budget, Not Just Our Time.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              We take on four new accounts per quarter. Not because of
              capacity theater — because an account we can&apos;t move the
              needle on wastes your budget and our team&apos;s time. This
              filters for accounts we can actually scale.
            </p>

            <div className="mt-8 space-y-3">
              {QUALIFICATION_CHECKLIST.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUpDelay(0.15)} className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-[0_0_60px_-15px_rgba(34,211,238,0.2)] sm:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cyan-400" />
                  <span
                    className="text-xs uppercase tracking-wider text-slate-500"
                    style={{ fontFamily: "var(--font-mono), ui-monospace" }}
                  >
                    15-minute application — not a sales call
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-50">
                  Apply Now
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  We&apos;ll review your current acquisition data, current
                  spend, and growth targets. Most decisions land in 48
                  hours, all within the same week — either a proposed
                  engine, or a straight &quot;not a fit&quot; with the reason
                  why.
                </p>

                <div className="mt-8 space-y-4">
                  <FormField label="Company / brand name" placeholder="Acme Industries" />
                  <FormField label="Monthly ad spend" placeholder="$25,000 – $75,000" />
                  <FormField label="Work email" placeholder="you@company.com" type="email" />
                </div>

                <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-5px_rgba(99,102,241,0.6)] transition hover:shadow-[0_0_40px_-5px_rgba(99,102,241,0.8)]">
                  Apply Now
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-4 text-center text-xs text-slate-600">
                  No spam, no SDR, no auto-dial. A founding account lead
                  reads every application — most get a &quot;no&quot; within
                  48 hours.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({ label, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 outline-none transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
      />
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* FOOTER                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-600 sm:flex-row lg:px-8">
        <span>© {new Date().getFullYear()} 71Media. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#model" className="transition hover:text-slate-400">
            The Model
          </a>
          <a href="#proof" className="transition hover:text-slate-400">
            Proof
          </a>
          <a href="#apply" className="transition hover:text-slate-400">
            Apply
          </a>
        </div>
      </div>
    </footer>
  );
}
