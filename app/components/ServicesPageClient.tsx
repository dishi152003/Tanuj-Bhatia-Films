"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "./Navbar";
import { CinemaPolish } from "./CinemaPolish";
import { ServicesSection } from "./ServicesSection";
import { OurClients } from "./OurClients";
import { ContactFooter } from "./ContactFooter";

export function ServicesPageClient() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(
    undefined
  );

  const handleOpenInquiry = useCallback((subject?: string) => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#0d0c0b] text-[#eee9e0]">
      <CinemaPolish />
      <Navbar />

      <div className="pt-20 md:pt-24 pb-3 px-5 md:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-[1460px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#989186] uppercase transition-colors hover:text-[#e6c16a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <ServicesSection onOpenInquiry={handleOpenInquiry} />

      <OurClients />

      <ContactFooter
        inquiryOpen={inquiryOpen}
        inquirySubject={inquirySubject}
        onOpenInquiry={handleOpenInquiry}
        onCloseInquiry={() => setInquiryOpen(false)}
      />
    </main>
  );
}
