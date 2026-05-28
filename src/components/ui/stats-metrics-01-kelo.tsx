"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatProps {
  label: string;
  description: string;
  prefix?: string;
  suffix?: string;
  targetValue: number;
  index: number;
}

function StatCard({ label, description, prefix = "", suffix = "", targetValue, index }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);

        setCount(Math.floor(easeProgress * targetValue));

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    }
  }, [isInView, targetValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative p-8 border border-white/5 bg-[#0d0d0d] hover:bg-[#151515] transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-primary/0 group-hover:border-primary/50 transition-all duration-500" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-gray-400 uppercase">
            {label}
          </span>
        </div>

        <div className="mb-6">
          <span className="font-mono font-bold text-5xl md:text-6xl text-white tracking-tighter">
            {prefix}{count}{suffix}
          </span>
        </div>

        <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-[240px]">
          {description}
        </p>
      </div>

      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-primary/5 blur-[60px] group-hover:bg-primary/10 transition-all duration-700" />
    </motion.div>
  );
}

export default function StatsMetrics01Kelo({ className }: { className?: string }) {
  return (
    <section className={"relative bg-[#0a0a0a] py-24 px-6 md:px-12 overflow-hidden border-b border-white/5 " + (className || "")}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase font-bold">
                Performance Metrics
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans font-semibold text-[48px] text-white leading-tight tracking-tight"
            >
              Quantifying <br />
              <span className="text-white">Intelligence.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:pl-12 border-l border-white/10"
          >
            <p className="font-sans text-lg text-gray-400 leading-relaxed max-w-md">
              We deliver measurable impact through high-precision AI integration.
              Our systems are built for scale, speed, and absolute reliability.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          <StatCard
            index={0}
            label="Volume"
            targetValue={150}
            suffix="M+"
            description="Documents processed by our AI agents across global networks."
          />
          <StatCard
            index={1}
            label="Capital"
            targetValue={12}
            prefix="$"
            suffix="M"
            description="Operational costs eliminated through automated efficiency."
          />
          <StatCard
            index={2}
            label="Velocity"
            targetValue={800}
            suffix="+"
            description="Hours saved per month across our entire client infrastructure."
          />
        </div>

        <div className="mt-12 flex justify-between items-center border-t border-white/10 pt-8">
          <div className="flex gap-8">
            <div className="flex flex-col">
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">Status</span>
              <span className="font-mono text-[11px] text-primary uppercase font-bold">System Online</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">Region</span>
              <span className="font-mono text-[11px] text-gray-400 uppercase">Global-01</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="font-mono text-[10px] text-gray-600 uppercase tracking-[0.4em]">
              &copy; 2026 Intelligence Scale Corp
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}