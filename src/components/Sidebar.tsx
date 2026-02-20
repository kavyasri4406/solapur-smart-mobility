"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrafficCone, SquareParking,
  ShieldAlert, BarChart3, Sun, Moon, Radio,
  ChevronRight, Zap, Map as MapIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, color: "var(--blue)" },
  { name: "City Map", href: "/map", icon: MapIcon, color: "var(--accent)" },
  { name: "Traffic Signals", href: "/signals", icon: TrafficCone, color: "var(--amber)" },
  { name: "Parking", href: "/parking", icon: SquareParking, color: "var(--green)" },
  { name: "Enforcement", href: "/enforcement", icon: ShieldAlert, color: "var(--rose)" },
  { name: "Analytics", href: "/analytics", icon: BarChart3, color: "var(--violet)" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed left-0 top-0 h-full flex flex-col z-50 glass !border-r !border-white/5"
      style={{ width: "var(--sidebar-w)", borderRight: "1px solid var(--border)" }}
    >
      {/* ── Brand Header ─────────────────────────────────── */}
      <div className="px-8 pt-10 pb-8">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: "linear-gradient(135deg, var(--blue), var(--accent))",
              boxShadow: "0 8px 16px -4px var(--accent-glow)"
            }}
          >
            <Zap className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <h1 className="text-lg font-black tracking-tight leading-none" style={{ color: "var(--text-primary)" }}>
              SMC <span className="text-amber-500">NEXUS</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-widest mt-1 text-[var(--text-secondary)] opacity-60">
              Urban AI OS
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ───────────────────────────────────── */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto mt-4">
        <p className="px-5 text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mb-4">Command Center</p>
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <motion.div
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 relative group overflow-hidden ${isActive ? "bg-[var(--accent)]/10" : "hover:bg-black/5 dark:hover:bg-white/5"}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-[var(--accent)]/5 backdrop-blur-sm"
                    style={{ borderRight: `3px solid ${item.color}` }}
                  />
                )}

                <item.icon
                  className={`w-5 h-5 transition-all duration-300 relative z-10 ${isActive ? "" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"}`}
                  style={{ color: isActive ? item.color : undefined }}
                />

                <span
                  className={`text-sm font-bold transition-all duration-300 relative z-10 ${isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"}`}
                >
                  {item.name}
                </span>

                {isActive && (
                  <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="ml-auto relative z-10">
                    <ChevronRight className="w-4 h-4 opacity-50" style={{ color: item.color }} />
                  </motion.div>
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* ── Bottom Section ───────────────────────────────── */}
      <div className="p-6 space-y-4">
        {/* Clock */}
        <div className="p-6 rounded-3xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--glass-border)] backdrop-blur-md">
          <div className="flex items-center gap-2 mb-2 opacity-40">
            <Radio className="w-3 h-3 animate-pulse text-[var(--text-secondary)]" />
            <span className="text-[9px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Live Sync</span>
          </div>
          <p className="text-2xl font-black font-mono tracking-tighter" style={{ color: "var(--accent)" }}>
            {time}
          </p>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggle}
          className="w-full h-14 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--glass-border)] hover:bg-black/5 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-3 group"
        >
          <AnimatePresence mode="wait">
            {theme === "dark" ? (
              <motion.div key="sun" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}>
                <Sun className="w-5 h-5 text-amber-500" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: -90 }}>
                <Moon className="w-5 h-5 text-indigo-600" />
              </motion.div>
            )}
          </AnimatePresence>
          <span className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
            {theme === "dark" ? "Light Shift" : "Dark Shift"}
          </span>
        </button>

        <div className="pt-2 text-center">
          <p className="text-[10px] font-black text-[var(--text-secondary)] opacity-20 uppercase tracking-[0.2em]">Deployment Alpha 2.0</p>
        </div>
      </div>
    </motion.aside>
  );
}
