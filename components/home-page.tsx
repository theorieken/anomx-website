"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/language-switcher";
import { Arrow, CopyCommand, Experience, FinalInvitation, Reveal } from "@/components/experience";
import { HeroSignals } from "@/components/hero-signals";
import { ScrollCards } from "@/components/scroll-scenes";
import { BackgroundStory, ScienceSection } from "@/components/intelligence-demo";

export function HomePage() {
    const de = useLanguage() === "de";
    const hero = useRef<HTMLElement>(null);
    useEffect(() => {
        const element = hero.current;
        const lock = element?.querySelector<HTMLElement>(".hero-lock");
        if (!element || !lock) return;
        const media = window.matchMedia("(min-height: 600px) and (prefers-reduced-motion: no-preference)");
        let frame = 0;
        const update = () => {
            frame = 0;
            const distance = element.offsetHeight - lock.offsetHeight;
            const progress = media.matches ? Math.min(1, Math.max(0, -element.getBoundingClientRect().top / Math.max(1, distance))) : 1;
            element.style.setProperty("--hero-progress", String(progress));
            element.dataset.signalStage = progress < .48 ? "0" : progress < .8 ? "1" : "2";
        };
        const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        const mode = () => { element.dataset.motion = media.matches ? "scroll" : "still"; update(); };
        media.addEventListener("change", mode);
        window.addEventListener("scroll", scroll, { passive: true });
        window.addEventListener("resize", scroll);
        mode();
        return () => { media.removeEventListener("change", mode); window.removeEventListener("scroll", scroll); window.removeEventListener("resize", scroll); cancelAnimationFrame(frame); };
    }, []);
    return <Experience>
        <section className="cinematic-hero" ref={hero} data-motion="still" data-signal-stage="2">
            <div className="hero-lock">
            <div className="hero-heading"><p className="kicker">System Intelligence</p><h1>{de ? <>KI-Agenten.<br /><span className="gradient-text">Autonome Forschung.</span></> : <>AI agents.<br /><span className="gradient-text">Autonomous research.</span></>}</h1><p>{de ? "Vertrauenswürdige KI für die nächste Generation von Forschungsanlagen." : "Trustworthy AI for the next generation of research facilities."}</p><div className="hero-links"><Link className="text-link" href="#background-agent">{de ? "Forschungsagenten entdecken" : "Explore research agents"}<span aria-hidden="true">↓</span></Link><Link className="text-link" href="/platform">{de ? "Die Plattform" : "Meet the platform"}<Arrow /></Link></div></div>
            <HeroSignals />
            <div className="hero-bottom content-width"><p>{de ? <>Daten erfassen. Anomalien erkennen.<br />Agenten forschen lassen. Ergebnisse nachvollziehen.</> : <>Acquire data. Detect anomalies.<br />Let agents investigate. Keep results traceable.</>}</p><span className="scroll-hint" aria-hidden="true">{de ? "WEITER ENTDECKEN" : "SCROLL TO DISCOVER"}<span>↓</span></span></div>
            </div>
        </section>
        <section className="manifesto content-width"><Reveal><p className="kicker">{de ? "FÜR AUTONOME FORSCHUNGSANLAGEN" : "FOR AUTONOMOUS RESEARCH FACILITIES"}</p><h2>{de ? <>Forschung stellt Fragen.<br /><span className="muted">Ihre Agenten</span><br />bleiben dran.</> : <>Research asks questions.<br /><span className="muted">Your agents</span><br />keep investigating.</>}</h2><p className="section-lead">{de ? "Anomx verbindet Datenerfassung und Datenmanagement im großen Maßstab mit KI-Agenten, die eigenständig auf der Plattform forschen. Sie untersuchen Zeitreihen, vergleichen Modelle und halten Erkenntnisse mit ihren Belegen fest. Ihr Team bestimmt Ziele, Zugriffe und Handlungsspielraum." : "Anomx brings large-scale data acquisition and management together with AI agents that conduct research autonomously on the platform. They investigate time series, compare models, and preserve findings with their evidence. Your team defines the goals, access, and scope of action."}</p></Reveal></section>
        <BackgroundStory />
        <ScrollCards id="autonomy" className="autonomy-scroll" intro={<><p className="kicker">{de ? "VON DATEN ZU ERKENNTNISSEN" : "FROM DATA TO DISCOVERY"}</p><h2>{de ? <>Eine Plattform.<br /><span className="muted">Ihr Forschungsprozess.</span></> : <>One platform.<br /><span className="muted">Your research workflow.</span></>}</h2></>} items={(de ? [
            ["01", "Daten im großen Maßstab.", "Live-Streams und Archive erfassen, Kanäle und Datasets verwalten und Messdaten mit dem Kontext Ihrer Anlage verbinden."],
            ["02", "Anomalien in vielen Dimensionen.", "Ungewöhnliche Muster in hochdimensionalen Zeitreihen erkennen — über Sensoren, Experimente und unterschiedliche Datenquellen hinweg."],
            ["03", "Nachvollziehbare Forschung.", "Agenten untersuchen Fragen eigenständig. Belege, Run-Verläufe und menschliches Feedback machen ihre Arbeit überprüfbar."]
        ] : [
            ["01", "Data at scale.", "Acquire live streams and archives, manage channels and datasets, and connect measurements to the context of your facility."],
            ["02", "Anomalies across dimensions.", "Detect unusual patterns in high-dimensional time series across sensors, experiments, and heterogeneous data sources."],
            ["03", "Research you can inspect.", "Agents investigate questions independently. Evidence, run histories, and human feedback make their work reviewable."]
        ])} outro={<Link href="/platform" className="text-link">{de ? "Die Plattform kennenlernen" : "Explore the platform"}<Arrow /></Link>}/>
        <ScienceSection />
        <section className="cli-teaser content-width"><Reveal className="cli-teaser-inner"><div><p className="kicker">ANOMX CLI AGENT</p><h2>{de ? <>Ihr Forschungsagent.<br /><span className="muted">Direkt im Terminal.</span></> : <>Your research agent.<br /><span className="muted">Right in your terminal.</span></>}</h2><p>{de ? "Ihr KI-Partner für wissenschaftlichen Code, Zeitreihen und Anomalieanalyse. Direkt bei Ihren Daten und mit der Plattform verbunden, wenn Sie sie brauchen." : "Your AI partner for scientific code, time series, and anomaly analysis. Right beside your data, connected to the platform when you need it."}</p><Link className="text-link" href="/agent">{de ? "Agent entdecken" : "Meet the agent"}<Arrow /></Link></div><div className="install-card"><span className="terminal-mark" aria-hidden="true">&gt;_</span><CopyCommand command="pip install anomx" /><CopyCommand command="anomx" /><span className="install-meta">Python 3.11+ · Open source</span></div></Reveal></section>
        <FinalInvitation />
    </Experience>;
}
