import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/projects";
import { padIndex } from "@/lib/utils";
import { ProjectGallery } from "./ProjectGallery";
import { ShareProjectButton } from "./ShareProjectButton";

interface ProjectCaseStudyProps {
  project: Project;
  nextProject?: Project;
}

export function ProjectCaseStudy({ project, nextProject }: ProjectCaseStudyProps) {
  return (
    <main className="pt-[54px] min-h-screen bg-canvas">
      <div className="border-b border-line bg-canvas">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-12 flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO SELECTED WORK</span>
          </Link>

          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
            PROJECT {padIndex(project.displayOrder)}
          </span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            style={{ backgroundColor: project.accentColor }}
            className="px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#FFFFFF]"
          >
            {padIndex(project.displayOrder)}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
            {project.category}
          </span>
        </div>

        <h1 className="font-sans font-extrabold text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-ink">
          <span>{project.namePrimary}</span>
          <span style={{ color: project.accentColor }}>{project.nameAccent}</span>
        </h1>

        <p className="mt-5 text-[17px] md:text-[19px] leading-[1.6] text-ink-secondary max-w-[760px]">
          {project.longDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span
            style={{
              borderColor: `${project.accentColor}66`,
              color: project.accentColor,
            }}
            className="px-3 py-1 border bg-surface font-mono text-[10px] tracking-[0.12em] uppercase"
          >
            {project.status}
          </span>
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 border border-line bg-surface font-mono text-[10px] tracking-[0.12em] uppercase text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.externalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-cta text-cta-ink hover:bg-cta-hover font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
          <ShareProjectButton
            projectName={project.name}
            description={project.description}
          />
        </div>

        {project.metrics.length > 0 && (
          <section className="mt-12 border border-line bg-surface">
            <div className="px-5 py-3 border-b border-line flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                VERIFIED PRODUCT METRICS
              </span>
              <span
                style={{ backgroundColor: project.accentColor }}
                className="w-2 h-2 inline-block"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="p-5 border-b border-line lg:border-b-0">
                  <p className="font-sans font-extrabold text-[26px] md:text-[32px] tracking-tight text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-line pt-12">
          <div className="lg:col-span-7 space-y-10">
            {project.caseStudySections.map((section) => (
              <section key={section.title}>
                <h2 className="font-sans font-bold text-[22px] md:text-[26px] tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.7] text-ink-secondary">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          <aside className="lg:col-span-5">
            {project.features.length > 0 && (
              <div className="border border-line bg-surface p-6">
                <h2 className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted mb-5">
                  KEY CAPABILITIES & FEATURES
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[14px] leading-[1.5] text-ink"
                    >
                      <Check
                        style={{ color: project.accentColor }}
                        className="w-4 h-4 mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <ProjectGallery project={project} />

        {nextProject && (
          <div className="pt-10 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
              NEXT PROJECT IN ARCHIVE
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 font-sans font-bold text-[20px] md:text-[24px] text-ink hover:text-brand transition-colors"
            >
              <span>
                {padIndex(nextProject.displayOrder)} — {nextProject.name}
              </span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
