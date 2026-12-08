"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const rulerTicks = Array.from({ length: 21 }, (_, index) => index * 5);

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const rawProgress =
        docHeight > 0
          ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
          : 0;
      setProgress(rawProgress);

      if (window.scrollY <= 20) {
        setActiveIndex(0);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveIndex(siteConfig.sectionRail.length - 1);
        return;
      }

      const halfScreen = window.innerHeight * 0.5;
      let currentIdx = 0;

      siteConfig.sectionRail.forEach((section, idx) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= halfScreen) {
          currentIdx = idx;
        }
      });

      setActiveIndex(currentIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const topSections =
    activeIndex === 0 ? [] : siteConfig.sectionRail.slice(0, activeIndex + 1);
  const bottomSections = siteConfig.sectionRail.slice(activeIndex + 1);
  const paddedProgress = String(Math.round(progress)).padStart(3, "0");

  return (
    <aside
      aria-label="Section progress indicator"
      className="hidden lg:flex fixed right-0 top-[54px] bottom-0 z-40 pointer-events-none select-none"
    >
      <div className="relative w-36 h-full">
        {topSections.length > 0 && (
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse at top right, var(--rail-glow) 0%, var(--rail-glow-mid) 45%, transparent 75%)",
            }}
            className="absolute top-0 right-0 w-44 h-40 pointer-events-none"
          />
        )}

        <div className="absolute inset-y-0 right-0 w-8 py-4 flex flex-col justify-between">
          {rulerTicks.map((tick) => {
            const isMajor = tick % 10 === 0;
            return (
              <div
                key={tick}
                className="flex items-center justify-end gap-1"
              >
                {isMajor && (
                  <span className="font-mono text-[9px] text-ink-muted leading-none">
                    {tick}
                  </span>
                )}
                <span
                  className={cn(
                    "block h-px",
                    isMajor ? "w-2.5 bg-ink-muted/75" : "w-1 bg-line"
                  )}
                />
              </div>
            );
          })}

          <div
            style={{ top: `calc(16px + ${progress / 100} * (100% - 32px))` }}
            className="absolute right-0 left-[-6px] -translate-y-1/2 flex flex-col items-end transition-[top] duration-75 ease-out"
          >
            <div className="w-full h-[2px] bg-brand shadow-[0_0_8px_rgba(117,165,255,0.6)]" />
            <span className="mt-1 pr-1 font-mono text-[9px] font-medium tracking-[0.04em] text-brand">
              {paddedProgress}%
            </span>
          </div>
        </div>

        <div className="relative h-full flex flex-col justify-between py-5 pr-9 text-right">
          <div className="flex flex-col items-end gap-1 pointer-events-auto">
            {topSections.map((section, idx) => {
              const isActive = idx === activeIndex;
              return (
                <a
                  key={section.id}
                  href={`/#${section.id}`}
                  className={cn(
                    "uppercase transition-all duration-200 block leading-none whitespace-nowrap",
                    isActive
                      ? "font-sans text-[16px] font-extrabold tracking-[-0.02em] text-ink mt-1"
                      : "font-sans text-[10px] font-semibold tracking-[0.08em] text-ink-muted hover:text-ink-secondary"
                  )}
                >
                  {section.label}
                </a>
              );
            })}
          </div>

          <div className="flex flex-col items-end gap-1 pointer-events-auto">
            {bottomSections.map((section) => (
              <a
                key={section.id}
                href={`/#${section.id}`}
                className="font-sans text-[10px] font-semibold tracking-[0.08em] uppercase text-ink-muted hover:text-ink-secondary transition-colors block leading-tight whitespace-nowrap"
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
