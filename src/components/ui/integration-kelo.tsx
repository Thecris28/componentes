"use client";

import React from "react";
import { motion } from "framer-motion";

interface IntegrationCardProps {
  name: string;
  description: string;
  icon: React.ReactNode;
}

function IntegrationCard({ name, description, icon }: IntegrationCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="min-w-[220px] bg-white border border-[#ebebeb] rounded-[12px] p-[18px_20px] flex items-start gap-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
    >
      <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex flex-col">
        <h3 className="text-[#111111] text-[14px] font-[700] mb-1 tracking-tight">
          {name}
        </h3>
        <p className="text-[#888888] text-[12px] leading-[1.5]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Integration02Kelo({ className }: { className?: string }) {
  const allIntegrations = [
    { id: 1, name: "Figma", description: "Design and prototype together", logo: "https://cdn.simpleicons.org/figma/F24E1E" },
    { id: 2, name: "Notion", description: "The all-in-one workspace", logo: "https://cdn.simpleicons.org/notion/000000" },
    { id: 3, name: "Linear", description: "The better way to build products", logo: "https://cdn.simpleicons.org/linear/5E6AD2" },
    { id: 4, name: "Raycast", description: "Supercharge your productivity", logo: "https://cdn.simpleicons.org/raycast/FF6363" },
    { id: 5, name: "Framer", description: "Design high-end websites", logo: "https://cdn.simpleicons.org/framer/0055FF" },
    { id: 6, name: "Vercel", description: "Develop, preview, and ship", logo: "https://cdn.simpleicons.org/vercel/000000" },
    { id: 7, name: "Arc", description: "The browser for the internet", logo: "https://cdn.simpleicons.org/arc/7B39ED" },
    { id: 8, name: "Discord", description: "Your place to talk and hang out", logo: "https://cdn.simpleicons.org/discord/5865F2" },
    { id: 9, name: "GitHub", description: "Where the world builds software", logo: "https://cdn.simpleicons.org/github/181717" },
    { id: 10, name: "Next.js", description: "The React framework for web", logo: "https://cdn.simpleicons.org/nextdotjs/000000" },
    { id: 11, name: "Supabase", description: "The open source Firebase", logo: "https://cdn.simpleicons.org/supabase/3ECF8E" },
    { id: 12, name: "Zapier", description: "Automate your work across apps", logo: "https://cdn.simpleicons.org/zapier/FF4A00" },
  ];

  const row1 = allIntegrations.slice(0, 6);
  const row2 = allIntegrations.slice(6, 12);

  const tripledRow1 = [...row1, ...row1, ...row1];
  const tripledRow2 = [...row2, ...row2, ...row2];

  return (
    <>
      <style>{"@keyframes marquee-left { 0% { transform: translateX(0); } 100% { transform: translateX(-33.33%); } } @keyframes marquee-right { 0% { transform: translateX(-33.33%); } 100% { transform: translateX(0); } } .marquee-container:hover .marquee-track { animation-play-state: paused; } .marquee-track-left { animation: marquee-left 40s linear infinite; } .marquee-track-right { animation: marquee-right 40s linear infinite; }"}</style>

      <section className={"w-full bg-white py-20 px-6 md:px-20 font-sans overflow-hidden " + (className || "")}>
        <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row items-center gap-20">

          <div className="w-full lg:w-[38%] flex flex-col justify-center">
            <h2 className="text-[#111111] text-4xl md:text-[48px] font-medium leading-[1.1] mb-4 tracking-tight">
              Plug and play with <br /> 1,000+ integrations
            </h2>
            <p className="text-[#888888] text-[15px] leading-[1.7] max-w-[400px]">
              Connect Kelo AI seamlessly with the tools your team already relies on. From CRMs and analytics to email, payments, and automation platforms.
            </p>
          </div>

          <div className="w-full lg:w-[62%] relative flex items-center justify-center">
            <div className="marquee-container relative w-full min-h-[420px] bg-[#f7f7f8] rounded-[24px] p-8 overflow-hidden flex flex-col justify-center gap-4">

              <div
                className="absolute left-0 top-0 bottom-0 w-[160px] z-[2] pointer-events-none"
                style={{ background: "linear-gradient(to right, #f7f7f8, transparent)" }}
              />
              <div
                className="absolute right-0 top-0 bottom-0 w-[160px] z-[2] pointer-events-none"
                style={{ background: "linear-gradient(to left, #f7f7f8, transparent)" }}
              />

              <div className="marquee-track marquee-track-left flex gap-4 z-[1] w-max">
                {tripledRow1.map((card, idx) => (
                  <IntegrationCard
                    key={card.id + "-r1-" + idx}
                    name={card.name}
                    description={card.description}
                    icon={
                      <img
                        src={card.logo}
                        alt={card.name + " logo"}
                        className="w-6 h-6 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    }
                  />
                ))}
              </div>

              <div className="marquee-track marquee-track-right flex gap-4 z-[1] w-max -ml-[100px]">
                {tripledRow2.map((card, idx) => (
                  <IntegrationCard
                    key={card.id + "-r2-" + idx}
                    name={card.name}
                    description={card.description}
                    icon={
                      <img
                        src={card.logo}
                        alt={card.name + " logo"}
                        className="w-6 h-6 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    }
                  />
                ))}
              </div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[10]">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#00bc7d] via-[#00bc7d]/60 to-[#00bc7d]/20 rounded-xl blur-md opacity-25 group-hover:opacity-50 transition duration-500" />
                  <button className="relative flex items-center gap-2 bg-[#0a1118] text-white px-6 py-3 rounded-xl text-[13px] font-bold tracking-tight hover:bg-black transition-colors">
                    Explore All Integrations
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}