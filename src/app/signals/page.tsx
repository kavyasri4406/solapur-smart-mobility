"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import { Cpu, Zap, Settings2, Activity, Clock, TrafficCone, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const initialJunctions = [
    { id: 1, name: "Central Bus Stand", status: "Green", time: 42, density: 88 },
    { id: 2, name: "Saat Rasta Circle", status: "Red", time: 18, density: 42 },
    { id: 3, name: "Railway Station Rd", status: "Yellow", time: 5, density: 65 },
    { id: 4, name: "Market Yard Gate", status: "Green", time: 58, density: 31 },
    { id: 5, name: "Navi Peth", status: "Red", time: 12, density: 92 },
];

export default function SignalsPage() {
    const [junctions, setJunctions] = useState(initialJunctions);

    useEffect(() => {
        const interval = setInterval(() => {
            setJunctions(prev => prev.map(j => ({
                ...j,
                density: Math.max(10, Math.min(95, j.density + (Math.random() * 8 - 4))),
                time: j.time > 0 ? j.time - 1 : 60
            })));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4">
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-indigo-500/50" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-400">Neural Traffic Control</span>
                    </div>
                    <h1 className="text-7xl font-black tracking-tighter leading-[0.85] italic text-[var(--text-primary)]">
                        SIGNAL<br />
                        <span className="text-[var(--text-secondary)] opacity-50 not-italic">MATRIX.</span>
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="glass px-8 py-5 rounded-[32px] border-[var(--glass-border)] flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50">Global Sync</span>
                            <span className="text-sm font-bold text-emerald-500">98.2% Active</span>
                        </div>
                        <div className="h-8 w-px bg-black/10 dark:bg-white/10" />
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">AI Optimize</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {junctions.map((j, i) => (
                    <GlassCard key={j.id} delay={i * 0.1} className="group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8">
                            <TrafficCone className="w-5 h-5 text-[var(--text-secondary)] opacity-30 transition-colors group-hover:text-indigo-400 group-hover:opacity-100" />
                        </div>
                        <div className="mb-8">
                            <p className="text-[11px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-2">Sector 0{j.id}</p>
                            <h3 className="text-2xl font-black text-[var(--text-primary)]">{j.name}</h3>
                        </div>
                        <div className="flex items-center gap-10 mb-10">
                            <div className="flex flex-col gap-3 p-3 bg-black/5 dark:bg-black/40 rounded-3xl border border-[var(--glass-border)]">
                                {["Red", "Yellow", "Green"].map((color) => (
                                    <div
                                        key={color}
                                        className={`w-10 h-10 rounded-2xl transition-all duration-700 relative ${j.status === color ? 'bg-opacity-100' : 'bg-black/5 dark:bg-white/5 opacity-20'}`}
                                        style={{
                                            background: j.status === color ? (color === "Red" ? "#f43f5e" : color === "Yellow" ? "#f59e0b" : "#10b981") : "",
                                            boxShadow: j.status === color ? `0 0 30px ${color === "Red" ? '#f43f5e' : color === "Yellow" ? '#f59e0b' : '#10b981'}40` : "none"
                                        }}
                                    >
                                        {j.status === color && (
                                            <motion.div layoutId={`active-light-${j.id}`} className="absolute inset-0 rounded-2xl border-4 border-white/20" />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="flex-1">
                                <div className="stat-num text-[var(--text-primary)] mb-2 flex items-baseline gap-2">
                                    {j.time} <span className="text-lg opacity-40">sec</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-3.5 h-3.5 text-[var(--text-secondary)] opacity-50" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-60">Next Phase</span>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50">Grid Density</span>
                                <span className={`text-xs font-black ${j.density > 80 ? 'text-rose-400' : 'text-[var(--text-primary)]'}`}>{Math.round(j.density)}%</span>
                            </div>
                            <div className="h-2 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                                <motion.div animate={{ width: `${j.density}%` }} className={`h-full rounded-full ${j.density > 80 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'}`} />
                            </div>
                        </div>
                        <div className="mt-8 pt-8 border-t border-black/5 dark:border-white/5 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-all">
                            <span className="text-[10px] font-bold text-[var(--text-secondary)] tracking-widest uppercase">Manual Override</span>
                            <ChevronRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-indigo-400 transition-colors" />
                        </div>
                    </GlassCard>
                ))}
                <GlassCard className="lg:col-span-3 bg-indigo-600/10 border-indigo-500/20 mt-8 overflow-hidden relative">
                    <div className="absolute inset-0 cyber-grid opacity-10" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-2xl shrink-0">
                                <Settings2 className="w-8 h-8 text-white animate-spin-slow" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-[var(--text-primary)] italic">Corridor Sync v4.1 Active</h3>
                                <p className="text-[var(--text-secondary)] opacity-70 text-sm mt-1">Smart timing adjustments being pushed to all nodes based on real-time density spikes.</p>
                            </div>
                        </div>
                        <button className="px-8 py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20">
                            View Logic Tree
                        </button>
                    </div>
                </GlassCard>
            </div>
        </motion.div>
    );
}
