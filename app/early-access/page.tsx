import type { Metadata } from "next";
import { EarlyAccessPage } from "@/components/early-access-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/early-access"
  },
  description:
    "Help shape AI agents for autonomous research facilities. Request early access for scientific workflows, large-scale data management, and time-series anomaly detection.",
  title: "Early Access"
};

export default function Page() {
  return <EarlyAccessPage />;
}
