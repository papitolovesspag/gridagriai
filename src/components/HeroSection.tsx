"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  HeartPulse,
  Sprout,
  Sun,
  Zap,
} from "lucide-react";

const TELEMETRY_FRAMES = [
  {
    solarKw: 142.4,
    biogasKw: 38.0,
    flexShiftedKw: 54.2,
    dieselPct: 0,
    clinicUptime: "99.98%",
    status: "OPTIMAL_DISPATCH",
  },
  {
    solarKw: 138.9,
    biogasKw: 41.5,
    flexShiftedKw: 58.6,
    dieselPct: 0,
    clinicUptime: "99.98%",
    status: "IRRIGATION_FLEX_ACTIVE",
  },
  {
    solarKw: 146.1,
    biogasKw: 35.2,
    flexShiftedKw: 49.8,
    dieselPct: 0,
    clinicUptime: "99.99%",
    status: "COLD_CHAIN_PRECOOL",
  },
];

export function HeroSection() {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % TELEMETRY_FRAMES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const frame = TELEMETRY_FRAMES[frameIdx];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden telemetry-grid-bg"
    >
      {/* Ambient radial gradients */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-1/6 h-80 w-80 rounded-full bg-cyan-500/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono-tech font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              AI COORDINATION LAYER • DER + AGRI FLEXIBILITY
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Intelligent Dispatch for{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 bg-clip-text text-transparent">
                Rural Grids, Farms &amp; Clinics
              </span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              GridAgri forecasts agricultural energy demand, orchestrates solar,
              biogas, and battery storage in real time, and turns irrigation
              pumps and cold storage into paid grid flexibility—cutting diesel
              backup while protecting critical rural healthcare loads.
            </p>

            {/* Sector Badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Sun, label: "Distributed Energy", color: "text-amber-500" },
                { icon: Sprout, label: "Agri Demand Flex", color: "text-emerald-500" },
                { icon: HeartPulse, label: "Rural Clinic Uptime", color: "text-cyan-500" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  <badge.icon className={`h-3.5 w-3.5 ${badge.color}`} />
                  {badge.label}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-1">
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all"
              >
                Explore Live Digital Twin
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-emerald-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-all"
              >
                Partner With GridAgri
              </a>
            </div>

            {/* Key Impact Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
              <div>
                <div className="font-mono-tech text-xl sm:text-2xl font-bold text-emerald-500">
                  -74%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Diesel Backup Use
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-xl sm:text-2xl font-bold text-cyan-500">
                  +38%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Renewable Utilization
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-xl sm:text-2xl font-bold text-amber-500">
                  99.98%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Clinic Power Reliability
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Live Telemetry HUD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0c1320]/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl shadow-emerald-500/10">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-emerald-500" />
                  <span className="font-mono-tech text-xs font-semibold tracking-wider text-slate-700 dark:text-slate-200">
                    ORCHESTRATOR_NODE_04
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <Activity className="h-3 w-3 animate-pulse" />
                  {frame.status}
                </span>
              </div>

              {/* Animated Grid Metrics */}
              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Solar + Biogas</span>
                    <Zap className="h-3.5 w-3.5 text-amber-500" />
                  </div>
                  <div className="mt-1.5 font-mono-tech text-2xl font-bold text-slate-900 dark:text-white">
                    {(frame.solarKw + frame.biogasKw).toFixed(1)}{" "}
                    <span className="text-xs font-normal text-slate-500">kW</span>
                  </div>
                  <div className="mt-1 text-[11px] font-mono-tech text-emerald-500">
                    100% Clean Dispatch
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Agri Flex Shifted</span>
                    <Sprout className="h-3.5 w-3.5 text-emerald-500" />
                  </div>
                  <div className="mt-1.5 font-mono-tech text-2xl font-bold text-slate-900 dark:text-white">
                    {frame.flexShiftedKw.toFixed(1)}{" "}
                    <span className="text-xs font-normal text-slate-500">kW</span>
                  </div>
                  <div className="mt-1 text-[11px] font-mono-tech text-cyan-500">
                    Irrigation + Cold Chain
                  </div>
                </div>
              </div>

              {/* Animated Load Balancing Bars */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tech text-slate-500 dark:text-slate-400">
                    PRIORITY_LOAD: RURAL CLINIC
                  </span>
                  <span className="font-mono-tech font-semibold text-cyan-500">
                    {frame.clinicUptime} LOCKED
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                    initial={{ width: "88%" }}
                    animate={{ width: ["92%", "98%", "95%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-mono-tech text-slate-500 dark:text-slate-400">
                    DIESEL GENERATOR STANDBY
                  </span>
                  <span className="font-mono-tech font-semibold text-emerald-500">
                    {frame.dieselPct}% ACTIVE
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full w-[4%] rounded-full bg-amber-500/60" />
                </div>
              </div>

              {/* Cloud-neutral edge-to-cloud footer */}
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                <span>EDGE TELEMETRY • OPEN SCADA</span>
                <span className="text-emerald-500">LATENCY 42ms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
