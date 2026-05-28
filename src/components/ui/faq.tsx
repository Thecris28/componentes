"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Headset, CreditCard, Plus, ArrowUpRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQData {
  [key: string]: FAQItem[];
}

const faqData: FAQData = {
  product: [
    {
      question: "Is there a free trial?",
      answer: "Yes, we offer a 14-day free trial with full access to all features. No credit card required to get started."
    },
    {
      question: "How long does setup take?",
      answer: "Most teams are up and running in under 30 minutes. Our onboarding wizard guides you through every step."
    },
    {
      question: "Can I integrate Golive with my current tools?",
      answer: "Absolutely. Golive integrates with 50+ tools including Slack, Notion, Jira, and Google Workspace."
    },
    {
      question: "What happens after the trial ends?",
      answer: "You'll be prompted to choose a plan. Your data is always safe and you can export everything anytime."
    },
    {
      question: "Is Golive secure enough for enterprise use?",
      answer: "Yes. We're SOC 2 Type II certified, offer SSO, role-based access controls, and 99.9% uptime SLA."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We offer email support for all plans, live chat for Pro, and a dedicated success manager for Enterprise."
    }
  ],
  support: [
    {
      question: "How do I contact technical support?",
      answer: "You can reach our technical support team via the in-app chat or by emailing support@golive.com. Pro and Enterprise users have access to priority 24/7 support."
    },
    {
      question: "Do you offer training for large teams?",
      answer: "Yes, we provide custom onboarding sessions and dedicated training workshops for Enterprise customers to ensure smooth adoption across your organization."
    },
    {
      question: "Where can I find the documentation?",
      answer: "Our comprehensive help center and API documentation are available at docs.golive.com, featuring step-by-step guides and video tutorials."
    }
  ],
  payments: [
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express) and offer invoice-based billing for Enterprise customers."
    },
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time from your billing settings. Changes are reflected immediately and prorated accordingly."
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer: "Absolutely. We offer a 50% discount for registered non-profit organizations and educational institutions. Contact our sales team to apply."
    }
  ]
};

export default function FAQ03Kelo({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState("product");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const tabs = [
    { id: "product", label: "Product", icon: <Monitor className="w-4 h-4" /> },
    { id: "support", label: "Support", icon: <Headset className="w-4 h-4" /> },
    { id: "payments", label: "Payments", icon: <CreditCard className="w-4 h-4" /> }
  ];

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <section className={"w-full bg-white py-16 px-8 md:py-24 md:px-20 font-sans " + (className || "")}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[42%_55%] gap-16 items-start">

          {/* LEFT COLUMN */}
          <div className="flex flex-col h-full min-h-[500px]">
            <div>
              <h2 className="text-[40px] md:text-[48px] font-extrabold text-[#0d0d0d] leading-[1.1] mt-3 tracking-tight">
                All You Need <br /> to Know
              </h2>
              <p className="text-gray-500 text-[15px] leading-relaxed mt-4 max-w-[340px]">
                Quick answers to help you get the most out of your unified workspace
              </p>
            </div>

            {/* Support CTA Card */}
            <div className="mt-auto pt-20 lg:pt-0">
              <div className="bg-[#f5f5f5] rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center gap-5">
                <div className="flex -space-x-2.5">
                  {[
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                  ].map((src: string, i: number) => (
                    <img
                      key={i}
                      src={src}
                      alt="Support team member"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-[#111] text-[14px] font-semibold">Have more questions?</h4>
                  <p className="text-gray-400 text-[13px]">Contact our support team</p>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6450dc] to-[#dc5078] rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                  <button className="relative bg-[#00bc7d] text-white rounded-full px-5 py-3 text-[13px] font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                    Contact Us <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {/* Category Tabs */}
            <div className="flex border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setOpenIndex(0);
                  }}
                  className={"flex items-center gap-2 px-5 py-3 text-[14px] font-semibold transition-all relative " + (activeTab === tab.id ? "text-[#00bc7d]" : "text-gray-400 hover:text-gray-600")}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00bc7d]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="mt-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {faqData[activeTab].map((item: FAQItem, index: number) => (
                    <div key={index} className="border-b border-gray-50 last:border-0">
                      <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full py-5 flex items-center justify-between text-left group"
                      >
                        <span className={"text-[15px] transition-colors " + (openIndex === index ? "text-[#111] font-medium" : "text-gray-700 group-hover:text-black")}>
                          {item.question}
                        </span>
                        <motion.div
                          animate={{ rotate: openIndex === index ? 45 : 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" as const }}
                          className="text-gray-400"
                        >
                          <Plus className="w-5 h-5" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {openIndex === index && (
                          <motion.div
                            key={"answer-" + index}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" as const }}
                            className="overflow-hidden"
                          >
                            <p className="text-gray-500 text-[14px] leading-relaxed pb-5 pr-8">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}