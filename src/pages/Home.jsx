import { Link } from "react-router";
import { ArrowRight, BookOpen, Building2, Compass, UserRound } from "lucide-react";
import StatusPill from "../components/StatusPill.jsx";
import DivisionCard from "../components/DivisionCard.jsx";
import { FullLogo } from "../components/Logo.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

function Hero() {
  return (
    <section className="hero grid-backdrop" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <StatusPill />
          <h1 id="hero-title">
            Simple, dependable software <span className="accent">built for everyday use.</span>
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
        <div className="card hero-plate">
          <div className="hero-plate-head">
            <span className="eyebrow">Zelivon Labs</span>
            <span className="eyebrow">github.com/{studio.contact.githubOrg}</span>
          </div>
          <FullLogo />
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
          <span className="eyebrow section-index">Projects</span>
          <h2 id="divisions-title">Three tools built under Zelivon Labs.</h2>
          <p className="lead">
            Each project has its own page explaining what problem it solves, how it works, and a link to open the live app or source code.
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
        <div className="explore-grid">
          {sections.map((s) => {
            const CardIcon = s.icon;
            return (
              <Link key={s.to} to={s.to} className="card explore-card">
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
