"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import {
  Car, TrendingUp, Activity, Clock, MapPin,
  ChevronRight, Zap, AlertCircle, ArrowUpRight,
  TrendingDown, Waves, TrafficCone, SquareParking, ShieldAlert
} from "lucide-react";
import { motion, useMotionValue, useSpring, animate, AnimatePresence } from "framer-motion";

/* ── Ticker & Data ────────────────────────────────────────── */
const ticker = [
  "SYSTEM NOMINAL — SMC NEXUS AI ACTIVE",
  "GRID EQUILIBRIUM ACHIEVED",
  "CONGESTION DETECTED — STATION RD [SECTOR 4]",
  "PARKING MESH OPTIMIZED — +24 SLOTS",
  "AUTONOMOUS ENFORCEMENT SYNCED",
];

const zones = [
  { name: "Transit Hub", density: 88, status: "Critical" },
  { name: "Market Sq", density: 72, status: "Normal" },
  { name: "7-Rasta", density: 92, status: "Critical" },
  { name: "Navi Peth", density: 31, status: "Low" },
];

/* ── Animated Counter ─────────────────────────────────────── */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 45, damping: 15 });
  useEffect(() => { animate(mv, target, { duration: 2.5 }); }, [target, mv]);
  useEffect(() => { spring.on("change", (v) => setVal(Math.floor(v))); }, [spring]);
  return <>{val.toLocaleString()}{suffix}</>;
}

export default function Dashboard() {
  const [grid, setGrid] = useState<number[]>([]);

  useEffect(() => {
    setGrid(Array.from({ length: 156 }, () => Math.random() * 100));
    const interval = setInterval(() => {
      setGrid(prev => prev.map(v => Math.max(0, Math.min(100, v + (Math.random() * 14 - 7)))));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-24"
    >
      {/* Hero Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-indigo-500/50" />
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-400">Tactical Control Layer</span>
          </motion.div>
          <h1 className="text-7xl font-black tracking-tighter leading-[0.85] italic text-[var(--text-primary)]">
            URBAN<br />
            <span className="text-[var(--text-secondary)] opacity-40 not-italic">COMMAND.</span>
          </h1>
          <p className="mt-8 text-xl text-[var(--text-secondary)] font-medium leading-relaxed">
            Real-time neural sync with Solapur's mobility infrastructure.
            <span className="text-[var(--text-primary)]"> AI-optimized flow active.</span>
          </p>
        </div>

        <div className="w-full lg:w-[450px]">
          <div className="glass p-8 rounded-[40px] border-[var(--glass-border)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <Zap className="w-6 h-6 text-indigo-500 animate-pulse" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-6">Neural Ticker</p>
            <div className="h-20 overflow-hidden relative">
              <motion.div
                animate={{ y: [0, -160] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="space-y-4"
              >
                {ticker.concat(ticker).map((t, i) => (
                  <p key={i} className="text-xs font-black uppercase tracking-wider text-[var(--text-secondary)] border-l-2 border-indigo-500/30 pl-4">
                    {t}
                  </p>
                ))}
              </motion.div>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[var(--bg)] opacity-40" />
            </div>
          </div>
        </div>
      </header>

      {/* KPI Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {[
          { label: "Transit Capacity", val: 124, icon: TrafficCone, color: "var(--amber)", trend: "+4%" },
          { label: "Grid Saturation", val: 92, icon: Waves, color: "var(--green)", trend: "Normal", suffix: "%" },
          { label: "Active Nodes", val: 842, icon: SquareParking, color: "var(--blue)", trend: "Live" },
          { label: "Safety Index", val: 98, icon: ShieldAlert, color: "var(--rose)", trend: "Stable", suffix: "%" },
        ].map((k, i) => (
          <GlassCard key={k.label} delay={i * 0.1} className="group cursor-pointer">
            <div className="flex justify-between items-start mb-8">
              <div className="w-14 h-14 rounded-3xl bg-black/5 dark:bg-white/[0.03] border border-[var(--glass-border)] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6" style={{ background: `var(${k.color.replace('var(', '').replace(')', '')})15` }}>
                <k.icon className="w-7 h-7" style={{ color: `var(${k.color.replace('var(', '').replace(')', '')})` }} />
              </div>
              <div className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--glass-border)]">
                <span className="text-[9px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-60">{k.trend}</span>
              </div>
            </div>
            <p className="text-[11px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-2">{k.label}</p>
            <div className="stat-num text-[var(--text-primary)]">
              <Counter target={k.val} suffix={k.suffix} />
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Primary Neural View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <GlassCard className="lg:col-span-8 !p-0 overflow-hidden relative" hover={false}>
          <div className="absolute top-0 left-0 p-10 z-20 pointer-events-none">
            <h3 className="text-2xl font-black italic tracking-tighter text-[var(--text-primary)]">Flow Equilibrium</h3>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mt-2">Spatial Neural Mesh</p>
          </div>

          <div className="aspect-[21/10] bg-black/5 dark:bg-black/40 relative group">
            <div className="absolute inset-0 cyber-grid opacity-10" />
            <div className="scan-line" />

            <div className="grid grid-cols-24 grid-rows-8 gap-1 h-full p-8 md:p-12">
              {grid.map((v, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ duration: 3 + (i % 6), repeat: Infinity }}
                  className="rounded-[2px]"
                  style={{
                    background: v > 85 ? 'var(--crimson)' : v > 60 ? 'var(--cyber-amber)' : 'var(--neon-indigo)',
                    transform: `scale(${0.5 + (v / 200)})`,
                    filter: `blur(${v > 90 ? '4px' : '0px'})`
                  }}
                />
              ))}
            </div>

            {/* Hotspots */}
            <div className="absolute bottom-10 right-10 flex gap-6 z-20">
              <div className="glass !bg-white/80 dark:!bg-black/60 px-6 py-3 rounded-2xl border-[var(--glass-border)] flex items-center gap-4">
                <Activity className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Optimization Loop Active</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-4 flex flex-col gap-8">
          <GlassCard className="flex-1 bg-indigo-600/5 border-indigo-500/10">
            <h3 className="text-sm font-black uppercase tracking-widest mb-8 flex items-center gap-3 text-[var(--text-primary)]">
              <Zap className="w-4 h-4 text-indigo-400" /> Incident Stream
            </h3>
            <div className="space-y-4">
              {zones.map((z, i) => (
                <div key={i} className="p-5 rounded-3xl bg-black/5 dark:bg-white/[0.02] border border-[var(--glass-border)] flex items-center justify-between group hover:bg-black/10 dark:hover:bg-white/[0.05] transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${z.status === 'Critical' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-indigo-500'}`} />
                    <p className="text-sm font-bold text-[var(--text-primary)]">{z.name}</p>
                  </div>
                  <span className={`text-[10px] font-black ${z.status === 'Critical' ? 'text-rose-500' : 'text-[var(--text-secondary)] opacity-50'}`}>{z.density}%</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 rounded-2xl bg-indigo-600 dark:bg-white/5 border border-indigo-500/20 dark:border-white/5 text-[10px] font-black uppercase tracking-widest text-white dark:text-slate-400 hover:bg-indigo-700 dark:hover:bg-indigo-600 hover:text-white transition-all shadow-xl shadow-indigo-500/20">
              Neural Interface Link
            </button>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}
