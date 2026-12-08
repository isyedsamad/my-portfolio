"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Award } from "lucide-react";
import { beyondData, type BeyondEntry } from "@/data/beyond";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import { cn, padIndex } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

type FilterType = "ALL" | BeyondEntry["type"];

export function BeyondCode() {
  const [filter, setFilter] = useState<FilterType>("ALL");

  if (beyondData.length === 0) {
    return null;
  }

  const experienceCount = beyondData.filter((e) => e.type === "EXPERIENCE").length;
  const achievementCount = beyondData.filter((e) => e.type === "ACHIEVEMENT").length;

  const filteredEntries =
    filter === "ALL"
      ? beyondData
      : beyondData.filter((entry) => entry.type === filter);

  const filterTabs: Array<{ id: FilterType; label: string; count: number }> = [
    { id: "ALL", label: "ALL", count: beyondData.length },
    { id: "EXPERIENCE", label: "EXPERIENCE", count: experienceCount },
    { id: "ACHIEVEMENT", label: "ACHIEVEMENTS", count: achievementCount },
  ];

  return (
    <section id="experience" className="bg-canvas">
      <SectionHeader
        number="05"
        title="EXPERIENCE & ACHIEVEMENTS"
        meta="INTERNSHIP · LEADERSHIP · HONORS"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-10 pb-6 md:pt-12 md:pb-8 xl:pr-56">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="font-sans font-extrabold text-[clamp(1.85rem,4vw,3rem)] leading-[1.06] tracking-[-0.03em] text-ink">
              Experience &amp; <span className="text-brand">milestones.</span>
            </h2>
            <p className="mt-2.5 text-[15px] text-ink-secondary max-w-[500px]">
              Hands-on industry work, campus leadership, and competitive honors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "px-3 py-1.5 border font-mono text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer",
                    isActive
                      ? "bg-cta text-cta-ink border-cta font-semibold"
                      : "bg-surface text-ink-secondary border-line hover:text-ink hover:border-line-strong"
                  )}
                >
                  {tab.label} ({padIndex(tab.count)})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 border-l border-r border-line">
          {filteredEntries.map((entry, idx) => {
            const isExperience = entry.type === "EXPERIENCE";
            const accentColor = isExperience ? "#75A5FF" : "#F59E0B";
            const isFullWidth =
              idx === filteredEntries.length - 1 &&
              filteredEntries.length % 2 === 1;

            return (
              <motion.article
                key={entry.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className={cn(
                  "group relative p-6 md:p-8 border-b border-line bg-canvas hover:bg-surface/70 transition-colors",
                  isFullWidth
                    ? "md:col-span-2"
                    : idx % 2 === 0 && "md:border-r md:border-line"
                )}
              >
                <div
                  style={{ backgroundColor: accentColor }}
                  className="absolute top-0 inset-x-0 h-[2px] opacity-100 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    style={{
                      borderColor: `${accentColor}55`,
                      color: accentColor,
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border bg-surface font-mono text-[10px] font-semibold tracking-[0.12em] uppercase"
                  >
                    {isExperience ? (
                      <Briefcase className="w-3 h-3" />
                    ) : (
                      <Award className="w-3 h-3" />
                    )}
                    <span>{entry.type}</span>
                  </span>

                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted">
                    {entry.meta}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-[20px] md:text-[22px] tracking-tight text-ink">
                  {entry.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] tracking-[0.1em] uppercase text-ink-secondary">
                  {entry.organization}
                </p>

                <p className="mt-3.5 text-[14px] md:text-[15px] leading-[1.6] text-ink-secondary">
                  {entry.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-line bg-surface font-mono text-[10px] tracking-[0.08em] uppercase text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
