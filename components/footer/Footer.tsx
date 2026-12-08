"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getSortedProjects } from "@/data/projects";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const projects = getSortedProjects();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-canvas overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 border-l border-r border-line divide-y md:divide-y-0 md:divide-x divide-line">
        <div className="md:col-span-5 p-8 flex flex-col justify-between gap-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-6 h-6"
                aria-hidden="true"
              >
                <path
                  d="M7 9H25V13.2H11.8V15H25V23H7V18.8H20.2V17H7V9Z"
                  className="fill-ink"
                />
                <rect x="22" y="5.5" width="3" height="2" className="fill-brand" />
              </svg>
              <span className="font-sans font-bold text-[16px] text-ink">
                {siteConfig.fullName}
              </span>
            </Link>
            <p className="mt-3 text-[14px] leading-[1.6] text-ink-secondary max-w-[360px]">
              Computer Science undergraduate at Manipal University Jaipur
              building practical web &amp; mobile products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-2.5 px-3.5 py-2 border border-line bg-surface hover:border-brand/60 hover:bg-elevated font-mono text-[11px] tracking-[0.06em] text-ink transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-brand" />
                  <span className="text-brand">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand transition-colors" />
                  <span>{siteConfig.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="hidden md:block md:col-span-4 p-8">
          <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted mb-4">
            SELECTED PROJECTS
          </h3>
          <ul className="space-y-2.5">
            {projects.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group inline-flex items-center gap-2.5 text-[14px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span
                    style={{ backgroundColor: project.accentColor }}
                    className="w-1.5 h-1.5 transition-transform duration-200 group-hover:scale-150"
                  />
                  <span>{project.shortName}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 p-8 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted mb-4">
              CONNECT
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start inline-flex items-center gap-2 px-3 py-1.5 border border-line bg-surface hover:bg-elevated hover:border-line-strong font-mono text-[10px] tracking-[0.12em] uppercase text-ink-secondary hover:text-ink transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 xl:pr-56 pt-6 pb-4 flex items-end justify-between gap-4">
          <p className="font-sans font-extrabold text-[clamp(2rem,7.5vw,5.5rem)] leading-[0.9] tracking-[-0.04em] text-ink/10 hover:text-ink/20 transition-colors select-none uppercase">
            {siteConfig.name}
          </p>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted pb-1 shrink-0">
            © 2026 · JAIPUR, IN
          </span>
        </div>
      </div>
    </footer>
  );
}
