"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import { cn, padIndex } from "@/lib/utils";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: Project;
  index: number;
  hasRightBorder: boolean;
}

export function ProjectCard({ project, index, hasRightBorder }: ProjectCardProps) {
  return (
    <motion.article
      id={`project-${project.slug}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={cn(
        "relative scroll-mt-20 border-b border-line bg-canvas",
        hasRightBorder && "lg:border-r lg:border-line"
      )}
    >
      <Link
        href={`/work/${project.slug}`}
        className="group relative block h-full focus:outline-none focus-visible:ring-1 focus-visible:ring-brand"
      >
        <div
          style={{ backgroundColor: project.accentColor }}
          className="absolute top-0 inset-x-0 h-[2px] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <span
            style={{ backgroundColor: project.accentColor }}
            className="inline-flex items-center justify-center px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FFFFFF]"
          >
            {padIndex(index + 1)}
          </span>
          <span className="font-mono text-[10px] md:text-[11px] tracking-[0.12em] uppercase text-ink-muted text-right">
            {project.category}
          </span>
        </div>

        <ProjectPreview project={project} />

        <div className="px-6 md:px-8 pt-10 pb-8">
          <h3 className="font-sans font-extrabold text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.035em] text-ink">
            <span>{project.namePrimary}</span>
            <span style={{ color: project.accentColor }}>{project.nameAccent}</span>
          </h3>

          <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary max-w-[580px]">
            {project.description}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              style={{
                borderColor: `${project.accentColor}55`,
                color: project.accentColor,
              }}
              className="px-2.5 py-1 border bg-surface font-mono text-[10px] tracking-[0.1em] uppercase"
            >
              {project.status}
            </span>

            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 border border-line bg-surface font-mono text-[10px] tracking-[0.1em] uppercase text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-secondary group-hover:text-ink transition-colors duration-250">
            <span>EXPLORE {project.shortName}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
