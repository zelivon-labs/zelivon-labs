import { Link } from "react-router";
import { ArrowRight, BookOpen, Building2, Compass, UserRound } from "lucide-react";
import StatusPill from "../components/StatusPill.jsx";
import DivisionCard from "../components/DivisionCard.jsx";
import { FullLogo } from "../components/Logo.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

function Hero() {
  const liveCount = projects.filter((p) => p.links?.live).length;
  return (
    <section className="hero grid-backdrop" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <StatusPill />
          <h1 id="hero-title">
            Deterministic safety first. <span className="accent">Generative AI second.</span>
          </h1>
          <p className="lead">{studio.description}</p>
          <div className="hero-actions">
            <Link to="/#divisions" className="btn btn-primary">
              Explore Products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/company" className="btn btn-secondary">
              <Building2 size={16} aria-hidden="true" />
              Company & Focus
            </Link>
          </div>
        </div>
        <div className="card hero-plate">
          <div className="hero-plate-head">
            <span className="eyebrow">Parent Organization</span>
            <span className="eyebrow">github.com/{studio.contact.githubOrg}</span>
          </div>
          <FullLogo />
          <div className="hero-facts">
            <div>
              <strong>{projects.length}</strong>
              <span>Product divisions</span>
            </div>
            <div>
              <strong>{liveCount}</strong>
              <span>Live deployments</span>
            </div>
            <div>
              <strong>0</strong>
              <span>Client-side secrets</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Divisions() {
  return (
    <section className="section" id="divisions" aria-labelledby="divisions-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow section-index">01 / Product Divisions</span>
          <h2 id="divisions-title">Every product originates from Zelivon Labs.</h2>
          <p className="lead">
            Each division has its own dedicated page, repository, architecture and live deployment. Select any product below or use the Projects menu above.
          </p>
        </div>
        <div className="divisions-grid">
          {projects.map((p) => (
            <DivisionCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExploreStudio() {
  const sections = [
    {
      to: "/company",
      icon: Compass,
      eyebrow: "02 / What We Focus On",
      title: "Company, Standard & Lab Pipeline",
      body: "Understand how Zelivon Labs structures its divisions, our three engineering rules and upcoming ideas like Zelivon Search.",
      cta: "Explore Company & Focus",
    },
    {
      to: "/journal",
      icon: BookOpen,
      eyebrow: "03 / Lab Notes",
      title: "Engineering Journal",
      body: "Focused technical write-ups covering how each system orders safety checks, database permissions and deterministic retrieval.",
      cta: "Read the Journal",
    },
    {
      to: "/founder",
      icon: UserRound,
      eyebrow: "04 / Behind the Lab",
      title: "Founder & Official Contact",
      body: "Meet Asutosh Mishra, the builder behind Zelivon Labs, along with official email and GitHub links.",
      cta: "Meet the Founder",
    },
  ];

  return (
    <section className="section grid-backdrop" aria-labelledby="explore-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow section-index">Inside Zelivon Labs</span>
          <h2 id="explore-title">Separate spaces, zero clutter.</h2>
          <p className="lead">
            Explore our company focus, technical journal or founder story on its own dedicated page.
          </p>
        </div>
        <div className="explore-grid">
          {sections.map((s) => {
            const CardIcon = s.icon;
            return (
              <Link key={s.to} to={s.to} className="card explore-card ticks">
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
  return (
    <>
      <Hero />
      <Divisions />
      <ExploreStudio />
    </>
  );
}
