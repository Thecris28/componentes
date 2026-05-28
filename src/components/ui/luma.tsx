"use client";

import React from "react";
import { motion } from "framer-motion";

function YouTubeIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={"bg-[#E8231A] rounded-[12px] flex items-center justify-center " + className}>
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  );
}

function RadioButton({ active, label, description }: { active?: boolean; label: string; description: string }) {
  return (
    <div className="flex items-start gap-3 mb-2">
      <div className={"w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center " + (active ? "border-[#E8231A]" : "border-gray-300")}>
        {active && <div className="w-2.5 h-2.5 rounded-full bg-[#E8231A]" />}
      </div>
      <div>
        <p className={"text-[14px] font-bold leading-tight " + (active ? "text-[#E8231A]" : "text-[#0E1115]")}>{label}</p>
        <p className="text-[11px] text-[#777777] leading-tight mt-0.5">{description}</p>
      </div>
    </div>
  );
}

export default function WhyChooseUs01Luma({ className }: { className?: string }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <section className={"w-full bg-white py-24 px-6 font-sans overflow-hidden " + (className || "")}>
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[36px] md:text-[48px] font-bold text-[#0E1115] leading-[1.1] mb-4"
            >
              Why Choose Luma for<br />YouTube Transcripts
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[15px] text-[#777777] max-w-2xl mx-auto leading-relaxed"
            >
              Master Every YouTube Video - From Watching to<br />Understanding Instantly with Luma
            </motion.p>
          </div>

          <div className="flex flex-col gap-8">

            {/* Row 1: Lavender Container */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#F0EBFF] rounded-[24px] p-4 sm:p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-30 z-0"
                style={{
                  backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 15px, rgba(139, 92, 246, 0.1) 15px, rgba(139, 92, 246, 0.1) 16px)"
                }}
              />

              {/* Card 1 */}
              <div className="group bg-white rounded-[20px] p-6 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300 relative z-10">
                <div className="h-[240px] bg-[#F8F9FA] rounded-[16px] mb-6 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-center gap-1 px-4 opacity-10">
                    {Array.from({ length: 20 }).map((_: unknown, i: number) => (
                      <motion.div
                        key={i}
                        animate={{ height: [10, 50, 10] }}
                        transition={{ duration: 1.5, repeat: Infinity as number, delay: i * 0.05 }}
                        className="w-1 bg-[#E8231A] rounded-t-full"
                      />
                    ))}
                  </div>

                  <div className="absolute left-1/4 top-1/2 -translate-y-1/2 flex items-center justify-center">
                    {[1, 2, 3, 4].map((i: number) => (
                      <motion.div
                        key={i}
                        animate={{
                          scale: [1, 1.15, 1],
                          opacity: [0.4 / i, 0.1 / i, 0.4 / i]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity as number,
                          delay: i * 0.5,
                          ease: "easeInOut" as const
                        }}
                        className="absolute border border-[#FFB0B0] rounded-full"
                        style={{ width: (i * 60) + "px", height: (i * 60) + "px" }}
                      />
                    ))}
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity as number }}
                      className="relative"
                    >
                      <YouTubeIcon className="w-14 h-14 relative z-10 shadow-lg" />
                      <motion.div
                        animate={{ top: ["-10%", "110%", "-10%"] }}
                        transition={{ duration: 3, repeat: Infinity as number, ease: "linear" as const }}
                        className="absolute left-0 right-0 h-0.5 bg-white/50 z-20 blur-[1px]"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ rotate: 0, x: 40, opacity: 0 }}
                    whileInView={{ rotate: 5, x: 0, opacity: 1 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity as number,
                      ease: "easeInOut" as const
                    }}
                    className="absolute right-10 top-1/2 -translate-y-1/2 w-[140px] h-[180px] bg-white rounded-[12px] border-2 border-dashed border-[#E8231A] p-4 shadow-xl z-20"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-[#E8231A] font-bold text-[14px]">SRT</p>
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      {[1, 2, 3, 4, 5, 6].map((i: number) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-[9px] text-gray-400 font-mono">{"02:1" + i}</span>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: (i % 2 === 0 ? "60%" : "80%") }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-1 bg-gray-100 rounded-full"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
                <div className="mt-auto">
                  <h3 className="text-[18px] font-bold text-[#0E1115] mb-2">Free &amp; Fast YouTube Transcript Extraction</h3>
                  <p className="text-[13px] text-[#777777] leading-relaxed">
                    Extract accurate text from YouTube videos instantly - no sign-up required. Get quick access to transcripts.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group bg-white rounded-[20px] p-6 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300 relative z-10">
                <div className="h-[240px] bg-[#F8F9FA] rounded-[16px] mb-6 relative flex items-center justify-center overflow-hidden">
                  <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-[16px] p-5 shadow-lg w-[65%] h-[200px] border border-gray-100 absolute left-4 top-5 z-0"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-[15px] font-bold text-[#333333]">Project Meeting</p>
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                      </div>
                    </div>
                    <div className="w-full h-[1px] bg-gray-100 mb-4" />
                    <div className="space-y-4">
                      {[
                        { id: "1", name: "Emily Janson", text: "Turn long transcripts into clear..." },
                        { id: "2", name: "Marcus Chen", text: "concise summaries in seconds." },
                        { id: "3", name: "Sarah Miller", text: "Perfect for notes, articles..." }
                      ].map((p: { id: string; name: string; text: string }, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 + 0.3 }}
                          className="flex items-start gap-3"
                        >
                          <img
                            src={"https://picsum.photos/seed/user" + p.id + "/40/40"}
                            alt={p.name}
                            className="w-8 h-8 rounded-full flex-shrink-0 object-cover border border-gray-100"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] font-bold text-[#333333]">{p.name}</span>
                              <span className="text-[9px] text-[#E8231A] font-medium">{"02:1" + i}</span>
                            </div>
                            <p className="text-[9px] text-[#777777] leading-tight mt-1">{p.text}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-[16px] p-5 shadow-2xl w-[55%] h-[210px] border border-gray-100 absolute right-4 bottom-4 z-10"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-[15px] font-bold text-[#333333]">AI Summary</p>
                      <motion.div
                        animate={{ rotate: [0, 15, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity as number }}
                        className="text-[#E8231A]"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                          <path d="M7.5 5.6L10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7zm12 9.8L17 14l1.4 2.5L17 19l2.5-1.4L22 19l-1.4-2.5L22 14zM22 2l-2.5 1.4L17 2l1.4 2.5L17 7l2.5-1.4L22 7l-1.4-2.5z" />
                        </svg>
                      </motion.div>
                    </div>
                    <div className="w-full h-[1px] bg-gray-100 mb-4" />
                    <div className="space-y-3">
                      <RadioButton label="AI Summary" description="Turn long transcripts into clear." />
                      <RadioButton label="Chapters" description="Organize content automatically." />
                      <RadioButton active label="Action Items" description="Extract key tasks instantly." />
                    </div>
                    <div className="mt-4 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 2, delay: 0.8 }}
                        className="h-full bg-[#E8231A]"
                      />
                    </div>
                  </motion.div>
                </div>
                <div className="mt-auto">
                  <h3 className="text-[18px] font-bold text-[#0E1115] mb-2">AI-Powered Summaries</h3>
                  <p className="text-[13px] text-[#777777] leading-relaxed">
                    Turn long transcripts into clear, concise summaries in seconds. Perfect for notes, articles, blogs, slides, or social posts.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Row 2: Mint Container */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#EBF5EC] rounded-[24px] p-4 sm:p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-30 z-0"
                style={{
                  backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 15px, rgba(34, 197, 94, 0.1) 15px, rgba(34, 197, 94, 0.1) 16px)"
                }}
              />

              {/* Card 3 */}
              <div className="group bg-white rounded-[20px] p-6 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300 relative z-10">
                <div className="h-[240px] bg-[#F8F9FA] rounded-[16px] mb-6 relative flex flex-col items-center justify-center p-4 overflow-hidden">
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="w-[80%] bg-white rounded-full h-8 shadow-sm border border-gray-100 mb-6 flex items-center px-3 gap-2"
                  >
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="h-2 w-32 bg-gray-100 rounded-full" />
                    <div className="ml-auto w-4 h-4 text-gray-300">
                      <svg viewBox="0 0 24 24" className="fill-current"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
                    </div>
                  </motion.div>

                  <div className="flex items-center justify-center w-full">
                    <div className="grid grid-cols-2 gap-3 w-1/2">
                      {[1, 2, 3, 4].map((i: number) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="aspect-video bg-white rounded-[8px] shadow-sm flex items-center justify-center relative group/thumb overflow-hidden"
                        >
                          <YouTubeIcon className="w-6 h-6 rounded-[4px] transition-transform group-hover/thumb:scale-110" />
                          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                          {i % 2 === 1 && (
                            <motion.div
                              animate={{ x: [0, 3, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity as number }}
                              className="absolute -right-2 top-1/2 -translate-y-1/2 text-[#FFB0B0] z-10"
                            >
                              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                                <path d="M13 7l5 5-5 5V7z" />
                              </svg>
                            </motion.div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ x: 40, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="bg-white rounded-[12px] p-4 shadow-xl w-[45%] h-[180px] border border-gray-100 ml-4 relative"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <p className="text-[12px] font-bold">Visibility</p>
                        <div className="w-3 h-3 text-blue-500">
                          <svg viewBox="0 0 24 24" className="fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" /></svg>
                        </div>
                      </div>
                      <RadioButton label="Private" description="Only you can view." />
                      <RadioButton label="Unlisted" description="Anyone with the link." />
                      <RadioButton active label="Public" description="Everyone can search." />
                    </motion.div>
                  </div>
                </div>
                <div className="mt-auto">
                  <h3 className="text-[18px] font-bold text-[#0E1115] mb-2">Works on Any Public YouTube Video</h3>
                  <p className="text-[13px] text-[#777777] leading-relaxed">
                    Extract text from any publicly available video - regardless of channel, topic, or language.
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="group bg-white rounded-[20px] p-6 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300 relative z-10">
                <div className="h-[240px] bg-[#F8F9FA] rounded-[16px] mb-6 relative flex flex-col p-6 overflow-hidden">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-[12px] p-4 shadow-md flex-1 mb-4 border border-gray-100 relative group/preview"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity as number }}
                      className="absolute top-3 right-3 text-[#E8231A] cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                      </svg>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity as number, delay: 1 }}
                      className="absolute top-3 right-10 bg-green-500 text-white text-[8px] px-1.5 py-0.5 rounded-full"
                    >
                      Copied!
                    </motion.div>

                    <div className="space-y-2 mt-2">
                      {[1, 2, 3, 4].map((i: number) => (
                        <motion.div
                          key={i}
                          initial={{ width: 0 }}
                          whileInView={{ width: (i === 1 ? "70%" : i === 2 ? "55%" : i === 3 ? "80%" : "65%") }}
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                          className={"h-1.5 rounded-full " + (i === 2 ? "bg-[#FFB0B0]" : "bg-gray-100")}
                        />
                      ))}
                    </div>
                  </motion.div>

                  <div className="flex justify-between items-center px-4 relative">
                    <div className="absolute -top-4 left-0 right-0 h-4 flex justify-between px-8">
                      {[1, 2, 3, 4].map((i: number) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: "100%" }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          className="w-px bg-pink-100"
                        />
                      ))}
                    </div>
                    {[
                      { label: "PDF", bg: "#E8231A" },
                      { label: "TXT", bg: "#4A90E2" },
                      { icon: "docx", bg: "#4A90E2" },
                      { icon: "calendar", bg: "#333333" }
                    ].map((item: { label?: string; icon?: string; bg: string }, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        whileHover={{ y: -5, scale: 1.1, rotate: 5 }}
                        className="w-9 h-9 rounded-[8px] flex items-center justify-center text-white text-[10px] font-bold shadow-sm cursor-pointer transition-colors"
                        style={{ backgroundColor: item.bg }}
                      >
                        {item.label ? item.label : (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                            {item.icon === "docx" ? (
                              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                            ) : (
                              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                            )}
                          </svg>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="mt-auto">
                  <h3 className="text-[18px] font-bold text-[#0E1115] mb-2">Easy Copy, Export &amp; Download</h3>
                  <p className="text-[13px] text-[#777777] leading-relaxed">
                    One-click copy, download as TXT/PDF/DOCX, and reuse your content anywhere - for study, work, or repurposing.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
