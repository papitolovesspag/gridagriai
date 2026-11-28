"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BatteryCharging,
  CloudRain,
  Cpu,
  Droplets,
  Factory,
  Flame,
  HeartPulse,
  Play,
  Pause,
  Snowflake,
  Sun,
  TrendingUp,
  Zap,
} from "lucide-react";

type ScenarioId = "solar-peak" | "cloud-drop" | "harvest-surge";

interface Scenario {
  id: ScenarioId;
  label: string;
  tag: string;
  summary: string;
  aiAction: string;
  sources: {
    solar: { kw: number; status: string; active: boolean };
    biogas: { kw: number; status: string; active: boolean };
    battery: { kw: number; mode: string; active: boolean };
    diesel: { kw: number; status: string; active: boolean };
  };
  loads: {
    clinic: { kw: number; status: string; priority: boolean };
    coldStorage: { kw: number; status: string; flex: boolean };
    irrigation: { kw: number; status: string; flex: boolean };
    processing: { kw: number; status: string; flex: boolean };
  };
  kpis: {
    renewablePct: string;
    dieselSaved: string;
    clinicUptime: string;
    flexEarned: string;
  };
}

const SCENARIOS: Scenario[] = [
  {
    id: "solar-peak",
    label: "Midday Solar Peak",
    tag: "SURPLUS_ABSORPTION",
    summary:
      "High solar irradiance creates excess clean generation. GridAgri pre-cools agricultural cold rooms and ramps up irrigation pumps to absorb surplus power instead of curtailing it.",
    aiAction:
      "AI shifts 48 kW of irrigation & pre-cooling into solar peak; charges BESS to 94%.",
    sources: {
      solar: { kw: 165, status: "Peak Irradiance", active: true },
      biogas: { kw: 22, status: "Baseload", active: true },
      battery: { kw: -34, mode: "Charging (94% SoC)", active: true },
      diesel: { kw: 0, status: "Offline (Standby)", active: false },
    },
    loads: {
      clinic: { kw: 24, status: "100% Clean Supply", priority: true },
      coldStorage: { kw: 46, status: "Pre-Cooling (-4°C)", flex: true },
      irrigation: { kw: 58, status: "Full Pump Schedule", flex: true },
      processing: { kw: 25, status: "Normal Run", flex: false },
    },
    kpis: {
      renewablePct: "100%",
      dieselSaved: "42 L/hr",
      clinicUptime: "100.0%",
      flexEarned: "$38.40/day",
    },
  },
  {
    id: "cloud-drop",
    label: "Cloud Drop + Clinic Priority",
    tag: "CRITICAL_LOAD_SHIELD",
    summary:
      "Sudden cloud cover drops solar output by 65%. Instead of firing up diesel, GridAgri pauses deferrable irrigation pumps, coasts cold storage on thermal inertia, and locks Rural Clinic power.",
    aiAction:
      "AI curtails 44 kW irrigation for 35 min; discharges BESS + Biogas to shield Clinic.",
    sources: {
      solar: { kw: 52, status: "Cloud Cover (-68%)", active: true },
      biogas: { kw: 45, status: "Ramped Up", active: true },
      battery: { kw: 38, mode: "Discharging (78% SoC)", active: true },
      diesel: { kw: 0, status: "Avoided ($0 Fuel)", active: false },
    },
    loads: {
      clinic: { kw: 26, status: "Priority Locked", priority: true },
      coldStorage: { kw: 18, status: "Thermal Coasting", flex: true },
      irrigation: { kw: 8, status: "Paused (DR Credit)", flex: true },
      processing: { kw: 20, status: "Throttled 20%", flex: true },
    },
    kpis: {
      renewablePct: "100%",
      dieselSaved: "56 L/hr",
      clinicUptime: "100.0%",
      flexEarned: "$64.20/day",
    },
  },
  {
    id: "harvest-surge",
    label: "Harvest Processing Surge",
    tag: "MULTI_SECTOR_BALANCING",
    summary:
      "Evening harvest milling spikes demand. GridAgri coordinates biogas digesters, battery reserve, and staggered cold-chain cycles—paying participating farms demand-response credits.",
    aiAction:
      "AI staggers cold-room compressors + dispatches Biogas & BESS to meet mill peak.",
    sources: {
      solar: { kw: 28, status: "Late Afternoon", active: true },
      biogas: { kw: 58, status: "Full Digester Output", active: true },
      battery: { kw: 48, mode: "Peak Shaving (61% SoC)", active: true },
      diesel: { kw: 0, status: "Standby (0% Used)", active: false },
    },
    loads: {
      clinic: { kw: 25, status: "Protected Bus", priority: true },
      coldStorage: { kw: 22, status: "Staggered Cycle", flex: true },
      irrigation: { kw: 12, status: "Deferred to Night", flex: true },
      processing: { kw: 75, status: "Grain & Oil Mill Peak", flex: false },
    },
    kpis: {
      renewablePct: "98.4%",
      dieselSaved: "61 L/hr",
      clinicUptime: "99.99%",
      flexEarned: "$79.50/day",
    },
  },
];

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Multi-Modal Forecasting",
    desc: "Ingests satellite weather, crop phenology, soil moisture, cold-room thermal curves, and clinic load profiles to predict supply & demand 48 hours ahead.",
    accent: "text-cyan-500 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    step: "02",
    title: "Real-Time AI Dispatch",
    desc: "Sub-second optimization balances solar PV, biogas digesters, and battery storage while treating rural health clinics as non-interruptible priority loads.",
    accent: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
  },
  {
    step: "03",
    title: "Demand-Response Marketplace",
    desc: "Farms and agro-processors automatically earn lower tariffs or direct flexibility payouts when irrigation or cooling shifts to match clean generation.",
    accent: "text-amber-500 border-amber-500/30 bg-amber-500/10",
  },
  {
    step: "04",
    title: "Local Energy Digital Twin",
    desc: "Operators and rural communities simulate new pumps, cold storage, or solar expansions before investing—de-risking mini-grid growth.",
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
];

