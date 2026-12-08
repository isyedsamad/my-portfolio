"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, FileText } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/site";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { TechStackMarquee } from "@/components/sections/TechStackMarquee";

export function HeroSection() {
  return (
    <section
      id="home"
      className="pt-[54px] min-h-screen flex flex-col justify-between bg-canvas"
    >
      <SectionHeader
        number="01"
        title="INTRODUCTION"
        meta="SYED SAMAD · SOFTWARE & PRODUCT ENGINEERING"
      />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-14 my-auto xl:pr-56">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-[780px]"
        >
          <motion.div
            variants={fadeInUp}
            className="mb-5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase"
          >
            <span className="text-ink font-semibold">{siteConfig.name}</span>
            <span className="text-ink-muted">/</span>
            <span className="text-ink-secondary">{siteConfig.role}</span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-sans font-extrabold text-[clamp(2.75rem,6.5vw,5.125rem)] leading-[1.03] tracking-[-0.035em] text-ink"
          >
            Building ideas.
            <br />
            Engineering <span className="text-brand">impact.</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-2 sm:mt-6 text-[16px] md:text-[18px] leading-[1.6] text-ink-secondary max-w-3xl"
          >
            From running live university exams for 8,000+ students to shipping
            Android apps with 30K+ downloads - I build fast, practical software
            for messy real-world workflows.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-4 sm:mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-cta text-cta-ink hover:bg-cta-hover font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>EXPLORE PROJECTS</span>
            </a>

            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-line bg-surface hover:bg-elevated hover:border-line-strong text-ink font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-ink-secondary" />
              <span>VIEW RESUME</span>
            </a>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-line bg-surface hover:bg-elevated hover:border-line-strong text-ink font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5 text-ink-secondary" />
              <span>GITHUB </span><span className="hidden sm:block">PROFILE</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-8 pt-6 border-t border-line/70 space-y-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted"
          >
            <p>COMPUTER SCIENCE · B.TECH · BATCH 2028</p>
            <p className="text-ink-secondary/80">
              FULL-STACK DEVELOPMENT · BACKEND ENGINEERING · PRODUCT BUILDING
            </p>
          </motion.div>
        </motion.div>
      </div>

      <TechStackMarquee />
    </section>
  );
}
