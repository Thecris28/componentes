"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="w-full mb-3">
      <button
        onClick={onClick}
        className="w-full text-left bg-[#eaf6ea] rounded-[16px] p-5 md:px-6 md:py-5 transition-all duration-300 flex flex-col"
      >
        <div className="flex items-center gap-4 w-full">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="flex-shrink-0 w-8 h-8 bg-[#d4efd4] rounded-full flex items-center justify-center"
          >
            <Plus size={16} className="text-[#333]" />
          </motion.div>
          <span className="text-[16px] font-semibold text-[#111] leading-tight">
            {question}
          </span>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="faq-answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" as const }}
              className="overflow-hidden"
            >
              <p className="text-[14px] text-[#555] leading-[1.7] mt-3 pl-12">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}

export default function FAQ03Moxo({ className }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqData = [
    {
      question: "How can I make a donation?",
      answer: "You can donate securely through our website using a credit card, PayPal, or bank transfer. We also accept checks and wire transfers for larger contributions."
    },
    {
      question: "Where does my money go?",
      answer: "90% of all donations go directly to our field programs. The remaining 10% covers essential administrative costs and fundraising efforts to ensure long-term sustainability."
    },
    {
      question: "Are my donations tax-deductible?",
      answer: "Yes, we are a registered 501(c)(3) non-profit organization. All donations are tax-deductible to the extent allowed by law in your country."
    },
    {
      question: "Can I volunteer my time?",
      answer: "Absolutely! We have various volunteer opportunities ranging from local community events to international field missions. Visit our 'Get Involved' page for more details."
    },
    {
      question: "How do I receive updates on the impact?",
      answer: "We send out monthly newsletters and publish annual impact reports. You can also follow our social media channels for real-time stories from the field."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className={"w-full bg-white py-24 px-6 md:px-20 font-[Outfit,sans-serif] " + (className || "")}>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left Column - Static Content */}
        <div className="lg:sticky lg:top-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-[#ddd] rounded-full mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
            <span className="text-[#111] text-[13px] font-medium">Charity Support</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] font-extrabold text-[#111] leading-[1.2] tracking-tight mb-6"
          >
            Commonly asked<br />questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#666] text-[14px] max-w-[340px] leading-relaxed mb-8"
          >
            Your support makes a world of difference. Here are answers to some of the most frequent questions about our mission and how you can get involved.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group flex items-center gap-3 bg-[#a8d683] text-[#1b3a2a] px-6 py-3 rounded-full hover:opacity-90 transition-all duration-300"
          >
            <span className="font-bold text-[17px]">Support Our Cause</span>
            <div className="w-[38px] h-[38px] bg-[#1b3a2a] rounded-full flex items-center justify-center text-white group-hover:translate-x-1 transition-transform duration-300">
              <ArrowRight size={20} />
            </div>
          </motion.button>
        </div>

        {/* Right Column - FAQ Accordion */}
        <div className="space-y-3">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}