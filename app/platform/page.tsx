import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/platform"
  },
  description:
    "A platform for autonomous research: large-scale data acquisition and management, high-dimensional anomaly detection, and AI agents with defined permissions, budgets, and traceable results.",
  title: "Platform"
};

export default function Page() {
  return <PlatformPage />;
}
