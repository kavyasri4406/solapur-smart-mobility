"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import {
    MapPin, Navigation, Zap, Search,
    TrendingUp, TrendingDown, CheckCircle2, Ticket
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialLocations = [
    { id: 1, name: "City Pride Mall", available: 48, total: 120, trend: "down" },
    { id: 2, name: "Saat Rasta Plaza", available: 12, total: 80, trend: "up" },
    { id: 3, name: "Railway Station North", available: 134, total: 200, trend: "stable" },
    { id: 4, name: "Central Bus Stand", available: 5, total: 60, trend: "up" },
    { id: 5, name: "Navi Peth Multi-Level", available: 89, total: 250, trend: "down" },
];

export default function ParkingPage() {
    const [locations, setLocations] = useState(initialLocations);
    const [booking, setBooking] = useState<number | null>(null);
    const [bookedZones, setBookedZones] = useState<Set<number>>(new Set());

    useEffect(() => {
        const interval = setInterval(() => {
            setLocations(prev => prev.map(loc => {
                // If recently booked, don't drift down
                const drift = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
                return {
                    ...loc,
                    available: Math.max(0, Math.min(loc.total, loc.available + drift))
                };
            }));
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    const handleBook = (id: number) => {
        setBooking(id);
        setTimeout(() => {
            setLocations(prev => prev.map(loc =>
                loc.id === id ? { ...loc, available: Math.max(0, loc.available - 1) } : loc
            ));
            setBookedZones(prev => new Set(prev).add(id));
            setBooking(null);
        }, 1500);
    };

    const totalAvailable = locations.reduce((acc, curr) => acc + curr.available, 0);
    const totalCapacity = locations.reduce((acc, curr) => acc + curr.total, 0);
    const occupancyRate = 100 - (totalAvailable / totalCapacity) * 100;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-24">
            <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4">
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-[1px] w-12 bg-indigo-500/50" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-400">Intelligent Mesh Grid</span>
                    </div>
                    <h1 className="text-7xl font-black tracking-tighter leading-[0.85] italic text-[var(--text-primary)]">
                        PARK<br />
                        <span className="text-[var(--text-secondary)] opacity-50 not-italic">NAVIGATOR.</span>
                    </h1>
                </div>
                <div className="w-full lg:w-96">
                    <div className="glass flex items-center gap-4 px-8 py-4 rounded-[100px] border-[var(--glass-border)] group focus-within:border-indigo-500/50 transition-all">
                        <Search className="w-5 h-5 text-[var(--text-secondary)] group-focus-within:text-indigo-400 transition-colors" />
                        <input type="text" placeholder="Search Zone Matrix..." className="bg-transparent border-none outline-none text-sm font-bold text-[var(--text-primary)] placeholder-[var(--text-secondary)]/30 w-full" />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <GlassCard className="lg:col-span-12 !p-0 overflow-hidden relative border-indigo-500/20" hover={false}>
                    <div className="absolute inset-0 cyber-grid opacity-10" />
                    <div className="p-12 relative z-10 flex flex-col md:flex-row items-center justify-around gap-12">
                        <div className="text-center md:text-left flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 mb-4">Total Grid Capacity</span>
                            <div className="stat-num text-[var(--text-primary)] !text-8xl flex items-baseline gap-4 italic tracking-tightest">
                                {totalAvailable}<span className="text-2xl text-[var(--text-secondary)] not-italic font-black opacity-40">/ {totalCapacity}</span>
                            </div>
                            <p className="text-lg text-[var(--text-secondary)] font-medium mt-6">Open slots detected across <span className="text-[var(--text-primary)] italic">24 Smart Connectors</span></p>
                        </div>
                        <div className="relative w-64 h-64 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="128" cy="128" r="110" stroke="currentColor" className="text-[var(--text-secondary)] opacity-10" strokeWidth="12" fill="none" />
                                <motion.circle cx="128" cy="128" r="110" stroke="#6366f1" strokeWidth="12" fill="none" strokeDasharray="691" strokeDashoffset={691 - (691 * occupancyRate) / 100} strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="stat-num text-[var(--text-primary)] leading-none">{Math.round(occupancyRate)}%</span>
                                <span className="text-[10px] font-black tracking-widest text-[var(--text-secondary)] opacity-50 uppercase mt-2">OCCUPANCY</span>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {locations.map((loc, i) => (
                    <GlassCard key={loc.id} delay={i * 0.1} className="lg:col-span-4 group hover:-translate-y-3">
                        <div className="flex justify-between items-start mb-8">
                            <div className="p-4 rounded-2xl bg-indigo-600/10 border border-[var(--glass-border)] text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-xl">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <AnimatePresence>
                                {bookedZones.has(loc.id) ? (
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="px-3 py-1 rounded-full bg-emerald-500 text-white shadow-[0_0_15px_#10b981]">
                                        <span className="text-[9px] font-black uppercase tracking-widest">Reserved</span>
                                    </motion.div>
                                ) : loc.available < 10 && (
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="px-3 py-1 rounded-full bg-rose-500 text-white shadow-[0_0_15px_#f43f5e]">
                                        <span className="text-[9px] font-black uppercase tracking-widest">Critical</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <h3 className="text-xl font-black text-[var(--text-primary)] group-hover:text-indigo-400 transition-colors mb-6">{loc.name}</h3>

                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50">Live Status</span>
                            <span className="text-sm font-black text-[var(--text-primary)]">{loc.available} Open Slots</span>
                        </div>

                        <div className="h-2 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden mb-8 text-[var(--text-secondary)]">
                            <motion.div animate={{ width: `${(loc.available / loc.total) * 100}%` }} className={`h-full rounded-full transition-colors ${loc.available < 10 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'}`} />
                        </div>

                        <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    {loc.trend === 'up' ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> : <TrendingDown className="w-3.5 h-3.5 text-[var(--text-secondary)]" />}
                                    <span className="text-[10px] font-bold text-[var(--text-secondary)] opacity-60 uppercase">{loc.trend === 'up' ? 'Refilling' : 'Normal Flow'}</span>
                                </div>
                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 hover:text-indigo-500 transition-all">
                                    ROUTE <Navigation className="w-3 h-3" />
                                </button>
                            </div>

                            <button
                                onClick={() => handleBook(loc.id)}
                                disabled={booking !== null || bookedZones.has(loc.id) || loc.available === 0}
                                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 border transition-all duration-500
                                    ${bookedZones.has(loc.id)
                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                                        : 'bg-indigo-600 text-white border-transparent hover:bg-indigo-700 shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'}`}
                            >
                                {booking === loc.id ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        <span>Syncing Matrix</span>
                                    </div>
                                ) : bookedZones.has(loc.id) ? (
                                    <>
                                        RESERVED <CheckCircle2 className="w-4 h-4" />
                                    </>
                                ) : (
                                    <>
                                        BOOK SLOT <Ticket className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </div>
                    </GlassCard>
                ))}
            </div>

            <GlassCard className="bg-emerald-500/5 border-emerald-500/10 p-10 relative overflow-hidden">
                <div className="absolute right-0 top-0 h-full w-96 bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />
                <div className="flex items-center gap-10">
                    <div className="w-16 h-16 rounded-[2rem] bg-emerald-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                        <Zap className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h4 className="text-2xl font-black italic tracking-tighter text-[var(--text-primary)]">Neural Redistribution Loop</h4>
                        <p className="text-[var(--text-secondary)] font-medium mt-1">SMC Nexus AI is currently rerouting vehicles to optimize city core flow.</p>
                    </div>
                </div>
            </GlassCard>
        </motion.div>
    );
}
