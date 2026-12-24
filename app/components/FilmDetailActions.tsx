"use client";

import { useState } from "react";
import { ArrowRight, Check, Share2 } from "lucide-react";
import { STUDIO_EMAILS } from "../data/studio";

interface FilmDetailActionsProps {
  title: string;
}

export function FilmDetailActions({ title }: FilmDetailActionsProps) {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${STUDIO_EMAILS.production}?subject=${encodeURIComponent(
    `Inquiry regarding ${title}`
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={mailtoHref}
        className="group inline-flex items-center gap-2 rounded-full bg-[#e6c16a] px-6 py-3 font-mono text-[10px] font-medium tracking-[0.2em] text-[#0b0b0a] uppercase transition-opacity hover:opacity-90"
      >
        <span>Inquire About This Film</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 rounded-full border border-[#eee9e0]/20 px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-[#eee9e0]/85 uppercase transition-colors hover:border-[#b48b70] hover:text-[#e6c16a] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#e6c16a]" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
