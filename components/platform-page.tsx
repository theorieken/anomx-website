"use client";

import Link from "next/link";
import { BackgroundAssignments } from "@/components/background-assignments";
import { useLanguage } from "@/components/language-switcher";
import { Arrow, Experience, FinalInvitation, Reveal } from "@/components/experience";
import { StickySplit } from "@/components/scroll-scenes";
import { BackgroundStory, ScienceSection } from "@/components/intelligence-demo";

export function PlatformPage() {
    const de = useLanguage() === "de";
    return <Experience>
        <section className="product-hero content-width"><p className="kicker">ANOMX PLATFORM</p><h1>{de ? <>Von Messdaten.<br /><span className="gradient-text">Zu autonomer Forschung.</span></> : <>From measurements.<br /><span className="gradient-text">To autonomous research.</span></>}</h1><p>{de ? "Datenerfassung, Datenmanagement und autonome Forschungsagenten in einer Plattform. Anomx verbindet Messdaten, Modelle und Anlagenkontext, damit Agenten wissenschaftliche Fragen eigenständig untersuchen können." : "Data acquisition, data management, and autonomous research agents in one platform. Anomx connects measurements, models, and facility context so agents can investigate scientific questions independently."}</p><div className="hero-links"><Link href="/early-access" className="pill pill-primary">{de ? "Early Access anfragen" : "Request early access"}<Arrow /></Link><a href="#platform-foundation" className="text-link">{de ? "So funktioniert es" : "See how it works"}<span aria-hidden="true">↓</span></a></div></section>
        <section className="product-section content-width" id="platform-foundation"><Reveal className="product-split"><div><p className="kicker">{de ? "ALLES HÄNGT ZUSAMMEN" : "EVERYTHING IS CONNECTED"}</p><h2>{de ? <>Daten im großen Maßstab.<br /><span className="muted">Gemeinsamer Kontext.</span></> : <>Data at scale.<br /><span className="muted">A shared context.</span></>}</h2><p>{de ? "Erfassen Sie Live-Daten und Archive über verteilte Worker. Verwalten Sie Kanäle, Datasets und Modellartefakte zusammen mit ihrer Herkunft. So bleiben auch große Datenbestände für Teams und Agenten nutzbar." : "Acquire live data and archives through distributed workers. Manage channels, datasets, and model artifacts alongside their provenance. Keep large data collections usable for both researchers and agents."}</p></div><div className="system-map" aria-label={de ? "Architektur der Anomx-Plattform" : "Anomx platform architecture"}><div className="system-map-row"><span>{de ? "Instrumente" : "Instruments"}</span><span>{de ? "Sensoren" : "Sensors"}</span><span>{de ? "Infrastruktur" : "Infrastructure"}</span></div><div className="system-map-connector" aria-hidden="true">↕</div><div className="system-map-core"><strong>Anomx Intelligence</strong><small>{de ? "Daten · Modelle · Forschungsagenten" : "Data · Models · Research agents"}</small></div><div className="system-map-connector" aria-hidden="true">↕</div><div className="system-map-row"><span>{de ? "Erkenntnisse" : "Findings"}</span><span>{de ? "Empfehlungen" : "Recommendations"}</span><span>{de ? "Aktionen" : "Actions"}</span></div></div></Reveal></section>
        <BackgroundAssignments />
        <BackgroundStory />
        <section className="technology-teaser content-width"><Reveal><p className="kicker">UNDER THE SURFACE</p><h2>{de ? "Intelligenz hat eine Architektur." : "Intelligence has an architecture."}</h2><Link href="/technology" className="text-link">{de ? "Schicht für Schicht entdecken" : "Explore it layer by layer"}<Arrow /></Link></Reveal></section>
        <section className="product-section content-width" id="platform-control"><StickySplit intro={<><p className="kicker">{de ? "VERTRAUEN DURCH NACHVOLLZIEHBARKEIT" : "TRUST THROUGH TRACEABILITY"}</p><h2>{de ? <>Autonomie ermöglichen.<br /><span className="muted">Kontrolle behalten.</span></> : <>Enable autonomy.<br /><span className="muted">Keep control.</span></>}</h2><p>{de ? "Vertrauenswürdige Agenten brauchen einen klaren Auftrag und überprüfbare Arbeit. Ihr Team legt fest, was Agenten untersuchen und verändern dürfen — von der einzelnen Analyse bis zum fortlaufenden Forschungsauftrag." : "Trustworthy agents need a clear mandate and work you can inspect. Your team defines what agents may investigate and change, from a single analysis to an ongoing research assignment."}</p></>} items={(de ? [
            ["Ein klarer Handlungsspielraum.", "Das Team legt fest, welche Plattformobjekte der Hintergrundagent erstellen, ändern oder löschen darf. Alles Weitere wird zur Empfehlung."],
            ["Ressourcen mit Grenzen.", "Stündliche und tägliche Tokenbudgets steuern die Hintergrundarbeit. Erreichte Limits pausieren die Ausführung."],
            ["Entscheidungen mit Verlauf.", "Nachvollziehbare Durchläufe, Belege, Objektversionen und menschliches Feedback halten das System überprüfbar."],
            ["Compute dort, wo es gebraucht wird.", "Verteilte Worker übernehmen Datenerfassung und CPU- oder GPU-Workloads. Die Plattform hält Ausführung und Kontext zusammen."]
        ] : [
            ["A defined scope of action.", "Your team chooses which platform objects background agents may create, update, or delete. Other changes become recommendations."],
            ["Resources with boundaries.", "Hourly and daily token budgets govern background work. Reaching a limit pauses execution."],
            ["Decisions with a history.", "Inspectable runs, evidence, object versions, and human feedback keep the system accountable."],
            ["Compute where it’s needed.", "Distributed workers handle data acquisition and CPU or GPU workloads. The platform connects execution with context."]
        ])}/></section>
        <ScienceSection />
        <FinalInvitation />
    </Experience>;
}
