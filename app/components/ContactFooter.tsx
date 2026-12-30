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
  ArrowUp,
  Mail,
  Briefcase,
  Play,
  Copy,
  ExternalLink,
  Film,
  Megaphone,
  Tv,
  Clapperboard,
  SlidersHorizontal,
} from "lucide-react";
import { SOCIAL_LINKS, STUDIO_EMAILS } from "../data/studio";
import { markIntroPlayed } from "./ClapperboardIntro";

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

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21.75v-8.1h2.72l.41-3.16H13.5V8.47c0-.91.25-1.54 1.56-1.54h1.67V4.11c-.29-.04-1.28-.12-2.43-.12-2.4 0-4.05 1.47-4.05 4.16v2.34H7.5v3.16h2.75v8.1h3.25Z" />
    </svg>
  );
}

const FOOTER_SOCIAL_CHANNELS = [
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
];

interface ContactFooterProps {
  inquiryOpen: boolean;
  inquirySubject?: string;
  onOpenInquiry: (subject?: string) => void;
  onCloseInquiry: () => void;
}

const FORMAT_OPTIONS = [
  {
    value: "Documentary",
    label: "Documentary",
    desc: "Feature docs & institutional stories",
    Icon: Film,
  },
  {
    value: "Commercial / Brand Film",
    label: "Commercial / Brand Film",
    desc: "TVCs, campaigns & launch films",
    Icon: Megaphone,
  },
  {
    value: "OTT Series",
    label: "OTT Series",
    desc: "Seasons & long-form streaming",
    Icon: Tv,
  },
  {
    value: "Short Film",
    label: "Short Film",
    desc: "Original narrative & festival shorts",
    Icon: Clapperboard,
  },
  {
    value: "Post-Production / DI",
    label: "Post-Production / DI",
    desc: "Edit, colour grade & sound mix",
    Icon: SlidersHorizontal,
  },
];

const TIMELINE_OPTIONS = [
  { value: "Urgent (< 4 weeks)", desc: "Fast turnaround" },
  { value: "Next Quarter", desc: "Planned schedule" },
  { value: "Flexible / Exploring", desc: "Open dates" },
];

const SCALE_OPTIONS = [
  { value: "Lean Crew", desc: "Agile compact unit" },
  { value: "Full Production", desc: "End-to-end crew & gear" },
  { value: "Post Only", desc: "Edit, DI & finishing" },
];

const STEP_LABELS = [
  { num: 1, label: "Format" },
  { num: 2, label: "Scope" },
  { num: 3, label: "Details" },
] as const;

