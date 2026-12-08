"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Network, Boxes, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { skillDomains, type SkillItem } from "@/data/skills";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

function SkillFallbackIcon({ type }: { type: SkillItem["lucideIcon"] }) {
  switch (type) {
    case "network":
      return <Network className="w-3.5 h-3.5 text-brand shrink-0" />;
    case "boxes":
      return <Boxes className="w-3.5 h-3.5 text-brand shrink-0" />;
    case "shield":
      return <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />;
    default:
      return null;
  }
}

export function AboutExpertise() {
  return (
    <section id="about" className="bg-canvas">
      <SectionHeader
        number="04"
        title="ABOUT & EXPERTISE"
        meta="MANIPAL UNIVERSITY JAIPUR · CGPA 9.45 / 10"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-14 md:py-20 xl:pr-56">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <h2 className="font-sans font-extrabold text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.03em] text-ink">
              Curious by nature.
              <br />
              Engineer by <span className="text-brand">choice.</span>
            </h2>

            <p className="mt-5 text-[16px] md:text-[17px] leading-[1.65] text-ink-secondary">
              Software Engineer and Computer Science Undergraduate at Manipal
              University Jaipur building full-stack and Android products adopted
              by 5+ schools, 3,200+ students, and 30K+ app users.
            </p>

            <div className="mt-8 border border-line bg-surface divide-y divide-line">
              <div className="p-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  DEGREE
                </span>
                <span className="font-sans text-[14px] font-medium text-ink text-right">
                  {siteConfig.education.degree}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  INSTITUTION
                </span>
                <span className="font-sans text-[14px] font-medium text-ink text-right">
                  {siteConfig.education.institution}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  COHORT
                </span>
                <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-ink-secondary text-right">
                  {siteConfig.education.batch}
                </span>
              </div>
              <div className="p-5 flex items-center justify-between gap-4 bg-canvas/40">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  CGPA
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-sans font-extrabold text-[28px] md:text-[32px] leading-none tracking-[-0.03em] text-brand">
                    9.45
                  </span>
                  <span className="font-mono text-[13px] text-ink-muted">
                    / 10
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            id="expertise"
            className="scroll-mt-24 lg:col-span-7 border border-line bg-canvas"
          >
            <div className="px-6 py-4 border-b border-line bg-surface flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                CORE CAPABILITIES
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-brand">
                04 STACKS
              </span>
            </div>

            <div className="divide-y divide-line">
              {skillDomains.map((domain) => (
                <div
                  key={domain.id}
                  className="group px-6 py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start bg-canvas hover:bg-surface/60 transition-colors"
                >
                  <div className="sm:col-span-4 flex items-center gap-3 pt-1">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-brand">
                      {domain.number}
                    </span>
                    <h3 className="font-sans font-bold text-[14px] tracking-tight text-ink">
                      {domain.title}
                    </h3>
                  </div>

                  <div className="sm:col-span-8 flex flex-wrap gap-2">
                    {domain.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-line bg-surface text-[12px] font-medium text-ink"
                      >
                        {item.icon ? (
                          <Image
                            src={item.icon}
                            alt={item.name}
                            width={14}
                            height={14}
                            className="w-3.5 h-3.5 object-contain shrink-0"
                          />
                        ) : (
                          <SkillFallbackIcon type={item.lucideIcon} />
                        )}
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
