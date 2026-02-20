"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import {
    MapPin, Navigation2, Activity, Info,
    Wifi, Car, ShieldAlert, TrafficCone,
    AlertCircle, ChevronRight, Zap, Waves
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Mock Data for Map ────────────────────────────────────── */
const junctions = [
    { id: 1, name: "Central Bus Stand", x: 180, y: 120, status: "Green", density: 82 },
    { id: 2, name: "Railway Station Rd", x: 450, y: 80, status: "Red", density: 45 },
    { id: 3, name: "Market Yard Gate", x: 320, y: 300, status: "Yellow", density: 68 },
    { id: 4, name: "Navi Peth", x: 220, y: 380, status: "Green", density: 30 },
    { id: 5, name: "Saat Rasta", x: 520, y: 340, status: "Red", density: 91 },
    { id: 6, name: "SMC Head Office", x: 400, y: 200, status: "Green", density: 54 },
];

const parkingZones = [
    { id: 1, name: "City Pride Mall", x: 500, y: 150, available: 48, total: 120 },
    { id: 2, name: "Stadium Plaza", x: 280, y: 180, available: 134, total: 200 },
];

/* ── Map Component ─────────────────────────────────────────── */
export default function MapMonitorPage() {
    const [liveJunctions, setLiveJunctions] = useState(junctions);
    const [incidents, setIncidents] = useState<{ id: string, type: string, area: string, x: number, y: number }[]>([]);

    useEffect(() => {
        const jInterval = setInterval(() => {
            setLiveJunctions(prev => prev.map(j => {
                const densityDrift = Math.floor(Math.random() * 7) - 3;
                let status = j.status;
                if (Math.random() > 0.85) {
                    status = status === "Green" ? "Yellow" : status === "Yellow" ? "Red" : "Green";
                }
                return {
                    ...j,
                    density: Math.max(10, Math.min(95, j.density + densityDrift)),
                    status
                };
            }));
        }, 3000);

        const iInterval = setInterval(() => {
            if (Math.random() > 0.7) {
                const types = ["Wrong Way", "Obstruction", "Accident", "Illegal Parking"];
                const type = types[Math.floor(Math.random() * types.length)];
                const x = 100 + Math.random() * 600;
                const y = 100 + Math.random() * 300;
                const id = `I-${Date.now()}`;
                setIncidents(prev => [{ id, type, area: "City Zone", x, y }, ...prev].slice(0, 3));
                setTimeout(() => {
                    setIncidents(cur => cur.filter(i => i.id !== id));
                }, 8000);
            }
        }, 12000);

        return () => { clearInterval(jInterval); clearInterval(iInterval); };
    }, []);

    const statusColor = (s: string) => s === "Green" ? "#10B981" : s === "Yellow" ? "#FBBF24" : "#F43F5E";

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 pb-20">

            {/* Header */}
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-4">
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[2px] w-12 bg-indigo-500 rounded-full" />
                        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-500">Spatial Intelligence Hub</p>
                    </div>
                    <h2 className="text-6xl font-black tracking-tighter leading-none">
                        City<br /><span className="text-slate-500">Monitor.</span>
                    </h2>
                </motion.div>

                <div className="flex items-center gap-4">
                    <div className="px-6 py-4 glass rounded-[2rem] flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Data Feed</span>
                            <span className="text-sm font-bold text-indigo-400 flex items-center gap-1.5">
                                <Activity className="w-3.5 h-3.5 animate-pulse" /> 10ms Latency
                            </span>
                        </div>
                        <div className="h-8 w-px bg-white/10" />
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                            <Wifi className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sync Online</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* ── Main Map View ───────────────────────────────── */}
                <GlassCard className="lg:col-span-3 !p-0 overflow-hidden relative group" hover={false}>
                    <div className="p-8 pb-4 absolute top-0 left-0 z-20 pointer-events-none">
                        <h3 className="text-xl font-black">Spatial Mesh v2.0</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">Solapur Metropolitan Area</p>
                    </div>

                    <div className="w-full aspect-[16/9] bg-[#020617] overflow-hidden relative grid-dots">
                        <div className="scan-line opacity-50" />
                        <svg className="w-full h-full relative z-10" viewBox="0 0 800 500">
                            {/* Road Network */}
                            <g className="roads opacity-[0.05]" stroke="var(--text-1)" strokeWidth="6" strokeLinecap="round" fill="none">
                                <line x1="50" y1="250" x2="750" y2="250" strokeWidth="8" />
                                <line x1="400" y1="50" x2="400" y2="450" strokeWidth="8" />
                                <path d="M 0 0 L 800 500" />
                                <path d="M 800 0 L 0 500" />
                                <path d="M 100 50 Q 150 250 100 450" />
                                <path d="M 700 50 Q 650 250 700 450" />
                            </g>

                            {/* Junction Markers */}
                            {liveJunctions.map((j) => (
                                <g key={j.id} className="cursor-pointer group/node">
                                    {/* High Density Pulse */}
                                    {j.density > 80 && (
                                        <motion.circle
                                            cx={j.x} cy={j.y} r="24" fill={statusColor(j.status)} opacity="0.1"
                                            animate={{ scale: [1, 2.5, 1], opacity: [0.1, 0, 0.1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    )}

                                    <circle cx={j.x} cy={j.y} r="8" fill={statusColor(j.status)} style={{ filter: `drop-shadow(0 0 12px ${statusColor(j.status)})` }} />
                                    <motion.circle
                                        cx={j.x} cy={j.y} r="14" stroke={statusColor(j.status)} strokeWidth="2" fill="none" opacity="0.4"
                                        animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                                    />

                                    {/* Tooltip */}
                                    <foreignObject x={j.x - 70} y={j.y - 75} width="140" height="70" className="pointer-events-none opacity-0 group-hover/node:opacity-100 transition-opacity">
                                        <div className="glass !bg-black/80 backdrop-blur-xl p-3 rounded-2xl border-white/10 text-white">
                                            <p className="text-[10px] font-black uppercase truncate mb-1">{j.name}</p>
                                            <div className="flex justify-between items-end">
                                                <span className="text-[9px] font-black opacity-40 uppercase">Density</span>
                                                <span className={`text-sm font-black ${j.density > 80 ? 'text-rose-400' : 'text-emerald-400'}`}>{j.density}%</span>
                                            </div>
                                        </div>
                                    </foreignObject>
                                </g>
                            ))}

                            {/* Parking Zones */}
                            {parkingZones.map((p) => (
                                <g key={p.id}>
                                    <rect x={p.x - 12} y={p.y - 12} width="24" height="24" rx="6" fill="var(--blue-bg)" stroke="var(--blue)" strokeWidth="1.5" />
                                    <text x={p.x} y={p.y + 4} textAnchor="middle" fill="var(--blue)" fontSize="12" fontWeight="900" style={{ pointerEvents: 'none' }}>P</text>
                                    <text x={p.x} y={p.y + 30} textAnchor="middle" fill="var(--text-3)" fontSize="8" fontWeight="bold" className="uppercase tracking-widest">{p.available} Slots</text>
                                </g>
                            ))}

                            {/* Active Incident Pins */}
                            <AnimatePresence>
                                {incidents.map((i) => (
                                    <motion.g
                                        key={i.id}
                                        initial={{ scale: 0, y: -20, opacity: 0 }}
                                        animate={{ scale: 1, y: 0, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                    >
                                        <motion.path
                                            d="M 0 0 L -10 -20 Q 0 -28 10 -20 Z"
                                            fill="var(--rose)"
                                            transform={`translate(${i.x}, ${i.y})`}
                                            animate={{ y: [-3, 3, -3] }}
                                            transition={{ duration: 0.8, repeat: Infinity }}
                                            style={{ filter: "drop-shadow(0 4px 8px rgba(244,63,94,0.4))" }}
                                        />
                                        <circle cx={i.x} cy={i.y - 20} r="4" fill="white" />
                                    </motion.g>
                                ))}
                            </AnimatePresence>
                        </svg>

                        {/* Legend */}
                        <div className="absolute bottom-8 left-8 flex items-center gap-6 glass !bg-black/40 px-6 py-3 rounded-2xl border-white/5 backdrop-blur-xl">
                            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" /> Flowing
                            </span>
                            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#FBBF24]" /> Slow
                            </span>
                            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" /> Congest.
                            </span>
                        </div>
                    </div>
                </GlassCard>

                {/* ── Side Monitor Sidebar ────────────────────────── */}
                <div className="flex flex-col gap-6">
                    <GlassCard className="flex-1 !p-0 overflow-hidden flex flex-col" hover={false}>
                        <div className="p-8 pb-4">
                            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-3">
                                <Activity className="w-4 h-4 text-indigo-500" /> Live Nodes
                            </h3>
                        </div>
                        <div className="px-8 pb-8 space-y-3 overflow-y-auto flex-1 custom-scroll">
                            {liveJunctions.sort((a, b) => b.density - a.density).map((j) => (
                                <div key={j.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group">
                                    <div className="flex justify-between items-center mb-3">
                                        <p className="text-xs font-black truncate text-slate-300 pr-2 group-hover:text-white transition-colors">{j.name}</p>
                                        <div className="w-2 h-2 rounded-full" style={{ background: statusColor(j.status), boxShadow: `0 0 10px ${statusColor(j.status)}` }} />
                                    </div>
                                    <div className="flex items-end justify-between">
                                        <div className="flex-1 pr-4">
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    animate={{ width: `${j.density}%` }}
                                                    className="h-full rounded-full"
                                                    style={{ background: j.density > 80 ? 'var(--rose)' : j.density > 50 ? 'var(--amber)' : 'var(--green)' }}
                                                />
                                            </div>
                                        </div>
                                        <span className={`text-[10px] font-black ${j.density > 80 ? 'text-rose-400' : 'text-slate-500'}`}>{j.density}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard className="h-[280px] !p-0 bg-rose-500/5 group" hover={false}>
                        <div className="p-8 pb-4 flex items-center justify-between border-b border-rose-500/10">
                            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-3 text-rose-500">
                                <ShieldAlert className="w-4 h-4" /> Incident Feed
                            </h3>
                            <span className="text-[9px] font-black text-rose-500 animate-pulse">● LIVE</span>
                        </div>
                        <div className="p-8 space-y-3">
                            <AnimatePresence initial={false}>
                                {incidents.length === 0 ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
                                        <p className="text-[10px] font-black opacity-20 uppercase tracking-[0.2em] italic">Scanning Grid...</p>
                                    </motion.div>
                                ) : (
                                    incidents.map((inc) => (
                                        <motion.div
                                            key={inc.id}
                                            initial={{ x: 30, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            exit={{ x: -30, opacity: 0 }}
                                            className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-4"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center shrink-0">
                                                <AlertCircle className="w-5 h-5 text-rose-500" />
                                            </div>
                                            <div className="flex-1 overflow-hidden">
                                                <p className="text-xs font-black text-rose-100 truncate">{inc.type}</p>
                                                <p className="text-[9px] text-rose-300/50 mt-1 font-bold uppercase tracking-widest">{inc.area}</p>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>
                    </GlassCard>
                </div>
            </div>

            {/* Global Flow Sync Status */}
            <motion.div
                initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                className="glass p-10 flex items-center justify-between overflow-hidden relative"
            >
                <div className="absolute right-0 top-0 h-full w-64 bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none" />
                <div className="flex items-center gap-8">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                        <Waves className="w-8 h-8 text-indigo-500 animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black mb-1">Grid Flow Equilibrium</h3>
                        <p className="text-slate-400 font-medium">SMC Nexus AI is currently balancing <span className="text-indigo-400 font-black">24 Active Nodes</span> across the city grid.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Stability Index</span>
                    <span className="text-4xl font-black text-indigo-500">98.2%</span>
                </div>
            </motion.div>
        </motion.div>
    );
}
