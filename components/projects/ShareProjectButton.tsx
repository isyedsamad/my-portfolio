"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";
import { siteConfig } from "@/data/site";

interface ShareProjectButtonProps {
  projectName: string;
  description: string;
}

export function ShareProjectButton({
  projectName,
  description,
}: ShareProjectButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${projectName} - Built by ${siteConfig.name}`,
          text: `Check out ${projectName} by ${siteConfig.name}: ${description}`,
          url,
        });
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-4 py-2.5 border border-line bg-surface hover:bg-elevated hover:border-line-strong text-ink font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-brand" />
          <span className="text-brand">LINK COPIED</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-ink-secondary" />
          <span>SHARE THIS BUILD</span>
        </>
      )}
    </button>
  );
}
