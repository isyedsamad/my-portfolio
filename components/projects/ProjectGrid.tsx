"use client";

import { motion } from "framer-motion";
import { getSortedProjects } from "@/data/projects";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import { padIndex } from "@/lib/utils";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid() {
  const projects = getSortedProjects();

  return (
    <section id="work" className="bg-canvas">
      <SectionHeader
        number="02"
        title="SELECTED WORK"
        meta={`${padIndex(projects.length)} INITIAL PROJECTS · SOFTWARE & PRODUCT ENGINEERING`}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-12 pb-10 md:pt-16 md:pb-12 xl:pr-56">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <h2 className="font-sans font-extrabold text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] tracking-[-0.03em] text-ink">
            Things I&apos;ve built.
            <br />
            Problems I&apos;ve <span className="text-brand">solved.</span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.6] text-ink-secondary max-w-[540px]">
            A collection of software products, engineering projects, and
            solutions built around real-world problems.
          </p>
        </motion.div>
      </div>

      <div className="w-full border-t border-line">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              hasRightBorder={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
