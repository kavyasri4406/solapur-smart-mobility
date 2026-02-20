"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import {
    ShieldAlert, Camera, Zap, AlertTriangle,
    Radio, Clock, MapPin, Activity
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialViolations = [
    { id: "V-1042", type: "Signal Jump", area: "Central Bus Stand", fine: 1500, time: "2 min", severity: "Critical", img: "📸" },
    { id: "V-1041", type: "Wrong Side", area: "Saat Rasta", fine: 2000, time: "12 min", severity: "Critical", img: "📸" },
    { id: "V-1040", type: "Illegal Parking", area: "Market Yard", fine: 500, time: "45 min", severity: "Moderate", img: "📸" },
];

export default function EnforcementPage() {
    const [violationList, setViolationList] = useState(initialViolations);
    const [tab, setTab] = useState<"violations" | "bottlenecks">("violations");

    useEffect(() => {
        const id = setInterval(() => {
            const types = [
                { type: "Signal Jump", fine: 1500, severity: "Critical" },
                { type: "Over Speed", fine: 2500, severity: "Critical" },
                { type: "No Helmet", fine: 500, severity: "Moderate" }
            ];
            const type = types[Math.floor(Math.random() * types.length)];
            const newV = {
                id: `V-${1000 + Math.floor(Math.random() * 9000)}`,
                ...type,
                area: ["Saat Rasta", "Railway St", "Central Bus", "Navi Peth"][Math.floor(Math.random() * 4)],
                time: "Just now",
                severity: type.severity as "Critical" | "Moderate",
                img: "📸"
            };
            setViolationList(prev => [newV, ...prev].slice(0, 10));
        }, 8000);
        return () => clearInterval(id);
    }, []);

    const totalFine = violationList.reduce((a, v) => a + v.fine, 0);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4">
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-rose-500/50" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-rose-500">Autonomous Enforcement Grid</span>
                    </div>
                    <h1 className="text-7xl font-black tracking-tighter leading-[0.85] italic text-[var(--text-primary)]">
                        SAFETY<br />
                        <span className="text-[var(--text-secondary)] opacity-50 not-italic">TERMINAL.</span>
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="glass px-8 py-5 rounded-[40px] flex items-center gap-6 border-[var(--glass-border)]">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50">Auto-Sweep</span>
                            <span className="text-sm font-bold text-rose-500 flex items-center gap-2">
                                <Radio className="w-3.5 h-3.5 animate-pulse" /> Active
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: "Today's Revenue", val: `₹${totalFine}`, icon: Zap, color: "var(--amber)" },
                    { label: "Detected Violations", val: violationList.length, icon: ShieldAlert, color: "var(--rose)" },
                    { label: "Security Nodes", val: "24/24", icon: Camera, color: "var(--green)" },
                    { label: "System Uptime", val: "99.9%", icon: Activity, color: "var(--blue)" },
                ].map((k, i) => (
                    <GlassCard key={k.label} delay={i * 0.1}>
                        <div className="flex justify-between items-center mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center border border-[var(--glass-border)]" style={{ background: `var(${k.color.replace('var(', '').replace(')', '')})15` }}>
                                <k.icon className="w-6 h-6" style={{ color: `var(${k.color.replace('var(', '').replace(')', '')})` }} />
                            </div>
                        </div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-2">{k.label}</p>
                        <div className="stat-num text-[var(--text-primary)]">{k.val}</div>
                    </GlassCard>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex items-center gap-6 border-b border-black/5 dark:border-white/5 pb-8">
                        {["violations", "bottlenecks"].map((t) => (
                            <button key={t} onClick={() => setTab(t as any)} className={`text-sm font-black uppercase tracking-widest transition-all ${tab === t ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] opacity-50 hover:opacity-100'}`}>
                                {t.replace(/^\w/, c => c.toUpperCase())} Monitor
                                {tab === t && <motion.div layoutId="tab-underline-enf" className="h-1 bg-indigo-600 mt-2 rounded-full" />}
                            </button>
                        ))}
                    </div>
                    <AnimatePresence mode="wait">
                        {tab === "violations" && (
                            <motion.div key="v" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {violationList.map((v, i) => (
                                    <GlassCard key={v.id} delay={i * 0.05} className="!p-0 overflow-hidden group">
                                        <div className="aspect-video bg-black/80 dark:bg-black/60 relative overflow-hidden">
                                            <div className="absolute inset-0 scan-line !opacity-10" />
                                            <div className="absolute top-4 left-4 p-2 bg-black/80 rounded-lg border border-white/10 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                                                <span className="text-[8px] font-black text-white uppercase tracking-widest">Live Cam #0{i + 1}</span>
                                            </div>
                                            <div className="h-full w-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-700">{v.img}</div>
                                        </div>
                                        <div className="p-8">
                                            <div className="flex justify-between items-center mb-4">
                                                <h4 className="text-lg font-black text-[var(--text-primary)]">{v.type}</h4>
                                                <span className="text-xl font-black text-indigo-400">₹{v.fine}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-[var(--text-secondary)] opacity-60 text-[10px] font-bold uppercase tracking-widest">
                                                <MapPin className="w-3.5 h-3.5" /> {v.area}
                                                <Clock className="w-3.5 h-3.5 ml-4" /> {v.time}
                                            </div>
                                        </div>
                                    </GlassCard>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-10">
                    <GlassCard className="bg-rose-500/5 border-rose-500/10">
                        <h3 className="text-sm font-black uppercase tracking-widest mb-8 flex items-center gap-3 text-[var(--text-primary)]">
                            <AlertTriangle className="w-4 h-4 text-rose-500" /> System Alerts
                        </h3>
                        <div className="space-y-4">
                            {[
                                { area: "Railway Station", msg: "Cam Logic Sync Lost", time: "14:22" },
                                { area: "Terminal 2", msg: "Illegal Parking Spurt", time: "14:18" },
                            ].map((a, i) => (
                                <div key={i} className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-1">{a.time}</p>
                                    <p className="text-sm font-bold text-[var(--text-primary)] mb-1">{a.area}</p>
                                    <p className="text-xs text-rose-500/50 dark:text-rose-200/50 italic">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </div>
            </div>
        </motion.div>
    );
}
