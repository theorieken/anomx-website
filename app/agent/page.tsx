import type { Metadata } from "next";
import { AgentPage } from "@/components/agent-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/agent"
  },
  description:
    "AI agents for science across the platform, background workflows, and terminal. Investigate research questions with defined permissions, connected tools, and traceable results.",
  title: "Agent"
};

export default function Page() {
  return <AgentPage />;
}
