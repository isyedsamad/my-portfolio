"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface MobileNavbarProps {
  activeSection: string;
}

export function MobileNavbar({ activeSection }: MobileNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        className="flex md:hidden items-center justify-center w-[54px] h-[54px] text-ink hover:bg-elevated transition-colors"
      >
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[54px] z-50 bg-canvas border-b border-line md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-line">
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-6 py-4 font-mono text-[12px] tracking-[0.14em] uppercase transition-colors flex items-center justify-between",
                    isActive
                      ? "bg-cta text-cta-ink font-semibold"
                      : "text-ink-secondary hover:text-ink hover:bg-surface"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-3 border-t border-line divide-x divide-line">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-secondary hover:text-ink hover:bg-surface"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-secondary hover:text-ink hover:bg-surface"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LINKEDIN</span>
            </a>
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-3.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase bg-cta text-cta-ink"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
