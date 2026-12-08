"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { MobileNavbar } from "./MobileNavbar";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const isWorkDetail = pathname.startsWith("/work/");
  const [scrolledSection, setScrolledSection] = useState<string>("home");
  const activeSection = isWorkDetail ? "work" : scrolledSection;

  useEffect(() => {
    if (isWorkDetail) {
      return;
    }

    const sectionIds = ["home", "work", "about", "experience", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = "home";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          if (scrollY >= top) {
            current = id;
          }
        }
      }

      setScrolledSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isWorkDetail]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[54px] bg-canvas/95 backdrop-blur-sm border-b border-line">
      <div className="h-full flex items-center justify-between">
        <div className="flex items-center h-full">
          <Link
            href="/"
            aria-label="Syed Samad Home"
            className="flex items-center gap-3 px-4 h-full border-r border-line hover:bg-surface transition-colors"
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="w-6 h-6 shrink-0"
              aria-hidden="true"
            >
              <path
                d="M7 9H25V13.2H11.8V15H25V23H7V18.8H20.2V17H7V9Z"
                className="fill-ink"
              />
              <rect x="22" y="5.5" width="3" height="2" className="fill-brand" />
            </svg>
            <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-ink whitespace-nowrap">
              {siteConfig.name}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2 px-4 lg:px-6"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "font-mono text-[11px] tracking-[0.12em] uppercase px-2.5 py-1 transition-colors",
                    isActive
                      ? "bg-cta text-cta-ink font-semibold"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center h-full">
          <div className="hidden md:flex items-center h-full border-l border-line">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="group relative flex items-center justify-center w-[52px] h-full border-r border-line text-ink-secondary hover:text-ink hover:bg-surface transition-colors duration-200"
            >
              <GithubIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span className="absolute bottom-0 inset-x-0 h-[2px] bg-ink-muted" />
              <span className="pointer-events-none absolute top-[54px] right-0 px-2.5 py-1 bg-surface border border-line font-mono text-[10px] tracking-[0.12em] uppercase text-ink whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                GITHUB · @ISYEDSAMAD
              </span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="group relative flex items-center justify-center w-[52px] h-full border-r border-line text-ink-secondary hover:text-ink hover:bg-surface transition-colors duration-200"
            >
              <LinkedinIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#0A66C2]" />
              <span className="pointer-events-none absolute top-[54px] right-0 px-2.5 py-1 bg-surface border border-line font-mono text-[10px] tracking-[0.12em] uppercase text-ink whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                LINKEDIN · IN/ISYEDSAMAD
              </span>
            </a>
            <ThemeToggle />
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-full px-5 bg-cta text-cta-ink hover:bg-cta-hover font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              VIEW RESUME <ArrowUpRight className="w-4 h-4 ml-2" />
            </a>
          </div>

          <div className="flex md:hidden items-center h-full border-l border-line">
            <ThemeToggle />
            <MobileNavbar activeSection={activeSection} />
          </div>
        </div>
      </div>
    </header>
  );
}