function inferFormatFromSubject(subject?: string): string {
  if (!subject) return "Documentary";
  const lower = subject.toLowerCase();
  if (lower.includes("commercial") || lower.includes("brand")) {
    return "Commercial / Brand Film";
  }
  if (lower.includes("series") || lower.includes("ott")) return "OTT Series";
  if (lower.includes("short")) return "Short Film";
  if (
    lower.includes("post") ||
    lower.includes("grade") ||
    lower.includes("di")
  ) {
    return "Post-Production / DI";
  }
  return "Documentary";
}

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
  const [selectedFormat, setFormat] = useState<string | null>(null);
  const format = selectedFormat ?? inferFormatFromSubject(inquirySubject);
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

  const buildDraftParts = () => {
    const senderName = name.trim();
    const senderEmail = email.trim();
    const briefText = message.trim();
    const subjectLine = inquirySubject
      ? `${inquirySubject}${senderName ? ` — ${senderName}` : ""}`
      : `New ${format} Brief${senderName ? ` — ${senderName}` : ""} | Tanuj Bhatia Films`;

    const body = [
      "Hi Tanuj & the Tanuj Bhatia Films Team,",
      "",
      `I'd love to discuss an upcoming ${format.toLowerCase()} project with your studio. Here's a quick overview:`,
      "",
      "— Project Snapshot —",
      `• Format: ${format}`,
      `• Target Timeline: ${timeline}`,
      `• Production Scale: ${scale}`,
      "",
      "— About the Project —",
      briefText || "(Share a few lines about your story, locations, or goals here.)",
      "",
      "Please let me know your availability for a short call to discuss next steps. Looking forward to connecting.",
      "",
      "Warm regards,",
      senderName || "Your Name",
      senderEmail || "",
    ]
      .filter((line, idx, arr) => !(line === "" && idx === arr.length - 1))
      .join("\n");

    return { to: STUDIO_EMAILS.production, subjectLine, body };
  };

  const buildMailtoHref = () => {
    const { to, subjectLine, body } = buildDraftParts();
    return `mailto:${to}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailHref = () => {
    const { to, subjectLine, body } = buildDraftParts();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      to
    )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    const { to, subjectLine, body } = buildDraftParts();
    const fullText = `To: ${to}\nSubject: ${subjectLine}\n\n${body}`;
    await handleCopy(fullText);
  };

  const handleCloseModal = () => {
    onCloseInquiry();
    setTimeout(() => {
      setStep(1);
      setFormat(null);
      setResultMode(null);
      setErrorMsg(null);
      setSending(false);
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Guard against premature form submit on steps 1 & 2 (e.g. pressing Enter)
    if (step < 3) {
      setStep((s) => (s === 1 ? 2 : 3));
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email address, and project brief.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          format,
          timeline,
          scale,
          message: message.trim(),
          subject: inquirySubject,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (!res.ok) {
        // Keep user on Step 3 for validation errors; offer draft options otherwise
        if (res.status === 400) {
          setErrorMsg(data.error || "Please check your details and try again.");
        } else {
          setErrorMsg(data.error || "Could not send directly — use a draft option below.");
          setResultMode("mailto");
        }
      } else if (data.delivered) {
        setResultMode("sent");
      } else {
        // No live email provider configured — show ready-to-send draft options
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
        className="relative w-full border-t border-[#d8ab5b]/22 bg-[#080706] text-[#eee9e0] overflow-hidden"
      >
        {/* Standalone Closing CTA Section — Full-Bleed Vintage Camera & Filmstrip */}
        <section
          aria-label="Start a Project"
          className="relative w-full bg-[#070604] overflow-hidden"
        >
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
              className="object-cover object-[78%_48%] sm:object-[76%_46%] lg:object-[72%_44%] xl:object-[66%_44%]"
            />
            {/* Ambient warm golden volumetric glow boost from the lens */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 36% 44% at 72% 40%, rgba(230,193,106,0.16) 0%, rgba(196,149,78,0.07) 44%, transparent 74%)",
              }}
            />
            {/* Seamless top blend from previous section */}
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0d0c0b]/85 to-transparent" />
            {/* Tight left dark scrim so headline stays crisp while camera & filmstrip stay bright */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(90deg, rgba(7,6,4,0.92) 0%, rgba(7,6,4,0.74) 50%, rgba(7,6,4,0.22) 100%)",
              }}
            />
            <div
              className="hidden lg:block absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(7,6,4,0.90) 0%, rgba(7,6,4,0.62) 28%, rgba(7,6,4,0.14) 48%, rgba(7,6,4,0) 64%)",
              }}
            />
            {/* Clean bottom fade separating the CTA section from the footer band */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070604] to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[420px] md:min-h-[500px] lg:min-h-[560px] w-full max-w-[1460px] flex-col justify-center px-5 md:px-10 lg:px-14 py-20 md:py-28">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-[#e6c16a]" />
                <p className="font-mono text-[10px] tracking-[0.28em] text-[#c7b9a4] uppercase">
                  Films · Stories · Emotions
                </p>
              </div>

              <h2 className="text-[clamp(2.3rem,4.7vw,4.35rem)] font-light leading-[1.04] tracking-[-0.03em] text-[#f5f1e8]">
                <span className="block sm:whitespace-nowrap">
                  Let&apos;s make something
                </span>
                <span className="block sm:whitespace-nowrap">
                  <span className="font-serif italic font-normal text-[#f2cf7e] pr-2.5">
                    good
                  </span>
                  together.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-[14.5px] md:text-[16px] font-light leading-[1.6] tracking-[-0.005em] text-[#c2b9ac]">
                From concept to screen &mdash; crafting stories that inspire.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f2ca6b] px-8 py-3.5 text-[12.5px] font-medium tracking-[0.015em] text-[#0c0b09] transition-all duration-300 hover:bg-[#f7d889] hover:shadow-[0_0_34px_rgba(242,202,107,0.3)] shrink-0"
                >
                  <span>Build Your Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/#work"
                  className="group inline-flex items-center gap-3.5 text-[12.5px] font-light tracking-[0.015em] text-[#e6e0d6] hover:text-[#f2cf7e] transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c16a]/65 text-[#f5f1e8] transition-all duration-300 group-hover:border-[#f2ca6b] group-hover:bg-[#f2ca6b] group-hover:text-[#0c0b09]">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Watch Our Work</span>
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] tracking-[0.2em] text-[#8f877b] uppercase">
                <span>Mumbai &amp; Delhi</span>
                <span className="h-1 w-1 rounded-full bg-[#e6c16a]/60" />
                <span>Documentaries · Commercials · OTT</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Editorial Footer Band */}
        <div className="relative w-full bg-[#090807] border-t border-[#d8ab5b]/25 border-b border-b-[#eee9e0]/10 px-5 md:px-10 lg:px-14 overflow-hidden">
          {/* Subtle top champagne ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-24 w-[68%] bg-[radial-gradient(ellipse_at_top,rgba(230,193,106,0.08)_0%,transparent_72%)]"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1460px] grid-cols-1 gap-10 py-14 md:py-16 md:grid-cols-2 lg:grid-cols-[2.6fr_4.7fr_2.6fr_1.6fr] lg:gap-0 lg:items-stretch">
            {/* Col 1: Brand Monogram + Studio Descriptor */}
            <div className="flex flex-col items-start justify-between lg:pr-8">
              <div>
                <Link
                  href="/"
                  className="group inline-flex items-center gap-3.5"
                >
                  <div className="relative h-11 w-14 shrink-0">
                    <Image
                      src="/images/tbf-logo.png"
                      alt="Tanuj Bhatia Films"
                      fill
                      className="object-contain brightness-[1.85] contrast-[1.28] saturate-[1.18] drop-shadow-[0_0_12px_rgba(230,193,106,0.42)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-8 w-px bg-[#eee9e0]/20"
                  />
                  <div className="font-mono text-[10px] tracking-[0.24em] uppercase leading-snug">
                    <span className="block text-[#f5f1e8]">Tanuj Bhatia</span>
                    <span className="block text-[#e6c16a] tracking-[0.28em] mt-0.5">
                      Films
                    </span>
                  </div>
                </Link>

                <p className="mt-5 max-w-[260px] text-[12.5px] font-light leading-[1.65] text-[#9b9387]">
                  Full-spectrum film production house crafting documentaries,
                  commercials, and OTT series built to linger after the credits.
                </p>
              </div>

              <p className="mt-7 font-mono text-[8.5px] tracking-[0.24em] text-[#b48b70] uppercase">
                Mumbai · Delhi · Est. 2020
              </p>
            </div>

            {/* Col 2: Direct Desk Contacts (wide enough for full untruncated emails) */}
            <div className="flex flex-col items-start justify-start lg:border-l lg:border-[#eee9e0]/10 lg:px-8">
              <p className="font-mono text-[9.5px] tracking-[0.24em] text-[#e6c16a] uppercase mb-5">
                Contact Desk
              </p>
              <div className="w-full space-y-3">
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
                    className="group flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-xl border border-[#eee9e0]/10 bg-[#100f0d]/95 px-4 py-3.5 transition-colors duration-300 hover:border-[#d8ab5b]/45"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e6c16a]/25 bg-[#e6c16a]/[0.07] text-[#e6c16a]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[8px] tracking-[0.18em] text-[#8f887d] uppercase">
                          {label}
                        </p>
                        <a
                          href={`mailto:${addr}`}
                          aria-label={`${label}: ${addr}`}
                          title={addr}
                          className="mt-0.5 block text-[12px] xl:text-[12.5px] font-light text-[#eee9e0] transition-colors hover:text-[#f2cf7e] break-all sm:break-normal sm:whitespace-nowrap"
                        >
                          {addr}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(addr)}
                      aria-label={`Copy ${addr}`}
                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[#eee9e0]/18 px-3 py-1.5 font-mono text-[8.5px] tracking-[0.14em] text-[#b4ada2] uppercase hover:border-[#e6c16a]/70 hover:text-[#e6c16a] transition-all cursor-pointer min-w-[60px]"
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
            </div>

            {/* Col 3: Navigate (symmetrical 4×2 grid, flush-left aligned with heading) */}
            <div className="flex flex-col items-start justify-start lg:border-l lg:border-[#eee9e0]/10 lg:px-8">
              <p className="font-mono text-[9.5px] tracking-[0.24em] text-[#e6c16a] uppercase mb-5">
                Navigate
              </p>
              <nav className="grid w-full max-w-[240px] grid-cols-2 gap-y-3.5 gap-x-8 font-mono text-[10px] tracking-[0.16em] uppercase">
                {[
                  { label: "Work", href: "/#work" },
                  { label: "Screening", href: "/#screening" },
                  { label: "About", href: "/about" },
                  { label: "Team", href: "/team" },
                  { label: "Services", href: "/services" },
                  { label: "Clients", href: "/#clients" },
                  { label: "Archive", href: "/#archive" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      if (item.href.includes("#")) markIntroPlayed();
                    }}
                    className="group inline-flex items-center text-[#cfc8bc] hover:text-[#f2cf7e] transition-colors w-fit whitespace-nowrap"
                  >
                    <span className="h-px w-0 mr-0 bg-[#e6c16a] transition-all duration-300 group-hover:w-2.5 group-hover:mr-2" />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => onOpenInquiry("New project")}
                  className="group inline-flex items-center text-[#cfc8bc] hover:text-[#f2cf7e] transition-colors w-fit whitespace-nowrap cursor-pointer text-left uppercase"
                >
                  <span className="h-px w-0 mr-0 bg-[#e6c16a] transition-all duration-300 group-hover:w-2.5 group-hover:mr-2" />
                  <span>Brief</span>
                </button>
              </nav>
            </div>

            {/* Col 4: Follow Us (aligned cleanly to top baseline) */}
            <div className="flex flex-col items-start justify-start lg:border-l lg:border-[#eee9e0]/10 lg:pl-8">
              <p className="font-mono text-[9.5px] tracking-[0.24em] text-[#e6c16a] uppercase mb-5">
                Follow Us
              </p>
              <div className="flex items-center gap-3 w-fit">
                {FOOTER_SOCIAL_CHANNELS.map(({ key, label, Icon }) => {
                  const matched = SOCIAL_LINKS.find(
                    (s) =>
                      s.label.toLowerCase() === key ||
                      s.label.toLowerCase() === label.toLowerCase()
                  );
                  const circleClass =
                    "flex h-11 w-11 items-center justify-center rounded-xl border border-[#eee9e0]/16 bg-[#100f0d] text-[#dfd8cb] transition-all duration-300 hover:border-[#e6c16a] hover:text-[#e6c16a] hover:bg-[#e6c16a]/[0.09] hover:shadow-[0_0_16px_rgba(230,193,106,0.18)] cursor-pointer shrink-0";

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
                      <Icon className="h-[16px] w-[16px]" />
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
                      <Icon className="h-[16px] w-[16px]" />
                    </button>
                  );
                })}
              </div>
              {socialNotice && (
                <p className="mt-3.5 font-mono text-[8.5px] tracking-[0.14em] text-[#e6c16a]/90 uppercase">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="w-full bg-[#070605] px-5 md:px-10 lg:px-14 py-5">
          <div className="mx-auto flex w-full max-w-[1460px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <span className="text-[11px] font-light tracking-[0.02em] text-[#8b847a]">
              © 2026 Tanuj Bhatia Films. All rights reserved.
            </span>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3.5">
                <span className="h-px w-10 bg-[#b89755]/65" />
                <span className="font-mono text-[9.5px] tracking-[0.22em] uppercase">
                  <span className="text-[#e6c16a]">Stories</span>{" "}
                  <span className="text-[#8b847a]">That Stay</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
                aria-label="Back to top"
                className="group inline-flex items-center gap-2 rounded-full border border-[#eee9e0]/16 bg-[#0f0e0c] px-4 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#cfc8bc] uppercase transition-all duration-300 hover:border-[#e6c16a]/70 hover:text-[#e6c16a] cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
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
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/84 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Build Your Brief"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#d8ab5b]/25 bg-[#100f0d] text-[#eee9e0] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
            >
              {/* Subtle warm ambient glow at top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(230,193,106,0.12)_0%,transparent_72%)]"
              />

              {/* Header Bar */}
              <div className="relative flex items-center justify-between gap-4 border-b border-[#eee9e0]/10 px-6 py-5 md:px-9">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-px w-6 bg-[#e6c16a] shrink-0" />
                  <p className="font-mono text-[11px] tracking-[0.24em] text-[#e6c16a] uppercase truncate">
                    {inquirySubject && inquirySubject !== "New project"
                      ? inquirySubject
                      : "Start a Project Brief"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#eee9e0]/15 text-[#989186] transition-colors hover:border-[#e6c16a] hover:text-[#e6c16a] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative p-6 md:p-8">
                {resultMode === "sent" ? (
                  <div className="py-8 text-center space-y-4">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#e6c16a]/60 bg-[#e6c16a]/12 text-[#e6c16a]">
                      <Check className="h-5 w-5" />
                    </span>
                    <p className="font-mono text-[9.5px] tracking-[0.24em] text-[#e6c16a] uppercase">
                      Brief Delivered
                    </p>
                    <h3 className="text-2xl md:text-3xl font-light text-[#f5f1e8]">
                      Thanks for writing, {name}.
                    </h3>
                    <p className="mx-auto max-w-md text-sm font-light leading-relaxed text-[#a8a196]">
                      Your{" "}
                      <span className="text-[#f3efe6]">
                        {format.toLowerCase()}
                      </span>{" "}
                      brief has been sent directly to{" "}
                      <span className="text-[#f3efe6]">
                        {STUDIO_EMAILS.production}
                      </span>
                      . Our team will respond shortly.
                    </p>
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="rounded-full bg-[#e6c16a] px-7 py-2.5 font-mono text-[10px] font-medium tracking-[0.2em] text-[#0b0b0a] uppercase hover:bg-[#f2d488] transition-colors cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : resultMode === "mailto" ? (() => {
                  const { to, subjectLine, body } = buildDraftParts();
                  const fullCopyText = `To: ${to}\nSubject: ${subjectLine}\n\n${body}`;
                  const isDraftCopied = copied === fullCopyText;

                  return (
                    <div className="py-2 space-y-6">
                      <div>
                        <p className="font-mono text-[10.5px] tracking-[0.22em] text-[#e6c16a] uppercase mb-2">
                          Brief Ready
                        </p>
                        <h3 className="text-[28px] md:text-[34px] font-light leading-[1.08] tracking-[-0.025em] text-[#f5f1e8]">
                          Send your brief{" "}
                          <span className="font-serif italic text-[#f2cf7e]">
                            directly.
                          </span>
                        </h3>
                        <p className="mt-2 text-[15px] font-light leading-relaxed text-[#a8a196]">
                          Email us at the address below, or open a pre-filled
                          draft in Gmail with one click.
                        </p>
                      </div>

                      {/* Hero Featured Email Card */}
                      <div className="rounded-2xl border border-[#e6c16a]/35 bg-[#151310] p-5 md:p-6 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] tracking-[0.22em] text-[#e6c16a] uppercase">
                              Production Desk
                            </p>
                            <a
                              href={buildMailtoHref()}
                              className="mt-1 block text-[17px] sm:text-[19px] font-light tracking-[-0.01em] text-[#f5f1e8] hover:text-[#f2cf7e] transition-colors break-all sm:break-normal"
                            >
                              {to}
                            </a>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopy(to)}
                            className="inline-flex self-start sm:self-center shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#e6c16a]/50 bg-[#e6c16a]/[0.08] px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#f2cf7e] uppercase transition-colors hover:bg-[#e6c16a] hover:text-[#0b0b0a] cursor-pointer min-w-[92px]"
                          >
                            {copied === to ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e0]/10 pt-3.5 text-[13px]">
                          <span className="text-[#8f887d] font-light">
                            Or direct to Tanuj:{" "}
                            <a
                              href={`mailto:${STUDIO_EMAILS.director}`}
                              className="text-[#dfd8cb] hover:text-[#f2cf7e] transition-colors"
                            >
                              {STUDIO_EMAILS.director}
                            </a>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(STUDIO_EMAILS.director)}
                            className="font-mono text-[9.5px] tracking-[0.16em] text-[#989186] uppercase hover:text-[#e6c16a] transition-colors cursor-pointer"
                          >
                            {copied === STUDIO_EMAILS.director ? "Copied ✓" : "Copy"}
                          </button>
                        </div>
                      </div>

                      {/* Compact Brief Summary */}
                      <div className="grid grid-cols-3 gap-3 rounded-xl border border-[#eee9e0]/10 bg-[#0b0a09] px-5 py-4">
                        <div>
                          <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#7c756b] uppercase">
                            Format
                          </p>
                          <p className="mt-1 text-[13.5px] text-[#f3efe6]">
                            {format}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#7c756b] uppercase">
                            Timeline
                          </p>
                          <p className="mt-1 text-[13.5px] text-[#f3efe6]">
                            {timeline}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#7c756b] uppercase">
                            Scale
                          </p>
                          <p className="mt-1 text-[13.5px] text-[#f3efe6]">
                            {scale}
                          </p>
                        </div>
                      </div>

                      {/* Just 2 Clean Primary Actions */}
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildGmailHref()}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#e6c16a] px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0b0b0a] transition-all hover:bg-[#f2d488] hover:shadow-[0_0_24px_rgba(230,193,106,0.28)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open in Gmail</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#eee9e0]/20 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#e6e0d6] transition-colors hover:border-[#e6c16a] hover:text-[#e6c16a] cursor-pointer"
                        >
                          {isDraftCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#e6c16a]" />
                              <span className="text-[#e6c16a]">Brief Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Full Brief</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Minimal Bottom Controls */}
                      <div className="flex items-center justify-between border-t border-[#eee9e0]/10 pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setResultMode(null);
                            setStep(3);
                          }}
                          className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-[#a8a196] uppercase hover:text-[#f3efe6] cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>Edit Brief</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCloseModal}
                          className="font-mono text-[10.5px] tracking-[0.18em] text-[#8f887d] uppercase hover:text-[#f3efe6] cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  );
                })() : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Labeled 3-Step Visual Progress Tracker */}
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        {STEP_LABELS.map((item) => {
                          const done = item.num < step;
                          const active = item.num === step;
                          return (
                            <div key={item.num} className="space-y-2">
                              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#eee9e0]/12">
                                <span
                                  className={`block h-full transition-all duration-300 ${
                                    done || active
                                      ? "w-full bg-[#e6c16a]"
                                      : "w-0 bg-transparent"
                                  }`}
                                />
                              </div>
                              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase">
                                <span
                                  className={
                                    done || active
                                      ? "text-[#e6c16a]"
                                      : "text-[#6d675e]"
                                  }
                                >
                                  0{item.num}
                                </span>
                                <span
                                  className={
                                    active
                                      ? "text-[#f3efe6]"
                                      : done
                                      ? "text-[#a8a196]"
                                      : "text-[#6d675e]"
                                  }
                                >
                                  {item.label}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-2">
                        <h3 className="text-[28px] md:text-[34px] font-light leading-[1.1] tracking-[-0.025em] text-[#f5f1e8]">
                          {step === 1 ? (
                            <>
                              What are we{" "}
                              <span className="font-serif italic text-[#f2cf7e]">
                                making?
                              </span>
                            </>
                          ) : step === 2 ? (
                            <>
                              Timeline &amp;{" "}
                              <span className="font-serif italic text-[#f2cf7e]">
                                production scale
                              </span>
                            </>
                          ) : (
                            <>
                              Share your{" "}
                              <span className="font-serif italic text-[#f2cf7e]">
                                project details
                              </span>
                            </>
                          )}
                        </h3>
                      </div>
                    </div>

                    {/* Step Body with Smooth Transitions */}
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                        >
                          {FORMAT_OPTIONS.map(({ value, label, desc, Icon }, idx) => {
                            const active = format === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => setFormat(value)}
                                className={`group flex items-start justify-between gap-3.5 rounded-xl border p-4.5 md:p-5 text-left transition-all duration-200 cursor-pointer ${
                                  idx === 4 ? "sm:col-span-2" : ""
                                } ${
                                  active
                                    ? "border-[#e6c16a] bg-[#e6c16a]/[0.09] shadow-[0_0_24px_rgba(230,193,106,0.1)]"
                                    : "border-[#eee9e0]/12 bg-[#161412] hover:border-[#d8ab5b]/45 hover:bg-[#1a1815]"
                                }`}
                              >
                                <div className="flex items-start gap-4 min-w-0">
                                  <span
                                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      active
                                        ? "border-[#e6c16a]/60 bg-[#e6c16a]/15 text-[#e6c16a]"
                                        : "border-[#eee9e0]/12 bg-[#0f0e0c] text-[#9e9689] group-hover:text-[#e6c16a]"
                                    }`}
                                  >
                                    <Icon className="h-[18px] w-[18px]" />
                                  </span>
                                  <div className="min-w-0">
                                    <p
                                      className={`text-[16px] font-medium leading-snug ${
                                        active
                                          ? "text-[#f5f1e8]"
                                          : "text-[#dcd5c9]"
                                      }`}
                                    >
                                      {label}
                                    </p>
                                    <p className="mt-1 text-[13.5px] font-light text-[#9e9689]">
                                      {desc}
                                    </p>
                                  </div>
                                </div>

                                <span
                                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    active
                                      ? "border-[#e6c16a] bg-[#e6c16a] text-[#0b0b0a]"
                                      : "border-[#eee9e0]/22"
                                  }`}
                                >
                                  {active && (
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="space-y-6"
                        >
                          <div>
                            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9e9689] uppercase mb-3">
                              Timeline
                            </p>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {TIMELINE_OPTIONS.map(({ value, desc }) => {
                                const active = timeline === value;
                                return (
                                  <button
                                    key={value}
                                    type="button"
                                    onClick={() => setTimeline(value)}
                                    className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                                      active
                                        ? "border-[#e6c16a] bg-[#e6c16a]/[0.09]"
                                        : "border-[#eee9e0]/12 bg-[#161412] hover:border-[#d8ab5b]/45"
                                    }`}
                                  >
                                    <p
                                      className={`text-[15px] font-medium ${
                                        active
                                          ? "text-[#f2cf7e]"
                                          : "text-[#e6e0d6]"
                                      }`}
                                    >
                                      {value}
                                    </p>
                                    <p className="mt-1 text-[13px] font-light text-[#9e9689]">
                                      {desc}
                                    </p>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9e9689] uppercase mb-3">
                              Production Scale
                            </p>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {SCALE_OPTIONS.map(({ value, desc }) => {
                                const active = scale === value;
                                return (
                                  <button
                                    key={value}
                                    type="button"
                                    onClick={() => setScale(value)}
                                    className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                                      active
                                        ? "border-[#e6c16a] bg-[#e6c16a]/[0.09]"
                                        : "border-[#eee9e0]/12 bg-[#161412] hover:border-[#d8ab5b]/45"
                                    }`}
                                  >
                                    <p
                                      className={`text-[15px] font-medium ${
                                        active
                                          ? "text-[#f2cf7e]"
                                          : "text-[#e6e0d6]"
                                      }`}
                                    >
                                      {value}
                                    </p>
                                    <p className="mt-1 text-[13px] font-light text-[#9e9689]">
                                      {desc}
                                    </p>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22 }}
                          className="space-y-4"
                        >
                          {/* Live Brief Summary Pills */}
                          <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[#eee9e0]/10 bg-[#0b0a09] px-4 py-3 font-mono text-[10.5px] tracking-[0.14em] uppercase">
                            <span className="text-[#e6c16a]">{format}</span>
                            <span className="text-[#6d675e]">·</span>
                            <span className="text-[#cfc8bc]">{timeline}</span>
                            <span className="text-[#6d675e]">·</span>
                            <span className="text-[#cfc8bc]">{scale}</span>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <label className="block space-y-2">
                              <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#9e9689] uppercase">
                                Your Name
                              </span>
                              <input
                                required
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Rohan Mehta"
                                className="w-full rounded-xl border border-[#eee9e0]/14 bg-[#161412] px-4 py-3.5 text-[15.5px] text-[#f3efe6] placeholder:text-[#6d675e] transition-colors focus:border-[#e6c16a] focus:outline-none"
                              />
                            </label>

                            <label className="block space-y-2">
                              <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#9e9689] uppercase">
                                Email Address
                              </span>
                              <input
                                required
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="w-full rounded-xl border border-[#eee9e0]/14 bg-[#161412] px-4 py-3.5 text-[15.5px] text-[#f3efe6] placeholder:text-[#6d675e] transition-colors focus:border-[#e6c16a] focus:outline-none"
                              />
                            </label>
                          </div>

                          <label className="block space-y-2">
                            <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#9e9689] uppercase">
                              Project Brief
                            </span>
                            <textarea
                              required
                              rows={3}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="Share your story, locations, target platform, or goals..."
                              className="w-full resize-none rounded-xl border border-[#eee9e0]/14 bg-[#161412] px-4 py-3.5 text-[15.5px] text-[#f3efe6] placeholder:text-[#6d675e] transition-colors focus:border-[#e6c16a] focus:outline-none"
                            />
                          </label>

                          {errorMsg && (
                            <p
                              role="alert"
                              className="rounded-lg border border-[#e6c16a]/35 bg-[#e6c16a]/10 px-4 py-2.5 text-[13.5px] text-[#f2cf7e]"
                            >
                              {errorMsg}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Footer Step Navigation */}
                    <div className="flex items-center justify-between gap-4 border-t border-[#eee9e0]/10 pt-5">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                          className="inline-flex items-center gap-2 rounded-full border border-[#eee9e0]/15 px-6 py-3 font-mono text-[11px] tracking-[0.18em] text-[#b4ada2] uppercase transition-colors hover:border-[#eee9e0]/35 hover:text-[#f3efe6] cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>Back</span>
                        </button>
                      ) : (
                        <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#7c756b] uppercase">
                          Takes under 60 seconds
                        </span>
                      )}

                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                          className="group inline-flex items-center gap-2.5 rounded-full bg-[#e6c16a] px-8 py-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#0b0b0a] transition-all duration-300 hover:bg-[#f2d488] hover:shadow-[0_0_24px_rgba(230,193,106,0.28)] cursor-pointer"
                        >
                          <span>Continue</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={sending}
                          className="group inline-flex items-center gap-2.5 rounded-full bg-[#e6c16a] px-8 py-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#0b0b0a] transition-all duration-300 hover:bg-[#f2d488] hover:shadow-[0_0_24px_rgba(230,193,106,0.28)] disabled:opacity-50 cursor-pointer"
                        >
                          <span>
                            {sending ? "Sending..." : "Send Project Brief"}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
