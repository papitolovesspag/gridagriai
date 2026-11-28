"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    subtitle: "Single Mini-Grid Pilot",
    monthly: 290,
    annual: 232,
    unit: "/month",
    description:
      "Ideal for community mini-grid pilots and agricultural cooperatives starting demand-side coordination.",
    features: [
      "1 Mini-Grid Site (up to 25 farm & clinic nodes)",
      "48-hour solar, weather & crop-load forecasting",
      "Rural clinic critical-load priority protection",
      "Automated irrigation & cold-storage scheduling",
      "Open-protocol edge telemetry gateway",
    ],
    cta: "Start Pilot",
    highlighted: false,
  },
  {
    name: "Operator",
    subtitle: "Multi-Site Orchestration",
    monthly: 890,
    annual: 712,
    unit: "/month",
    description:
      "Full AI dispatch, demand-response marketplace, and digital twin planning for commercial mini-grid operators.",
    features: [
      "Up to 10 Mini-Grids (unlimited edge sensors)",
      "Real-time solar, BESS & biogas co-optimization",
      "Demand-response marketplace & farm flex payouts",
      "Interactive Local Energy Digital Twin planner",
      "Shared diesel-savings analytics & billing",
      "24/7 operator telemetry alerts",
    ],
    cta: "Deploy Operator",
    highlighted: true,
  },
  {
    name: "Enterprise / Utility",
    subtitle: "Regional Cluster Scale",
    monthly: null,
    annual: null,
    unit: "Custom",
    description:
      "Tailored deployment for national utilities, rural electrification agencies, and large agro-industrial clusters.",
    features: [
      "Unlimited regional mini-grids & feeder clusters",
      "Custom SCADA / DERMS & utility ERP integration",
      "Multi-sector SLA for rural healthcare networks",
      "Dedicated shared-savings & carbon-credit reporting",
      "On-premise or sovereign cloud deployment options",
      "Dedicated grid-integration engineering support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="relative py-24 lg:py-32 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono-tech font-medium text-amber-600 dark:text-amber-400">
            TRANSPARENT PRICING
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Aligned With Every{" "}
            <span className="text-emerald-500">Litre of Diesel Saved</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Predictable platform tiers paired with optional shared-savings
            contracts and flexibility marketplace settlement.
          </p>

          {/* Billing Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${
                !annual
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              onClick={() => setAnnual((prev) => !prev)}
              aria-label="Toggle annual billing"
              className="relative inline-flex h-7 w-13 items-center rounded-full bg-slate-200 dark:bg-slate-800 p-1 transition-colors cursor-pointer"
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-emerald-500 transition-transform ${
                  annual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium flex items-center gap-1.5 ${
                annual
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Annual
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                SAVE 20%
              </span>
            </span>
          </div>
        </div>

        {/* 3 Tiers Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {TIERS.map((tier, idx) => {
            const price = annual ? tier.annual : tier.monthly;
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col rounded-3xl p-7 sm:p-8 border transition-all ${
                  tier.highlighted
                    ? "border-emerald-500 bg-white dark:bg-[#0d1726] shadow-2xl shadow-emerald-500/15 lg:-translate-y-2"
                    : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0c1320]/90"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-mono-tech font-bold text-slate-950 shadow-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {tier.subtitle}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                  {price !== null ? (
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                        ${price}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {tier.unit}
                      </span>
                    </div>
                  ) : (
                    <div className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                      Custom
                    </div>
                  )}
                </div>

                <ul className="mt-6 space-y-3.5 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span className="text-slate-700 dark:text-slate-300">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                    tier.highlighted
                      ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                      : "border border-slate-300 dark:border-slate-700 hover:border-emerald-500/50 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900/60"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Monetization Model Strip */}
        <div className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1320] p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div>
            <div className="font-mono-tech text-xs font-semibold text-emerald-500">
              01 // PLATFORM FEES
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Predictable SaaS licensing for mini-grid operators, energy
              developers, and rural utilities.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-xs font-semibold text-amber-500">
              02 // SHARED SAVINGS
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Performance-linked share of verified diesel reduction and avoided
              renewable curtailment.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-xs font-semibold text-cyan-500">
              03 // FLEXIBILITY MARKETPLACE
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Transaction layer connecting flexible farm loads with grid
              balancing incentives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
