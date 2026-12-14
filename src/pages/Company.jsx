import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Info, Layers } from "lucide-react";
import { Icon } from "../lib/icons.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { studio } from "../content/studio.js";
import { projects } from "../content/projects.js";
import { ideas, stages } from "../content/ideas.js";

const stageClass = (stage) => `badge badge-${stage.toLowerCase().replace(/\s+/g, "-")}`;

export default function Company() {
  usePageMeta("Company & Focus | Zelivon Labs");
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => (filter === "All" ? ideas : ideas.filter((i) => i.stage === filter)), [filter]);

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container page-head">
          <span className="eyebrow">01 / Parent Organization & Focus</span>
          <h1>What Zelivon Labs builds, and why it is built this way.</h1>
          <p className="lead">
            {studio.description} Each division runs as a focused product under one shared standard: {studio.thesis}
          </p>
        </div>
      </div>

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
                  <span className="icon-tile">
                    <Icon name={p.icon} size={20} strokeWidth={1.75} />
                  </span>
                  <span className="eyebrow">{p.division}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <span className="text-link">
                  Open division page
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

      {ideas.length > 0 && (
        <section className="section" id="pipeline" aria-labelledby="pipeline-title">
          <div className="container">
            <div className="section-row">
              <div className="section-head">
                <span className="eyebrow section-index">04 / Lab Pipeline</span>
                <h2 id="pipeline-title">What the lab is exploring next.</h2>
                <p className="lead">Future ideas and research directions. None of these are shipped products yet.</p>
              </div>
              <div className="filter-tabs" role="group" aria-label="Filter by stage">
                {["All", ...stages].map((s) => (
                  <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="ideas-grid">
              {visible.map((idea) => (
                <article className="card idea" key={idea.title}>
                  <div className="idea-head">
                    <Icon name={idea.icon} size={20} strokeWidth={1.6} />
                    <span className={stageClass(idea.stage)}>{idea.stage}</span>
                  </div>
                  <h3>{idea.title}</h3>
                  <p>{idea.summary}</p>
                  <span className="area">{idea.area}</span>
                </article>
              ))}
              {visible.length === 0 && <p className="empty">No items in this stage yet.</p>}
            </div>
            <p className="note">
              <Info size={15} aria-hidden="true" />
              Stages: Exploring means early investigation, In Research means active study, Planned means scheduled for upcoming builds.
            </p>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card story-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow">Next</span>
              <h3 style={{ marginTop: 6, fontSize: 22 }}>Meet the founder behind Zelivon Labs</h3>
              <p style={{ color: "var(--muted)", marginTop: 4 }}>Read the background story, focus areas and official contact channels.</p>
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
