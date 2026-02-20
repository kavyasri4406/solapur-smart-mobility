"use client";

import React from "react";
import GlassCard from "@/components/GlassCard";
import { TrendingUp, MapPin, Lightbulb, Activity, Zap, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const hourlyData = [
    { h: "6AM", v: 28 }, { h: "7AM", v: 54 }, { h: "8AM", v: 88 },
    { h: "9AM", v: 95 }, { h: "10AM", v: 72 }, { h: "11AM", v: 60 },
    { h: "12PM", v: 65 }, { h: "1PM", v: 58 }, { h: "2PM", v: 50 },
    { h: "3PM", v: 56 }, { h: "4PM", v: 70 }, { h: "5PM", v: 92 },
    { h: "6PM", v: 98 }, { h: "7PM", v: 85 }, { h: "8PM", v: 60 },
    { h: "9PM", v: 38 }, { h: "10PM", v: 20 },
];

const insights = [
    { emoji: "🗓️", title: "Market Day Surge", tag: "Critical", desc: "Wed & Sat: +35% near Market Yard & Navi Peth. Deploy extra officers 07:00–11:00.", color: "#f59e0b" },
    { emoji: "🏫", title: "School Hours Peak", tag: "Recurring", desc: "Mon–Fri 07:30–08:30 near DAV School. Neural signal priority boost active.", color: "#3b82f6" },
];

export default function AnalyticsPage() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4">
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-emerald-500/50" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-500">Neural Data Intel</span>
                    </div>
                    <h1 className="text-7xl font-black tracking-tighter leading-[0.85] italic text-[var(--text-primary)]">
                        FLOW<br />
                        <span className="text-[var(--text-secondary)] opacity-40 not-italic">ANALYTICS.</span>
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="glass px-8 py-5 rounded-[40px] flex items-center gap-8 border-[var(--glass-border)]">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50">Node Sync</span>
                            <div className="stat-num text-emerald-500 !text-3xl leading-none">94.2%</div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: "Avg Daily Volume", val: "128k", icon: Activity, color: "var(--blue)" },
                    { label: "Peak Congestion", val: "94%", icon: TrendingUp, color: "var(--rose)" },
                    { label: "Neural Efficiency", val: "88%", icon: Zap, color: "var(--amber)" },
                    { label: "Reporting Nodes", val: "156", icon: MapPin, color: "var(--green)" },
                ].map((k, i) => (
                    <GlassCard key={k.label} delay={i * 0.1}>
                        <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--glass-border)] flex items-center justify-center mb-8" style={{ background: `var(${k.color.replace('var(', '').replace(')', '')})15` }}>
                            <k.icon className="w-6 h-6" style={{ color: `var(${k.color.replace('var(', '').replace(')', '')})` }} />
                        </div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-2">{k.label}</p>
                        <div className="stat-num text-[var(--text-primary)] leading-none">{k.val}</div>
                    </GlassCard>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <GlassCard className="lg:col-span-8 !p-0 overflow-hidden relative" hover={false}>
                    <div className="absolute top-0 left-0 p-10 z-20 pointer-events-none">
                        <h3 className="text-2xl font-black tracking-tighter italic text-[var(--text-primary)]">Hourly Density Wave</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mt-2">Historical Neural Match</p>
                    </div>
                    <div className="aspect-[21/10] bg-black/5 dark:bg-black/40 p-12 pt-32 relative">
                        <div className="absolute inset-0 cyber-grid opacity-10" />
                        <div className="flex items-end gap-2 h-full">
                            {hourlyData.map((d, i) => (
                                <div key={d.h} className="group relative flex-1 flex flex-col justify-end">
                                    <motion.div initial={{ height: 0 }} animate={{ height: `${d.v}%` }} transition={{ delay: i * 0.05, duration: 1 }} className={`w-full rounded-t-lg ${d.v > 85 ? 'bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]' : 'bg-indigo-600 shadow-[0_0_10px_rgba(99,102,241,0.2)]'}`} />
                                    <span className="text-[8px] font-black text-[var(--text-secondary)] opacity-50 uppercase mt-4 text-center group-hover:opacity-100 transition-colors">{d.h}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </GlassCard>

                <div className="lg:col-span-4 space-y-8">
                    <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-3 text-[var(--text-primary)]">
                        <Lightbulb className="w-4 h-4 text-amber-500" /> Neural Insights
                    </h3>
                    {insights.map((ins, i) => (
                        <GlassCard key={i} delay={i * 0.1} className="group hover:-translate-y-2 cursor-pointer border-[var(--glass-border)]">
                            <div className="flex gap-6">
                                <span className="text-4xl">{ins.emoji}</span>
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h4 className="text-lg font-black text-[var(--text-primary)] italic tracking-tighter">{ins.title}</h4>
                                        <div className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 border border-[var(--glass-border)] mx-2">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-60">{ins.tag}</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-[var(--text-secondary)] opacity-70 leading-relaxed">{ins.desc}</p>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all">
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Implement Loop</span>
                                <ChevronRight className="w-4 h-4 text-indigo-400" />
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
