"use client";

import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";

export function AboutUsSection() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080d16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono-tech font-medium text-emerald-600 dark:text-emerald-400">
            ABOUT GRIDAGRI
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Powering Productive Rural{" "}
            <span className="text-emerald-500">Economies &amp; Care</span>
          </h2>
        </div>

        {/* Mission Statement & Objective */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1320] p-7 sm:p-9 space-y-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Our Mission Statement
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              GridAgri builds the AI coordination layer for distributed energy
              resources and agricultural demand flexibility. We forecast
              farm-level energy needs—from irrigation pumping and cold storage
              to post-harvest processing—and orchestrate solar, biogas, and
              battery storage in real time.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Our overall objective is to eliminate renewable curtailment and
              expensive diesel backup across rural mini-grids while lowering
              energy costs for farmers and guaranteeing uninterrupted, clean
              power for rural health clinics.
            </p>
          </motion.div>

          {/* Single Founder & CEO Card (Placeholder ready for user bio & image) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1320] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  <Target className="h-4 w-4" />
                  Leadership
                </div>
                <span className="rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  FOUNDER &amp; CEO
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                {/* Founder Portrait */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-500/40 bg-slate-100 dark:bg-slate-900 shadow-lg shadow-emerald-500/10">
                  <img
                    src="/images/founder-gloria.jpg"
                    alt="Gloria — Founder & CEO of GridAgri"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Gloria
                  </h3>
                  <p className="font-mono-tech text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">
                    Founder &amp; Chief Executive Officer • GridAgri
                  </p>
                </div>
              </div>

              {/* Founder Biography */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Gloria is the founder and CEO of GridAgri, leading the
                  company&apos;s mission to turn intermittent rural mini-grids
                  into intelligent, self-balancing energy networks. With a
                  background in applied AI systems and sustainable
                  infrastructure, she founded GridAgri after seeing how
                  agricultural communities and rural clinics face high diesel
                  costs alongside wasted renewable capacity—building a unified
                  coordination layer that pairs farm demand flexibility with
                  resilient clean power.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
