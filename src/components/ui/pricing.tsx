"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Shield, Globe } from "lucide-react";

interface Plan {
  name: string;
  code: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  accent: string;
  popular?: boolean;
}

export default function Pricing03Kelo({ className }: { className?: string }) {
  const plans: Plan[] = [
    {
      name: "Starter",
      code: "01_ESSENTIAL",
      price: "499",
      period: "One-time",
      description: "Foundational AI for small-scale operations.",
      features: ["2 core automations", "Single tool sync", "Basic logic engine", "Standard support"],
      accent: "#00bc7d"
    },
    {
      name: "Professional",
      code: "02_ADVANCED",
      price: "1,500",
      period: "One-time",
      description: "High-performance agents for growing teams.",
      features: ["Unlimited agents", "Multi-tool mesh", "Neural logic engine", "Priority support", "Custom training"],
      accent: "#00bc7d",
      popular: true
    },
    {
      name: "Enterprise",
      code: "03_CUSTOM",
      price: "Custom",
      period: "Contact us",
      description: "Full-scale infrastructure for global deployment.",
      features: ["Dedicated compute", "On-premise options", "SLA guarantees", "24/7 direct line"],
      accent: "#111"
    }
  ];

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" crossOrigin="anonymous" />

      <section className={"bg-white py-24 px-6 md:px-20 text-[#111] overflow-hidden " + (className || "")} style={{ fontFamily: "'Inter', sans-serif" }}>
        <style>{"\n          .tech-grid {\n            display: grid;\n            grid-template-columns: repeat(3, 1fr);\n            gap: 20px;\n          }\n          .tech-card {\n            border: 1px solid #eee;\n            border-radius: 12px;\n            padding: 48px;\n            transition: all 0.4s ease;\n            position: relative;\n            overflow: hidden;\n          }\n          .tech-card:hover {\n            background: #f9f9f9;\n            border-color: #00bc7d;\n          }\n          .mono {\n            font-family: 'JetBrains Mono', monospace;\n          }\n          @media (max-width: 1024px) {\n            .tech-grid {\n              grid-template-columns: 1fr;\n            }\n          }\n        "}</style>

        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-[#00bc7d]" />
            <h2 className="text-[48px] font-medium tracking-tight leading-tight text-[#111]">
              Predictable Investment.
            </h2>
          </div>

          <div className="tech-grid">
            {plans.map((plan: Plan, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const }}
                viewport={{ once: true }}
                className="tech-card group"
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-[#00bc7d] text-black mono text-[9px] font-bold px-3 py-1 uppercase tracking-tighter">
                    Recommended
                  </div>
                )}

                <div className="mb-12">
                  <p className="mono text-[10px] text-[#777] mb-2 tracking-widest">{plan.code}</p>
                  <h3 className="text-2xl font-bold tracking-tight mb-4">{plan.name}</h3>
                  <p className="text-[#444] text-sm leading-relaxed min-h-[40px]">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-12">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold tracking-tighter">
                      {plan.price !== "Custom" && "$"}
                      {plan.price}
                    </span>
                    <span className="text-[#999] mono text-[10px] uppercase tracking-widest">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-12">
                  <p className="mono text-[9px] text-[#999] uppercase tracking-[0.2em] font-bold">Specifications</p>
                  <div className="space-y-3">
                    {plan.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-[#666] group-hover:text-black transition-colors">
                        <Plus className="w-3 h-3 text-[#ccc] group-hover:text-[#00bc7d]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  className={"w-full py-4 px-6 mono text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 rounded-full " + (plan.popular ? "bg-[#00bc7d] text-white hover:bg-black hover:text-white" : "bg-gray-50 text-black hover:bg-[#00bc7d] hover:text-white border border-gray-200")}
                >
                  Initialize_Plan
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row justify-between items-center p-8 border border-[#eee] bg-[#f9f9f9] rounded-sm">
            <div className="flex items-center gap-8 mb-6 md:mb-0">
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-[#ccc]" />
                <span className="mono text-[10px] text-[#777] uppercase tracking-widest">Global Node Access</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-[#ccc]" />
                <span className="mono text-[10px] text-[#777] uppercase tracking-widest">End-to-End Encryption</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[#999] text-xs italic">Need something different?</span>
              <button className="text-black mono text-[10px] uppercase tracking-widest border-b border-[#00bc7d] pb-1 hover:text-[#00bc7d] transition-colors">
                Request_Custom_Build
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
