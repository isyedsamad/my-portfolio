"use client";

import Image from "next/image";
import { techStackIcons } from "@/data/skills";

export function TechStackMarquee() {
  const trackItems = [...techStackIcons, ...techStackIcons];

  return (
    <div className="relative border-t border-line bg-canvas overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-24 z-10 bg-gradient-to-r from-canvas to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-24 z-10 bg-gradient-to-l from-canvas to-transparent"
      />

      <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
        {trackItems.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="group flex items-center gap-2.5 px-5 py-3.5 border-r border-line bg-canvas hover:bg-surface transition-colors shrink-0"
          >
            <div className="w-5 h-5 relative shrink-0 flex items-center justify-center">
              <Image
                src={item.src}
                alt={item.name}
                width={20}
                height={20}
                className="w-5 h-5 object-contain opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-secondary group-hover:text-ink whitespace-nowrap transition-colors">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
