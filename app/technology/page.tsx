import type { Metadata } from "next";
import { TechnologyPage } from "@/components/technology-page";

export const metadata: Metadata = {
    title: "System",
    description: "Explore the architecture for autonomous research: distributed data acquisition, data management, scientific compute, agent runtimes, and traceable results.",
    alternates: { canonical: "/technology/" }
};
export default function Page() { return <TechnologyPage />; }
