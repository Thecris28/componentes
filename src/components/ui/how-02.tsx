"use client";

import React, { useState } from "react";
import { Clock, List, FileText, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";

const FEATURES = [
  {
    id: 1,
    title: "Define Your Vision",
    description: "Input your project objectives in natural language. Our AI analyzes requirements to establish a clear baseline for success.",
    icon: <Clock size={20} />
  },
  {
    id: 2,
    title: "AI-Powered Breakdown",
    description: "Watch as intelligent agents decompose complex goals into granular, actionable tasks with optimized timelines and priorities.",
    icon: <List size={20} />
  },
  {
    id: 3,
    title: "Autonomous Execution",
    description: "Execute workflows across your stack. Planquo triggers automations, syncs data, and keeps every team member informed.",
    icon: <Settings size={20} />
  },
  {
    id: 4,
    title: "Verify & Optimize",
    description: "Real-time analytics provide deep insights into team performance, helping you identify bottlenecks and optimize velocity.",
    icon: <FileText size={20} />
  }
];

const expandVariants: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: { height: "auto", opacity: 1 },
};

export default function HowItWorks04Velara({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <style>{"\n        .hiw04-label-tag {\n          position: relative;\n          display: inline-block;\n          border: 1px solid rgba(168, 85, 247, 0.5);\n          border-radius: 6px;\n          padding: 5px 12px;\n          font-size: 11px;\n          letter-spacing: 2px;\n          color: rgba(255, 255, 255, 0.7);\n          font-weight: 500;\n          margin-bottom: 20px;\n        }\n        .hiw04-feature-row {\n          border: 1px solid rgba(255, 255, 255, 0.05);\n          border-radius: 12px;\n          padding: 18px 20px;\n          display: flex;\n          flex-direction: column;\n          gap: 4px;\n          cursor: pointer;\n          transition: all 0.2s ease;\n          position: relative;\n        }\n        .hiw04-feature-row.active {\n          border-color: rgba(168, 85, 247, 0.3);\n          background: rgba(255, 255, 255, 0.02);\n        }\n        .hiw04-icon-box {\n          width: 40px;\n          height: 40px;\n          border-radius: 10px;\n          flex-shrink: 0;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          transition: all 0.2s ease;\n        }\n        .hiw04-workflow-canvas {\n          background: #0f0f15;\n          border-radius: 16px;\n          padding: 28px;\n          min-height: 400px;\n          position: relative;\n          border: 1px solid rgba(255, 255, 255, 0.04);\n        }\n      "}</style>

      <section className={"bg-[#0d0d12] py-24 px-6 md:px-[60px] font-sans text-white overflow-hidden " + (className || "")}>
        <div className="max-w-[1200px] mx-auto">

          {/* SECTION HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
            <div className="flex-1">
              <div className="hiw04-label-tag">
                🛠️ HOW IT WORKS
              </div>

              <h2 className="text-[38px] md:text-[52px] font-medium text-white leading-[1.12] tracking-[-1px] mb-[14px]">
                From raw vision to <br />
                autonomous results.
              </h2>

              <p className="text-[15px] text-[rgba(255,255,255,0.4)] leading-[1.65] max-w-[420px]">
                Planquo's agentic engine transforms your project goals into a live, executing workspace—no manual setup required.
              </p>
            </div>

            <button className="bg-[#A855F7] text-white rounded-full px-8 py-3 text-[14px] font-semibold hover:bg-[#9333ea] transition-colors shrink-0">
              Start Building &rarr;
            </button>
          </div>

          {/* MAIN 2-COLUMN LAYOUT */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">

            {/* LEFT COLUMN */}
            <div className="w-full lg:w-[42%] flex flex-col gap-4 shrink-0">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.id}
                  onClick={() => setActiveIndex(index)}
                  className={"hiw04-feature-row " + (activeIndex === index ? "active" : "")}
                >
                  <div className="flex items-center gap-5">
                    <div className={"hiw04-icon-box " + (activeIndex === index ? "bg-[#A855F7]/10" : "bg-[rgba(255,255,255,0.03)]") }>
                      {React.cloneElement(feature.icon as React.ReactElement<{ size: number; color: string }>, {
                        size: 20,
                        color: activeIndex === index ? "#A855F7" : "rgba(255,255,255,0.2)"
                      })}
                    </div>
                    <div>
                      <div className={"text-[10px] font-bold tracking-widest mb-0.5 " + (activeIndex === index ? "text-[#A855F7]" : "text-white/20")}>
                        {"STEP 0" + (index + 1)}
                      </div>
                      <h3 className={"font-medium text-[16px] tracking-tight " + (activeIndex === index ? "text-white" : "text-white/40")}>
                        {feature.title}
                      </h3>
                    </div>
                  </div>

                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        key={"desc-" + feature.id}
                        variants={expandVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="overflow-hidden"
                      >
                        <p className="text-[14px] text-[rgba(255,255,255,0.45)] leading-[1.6] pl-[68px] mt-2 pr-4 mb-3">
                          {feature.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex-1 w-full overflow-hidden">
              <div className="hiw04-workflow-canvas h-full flex flex-col">

                {/* Agent Interface Header */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[rgba(168,85,247,0.1)] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse"></div>
                    </div>
                    <span className="text-[13px] font-semibold text-white/80">Planquo Agentic Engine</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/10"></div>
                    <div className="w-2 h-2 rounded-full bg-white/10"></div>
                    <div className="w-2 h-2 rounded-full bg-white/10"></div>
                  </div>
                </div>

                {/* Dynamic Content */}
                <div className="flex-1 relative flex flex-col gap-6">
                  <AnimatePresence mode="wait">
                    {activeIndex === 0 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-white/[0.02] rounded-xl p-6 border border-white/[0.04] h-full flex flex-col justify-center"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                            <div className="w-4 h-4 rounded-full bg-[#A855F7]/30"></div>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <div className="h-2.5 w-20 bg-white/10 rounded-full"></div>
                            <div className="h-2 w-12 bg-white/5 rounded-full"></div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="h-2.5 w-full bg-white/5 rounded-full"></div>
                          <div className="h-2.5 w-[70%] bg-white/5 rounded-full"></div>
                          <div className="h-10 w-full bg-[#16161e] rounded-lg mt-6 border border-white/5 flex items-center px-4 relative overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 1.5, ease: "easeInOut" as const }}
                              className="absolute left-0 top-0 bottom-0 bg-[#A855F7]/5"
                            />
                            <span className="text-[12px] text-[#A855F7]/70 font-medium relative z-10">"Optimize product velocity for Q3..."</span>
                            <motion.div
                              animate={{ opacity: [0, 1, 0] }}
                              transition={{ repeat: Infinity as number, duration: 0.8 }}
                              className="w-1.5 h-4 bg-[#A855F7] ml-0.5 relative z-10"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 1 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        {[
                          { t: "Extract core deliverables", p: "High", c: "Product" },
                          { t: "Map technical requirements", p: "Med", c: "Arch" },
                          { t: "Estimate sprint velocity", p: "Low", c: "QA" }
                        ].map((task: { t: string; p: string; c: string }, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/[0.02] rounded-xl p-3.5 border border-white/[0.04] flex items-center justify-between group hover:bg-white/[0.04] transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <div className={"w-5 h-5 rounded-md border flex items-center justify-center transition-colors " + (i === 0 ? "bg-[#A855F7]/10 border-[#A855F7]/30" : "border-white/10 group-hover:border-white/20")}>
                                {i === 0 && <div className="w-1.5 h-1.5 rounded-full bg-[#A855F7]"></div>}
                              </div>
                              <div className="flex flex-col gap-0.5">
                                <div className={"text-[13px] font-medium transition-colors " + (i === 0 ? "text-white" : "text-white/50")}>{task.t}</div>
                                <div className="flex items-center gap-2.5">
                                  <span className={"text-[9px] font-bold uppercase tracking-wider " + (task.p === "High" ? "text-red-400/50" : task.p === "Med" ? "text-amber-400/50" : "text-emerald-400/50")}>{task.p}</span>
                                  <span className="text-[9px] text-white/20 uppercase tracking-widest">{task.c}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex -space-x-2">
                              {[0, 1].map((_: number, idx: number) => (
                                <div key={idx} className="w-6 h-6 rounded-full border-2 border-[#0f0f15] bg-white/5 flex items-center justify-center">
                                  <div className={"w-3 h-3 rounded-full " + (idx === 0 ? "bg-purple-500/20" : "bg-blue-500/20")}></div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}

                        <div className="pt-2 flex items-center justify-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-[#A855F7] animate-pulse"></div>
                          <span className="text-[10px] text-white/20 font-medium tracking-tight uppercase">AI is analyzing 8 more sub-tasks</span>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 2 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center h-full gap-8 relative overflow-hidden"
                      >
                        {Array.from({ length: 6 }).map((_: unknown, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                              opacity: [0, 0.3, 0],
                              scale: [0, 1.5, 0],
                              x: [0, (i % 2 === 0 ? 1 : -1) * 60],
                              y: [0, (i < 3 ? 1 : -1) * 60]
                            }}
                            transition={{
                              duration: 3 + i,
                              repeat: Infinity as number,
                              delay: i * 0.5,
                              ease: "easeInOut" as const
                            }}
                            className="absolute w-1 h-1 rounded-full bg-[#A855F7]/30 blur-[1px]"
                          />
                        ))}

                        <motion.div
                          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
                          transition={{ duration: 4, repeat: Infinity as number }}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#A855F7]/10 rounded-full blur-3xl"
                        />

                        <div className="w-28 h-28 rounded-full border border-white/5 flex items-center justify-center relative">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity as number, ease: "linear" as const }}
                            className="absolute -inset-4"
                          >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-gradient-to-b from-[#A855F7] to-transparent opacity-40"></div>
                          </motion.div>
                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 12, repeat: Infinity as number, ease: "linear" as const }}
                            className="absolute -inset-1"
                          >
                            <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[1px] h-4 bg-gradient-to-t from-emerald-400 to-transparent opacity-40"></div>
                          </motion.div>

                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity as number, ease: "linear" as const }}
                            className="absolute -inset-4 rounded-full border border-dashed border-[#A855F7]/10"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity as number }}
                              className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#A855F7] shadow-[0_0_12px_#A855F7]"
                            />
                          </motion.div>

                          <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 12, repeat: Infinity as number, ease: "linear" as const }}
                            className="absolute -inset-1 rounded-full border border-dashed border-[#A855F7]/30"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ duration: 1.5, repeat: Infinity as number }}
                              className="absolute bottom-0 right-1/2 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"
                            />
                          </motion.div>

                          <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity as number, ease: "easeInOut" as const }}
                            className="w-14 h-14 rounded-2xl bg-[#0f0f15] border border-white/10 flex items-center justify-center relative z-10 shadow-2xl overflow-hidden"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#A855F7]/10 to-transparent"></div>
                            <motion.div
                              animate={{ opacity: [0.2, 0.5, 0.2] }}
                              transition={{ duration: 2, repeat: Infinity as number }}
                              className="absolute inset-0 bg-[#A855F7]/10"
                            />
                            <Settings size={26} className="text-[#A855F7] relative z-10 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                          </motion.div>

                          <motion.div
                            animate={{ y: [0, -6, 0], scale: [1, 1.05, 1] }}
                            transition={{ duration: 4, repeat: Infinity as number, ease: "easeInOut" as const }}
                            className="absolute -top-7 -right-4 px-3 py-1.5 bg-[#A855F7]/10 backdrop-blur-md border border-[#A855F7]/30 rounded-full text-[9px] text-white font-bold tracking-[.15em] uppercase shadow-[0_4px_20px_rgba(168,85,247,0.2)]"
                          >
                            Syncing
                          </motion.div>

                          <motion.div
                            animate={{ y: [0, 6, 0], scale: [1, 1.05, 1] }}
                            transition={{ duration: 4, repeat: Infinity as number, ease: "easeInOut" as const, delay: 2 }}
                            className="absolute -bottom-7 -left-4 px-3 py-1.5 bg-emerald-500/5 backdrop-blur-md border border-emerald-500/20 rounded-full text-[9px] text-emerald-400 font-bold tracking-[.15em] uppercase shadow-[0_4px_20px_rgba(52,211,153,0.1)]"
                          >
                            Active
                          </motion.div>
                        </div>

                        <div className="text-center space-y-2 relative z-10">
                          <motion.div
                            initial={{ y: 5, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-[16px] text-white font-medium tracking-tight"
                          >
                            Autonomous Engine
                          </motion.div>
                          <motion.div
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity as number }}
                            className="text-[10px] text-white/40 uppercase tracking-[0.25em] font-bold"
                          >
                            Optimizing Workflows
                          </motion.div>
                        </div>
                      </motion.div>
                    )}

                    {activeIndex === 3 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col gap-5"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { l: "Velocity", v: "94%" },
                            { l: "Efficiency", v: "+12%" }
                          ].map((stat: { l: string; v: string }, i: number) => (
                            <div key={i} className="bg-white/[0.02] rounded-lg p-3.5 border border-white/[0.04]">
                              <div className="text-[9px] text-white/30 uppercase tracking-widest mb-1">{stat.l}</div>
                              <div className="text-[18px] font-semibold text-white/80">{stat.v}</div>
                            </div>
                          ))}
                        </div>
                        <div className="flex-1 bg-white/[0.01] border border-white/5 rounded-lg p-4 flex flex-col">
                          <div className="text-[10px] text-white/20 uppercase tracking-widest mb-4">Performance Insights</div>
                          <div className="flex-1 flex items-end gap-2">
                            {[30, 60, 45, 85, 55, 75, 40].map((h: number, i: number) => (
                              <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: h + "%" }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className="flex-1 bg-[#A855F7]/20 rounded-t-sm relative group cursor-help"
                              >
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-white/5 rounded text-[8px] text-white opacity-0 group-hover:opacity-100 transition-opacity">{h + "%"}</div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
