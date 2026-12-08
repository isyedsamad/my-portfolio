import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="relative w-full">
      <div className="relative aspect-video w-full overflow-hidden border-t border-b border-line bg-surface">
        {project.heroImage ? (
          <Image
            src={project.heroImage}
            alt={`${project.name} interface preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div
            style={{ backgroundColor: project.surfaceTint }}
            className="w-full h-full relative flex flex-col justify-between p-6 md:p-8 transition-transform duration-600 ease-out group-hover:scale-[1.05]"
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #292B30 1px, transparent 1px), linear-gradient(to bottom, #292B30 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: project.accentColor }}
                  className="w-2.5 h-2.5 inline-block"
                />
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#F5F5F5]/80">
                  {project.name}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#A1A3AA]/70">
                {project.isConfigurablePlaceholder ? "RESERVED SLOT" : "PREVIEW PLACEHOLDER"}
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
              <div
                style={{ borderColor: project.accentColor }}
                className="w-20 h-20 border flex items-center justify-center bg-[#111214]/70"
              >
                <span
                  style={{ color: project.accentColor }}
                  className="font-mono text-[18px] font-semibold tracking-[0.14em]"
                >
                  {project.iconCode}
                </span>
              </div>
              <span className="mt-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#A1A3AA]/80">
                {project.category}
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#A1A3AA]/70">
                {project.technologies.slice(0, 3).join(" · ")}
              </span>
              <span
                style={{ backgroundColor: project.accentColor }}
                className="h-1 w-12 inline-block"
              />
            </div>
          </div>
        )}

        <div
          style={{ backgroundColor: project.accentColor }}
          className="absolute inset-0 opacity-0 group-hover:opacity-[0.12] transition-opacity duration-350 ease-out pointer-events-none"
        />

        <div className="absolute top-3.5 right-3.5 z-10 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-canvas/90 border border-line font-mono text-[10px] tracking-[0.12em] uppercase text-ink">
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>

      <div
        style={
          project.logo
            ? project.logoFullBleed
              ? undefined
              : { backgroundColor: "#FFFFFF" }
            : { backgroundColor: project.accentColor }
        }
        className={`absolute -bottom-7 left-6 md:left-8 z-10 w-14 h-14 rounded-[12px] border-[3px] border-canvas overflow-hidden flex items-center justify-center shadow-lg transition-transform duration-300 ease-out group-hover:scale-105 ${
          project.logo && !project.logoFullBleed ? "p-2" : ""
        }`}
      >
        {project.logo ? (
          project.logoFullBleed ? (
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          )
        ) : (
          <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#FFFFFF]">
            {project.iconCode}
          </span>
        )}
      </div>
    </div>
  );
}
