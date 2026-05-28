"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import type { Variants } from "framer-motion";

const useCases = [
  {
    title: "Product Photography",
    description: "Product photography at scale, background variations, product shots without a photoshoot, and photorealistic imagery",
    image: "https://pub-2df60d97ace544a68c00aa294c98f8e5.r2.dev/Kelo/a-breathtaking-3d-rendered-landscape-of-smooth-rol.jpg",
    caption: "minimalist product arrangement, premium skincare aesthetic, soft natural lighting, high-fidelity texture rendering"
  },
  {
    title: "Photography & Photoshoot",
    description: "Professional photoshoot assistance, lighting setups, model direction, and post-processing automation.",
    image: "https://pub-2df60d97ace544a68c00aa294c98f8e5.r2.dev/Kelo/a-dreamy-3d-animated-outdoor-scene-of-a-lush-green.jpg",
    caption: "professional studio portrait, cinematic key lighting, high-end fashion direction, automated retouching pipeline"
  },
  {
    title: "Film & Media",
    description: "Cinematic storyboards, VFX concept generation, title card design, and promotional material creation.",
    image: "https://pub-2df60d97ace544a68c00aa294c98f8e5.r2.dev/Kelo/a-worn-vintage-yellow-wooden-desk-sitting-in-an-op.jpeg",
    caption: "cinematic frame composition, atmospheric production design, visual storytelling, dynamic color grading"
  },
  {
    title: "Architecture Renders",
    description: "Photorealistic architectural visualizations, interior renders, material studies, and urban planning visuals.",
    image: "https://pub-2df60d97ace544a68c00aa294c98f8e5.r2.dev/Kelo/the-interior-of-a-vintage-retro-train-carriage-wit.jpg",
    caption: "modern architectural visualization, glass and light study, photorealistic environment, urban integration"
  }
];

export default function Features05Kelo({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <section className={"w-full bg-white py-20 md:py-28 px-6 md:px-20 font-sans overflow-hidden " + (className || "")}>
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-[42%_52%] gap-12 lg:gap-[6%] items-start">

          {/* Left Column */}
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[#0d0d0d] text-4xl md:text-[48px] font-[800] leading-[1.05] tracking-tight mb-8"
            >
              Built for every <br /> creative workflow.
            </motion.h2>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group flex items-center justify-between bg-[#00bc7d] text-white pl-6 pr-3 py-3 rounded-full w-fit gap-6 hover:bg-[#00a36c] transition-all duration-300 shadow-lg shadow-[#00bc7d]/10 hover:shadow-[#00bc7d]/20 mb-12"
            >
              <span className="text-[14px] font-semibold tracking-tight">Explore creations</span>
              <div className="w-9 h-9 bg-white rounded-[10px] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth={2.5}>
                  <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                </svg>
              </div>
            </motion.button>

            {/* Accordion List */}
            <LayoutGroup>
              <div className="flex flex-col gap-3">
                {useCases.map((item, index) => (
                  <motion.div
                    key={index}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    onClick={() => setActiveIndex(index)}
                    className={"group/item cursor-pointer rounded-[18px] overflow-hidden transition-all duration-500 border " + (activeIndex === index ? "p-6 md:p-7 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)] border-black/5" : "p-5 md:p-6 bg-gray-50/50 border-transparent opacity-70 hover:opacity-100 hover:bg-gray-50")}
                  >
                    <motion.div layout className="flex justify-between items-center">
                      <h3 className={"transition-all duration-500 " + (activeIndex === index ? "text-[#00bc7d] text-[18px] font-bold" : "text-[#0d0d0d] group-hover/item:text-[#00bc7d] text-[16px] font-semibold")}>
                        {item.title}
                      </h3>
                      <motion.div
                        layout
                        className={"w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-500 " + (activeIndex === index ? "rotate-180 bg-[#00bc7d]/5 border-[#00bc7d] text-[#00bc7d]" : "rotate-0 border-[#0d0d0d]/20 text-[#0d0d0d]/40 group-hover/item:border-[#00bc7d] group-hover/item:text-[#00bc7d]")}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </motion.div>
                    </motion.div>

                    <AnimatePresence initial={false}>
                      {activeIndex === index && (
                        <motion.div
                          key={"content-" + index}
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] as const }}
                        >
                          <p className="text-[#666666] text-[14px] leading-[1.65] max-w-[380px]">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </LayoutGroup>
          </div>

          {/* Right Column - Sticky Image Panel */}
          <div className="lg:sticky lg:top-24 self-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
              className="relative rounded-[24px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] bg-white aspect-[4/5] lg:aspect-auto lg:h-[560px] group/image"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.7, ease: "easeInOut" as const }}
                  className="w-full h-full"
                >
                  <img
                    src={useCases[activeIndex].image}
                    alt={useCases[activeIndex].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Caption Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute bottom-4 left-4 right-4 bg-black/40 backdrop-blur-md p-4 md:p-5 flex items-center gap-4 rounded-2xl border border-white/10 shadow-2xl"
              >
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-black/60 flex items-center justify-center border border-white/5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3}>
                      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                    </svg>
                  </div>
                </div>
                <p className="text-white text-[13px] leading-snug font-medium tracking-tight">
                  {useCases[activeIndex].caption}
                </p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}
