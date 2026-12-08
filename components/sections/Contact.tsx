"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  return (
    <section id="contact" className="bg-canvas">
      <SectionHeader
        number="06"
        title="GET IN TOUCH"
        meta="OPEN TO COLLABORATION"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-32 xl:pr-56">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-[720px] mx-auto text-center"
        >
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted">
            OPEN TO COLLABORATION · BATCH 2028
          </span>

          <h2 className="mt-5 font-sans font-extrabold text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-ink">
            Let&apos;s build something{" "}
            <span className="text-brand">meaningful.</span>
          </h2>

          <p className="mt-5 text-[16px] md:text-[18px] leading-[1.6] text-ink-secondary max-w-[520px] mx-auto">
            Have an interesting problem, an ambitious idea, or an opportunity to
            collaborate? I&apos;d love to hear about it.
          </p>

          <div className="mt-9">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-cta text-cta-ink hover:bg-cta-hover font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
