import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Building2, Compass, UserRound } from "lucide-react";
import StatusPill from "../components/StatusPill.jsx";
import DivisionCard from "../components/DivisionCard.jsx";
import ExtLink from "../components/ExtLink.jsx";
import { FullLogo, ProjectLogo } from "../components/Logo.jsx";
import { useHealth } from "../lib/useHealth.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { useReveal } from "../lib/useReveal.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

function HeroLabConsole({ health }) {
  const [selectedId, setSelectedId] = useState("studio");
  const activeProject = projects.find((p) => p.id === selectedId) || null;
  const serviceHealth = activeProject
    ? health?.data?.services?.find((s) => s.id === activeProject.id)
    : null;

  return (
    <div className="card hero-plate ticks">
      <div className="hero-plate-head">
        <span className="eyebrow">Zelivon Labs</span>
        <span className="eyebrow">github.com/{studio.contact.githubOrg}</span>
      </div>

      <div className="console-tabs" role="tablist" aria-label="Preview Zelivon Labs divisions">
        <button
          type="button"
          role="tab"
          aria-selected={selectedId === "studio"}
          className={selectedId === "studio" ? "active" : undefined}
          onClick={() => setSelectedId("studio")}
        >
          Overview
        </button>
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={selectedId === p.id}
            className={selectedId === p.id ? "active" : undefined}
            onClick={() => setSelectedId(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="console-stage" role="tabpanel" aria-live="polite">
        {!activeProject ? (
          <div className="console-overview" key="studio">
            <FullLogo />
            <div className="console-signals">
              <span>0 ms Safety Rules</span>
              <span>Database RLS</span>
              <span>6M+ In-House AI</span>
            </div>
          </div>
        ) : (
          <div className="console-project" key={activeProject.id}>
            <div className="console-project-head">
              <ProjectLogo project={activeProject} size={42} decorative />
              <div>
                <strong>{activeProject.name}</strong>
                <span>{activeProject.division}</span>
              </div>
              {serviceHealth?.ok && (
                <span className="console-latency">HTTP {serviceHealth.httpStatus} · {serviceHealth.latencyMs} ms</span>
              )}
            </div>
            <p className="console-summary">{activeProject.tagline}</p>
            {activeProject.pipeline?.length >= 3 && (
              <div className="console-flow">
                {[activeProject.pipeline[0], activeProject.pipeline[1], activeProject.pipeline[activeProject.pipeline.length - 1]].map(
                  (stage, idx) => (
                    <div className="console-flow-step" key={stage.title}>
                      <span className="mono">{String(idx + 1).padStart(2, "0")}</span>
                      <strong>{stage.title}</strong>
                    </div>
                  ),
                )}
              </div>
            )}
            <div className="console-actions">
              <Link to={`/projects/${activeProject.id}`} className="btn btn-primary btn-sm">
                Open {activeProject.name}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <ExtLink href={activeProject.links?.live} className="btn btn-secondary btn-sm">
                Launch App
                <ArrowUpRight size={14} aria-hidden="true" />
              </ExtLink>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Hero({ health }) {
  const heroRef = useRef(null);

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={heroRef}
      className="hero grid-backdrop hero-blueprint"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
    >
      <div className="container hero-grid">
        <div>
          <StatusPill health={health} />
          <h1 id="hero-title">
            Simple, Dependable Software <span className="accent">Built for Everyday Use</span>
          </h1>
          <p className="lead">{studio.description}</p>
          <div className="hero-actions">
            <Link to="/#divisions" className="btn btn-primary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/company" className="btn btn-secondary">
              <Building2 size={16} aria-hidden="true" />
              About Zelivon Labs
            </Link>
          </div>
        </div>
        <HeroLabConsole health={health} />
      </div>
    </section>
  );
}

function Divisions() {
  const [gridRef, visible] = useReveal();
  return (
    <section className="section" id="divisions" aria-labelledby="divisions-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow section-index">Projects</span>
          <h2 id="divisions-title">Three tools built under Zelivon Labs.</h2>
          <p className="lead">
            Each project has its own page explaining what problem it solves, how it works, and a link to open the live app or source code.
          </p>
        </div>
        <div ref={gridRef} className={`divisions-grid reveal-group${visible ? " is-visible" : ""}`}>
          {projects.map((p, i) => (
            <div key={p.id} className="reveal-item" style={{ "--stagger": i }}>
              <DivisionCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExploreStudio() {
  const [gridRef, visible] = useReveal();
  const sections = [
    {
      to: "/company",
      icon: Compass,
      eyebrow: "Company",
      title: "What Zelivon Labs Focuses On",
      body: "See why we started Zelivon Labs, how the three projects fit together, and the rules we follow when building.",
      cta: "Read about the company",
    },
    {
      to: "/journal",
      icon: BookOpen,
      eyebrow: "Journal",
      title: "Engineering Notes",
      body: "Detailed technical notes explaining how Zelivon Labs handles safety boundaries, database permissions, and lightweight speed across its products.",
      cta: "Read the notes",
    },
    {
      to: "/founder",
      icon: UserRound,
      eyebrow: "Founder",
      title: "Founder & Contact",
      body: "Meet Asutosh Mishra, Founder of Zelivon Labs, learn about the studio's background, and reach support directly through Gmail or GitHub.",
      cta: "View founder details",
    },
  ];

  return (
    <section className="section grid-backdrop" aria-labelledby="explore-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow section-index">Around the Studio</span>
          <h2 id="explore-title">More about our work.</h2>
          <p className="lead">
            Explore the company background, engineering notes, or founder details on their own clean pages.
          </p>
        </div>
        <div ref={gridRef} className={`explore-grid reveal-group${visible ? " is-visible" : ""}`}>
          {sections.map((s, i) => {
            const CardIcon = s.icon;
            return (
              <Link key={s.to} to={s.to} className="card explore-card reveal-item" style={{ "--stagger": i }}>
                <div className="explore-top">
                  <span className="icon-tile">
                    <CardIcon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="eyebrow">{s.eyebrow}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="text-link">
                  {s.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(null);
  const health = useHealth();
  return (
    <>
      <Hero health={health} />
      <Divisions />
      <ExploreStudio />
    </>
  );
}
