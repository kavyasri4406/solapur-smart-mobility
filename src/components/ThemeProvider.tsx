"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
interface ThemeCtx { theme: Theme; toggle: () => void; }

const Ctx = createContext<ThemeCtx>({ theme: "dark", toggle: () => { } });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = (localStorage.getItem("smc-theme") as Theme) ?? "dark";
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
        setMounted(true);
    }, []);

    const toggle = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem("smc-theme", next);
        document.documentElement.setAttribute("data-theme", next);
    };

    // Prevent flash: render children even before mount (SSR)
    return (
        <Ctx.Provider value={{ theme: mounted ? theme : "dark", toggle }}>
            {children}
        </Ctx.Provider>
    );
}

export const useTheme = () => useContext(Ctx);
