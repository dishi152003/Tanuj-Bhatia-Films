"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  Mail,
  Briefcase,
  Play,
} from "lucide-react";
import { SOCIAL_LINKS, STUDIO_EMAILS } from "../data/studio";

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.18-1.7-4.66-3.96-4.66-1.83 0-2.64 1-3.1 1.71V8.5H10c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.48v5.89h3.38v-6.48h-.16Z" />
    </svg>
  );
}

function XSocialIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const FOOTER_SOCIAL_CHANNELS = [
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
  { key: "x", label: "X", Icon: XSocialIcon },
];

interface ContactFooterProps {
  inquiryOpen: boolean;
  inquirySubject?: string;
  onOpenInquiry: (subject?: string) => void;
  onCloseInquiry: () => void;
}

const FORMAT_OPTIONS = [
  "Documentary",
  "Commercial / Brand Film",
  "OTT Series",
  "Short Film",
  "Post-Production / DI",
];

const TIMELINE_OPTIONS = [
  "Urgent (< 4 weeks)",
  "Next Quarter",
  "Flexible / Exploring",
];

const SCALE_OPTIONS = ["Lean Crew", "Full Production", "Post Only"];

export function ContactFooter({
  inquiryOpen,
  inquirySubject,
  onOpenInquiry,
  onCloseInquiry,
}: ContactFooterProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  // 3-step Brief Builder state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [format, setFormat] = useState<string>("Documentary");
  const [timeline, setTimeline] = useState<string>("Next Quarter");
  const [scale, setScale] = useState<string>("Full Production");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultMode, setResultMode] = useState<"sent" | "mailto" | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore if clipboard access is blocked
    }
  };

  const buildMailtoHref = () => {
    const subj =
      inquirySubject || `New ${format} Inquiry — ${name || "Project Brief"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Format: ${format}`,
      `Timeline: ${timeline}`,
      `Scale: ${scale}`,
      "",
      "Project Brief:",
      message,
    ].join("\n");
    return `mailto:${STUDIO_EMAILS.production}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCloseModal = () => {
    onCloseInquiry();
    setTimeout(() => {
      setStep(1);
      setResultMode(null);
      setErrorMsg(null);
      setSending(false);
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSending(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          format,
          timeline,
          scale,
          message,
          subject: inquirySubject,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (!res.ok) {
        setErrorMsg(data.error || "Could not send right now. Please try email.");
        setResultMode("mailto");
      } else if (data.delivered) {
        setResultMode("sent");
      } else {
        // Explicit fallback when RESEND_API_KEY is not configured yet
        setResultMode("mailto");
      }
    } catch {
      setResultMode("mailto");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <footer
        id="contact"
        className="relative w-full border-t border-[#eee9e0]/10 bg-[#080706] text-[#eee9e0] overflow-hidden"
      >
        {/* Top Monumental Closing Statement + Full-Bleed Vintage Camera & Filmstrip Artwork */}
        <div className="relative w-full bg-[#070604] overflow-hidden">
          {/* Background photorealistic vintage 35mm camera & sweeping filmstrip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none"
          >
            <Image
              src="/images/footer-cinema-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[76%_50%] sm:object-[74%_48%] lg:object-[64%_50%] xl:object-[58%_50%]"
            />
            {/* Ambient warm golden volumetric glow boost from the lens */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 38% 46% at 70% 42%, rgba(230,193,106,0.18) 0%, rgba(196,149,78,0.08) 42%, transparent 72%)",
              }}
            />
            {/* Seamless top blend from previous section */}
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0d0c0b]/80 to-transparent" />
            {/* Tight left dark scrim so headline stays crisp while portraits & golden glow stay bright */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(7,6,4,0.92) 0%, rgba(7,6,4,0.72) 48%, rgba(7,6,4,0.22) 100%)",
              }}
            />
            <div
              className="hidden lg:block absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(7,6,4,0.88) 0%, rgba(7,6,4,0.52) 26%, rgba(7,6,4,0.1) 46%, rgba(7,6,4,0) 62%)",
              }}
            />
            {/* Subtle bottom vignette right above divider line */}
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#080706]/85 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[380px] md:min-h-[460px] lg:min-h-[540px] xl:min-h-[600px] w-full max-w-[1460px] flex-col justify-center px-5 md:px-10 lg:px-14 py-16 md:py-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-7 bg-[#e6c16a]" />
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#b8aa96] uppercase">
                  Films · Stories · Emotions
                </p>
              </div>

              <h2 className="text-[clamp(2.5rem,5.4vw,4.85rem)] font-light leading-[1.03] tracking-[-0.032em] text-[#f5f1e8]">
                Let&apos;s make something
                <br />
                <span className="font-serif italic font-normal text-[#f2cf7e] pr-2">
                  good
                </span>
                together.
              </h2>

              <p className="mt-5 text-[14.5px] md:text-[16px] font-light tracking-[-0.01em] text-[#b8b0a4]">
                From concept to screen — crafting stories that inspire.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  onClick={() => onOpenInquiry("New project")}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f2ca6b] px-7 py-3.5 text-[12.5px] font-medium tracking-[0.01em] text-[#0c0b09] transition-all duration-300 hover:bg-[#f7d889] hover:shadow-[0_0_32px_rgba(242,202,107,0.28)] cursor-pointer shrink-0"
                >
                  <span>Build Your Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <Link
                  href="/#work"
                  className="group inline-flex items-center gap-3.5 text-[12.5px] font-light tracking-[0.01em] text-[#e6e0d6] hover:text-[#f2cf7e] transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c16a]/60 text-[#f5f1e8] transition-all duration-300 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0c0b09]">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Our Work</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Editorial Footer Band */}
        <div className="w-full bg-[#090807] border-y border-[#eee9e0]/12 px-5 md:px-10 lg:px-14">
          <div className="mx-auto grid w-full max-w-[1460px] grid-cols-1 gap-10 py-10 md:py-12 lg:grid-cols-12 lg:gap-0">
            {/* Col 1: Original Brand Logo (kept exactly as before) */}
            <div className="lg:col-span-2 flex flex-col items-start lg:items-center justify-center lg:pr-8">
              <div className="relative h-11 w-14 mb-2.5">
                <Image
                  src="/images/tbf-logo.png"
                  alt="Tanuj Bhatia Films"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="font-mono text-[10.5px] tracking-[0.26em] text-[#f3efe6] uppercase leading-snug lg:text-center whitespace-nowrap">
                Tanuj Bhatia
                <span className="block text-[#e6c16a] tracking-[0.3em] text-[10px] mt-0.5">
                  Films
                </span>
              </p>
            </div>

            {/* Col 2: Direct Email Lines */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#eee9e0]/12 lg:px-8 flex flex-col justify-center space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Direct to Tanuj",
                  email: STUDIO_EMAILS.director,
                },
                {
                  icon: Briefcase,
                  label: "Production & Business",
                  email: STUDIO_EMAILS.production,
                },
              ].map(({ icon: Icon, label, email: addr }) => (
                <div
                  key={addr}
                  className="group flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Icon className="h-4 w-4 text-[#e6c16a] shrink-0" />
                    <a
                      href={`mailto:${addr}`}
                      aria-label={`${label}: ${addr}`}
                      className="truncate text-[13.5px] sm:text-[15px] font-light text-[#e6e0d6] transition-colors hover:text-[#f2cf7e]"
                    >
                      {addr}
                    </a>
                  </div>
                  <button
                    onClick={() => handleCopy(addr)}
                    aria-label={`Copy ${addr}`}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#eee9e0]/20 px-3.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#b4ada2] uppercase hover:border-[#e6c16a]/65 hover:text-[#e6c16a] transition-all cursor-pointer min-w-[60px]"
                  >
                    {copied === addr ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-[#e6c16a]" />
                        <span className="text-[#e6c16a]">Copied</span>
                      </>
                    ) : (
                      <span>Copy</span>
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Col 3: Navigate */}
            <div className="lg:col-span-3 lg:border-l lg:border-[#eee9e0]/12 lg:px-8 flex flex-col justify-center">
              <p className="font-mono text-[9.5px] tracking-[0.22em] text-[#e6c16a] uppercase mb-4">
                Navigate
              </p>
              <nav className="grid grid-cols-3 gap-y-3 gap-x-5 font-mono text-[10px] tracking-[0.15em] uppercase">
                {[
                  { label: "Work", href: "/#work" },
                  { label: "Screening", href: "/#screening" },
                  { label: "About", href: "/about" },
                  { label: "Team", href: "/team" },
                  { label: "Services", href: "/services" },
                  { label: "Archive", href: "/#archive" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[#cfc8bc] hover:text-[#e6c16a] transition-colors w-fit whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Col 4: Follow Us */}
            <div className="lg:col-span-2 lg:border-l lg:border-[#eee9e0]/12 lg:pl-8 flex flex-col justify-center">
              <p className="font-mono text-[9.5px] tracking-[0.22em] text-[#e6c16a] uppercase mb-4">
                Follow Us
              </p>
              <div className="flex items-center gap-2.5">
                {FOOTER_SOCIAL_CHANNELS.map(({ key, label, Icon }) => {
                  const matched = SOCIAL_LINKS.find(
                    (s) =>
                      s.label.toLowerCase() === key ||
                      s.label.toLowerCase() === label.toLowerCase()
                  );
                  const circleClass =
                    "flex h-9 w-9 items-center justify-center rounded-full border border-[#eee9e0]/22 text-[#e6e0d6] transition-all duration-300 hover:border-[#e6c16a] hover:text-[#e6c16a] hover:bg-[#e6c16a]/10 cursor-pointer shrink-0";

                  return matched ? (
                    <a
                      key={key}
                      href={matched.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className={circleClass}
                    >
                      <Icon className="h-[15px] w-[15px]" />
                    </a>
                  ) : (
                    <button
                      key={key}
                      type="button"
                      aria-label={`${label} (coming soon)`}
                      title={`${label} — coming soon`}
                      onClick={() => {
                        setSocialNotice(`${label} link coming soon`);
                        setTimeout(() => setSocialNotice(null), 2200);
                      }}
                      className={circleClass}
                    >
                      <Icon className="h-[15px] w-[15px]" />
                    </button>
                  );
                })}
              </div>
              {socialNotice && (
                <p className="mt-2 font-mono text-[9px] tracking-[0.14em] text-[#e6c16a]/90 uppercase">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full bg-[#070605] px-5 md:px-10 lg:px-14 py-5">
          <div className="mx-auto flex w-full max-w-[1460px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <span className="text-[11px] font-light tracking-[0.02em] text-[#8b847a]">
              © 2026 Tanuj Bhatia Films. All rights reserved.
            </span>

            <div className="flex items-center gap-3.5">
              <span className="h-px w-10 bg-[#b89755]/65" />
              <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase">
                <span className="text-[#e6c16a]">Stories</span>{" "}
                <span className="text-[#8b847a]">That Stay</span>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 3-Step Guided Brief Builder Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Build Your Brief"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl bg-[#141311] border border-[#eee9e0]/12 text-[#eee9e0] p-7 md:p-10"
            >
              <button
                onClick={handleCloseModal}
                aria-label="Close"
                className="absolute top-6 right-6 text-[#989186] hover:text-[#eee9e0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {resultMode === "sent" ? (
                <div className="py-8 space-y-4">
                  <p className="font-mono text-[9px] tracking-[0.24em] text-[#e6c16a] uppercase">
                    Brief Delivered
                  </p>
                  <h3 className="text-2xl font-light text-[#eee9e0]">
                    Thanks for writing, {name}.
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-[#a8a196]">
                    Your {format.toLowerCase()} brief has been sent directly to{" "}
                    <span className="text-[#eee9e0]">
                      {STUDIO_EMAILS.production}
                    </span>
                    . We&apos;ll reply shortly.
                  </p>
                  <button
                    onClick={handleCloseModal}
                    className="mt-2 border-b border-[#eee9e0]/40 pb-1 text-sm text-[#eee9e0] hover:text-[#b48b70] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : resultMode === "mailto" ? (
                <div className="py-6 space-y-5">
                  <p className="font-mono text-[9px] tracking-[0.24em] text-[#e6c16a] uppercase">
                    Brief Ready to Send
                  </p>
                  <h3 className="text-2xl font-light text-[#eee9e0]">
                    One tap to send your email
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-[#a8a196]">
                    {errorMsg ||
                      "Click below to open your email app with your complete structured brief pre-filled and addressed to our production desk."}
                  </p>

                  <div className="border border-[#eee9e0]/10 bg-[#0e0d0c] p-4 font-mono text-[11px] leading-relaxed text-[#cfc8bc] space-y-1">
                    <p>
                      <span className="text-[#7c756b]">FORMAT:</span> {format}
                    </p>
                    <p>
                      <span className="text-[#7c756b]">TIMELINE:</span>{" "}
                      {timeline}
                    </p>
                    <p>
                      <span className="text-[#7c756b]">SCALE:</span> {scale}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 bg-[#e6c16a] px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#0b0b0a] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="font-mono text-[10px] tracking-[0.18em] text-[#989186] uppercase hover:text-[#eee9e0] cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      {[1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className={`h-[2px] w-8 transition-colors ${
                            n <= step ? "bg-[#e6c16a]" : "bg-[#eee9e0]/15"
                          }`}
                        />
                      ))}
                      <span className="ml-2 font-mono text-[9px] tracking-[0.2em] text-[#7c756b] tabular-nums uppercase">
                        Step {step} / 3
                      </span>
                    </div>

                    <h3 className="text-2xl font-light tracking-[-0.02em] text-[#eee9e0]">
                      {inquirySubject && step === 1
                        ? inquirySubject
                        : step === 1
                        ? "What are we making?"
                        : step === 2
                        ? "Timeline & production scale"
                        : "Share your details"}
                    </h3>
                  </div>

                  {step === 1 && (
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {FORMAT_OPTIONS.map((opt) => {
                        const active = format === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormat(opt)}
                            className={`rounded-full border px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                              active
                                ? "border-[#e6c16a] bg-[#e6c16a] text-[#0b0b0a] font-medium"
                                : "border-[#eee9e0]/18 text-[#cfc8bc] hover:border-[#b48b70]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6 pt-1">
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.22em] text-[#989186] uppercase mb-3">
                          Timeline
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {TIMELINE_OPTIONS.map((opt) => {
                            const active = timeline === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setTimeline(opt)}
                                className={`rounded-full border px-4 py-2 font-mono text-[9px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                                  active
                                    ? "border-[#e6c16a] bg-[#e6c16a] text-[#0b0b0a] font-medium"
                                    : "border-[#eee9e0]/18 text-[#cfc8bc] hover:border-[#b48b70]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[9px] tracking-[0.22em] text-[#989186] uppercase mb-3">
                          Production Scale
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {SCALE_OPTIONS.map((opt) => {
                            const active = scale === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setScale(opt)}
                                className={`rounded-full border px-4 py-2 font-mono text-[9px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                                  active
                                    ? "border-[#e6c16a] bg-[#e6c16a] text-[#0b0b0a] font-medium"
                                    : "border-[#eee9e0]/18 text-[#cfc8bc] hover:border-[#b48b70]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4 pt-1">
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border-b border-[#eee9e0]/20 bg-transparent py-2.5 text-sm text-[#eee9e0] placeholder:text-[#6d675e] focus:border-[#e6c16a] focus:outline-none"
                      />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full border-b border-[#eee9e0]/20 bg-transparent py-2.5 text-sm text-[#eee9e0] placeholder:text-[#6d675e] focus:border-[#e6c16a] focus:outline-none"
                      />
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your story, locations, or goals..."
                        className="w-full resize-none border-b border-[#eee9e0]/20 bg-transparent py-2.5 text-sm text-[#eee9e0] placeholder:text-[#6d675e] focus:border-[#e6c16a] focus:outline-none"
                      />
                    </div>
                  )}

                  {/* Step navigation */}
                  <div className="flex items-center justify-between gap-4 border-t border-[#eee9e0]/10 pt-5">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#989186] uppercase hover:text-[#eee9e0] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                        className="inline-flex items-center gap-2 bg-[#e6c16a] px-6 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#0b0b0a] transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        <span>Next</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center gap-2 bg-[#e6c16a] px-6 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#0b0b0a] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                      >
                        <span>{sending ? "Sending..." : "Prepare & Send Brief"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
