import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, Download, Layers, ShieldCheck, TriangleAlert } from "lucide-react";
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
  usePageMeta(project ? `${project.name} Technical Deep-Dive` : "Not Found");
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
                <p className="division-name">{project.division}</p>
              </div>
              <StatusBadge status={project.status} />
            </div>
            <p className="lead">{project.summary}</p>
            <div className="project-actions">
              <ExtLink href={links?.live} className="btn btn-primary">
                Launch App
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

        {project.problem && (
          <section className="detail-block card problem">
            <span className="eyebrow">Problem Solved</span>
            <p>{project.problem}</p>
          </section>
        )}

        {project.pipeline?.length > 0 && (
          <section className="detail-block" aria-labelledby="arch-title">
            <span className="eyebrow">Architecture Flow</span>
            <h2 id="arch-title">How a request moves through {project.name}</h2>
            <ArchitectureFlow stages={project.pipeline} name={project.name} />
          </section>
        )}

        <section className="detail-block" aria-labelledby="specs-title">
          <span className="eyebrow">Verified Specifications</span>
          <h2 id="specs-title">Technical specs</h2>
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
