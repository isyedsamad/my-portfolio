import Image from "next/image";
import type { Project } from "@/data/projects";
import { padIndex } from "@/lib/utils";

interface ProjectGalleryProps {
  project: Project;
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  if (project.galleryImages.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 border-t border-line">
      <div className="flex items-center justify-between mb-8">
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
          PRODUCT GALLERY & INTERFACES
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
          {padIndex(project.galleryImages.length)} VIEWS
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.galleryImages.map((item, idx) => (
          <div
            key={item.label}
            className="border border-line bg-surface"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-line">
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div
                  style={{ backgroundColor: project.surfaceTint }}
                  className="w-full h-full p-6 flex flex-col justify-between relative"
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #292B30 1px, transparent 1px), linear-gradient(to bottom, #292B30 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      style={{ backgroundColor: project.accentColor }}
                      className="px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FFFFFF]"
                    >
                      {padIndex(idx + 1)}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#A1A3AA]/80">
                      SCREENSHOT SLOT
                    </span>
                  </div>
                  <div className="relative z-10 my-auto text-center">
                    <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#F5F5F5]">
                      {item.label}
                    </p>
                  </div>
                  <div className="relative z-10 h-1 w-10" style={{ backgroundColor: project.accentColor }} />
                </div>
              )}
            </div>

            <div className="p-4">
              <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-ink">
                {item.label}
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-ink-secondary">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
