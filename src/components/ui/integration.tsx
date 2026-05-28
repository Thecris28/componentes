"use client";

import React from "react";
import { motion } from "framer-motion";

// ============================================================================
// BrandLogo Component
// ============================================================================
function BrandLogo({ name, className = "" }: { name: string; className?: string }) {
  switch (name) {
    case "Slack":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.527 2.527 0 0 1-2.522-2.523 2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.263 0a2.528 2.528 0 0 1 2.523-2.52h2.52v7.56a2.528 2.528 0 0 1-2.52 2.522 2.526 2.526 0 0 1-2.523-2.522V15.165z" fill="#36C5F0"/>
          <path d="M8.825 5.042A2.528 2.528 0 0 1 6.302 2.52 2.527 2.527 0 0 1 8.825 0a2.528 2.528 0 0 1 2.52 2.52v2.522h-2.52zm0 1.263a2.528 2.528 0 0 1 2.52 2.523v2.52H3.785a2.528 2.528 0 0 1-2.522-2.52 2.526 2.526 0 0 1 2.522-2.523h5.04z" fill="#2EB67D"/>
          <path d="M18.958 8.835a2.528 2.528 0 0 1 2.52-2.523 2.527 2.527 0 0 1 2.522 2.523 2.527 2.527 0 0 1-2.522 2.52h-2.52v-2.52zm-1.263 0a2.528 2.528 0 0 1-2.523 2.52h-2.52V3.795a2.528 2.528 0 0 1 2.52-2.522 2.526 2.526 0 0 1 2.523 2.522v5.04z" fill="#E01E5A"/>
          <path d="M15.175 18.958a2.528 2.528 0 0 1 2.523 2.522 2.527 2.527 0 0 1-2.523 2.52 2.528 2.528 0 0 1-2.52-2.52v-2.522h2.52zm0-1.263a2.528 2.528 0 0 1-2.52-2.523v-2.52h7.56a2.528 2.528 0 0 1 2.522 2.52 2.526 2.526 0 0 1-2.522 2.523h-5.04z" fill="#ECB22E"/>
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 38 57" className={className}>
          <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 1 1-19 0z" fill="#1ABCFE"/>
          <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83"/>
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "Zapier":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M12.448 0l-3.004 8.736L1.516 3.656.392 5.616l8.02 5.128-8.128 1.608.356 2.192 8.404-1.68-3.432 8.152 2.084.824 3.816-9.12 3.816 9.12 2.084-.824-3.432-8.152 8.404 1.68.356-2.192-8.128-1.608 8.02-5.128-1.124-1.96-7.928 5.08L16.584 0h-4.136z" fill="#FF4A00" />
        </svg>
      );
    case "Discord":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#5865F2">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.862-1.29 1.2-1.98a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.125-.094.249-.192.37-.291a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.196.37.291a.077.077 0 0 1-.006.127 12.29 12.29 0 0 1-1.873.892.077.077 0 0 0-.041.107c.34.69.74 1.35 1.2 1.98a.078.078 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF">
          <path d="M24 22.525H0L12 1.475L24 22.525Z" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#3ECF8E">
          <path d="M21.362 9.354H12V.5L2.638 14.646H12v8.854L21.362 9.354z" />
        </svg>
      );
    case "Velara":
      return (
        <div className="relative flex items-center justify-center">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center p-1.5 shadow-lg shadow-purple-500/20">
            <svg viewBox="0 0 24 24" className="w-full h-full text-white" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4l8 16 8-16" />
            </svg>
          </div>
        </div>
      );
    default:
      return null;
  }
}

// ============================================================================
// LogoItem Component
// ============================================================================
function LogoItem({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl mx-4 group hover:bg-white/10 transition-all duration-300 cursor-default whitespace-nowrap">
      <div className="flex-shrink-0 flex items-center justify-center h-8">
        <BrandLogo name={name} className="h-7 w-auto transition-transform duration-300 group-hover:scale-110" />
      </div>
      <span className="text-white font-semibold text-xl tracking-tight leading-none">{name}</span>
    </div>
  );
}

// ============================================================================
// Main Component
// ============================================================================
export default function Integration01Velara({ className }: { className?: string }) {
  const logos = [
    { name: "Velara" },
    { name: "Zapier" },
    { name: "Slack" },
    { name: "GitHub" },
    { name: "Figma" },
    { name: "Discord" },
    { name: "Vercel" },
    { name: "Supabase" },
  ];

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <section className={"bg-black py-24 md:py-36 px-6 relative overflow-hidden flex flex-col items-center select-none antialiased " + (className || "")}>
        {/* Background Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto w-full flex flex-col items-center relative z-10">
          {/* --- HEADER --- */}
          <div className="text-center mb-[60px] text-white">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 mb-8 backdrop-blur-md"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
              <span className="text-white/60 text-[11px] font-bold uppercase tracking-[0.2em]">
                Ecosystem &amp; Integrations
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              id="integration-headline"
              className="text-white font-display text-4xl md:text-[52px] font-[800] leading-tight tracking-tight max-w-4xl mx-auto"
            >
              Connect with the Tools<br />
              You Already Use
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
              className="mt-4 text-white/50 text-base md:text-[16px] max-w-[480px] mx-auto leading-relaxed"
            >
              Seamlessly integrate your workflows across platforms you love — from marketing to development to finance.
            </motion.p>
          </div>

          {/* --- INFINITE LOGO SLIDER --- */}
          <div
            className="w-full relative py-4"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
            } as React.CSSProperties}
          >
            <div className="flex overflow-hidden">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 40,
                  repeat: Infinity as number,
                  ease: "linear" as const,
                }}
                className="flex whitespace-nowrap"
              >
                {[...logos, ...logos].map((logo, index) => (
                  <LogoItem key={index} name={logo.name} />
                ))}
              </motion.div>
            </div>
          </div>

          {/* Bottom decorative text line */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="mt-16 flex items-center gap-4 text-white/30 text-sm font-medium tracking-wide"
          >
            <div className="w-8 h-[1px] bg-white/20" />
            <span>Trusted by 10,000+ teams worldwide</span>
            <div className="w-8 h-[1px] bg-white/20" />
          </motion.div>
        </div>
      </section>
    </>
  );
}