import { Link } from "react-router";
import { ArrowRight, Layers } from "lucide-react";
import { ProjectLogo } from "../components/Logo.jsx";
import { Icon } from "../lib/icons.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { useReveal } from "../lib/useReveal.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Company() {
  usePageMeta("Company & Focus", {
    description:
      "How Zelivon Labs builds, organizes, and operates independent AI software divisions.",
  });
  const [projectsRef, projectsVisible] = useReveal();
  const [pillarsRef, pillarsVisible] = useReveal();

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container page-head">
          <span className="eyebrow">About Zelivon Labs</span>
          <h1>What we build, and why we keep it simple.</h1>
          <p className="lead">{studio.description}</p>
        </div>
      </div>

      {studio.companyStory?.length > 0 && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="card story-card">
              <span className="eyebrow">Who We Are</span>
              <h2>An independent software studio built for real-world conditions.</h2>
              <div className="story-paras">
                {studio.companyStory.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="structure-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow section-index">Our Projects</span>
            <h2 id="structure-title">One independent studio, three focused products.</h2>
            <p className="lead">
              Each product is developed as a separate project under Zelivon Labs, with its own purpose, codebase, and live deployment.
            </p>
          </div>
          <div ref={projectsRef} className={`explore-grid reveal-group${projectsVisible ? " is-visible" : ""}`}>
            {projects.map((p, i) => (
              <Link key={p.id} to={`/projects/${p.id}`} className="card explore-card reveal-item" style={{ "--stagger": i }}>
                <div className="explore-top">
                  <ProjectLogo project={p} size={46} decorative />
                  <span className="eyebrow">{p.division}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <span className="text-link">
                  Open project page
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section grid-backdrop" id="standard" aria-labelledby="standard-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow section-index">How We Build</span>
            <h2 id="standard-title">Three habits behind every release.</h2>
            <p className="lead">{studio.thesis}</p>
          </div>
          <div ref={pillarsRef} className={`pillars reveal-group${pillarsVisible ? " is-visible" : ""}`}>
            {studio.pillars.map((pillar, i) => (
              <article className="card pillar reveal-item" key={pillar.title} style={{ "--stagger": i }}>
                <div className="pillar-head">
                  <span className="pillar-icon">
                    <Icon name={pillar.icon} size={20} strokeWidth={1.75} />
                  </span>
                  <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card story-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow">Next</span>
              <h3 style={{ marginTop: 6, fontSize: 22 }}>Founder & Direct Contact</h3>
              <p style={{ color: "var(--muted)", marginTop: 4 }}>View founder background at Zelivon Labs and reach our support channels.</p>
            </div>
            <div className="hero-actions">
              <Link to="/founder" className="btn btn-primary">
                Founder & Contact
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/journal" className="btn btn-secondary">
                <Layers size={16} aria-hidden="true" />
                Engineering Notes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
