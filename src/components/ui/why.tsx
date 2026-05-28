"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Counter = ({ value, suffix = "", delay = 0 }: { value: number; suffix?: string; delay?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        const controls = animate(0, value, {
          duration: 1.2,
          ease: "easeOut" as const,
          onUpdate(val: number) {
            setCount(Math.floor(val));
          },
        });
        return () => controls.stop();
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, value, delay]);

  return (
    <span ref={ref} className="font-heading text-[42px] font-bold leading-[48px] tracking-[-2px] text-[#0F0F0F]">
      {count}{suffix}
    </span>
  );
};

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  body: string;
}

interface StatCardProps {
  stat: StatItem;
  index: number;
  isInView: boolean;
}

const StatCard = ({ stat, index, isInView }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-8 p-6 sm:px-8 sm:py-6 rounded-[16px] bg-white shadow-sm hover:shadow-md transition-shadow duration-300 flex-1"
    >
      <div className="flex flex-col gap-1.5 w-full sm:w-[176px] shrink-0">
        <Counter value={stat.value} suffix={stat.suffix} delay={0.5 + index * 0.2} />
        <span className="font-sans text-base font-semibold text-[#525252] leading-none">{stat.label}</span>
      </div>

      <div className="font-sans text-base leading-[24px] text-[#525252] w-full lg:max-w-[446px]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
        >
          {stat.body}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default function WhyChooseUs01Fable({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const stats: StatItem[] = [
    {
      value: 96,
      suffix: "%",
      label: "Team Satisfaction",
      body: "Trusted by product teams to streamline workflows, improve collaboration, and deliver better results with faster execution across teams and departments."
    },
    {
      value: 59,
      suffix: "k+",
      label: "Projects Managed",
      body: "Helping product teams organize projects efficiently, stay aligned, and move from planning to launch faster and smarter with better visibility."
    },
    {
      value: 97,
      suffix: "k+",
      label: "Tasks Completed",
      body: "Enabling teams to manage tasks seamlessly, improve productivity, and keep projects moving forward consistently without delays or unnecessary bottlenecks."
    },
    {
      value: 68,
      suffix: "M+",
      label: "Users Worldwide",
      body: "Used by modern teams worldwide to collaborate smoothly, automate workflows, and scale product development confidently every day across organizations."
    }
  ];

  return (
    <>
      <section
        id="WhyChooseUs01Fable"
        ref={sectionRef}
        className={"w-full flex flex-col items-center bg-[#F8F4F0] py-[60px] px-6 sm:px-12 lg:py-[120px] lg:px-[96px] gap-10 lg:gap-[80px] overflow-hidden " + (className || "")}
      >
        {/* Heading Container */}
        <div className="w-full max-w-[1248px] flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
          <div className="flex flex-col items-start gap-4 w-full lg:max-w-[824px]">
            <h2 className="font-heading text-[32px] sm:text-[50px] font-semibold leading-[1.1] sm:leading-[58px] tracking-[-1.5px] sm:tracking-[-3px] text-[#0F0F0F] w-full lg:max-w-[824px]">
              Powering high-performing product teams worldwide
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="font-sans text-base sm:text-[18px] font-normal leading-[28px] text-[#525252] w-full lg:max-w-[612px]"
            >
              Thousands of teams use YourBrand to streamline workflows, improve collaboration, and ship better products faster.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(255, 77, 0, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="group relative flex items-center gap-2 bg-[#FF4D00] text-white px-8 py-4 rounded-[12px] cursor-pointer transition-all duration-300"
          >
            <span className="font-sans text-base font-semibold">More about us</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.div>
        </div>

        {/* Features Container */}
        <div className="w-full max-w-[1248px] flex flex-col lg:flex-row items-center gap-6">

          {/* Left Animated Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            className="relative w-full lg:w-[506px] h-auto lg:h-[552px] rounded-[20px] overflow-hidden"
          >
            <img
              src="https://pub-2df60d97ace544a68c00aa294c98f8e5.r2.dev/Fable/All%20SVG/page02-whyus-leftcard.svg"
              alt="Why Us Feature"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Right Stats Container */}
          <div className="flex flex-col gap-4 w-full lg:flex-1 lg:h-[552px] justify-between">
            {stats.map((stat: StatItem, index: number) => (
              <StatCard key={index} stat={stat} index={index} isInView={isInView} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}