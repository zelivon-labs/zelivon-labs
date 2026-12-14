import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleCheck,
  Compass,
  Download,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import ArchitectureFlow from "../components/ArchitectureFlow.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import ExtLink from "../components/ExtLink.jsx";
import PostList from "../components/PostList.jsx";
import { GithubIcon, Icon } from "../lib/icons.jsx";
import { usePageMeta } from "../lib/usePageMeta.js";
import { getProject, projects } from "../content/projects.js";
import { sortedPosts } from "../content/journal.js";
import NotFound from "./NotFound.jsx";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = getProject(id);
  usePageMeta(project ? `${project.name} | Zelivon Labs` : "Not Found");
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = sortedPosts().filter((p) => p.project === project.id);
  const { links } = project;

  return (
    <article>
      <div className="grid-backdrop">
        <div className="container">
          <div className="page-top">
            <Link to="/#divisions" className="crumb">
              <ArrowLeft size={15} aria-hidden="true" />
              All divisions
            </Link>
          </div>

          <header className="project-hero">
            <span className="eyebrow">A Zelivon Labs Product</span>
            <div className="title-row">
              <span className="icon-tile">
                <Icon name={project.icon} size={28} strokeWidth={1.6} />
              </span>
              <div>
                <h1>{project.name}</h1>
                <p className="division-name">{project.subtitle || project.division}</p>
              </div>
              <StatusBadge status={project.status} />
            </div>
            <p className="lead">{project.summary}</p>
            <div className="project-actions">
              <ExtLink href={links?.live} className="btn btn-primary">
                Launch Live App
                <ArrowUpRight size={16} aria-hidden="true" />
              </ExtLink>
              <ExtLink href={links?.repo} className="btn btn-secondary">
                <GithubIcon size={16} />
                View Repository
              </ExtLink>
              <ExtLink href={links?.apk} className="btn btn-secondary">
                <Download size={16} aria-hidden="true" />
                Download APK
              </ExtLink>
            </div>
            {project.statusNote && (
              <p className="status-callout">
                <Info size={15} aria-hidden="true" />
                <span>{project.statusNote}</span>
              </p>
            )}
          </header>
        </div>
      </div>

      <div className="container">
        {project.metrics?.length > 0 && (
          <div className="metrics-strip">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}

        {project.whyItMatters?.length > 0 ? (
          <section className="detail-block card story-card ticks" aria-labelledby="why-title">
            <span className="eyebrow">01 / Introduction & Why It Matters</span>
            <h2 id="why-title">Why we built {project.name}</h2>
            <div className="story-paras">
              {project.whyItMatters.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </section>
        ) : (
          project.problem && (
            <section className="detail-block card problem">
              <span className="eyebrow">Problem Solved</span>
              <p>{project.problem}</p>
            </section>
          )
        )}

        {(project.beforeProblems?.length > 0 || project.approach?.points?.length > 0) && (
          <section className="detail-block" aria-labelledby="context-title">
            <span className="eyebrow">02 / Context & Engineering Boundaries</span>
            <h2 id="context-title">The gap before {project.name}, and how we approached it</h2>
            <div className="compare-grid">
              {project.beforeProblems?.length > 0 && (
                <div className="card card-pad compare-col">
                  <span className="eyebrow">The Situation Before</span>
                  <h3>Everyday barriers we set out to solve</h3>
                  <ul className="story-list">
                    {project.beforeProblems.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.approach?.points?.length > 0 && (
                <div className="card card-pad compare-col approach-col">
                  <span className="eyebrow">Our Approach</span>
                  <h3>Design boundaries at Zelivon Labs</h3>
                  {project.approach.intro && <p className="compare-intro">{project.approach.intro}</p>}
                  <ul className="story-list">
                    {project.approach.points.map((pt) => (
                      <li key={pt.title}>
                        <strong>
                          <Compass size={15} color="var(--teal)" aria-hidden="true" />
                          {pt.title}
                        </strong>
                        <p>{pt.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {project.capabilities?.length > 0 && (
          <section className="detail-block" aria-labelledby="deliver-title">
            <span className="eyebrow">03 / Capabilities</span>
            <h2 id="deliver-title">What {project.name} delivers today</h2>
            <div className="capabilities-grid">
              {project.capabilities.map((cap, idx) => (
                <article className="card capability-card ticks" key={cap.title}>
                  <div className="capability-head">
                    <span className="capability-num">{String(idx + 1).padStart(2, "0")}</span>
                    <CheckCircle2 size={16} color="var(--teal)" aria-hidden="true" />
                  </div>
                  <h3>{cap.title}</h3>
                  <p>{cap.detail}</p>
                  {cap.items?.length > 0 && (
                    <ul className="capability-sublist">
                      {cap.items.map((sub) => (
                        <li key={sub}>{sub}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {project.pipeline?.length > 0 && (
          <section className="detail-block" aria-labelledby="arch-title">
            <span className="eyebrow">04 / Architecture Flow</span>
            <h2 id="arch-title">How a request moves through {project.name}</h2>
            <ArchitectureFlow stages={project.pipeline} name={project.name} />
          </section>
        )}

        <section className="detail-block" aria-labelledby="specs-title">
          <span className="eyebrow">05 / Materials & Verified Specifications</span>
          <h2 id="specs-title">How it is built</h2>

          {project.materials?.length > 0 && (
            <div className="materials-grid" style={{ marginBottom: 22 }}>
              {project.materials.map((m) => (
                <div className="card material-card" key={m.label}>
                  <span className="eyebrow">{m.label}</span>
                  <p>{m.detail}</p>
                </div>
              ))}
            </div>
          )}

          <div className="two-col">
            <div className="card" style={{ overflow: "hidden" }}>
              <table className="spec-table">
                <tbody>
                  {project.specs?.map((s) => (
                    <tr key={s.label}>
                      <th scope="row">{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="side-stack">
              {project.security?.length > 0 && (
                <div className="card card-pad">
                  <h3>
                    <ShieldCheck size={18} color="var(--teal)" aria-hidden="true" />
                    Security guarantees
                  </h3>
                  <ul className="check-list">
                    {project.security.map((s) => (
                      <li key={s}>
                        <CircleCheck size={15} aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.stack?.length > 0 && (
                <div className="card card-pad">
                  <h3>
                    <Layers size={18} color="var(--blue)" aria-hidden="true" />
                    Stack
                  </h3>
                  <div className="chips">
                    {project.stack.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.disclaimer && (
                <div className="disclaimer" role="note">
                  <strong>
                    <TriangleAlert size={13} aria-hidden="true" />
                    Clinical Advisory Disclaimer
                  </strong>
                  {project.disclaimer}
                </div>
              )}
            </div>
          </div>
        </section>

        {project.impact && (
          <section className="detail-block card impact-card" aria-labelledby="impact-title">
            <div className="impact-head">
              <span className="eyebrow">06 / Impact & Honest Perspective</span>
              <StatusBadge status={project.status} />
            </div>
            <h2 id="impact-title">Where {project.name} stands today</h2>
            <div className="story-paras">
              {project.impact.paragraphs?.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            <div className="impact-foot">
              <p className="impact-status">
                <Sparkles size={15} color="var(--blue)" aria-hidden="true" />
                <span>{project.impact.statusSummary}</span>
              </p>
              <div className="project-actions">
                <ExtLink href={links?.live} className="btn btn-primary btn-sm">
                  Open Live Project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </ExtLink>
                <ExtLink href={links?.repo} className="btn btn-secondary btn-sm">
                  <GithubIcon size={15} />
                  Source on GitHub
                </ExtLink>
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="detail-block" aria-labelledby="related-title">
            <span className="eyebrow">From the Journal</span>
            <h2 id="related-title">Engineering notes on {project.name}</h2>
            <PostList posts={related} />
          </section>
        )}

        {projects.length > 1 && (
          <nav className="pager project-pager" aria-label="Other divisions" style={{ paddingBottom: 96 }}>
            <Link to={`/projects/${prev.id}`} className="card">
              <span className="eyebrow">
                <ArrowLeft size={12} style={{ display: "inline", verticalAlign: "-1px" }} aria-hidden="true" /> Previous division
              </span>
              <strong>{prev.name}</strong>
            </Link>
            <Link to={`/projects/${next.id}`} className="card next">
              <span className="eyebrow">
                Next division <ArrowRight size={12} style={{ display: "inline", verticalAlign: "-1px" }} aria-hidden="true" />
              </span>
              <strong>{next.name}</strong>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
