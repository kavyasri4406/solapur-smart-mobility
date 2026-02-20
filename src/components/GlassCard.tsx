"use client";

import React from "react";
import { motion } from "framer-motion";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    hover?: boolean;
    onClick?: () => void;
    style?: React.CSSProperties;
}

export default function GlassCard({
    children,
    className = "",
    delay = 0,
    hover = true,
    onClick,
    style,
}: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={hover ? {
                y: -8,
                scale: 1.01,
                transition: { type: "spring", stiffness: 400, damping: 20 }
            } : {}}
            transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
                delay,
                duration: 0.8
            }}
            onClick={onClick}
            style={style}
            className={`glass-card ${hover ? "glass-card-hover" : ""} ${onClick ? "cursor-pointer" : ""} p-8 ${className}`}
        >
            {children}
        </motion.div>
    );
}
