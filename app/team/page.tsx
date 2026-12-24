import type { Metadata } from "next";
import { TeamPageClient } from "../components/TeamPageClient";

export const metadata: Metadata = {
  title: "The Team — Tanuj Bhatia Films",
  description:
    "Meet the directors, cinematographers, editors, and producers behind Tanuj Bhatia Films.",
};

export default function TeamPage() {
  return <TeamPageClient />;
}
