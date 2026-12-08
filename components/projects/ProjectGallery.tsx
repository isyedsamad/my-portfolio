"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { padIndex } from "@/lib/utils";

interface ProjectGalleryProps {
  project: Project;
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const total = project.galleryImages.length;
  const activeItem = activeIdx !== null ? project.galleryImages[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (window.history.state?.galleryOpen) {
          window.history.back();
        } else {
          setActiveIdx(null);
          setZoom(1);
        }
      } else if (event.key === "ArrowRight") {
        setActiveIdx((prev) => (prev === null ? null : (prev + 1) % total));
        setZoom(1);
      } else if (event.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
        setZoom(1);
      }
    };

    const handlePopState = () => {
      setActiveIdx(null);
      setZoom(1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [activeIdx, total]);

  if (total === 0) {
    return null;
  }

  const openModal = (idx: number) => {
    setActiveIdx(idx);
    setZoom(1);
    if (!window.history.state?.galleryOpen) {
      window.history.pushState({ galleryOpen: true }, "");
    }
  };

  const closeModal = () => {
    if (window.history.state?.galleryOpen) {
      window.history.back();
      return;
    }
    setActiveIdx(null);
    setZoom(1);
  };

  const toggleZoom = () => {
    setZoom((prev) => (prev >= 2 ? 1 : Number((prev + 0.5).toFixed(2))));
  };

  return (
    <section className="py-12 md:py-16 border-t border-line">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted block mb-1.5">
            VISUAL ARCHIVE
          </span>
          <h2 className="font-sans font-extrabold text-[24px] md:text-[30px] tracking-tight text-ink">
            Product Gallery &amp;{" "}
            <span style={{ color: project.accentColor }}>Interfaces</span>
          </h2>
        </div>

        <span className="px-3 py-1.5 border border-line bg-surface font-mono text-[11px] tracking-[0.14em] uppercase text-ink-secondary">
          <span style={{ color: project.accentColor }} className="font-semibold">
            {padIndex(total)}
          </span>{" "}
          VIEWS
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.galleryImages.map((item, idx) => (
          <div
            key={item.label}
            className="group border border-line bg-surface overflow-hidden"
          >
            <button
              type="button"
              onClick={() => openModal(idx)}
              aria-label={`Open ${item.label} in full view`}
              className="relative aspect-video w-full overflow-hidden border-b border-line block cursor-zoom-in focus:outline-none focus-visible:ring-1 focus-visible:ring-brand"
            >
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
                  <div
                    className="relative z-10 h-1 w-10"
                    style={{ backgroundColor: project.accentColor }}
                  />
                </div>
              )}

              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-canvas/90 border border-line font-mono text-[10px] tracking-[0.1em] uppercase text-ink">
                  <Maximize2 className="w-3 h-3" />
                  <span>ZOOM</span>
                </span>
              </div>
            </button>

            <div className="p-5">
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: project.accentColor }}
                  className="px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#FFFFFF]"
                >
                  {padIndex(idx + 1)}
                </span>
                <p
                  style={{ color: project.accentColor }}
                  className="font-sans font-bold text-[15px] md:text-[16px] tracking-tight"
                >
                  {item.label}
                </p>
              </div>
              <p className="mt-2 text-[13px] md:text-[14px] leading-[1.55] text-ink-secondary">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {activeIdx !== null && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
          className="fixed inset-0 z-50 bg-[#0A0B0D]/95 backdrop-blur-sm flex flex-col"
        >
          <div className="h-[54px] px-4 md:px-8 border-b border-[#292B30] flex items-center justify-between gap-4 bg-[#111214]">
            <button
              type="button"
              onClick={closeModal}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#F5F5F5] hover:text-[#75A5FF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK TO GALLERY</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-[#747780]">
                {padIndex(activeIdx + 1)} / {padIndex(total)}
              </span>
              <span
                style={{ color: project.accentColor }}
                className="font-sans font-bold text-[14px]"
              >
                {activeItem.label}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="p-2 border border-[#292B30] bg-[#17181B] text-[#F5F5F5] hover:bg-[#1D1F23] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 font-mono text-[11px] text-[#A1A3AA] min-w-[46px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                disabled={zoom >= 2.5}
                aria-label="Zoom in"
                className="p-2 border border-[#292B30] bg-[#17181B] text-[#F5F5F5] hover:bg-[#1D1F23] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-auto flex items-center justify-center p-4 md:p-10">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx((activeIdx - 1 + total) % total);
                    setZoom(1);
                  }}
                  aria-label="Previous image"
                  className="fixed left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 border border-[#292B30] bg-[#111214]/90 text-[#F5F5F5] hover:bg-[#1D1F23] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx((activeIdx + 1) % total);
                    setZoom(1);
                  }}
                  aria-label="Next image"
                  className="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 border border-[#292B30] bg-[#111214]/90 text-[#F5F5F5] hover:bg-[#1D1F23] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              onClick={toggleZoom}
              style={{ transform: `scale(${zoom})` }}
              className="relative w-full max-w-[1200px] aspect-video transition-transform duration-200 ease-out origin-center cursor-zoom-in"
            >
              {activeItem.src && (
                <Image
                  src={activeItem.src}
                  alt={activeItem.label}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>
          </div>

          <div className="px-6 py-3 border-t border-[#292B30] bg-[#111214] text-center">
            <p className="text-[13px] text-[#A1A3AA]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
