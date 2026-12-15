import { Link } from "react-router";
import { ArrowRight, Layers } from "lucide-react";
import { ProjectLogo } from "../components/Logo.jsx";
import { Icon } from "../lib/icons.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Company() {
  usePageMeta("Company & Focus");

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container page-head">
          <span className="eyebrow">01 / About Zelivon Labs</span>
          <h1>What Zelivon Labs builds, and why it is built this way.</h1>
          <p className="lead">{studio.description}</p>
        </div>
      </div>

      {studio.companyStory?.length > 0 && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="card story-card ticks">
              <span className="eyebrow">Who We Are</span>
              <h2>An independent software lab built around real constraints.</h2>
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
            <span className="eyebrow section-index">02 / Organization Structure</span>
            <h2 id="structure-title">One parent lab, independent product divisions.</h2>
            <p className="lead">
              Rather than mixing unrelated tools into one codebase, Zelivon Labs separates public health, team collaboration and core AI research into distinct divisions with clear boundaries.
            </p>
          </div>
          <div className="explore-grid">
            {projects.map((p) => (
              <Link key={p.id} to={`/projects/${p.id}`} className="card explore-card ticks">
                <div className="explore-top">
                  <ProjectLogo project={p} size={46} />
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
            <span className="eyebrow section-index">03 / Engineering Focus</span>
            <h2 id="standard-title">Three rules every division follows.</h2>
            <p className="lead">{studio.thesis}</p>
          </div>
          <div className="pillars">
            {studio.pillars.map((pillar, i) => (
              <article className="card pillar ticks" key={pillar.title}>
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
              <h3 style={{ marginTop: 6, fontSize: 22 }}>Meet the founder behind Zelivon Labs</h3>
              <p style={{ color: "var(--muted)", marginTop: 4 }}>Read the background story, builder principles and official contact channels.</p>
            </div>
            <div className="hero-actions">
              <Link to="/founder" className="btn btn-primary">
                About Founder
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/journal" className="btn btn-secondary">
                <Layers size={16} aria-hidden="true" />
                Engineering Journal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
