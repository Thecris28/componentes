"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Command,
  MousePointer2,
  Users,
  Zap
} from "lucide-react";

const ACCENT_COLOR = "#00bc7d";

function GridLine({ vertical = false }: { vertical?: boolean }) {
  return (
    <div
      className={
        "absolute " +
        (vertical ? "w-px h-full top-0" : "h-px w-full left-0") +
        " bg-gray-200/60"
      }
    />
  );
}

function FeatureCard({
  title,
  description,
  icon: Icon,
  children,
  className = "",
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={"relative p-8 group overflow-hidden flex flex-col " + className}
    >
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#00bc7d] transition-colors duration-300">
            <Icon size={20} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 tracking-tight">{title}</h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-[280px]">
          {description}
        </p>
        <div className="flex-1 flex flex-col">
          {children}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#00bc7d]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}

export default function Features02Kelo({ className }: { className?: string }) {
  const [activeMetric, setActiveMetric] = useState(0);

  const metrics = [
    { label: "Throughput", value: "1.2GB/s", trend: "+12%" },
    { label: "Latency", value: "14ms", trend: "-2ms" },
    { label: "Uptime", value: "99.99%", trend: "Stable" },
  ];

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
        crossOrigin="anonymous"
      />

      <section
        className={"bg-white py-24 px-6 md:px-12 font-sans overflow-hidden " + (className || "")}
      >
        <div className="max-w-7xl mx-auto relative">

          {/* Header Section */}
          <div className="mb-20 relative">
            <div className="grid md:grid-cols-2 gap-12 items-end">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[48px] font-semibold text-gray-900 tracking-tight leading-[1.1]"
              >
                Engineered for <br />
                Unrivaled Performance
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-gray-500 leading-relaxed max-w-md"
              >
                Our infrastructure combines raw power with elegant simplicity,
                giving your team the tools to scale without friction.
              </motion.p>
            </div>
          </div>

          {/* Main Grid Showcase */}
          <div className="relative border border-gray-200 rounded-[32px] overflow-hidden bg-gray-50/30">

            <GridLine />
            <div className="absolute top-0 left-1/2 w-px h-full bg-gray-200/60 hidden md:block" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200/60 hidden md:block" />
            <div className="absolute top-0 left-3/4 w-px h-full bg-gray-200/60 hidden md:block" />

            <div className="grid grid-cols-1 md:grid-cols-4 min-h-[600px]">

              {/* Feature 1: Real-time Analytics (Large) */}
              <FeatureCard
                title="Real-time Analytics"
                description="Monitor every interaction as it happens with our low-latency data pipeline."
                icon={Activity}
                className="md:col-span-2 md:row-span-2 border-b md:border-b-0 md:border-r border-gray-200"
              >
                <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm relative overflow-hidden group/chart flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex gap-2">
                      {metrics.map((m, i) => (
                        <button
                          key={m.label}
                          onClick={() => setActiveMetric(i)}
                          className={
                            "px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all " +
                            (activeMetric === i
                              ? "bg-[#00bc7d] text-white"
                              : "bg-gray-50 text-gray-400 hover:bg-gray-100")
                          }
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">
                        {metrics[activeMetric].value}
                      </p>
                      <p
                        className={
                          "text-[10px] font-bold " +
                          (metrics[activeMetric].trend.startsWith("+")
                            ? "text-[#00bc7d]"
                            : "text-gray-400")
                        }
                      >
                        {metrics[activeMetric].trend} vs last hour
                      </p>
                    </div>
                  </div>

                  {/* Animated Bars */}
                  <div className="flex-1 flex items-end gap-1.5 min-h-[200px]">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: "20%" }}
                        animate={{
                          height:
                            activeMetric === 0
                              ? (Math.random() * 60 + 40) + "%"
                              : activeMetric === 1
                              ? (Math.random() * 30 + 10) + "%"
                              : "80%",
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity as number,
                          repeatType: "reverse" as const,
                          delay: i * 0.05,
                        }}
                        className={
                          "flex-1 rounded-t-sm " +
                          (i > 18
                            ? "bg-gray-100"
                            : "bg-[#00bc7d]/20 group-hover/chart:bg-[#00bc7d]/40 transition-colors")
                        }
                      />
                    ))}
                  </div>

                  {/* Monospace Data Overlay */}
                  <div className="absolute bottom-2 right-4 font-mono text-[9px] text-gray-300 uppercase tracking-widest">
                    Live_Stream_Active // 0x44F2
                  </div>
                </div>
              </FeatureCard>

              {/* Feature 2: Smart Automations */}
              <FeatureCard
                title="Smart Automations"
                description="Deploy complex workflows in seconds using our visual logic builder."
                icon={Zap}
                className="md:col-span-2 border-b border-gray-200"
              >
                <div className="mt-4 flex flex-col gap-3">
                  {[
                    { label: "Trigger: New Lead", status: "Active", color: "#00bc7d" },
                    { label: "Action: Send Email", status: "Pending", color: "#fbbf24" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-100 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs font-medium text-gray-700">{item.label}</span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        {item.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </FeatureCard>

              {/* Feature 3: Developer API */}
              <FeatureCard
                title="Developer API"
                description="Build custom integrations with our robust, type-safe GraphQL API."
                icon={Command}
                className="border-b md:border-b-0 md:border-r border-gray-200"
              >
                <div className="mt-4 bg-gray-900 rounded-xl p-4 font-mono text-[10px] leading-tight overflow-hidden relative group/api">
                  <div className="flex gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex gap-2">
                      <span className="text-purple-400">query</span>
                      <span className="text-blue-400">GetMetrics</span>
                      <span className="text-gray-400">{"{"}</span>
                    </div>
                    <div className="pl-4 flex gap-2">
                      <span className="text-blue-400">system</span>
                      <span className="text-gray-400">{"{"}</span>
                    </div>
                    <div className="pl-8 text-[#00bc7d]">uptime</div>
                    <div className="pl-8 text-[#00bc7d]">latency</div>
                    <div className="pl-4 text-gray-400">{"}"}</div>
                    <div className="text-gray-400">{"}"}</div>
                  </div>
                  <motion.div
                    animate={{ opacity: [1, 0] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity as number,
                    }}
                    className="absolute bottom-4 left-[90px] w-1.5 h-3 bg-[#00bc7d]/60"
                  />
                </div>
              </FeatureCard>

              {/* Feature 4: Team Collaboration */}
              <FeatureCard
                title="Team Collaboration"
                description="Sync your entire organization with shared workspaces and live presence."
                icon={Users}
                className=""
              >
                <div className="mt-4 relative h-24 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-dashed border-gray-200 animate-[spin_10s_linear_infinite]" />
                    <div className="absolute w-20 h-20 rounded-full border border-dashed border-gray-100 animate-[spin_15s_linear_infinite_reverse]" />
                  </div>
                  <div className="relative flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="relative"
                      >
                        <img
                          src={"https://picsum.photos/seed/collab" + i + "/100/100"}
                          alt={"Team member " + i}
                          className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {i === 1 && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#00bc7d] rounded-full border-2 border-white" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-gray-100 shadow-sm">
                    <MousePointer2 size={10} className="text-[#00bc7d] fill-[#00bc7d]" />
                    <span className="text-[9px] font-bold text-gray-600">Alex is editing...</span>
                  </div>
                </div>
              </FeatureCard>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}