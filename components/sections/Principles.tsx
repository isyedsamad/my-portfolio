"use client";

import { motion } from "framer-motion";
import { Target, Layers, Users, Rocket } from "lucide-react";
import { principlesData, type Principle } from "@/data/principles";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

function PrincipleIcon({ icon }: { icon: Principle["icon"] }) {
  switch (icon) {
    case "target":
      return <Target className="w-4 h-4 text-brand" />;
    case "layers":
      return <Layers className="w-4 h-4 text-brand" />;
    case "users":
      return <Users className="w-4 h-4 text-brand" />;
    case "rocket":
      return <Rocket className="w-4 h-4 text-brand" />;
  }
}

export function Principles() {
  return (
    <section id="principles" className="bg-canvas">
      <SectionHeader
        number="03"
        title="ENGINEERING PRINCIPLES"
        meta="SYSTEMS · USABILITY · EXECUTION"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-9 pb-7 md:pt-11 md:pb-9 xl:pr-56">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <h2 className="font-sans font-extrabold text-[clamp(1.85rem,4vw,3rem)] leading-[1.06] tracking-[-0.03em] text-ink">
            Built with <span className="text-brand">purpose.</span>
          </h2>
          <p className="mt-3 text-[15px] md:text-[16px] leading-[1.55] text-ink-secondary max-w-[520px]">
            Good software isn&apos;t just about making things work. It&apos;s
            about making them useful, reliable, and worth using.
          </p>
        </motion.div>
      </div>

      <div className="border-t border-line">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 border-l border-r border-line"
        >
          {principlesData.map((item, idx) => (
            <motion.div
              key={item.number}
              variants={fadeInUp}
              className={`p-5 md:px-7 md:py-6 border-b border-line bg-canvas hover:bg-surface/60 transition-colors ${idx % 2 === 0 ? "md:border-r md:border-line" : ""
                }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 border border-brand/35 bg-brand/10 flex items-center justify-center">
                  <PrincipleIcon icon={item.icon} />
                </div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted">
                  {item.number}
                </span>
              </div>

              <h3 className="font-sans font-bold text-[19px] md:text-[21px] tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-[14px] md:text-[15px] leading-[1.55] text-ink-secondary max-w-[460px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
