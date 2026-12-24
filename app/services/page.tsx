import type { Metadata } from "next";
import { ServicesPageClient } from "../components/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services — Tanuj Bhatia Films",
  description:
    "Documentaries, commercials, OTT series, short films, and post-production finishing from Tanuj Bhatia Films.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
