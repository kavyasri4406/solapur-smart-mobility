import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMC Nexus — Smart Traffic & Parking",
  description: "Integrated urban mobility platform for Solapur Municipal Corporation",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${outfit.variable} ${geistMono.variable} antialiased selection:bg-indigo-500/30 selection:text-white`}>
        <ThemeProvider>
          <div className="cyber-grid" />
          <Sidebar />
          <main className="relative z-10 transition-all duration-500"
            style={{ paddingLeft: "var(--sidebar-w)", minHeight: "100vh" }}
          >
            <div className="max-w-[1600px] mx-auto px-8 md:px-12 py-12">
              {children}
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
