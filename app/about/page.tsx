import type { Metadata } from "next";
import { AboutPageClient } from "../components/AboutPageClient";

export const metadata: Metadata = {
  title: "About — Tanuj Bhatia Films",
  description:
    "Founded in 2020, Tanuj Bhatia Films is a National Award-winning production house led by filmmaker and director Tanuj Bhatia.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