function EnergyFlowLine({ active, color }: { active: boolean; color: string }) {
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
      {active && (
        <motion.div
          className={`absolute inset-y-0 w-1/2 rounded-full ${color}`}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

export function HowItWorksSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const scenario = SCENARIOS[selectedIdx];

  return (
    <section
      id="how-it-works"
      className="relative py-24 lg:py-32 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080d16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono-tech font-medium text-cyan-600 dark:text-cyan-400">
            INTERACTIVE DIGITAL TWIN
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            How GridAgri Orchestrates{" "}
            <span className="text-emerald-500">Every Kilowatt</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Test real-world rural grid events below. Watch how our AI
            coordination layer balances generation, shifts flexible farm loads,
            and guarantees uninterrupted clinic power.
          </p>
        </div>

        {/* Scenario Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {SCENARIOS.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setAutoPlay(false);
                }}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20"
                    : "bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? "Pause scenario auto-cycle" : "Play scenario auto-cycle"}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3.5 py-2.5 text-xs font-mono-tech text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 cursor-pointer"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-cyan-500" />
                AUTO
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-500" />
                PAUSED
              </>
            )}
          </button>
        </div>

        {/* Live Interactive Digital Twin Board */}
        <div className="mt-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1320] p-5 sm:p-8 shadow-2xl">
          {/* Scenario Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    SCENARIO // {scenario.tag}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  {scenario.summary}
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 font-mono-tech text-xs text-cyan-700 dark:text-cyan-300">
                <span className="font-bold">AI DECISION:</span> {scenario.aiAction}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 3-Column Topology */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Generation & Storage Sources */}
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Generation &amp; Storage
              </div>

              {[
                {
                  name: "Solar PV Array",
                  icon: scenario.id === "cloud-drop" ? CloudRain : Sun,
                  kw: `${scenario.sources.solar.kw} kW`,
                  sub: scenario.sources.solar.status,
                  active: scenario.sources.solar.active,
                  color: "text-amber-500",
                  bar: "bg-gradient-to-r from-amber-500 to-emerald-400",
                },
                {
                  name: "Biogas Digester",
                  icon: Flame,
                  kw: `${scenario.sources.biogas.kw} kW`,
                  sub: scenario.sources.biogas.status,
                  active: scenario.sources.biogas.active,
                  color: "text-emerald-500",
                  bar: "bg-gradient-to-r from-emerald-500 to-cyan-400",
                },
                {
                  name: "BESS Storage",
                  icon: BatteryCharging,
                  kw: `${scenario.sources.battery.kw > 0 ? "+" : ""}${scenario.sources.battery.kw} kW`,
                  sub: scenario.sources.battery.mode,
                  active: scenario.sources.battery.active,
                  color: "text-cyan-500",
                  bar: "bg-gradient-to-r from-cyan-500 to-emerald-400",
                },
                {
                  name: "Diesel Backup",
                  icon: Zap,
                  kw: `${scenario.sources.diesel.kw} kW`,
                  sub: scenario.sources.diesel.status,
                  active: scenario.sources.diesel.active,
                  color: "text-slate-400",
                  bar: "bg-slate-500",
                },
              ].map((src) => (
                <div
                  key={src.name}
                  className={`rounded-xl border p-3.5 transition-all ${
                    src.active
                      ? "border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/70"
                      : "border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <src.icon className={`h-4 w-4 ${src.color}`} />
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {src.name}
                        </div>
                        <div className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                          {src.sub}
                        </div>
                      </div>
                    </div>
                    <div className="font-mono-tech text-sm font-bold text-slate-900 dark:text-white">
                      {src.kw}
                    </div>
                  </div>
                  <div className="mt-2.5">
                    <EnergyFlowLine active={src.active} color={src.bar} />
                  </div>
                </div>
              ))}
            </div>

            {/* Center AI Orchestrator Core */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-4">
              <div className="relative flex items-center justify-center">
                {/* Pulsing outer telemetry rings */}
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.1, 0.35] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-52 w-52 rounded-full border border-emerald-500/40"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute h-44 w-44 rounded-full border border-dashed border-cyan-500/40"
                />

                {/* Core Hub */}
                <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-emerald-500/60 bg-slate-950 text-white shadow-2xl shadow-emerald-500/25 p-4 text-center">
                  <Cpu className="h-7 w-7 text-emerald-400 mb-1.5" />
                  <div className="font-display text-sm font-bold tracking-tight">
                    GridAgri AI
                  </div>
                  <div className="font-mono-tech text-[10px] text-cyan-400">
                    DISPATCH ENGINE
                  </div>
                </div>
              </div>

              {/* Live KPIs inside Center */}
              <div className="mt-7 w-full grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 text-center">
                  <div className="font-mono-tech text-lg font-bold text-emerald-500">
                    {scenario.kpis.renewablePct}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Clean Utilization
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 text-center">
                  <div className="font-mono-tech text-lg font-bold text-amber-500">
                    {scenario.kpis.dieselSaved}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Diesel Avoided
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 text-center">
                  <div className="font-mono-tech text-lg font-bold text-cyan-500">
                    {scenario.kpis.clinicUptime}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Clinic Uptime
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 text-center">
                  <div className="font-mono-tech text-lg font-bold text-emerald-400">
                    {scenario.kpis.flexEarned}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Farm Flex Credits
                  </div>
                </div>
              </div>
            </div>

            {/* Productive & Critical Loads */}
            <div className="lg:col-span-4 space-y-3">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Flexible &amp; Critical Loads
              </div>

              {[
                {
                  name: "Rural Health Clinic",
                  icon: HeartPulse,
                  kw: `${scenario.loads.clinic.kw} kW`,
                  sub: scenario.loads.clinic.status,
                  badge: "PRIORITY",
                  badgeColor: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
                  color: "text-cyan-500",
                  bar: "bg-gradient-to-r from-cyan-500 to-emerald-400",
                },
                {
                  name: "Agri Cold Storage",
                  icon: Snowflake,
                  kw: `${scenario.loads.coldStorage.kw} kW`,
                  sub: scenario.loads.coldStorage.status,
                  badge: "FLEXIBLE",
                  badgeColor:
                    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                  color: "text-emerald-500",
                  bar: "bg-gradient-to-r from-emerald-500 to-cyan-400",
                },
                {
                  name: "Smart Irrigation Pumps",
                  icon: Droplets,
                  kw: `${scenario.loads.irrigation.kw} kW`,
                  sub: scenario.loads.irrigation.status,
                  badge: "FLEXIBLE",
                  badgeColor:
                    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                  color: "text-emerald-500",
                  bar: "bg-gradient-to-r from-emerald-400 to-amber-400",
                },
                {
                  name: "Post-Harvest Mill",
                  icon: Factory,
                  kw: `${scenario.loads.processing.kw} kW`,
                  sub: scenario.loads.processing.status,
                  badge: "PRODUCTIVE",
                  badgeColor: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
                  color: "text-amber-500",
                  bar: "bg-gradient-to-r from-amber-500 to-emerald-400",
                },
              ].map((load) => (
                <div
                  key={load.name}
                  className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <load.icon className={`h-4 w-4 shrink-0 ${load.color}`} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {load.name}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono-tech text-[9px] font-bold ${load.badgeColor}`}
                          >
                            {load.badge}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                          {load.sub}
                        </div>
                      </div>
                    </div>
                    <div className="font-mono-tech text-sm font-bold text-slate-900 dark:text-white shrink-0">
                      {load.kw}
                    </div>
                  </div>
                  <div className="mt-2.5">
                    <EnergyFlowLine active={true} color={load.bar} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Stage Orchestration Pipeline */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PIPELINE_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1320] p-6 hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono-tech text-xs font-bold ${item.accent}`}
                >
                  STAGE {item.step}
                </span>
                <TrendingUp className="h-4 w-4 text-slate-400 group-hover:text-emerald-500 transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
