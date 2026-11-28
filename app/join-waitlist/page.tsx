import type { Metadata } from "next";
import { EarlyAccessPage } from "@/components/early-access-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/early-access"
  },
  description:
    "Request early access to Anomx for autonomous research agents, large-scale data management, and anomaly detection in high-dimensional time series.",
  title: "Early Access"
};

export default function Page() {
  return <EarlyAccessPage />;
}
