"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clapperboard,
  Handshake,
  Mail,
  Menu,
  PlayCircle,
  Settings,
  User,
  Users,
  X,
} from "lucide-react";
import { markIntroPlayed } from "./ClapperboardIntro";

const NAV_LINKS = [
  { label: "Work", href: "/#work", Icon: Clapperboard },
  { label: "Screening", href: "/#screening", Icon: PlayCircle },
  { label: "About", href: "/about", Icon: User },
  { label: "Team", href: "/team", Icon: Users },
  { label: "Services", href: "/services", Icon: Settings },
  { label: "Clients", href: "/#clients", Icon: Handshake },
  { label: "Contact", href: "/#contact", Icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 text-[#f3efe6] ${
          scrolled
            ? "bg-[#090807]/96 backdrop-blur-md border-b border-[#d8ab5b]/28"
            : "bg-[#090807]/84 backdrop-blur-md border-b border-[#d8ab5b]/22"
        }`}
      >
        <div className="mx-auto flex h-[74px] md:h-[88px] w-full max-w-[1480px] items-center justify-between px-5 md:px-10 lg:px-12">
          {/* Left: Original TBF monogram brightened in gold + Wordmark */}
          <Link href="/" className="flex items-center gap-3.5 justify-self-start group">
            <div className="relative h-12 w-16 md:h-14 md:w-[74px] shrink-0">
              <Image
                src="/images/tbf-logo.png"
                alt="Tanuj Bhatia Films"
                fill
                priority
                className="object-contain brightness-[1.85] contrast-[1.28] saturate-[1.18] drop-shadow-[0_0_10px_rgba(230,193,106,0.42)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:block h-7 w-px bg-[#eee9e0]/25"
            />
            <span className="font-mono text-[10.5px] font-medium tracking-[0.22em] uppercase hidden sm:inline whitespace-nowrap">
              <span className="text-[#f3efe6]">Tanuj Bhatia</span>{" "}
              <span className="text-[#e6c16a]">Films</span>
            </span>
          </Link>

          {/* Center: Icon-above-label uppercase navigation with vertical dividers */}
          <nav className="hidden md:flex items-center justify-center">
            {NAV_LINKS.map((link, idx) => {
              const isActive =
                link.href.startsWith("/") &&
                !link.href.includes("#") &&
                pathname === link.href;
              const Icon = link.Icon;
              return (
                <div key={link.href} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-8 w-px bg-[#eee9e0]/18 mx-3 lg:mx-5"
                    />
                  )}
                  <Link
                    href={link.href}
                    onClick={() => {
                      if (link.href.includes("#")) markIntroPlayed();
                    }}
                    className={`group flex flex-col items-center gap-1.5 font-mono text-[9.5px] tracking-[0.18em] uppercase transition-colors hover:text-[#e6c16a] whitespace-nowrap ${
                      isActive ? "text-[#e6c16a]" : "text-[#f3efe6]/85"
                    }`}
                  >
                    <Icon
                      strokeWidth={1.6}
                      className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                    <span>{link.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex md:hidden items-center justify-center p-2 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0d0c0b] text-[#eee9e0] p-6 md:hidden">
          <div className="flex items-center justify-between">
            <div className="relative h-12 w-16">
              <Image
                src="/images/tbf-logo.png"
                alt="Tanuj Bhatia Films"
                fill
                className="object-contain brightness-[1.85] contrast-[1.28] saturate-[1.18] drop-shadow-[0_0_10px_rgba(230,193,106,0.42)]"
              />
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => {
              const Icon = link.Icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (link.href.includes("#")) markIntroPlayed();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-4 text-3xl font-light tracking-[-0.02em] hover:text-[#e6c16a] transition-colors"
                >
                  <Icon strokeWidth={1.5} className="h-6 w-6 text-[#e6c16a]/85" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#989186]">
            Mumbai &amp; Delhi
          </p>
        </div>
      )}
    </>
  );
}
