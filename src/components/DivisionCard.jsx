import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { GithubIcon } from "../lib/icons.jsx";
import { ProjectLogo } from "./Logo.jsx";
import StatusBadge from "./StatusBadge.jsx";
import ExtLink from "./ExtLink.jsx";

export default function DivisionCard({ project }) {
  const { id, name, division, icon, status, tagline, metrics = [], stack = [], links } = project;
  return (
    <article className="card division-card ticks">
      <div className="division-top">
        <ProjectLogo project={project} size={48} />
        <StatusBadge status={status} />
      </div>
      <div>
        <span className="eyebrow">A Zelivon Labs Product</span>
        <h3>{name}</h3>
        <p className="division-name">{division}</p>
      </div>
      <p className="tagline">{tagline}</p>
      <div className="division-footer">
        {metrics.length > 0 && (
          <div className="metric-pair">
            {metrics.slice(0, 2).map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        {stack.length > 0 && (
          <div className="chips">
            {stack.slice(0, 4).map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
            {stack.length > 4 && <span className="chip">+{stack.length - 4}</span>}
          </div>
        )}
        <div className="division-actions">
          <div className="division-actions-primary">
            <Link to={`/projects/${id}`} className="btn btn-primary btn-sm">
              Explore Project
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <ExtLink href={links?.live} className="btn btn-secondary btn-sm">
              Launch App
              <ArrowUpRight size={15} aria-hidden="true" />
            </ExtLink>
          </div>
          <div className="division-actions-meta">
            <ExtLink href={links?.repo} className="btn btn-ghost btn-sm" aria-label={`${name} repository on GitHub`}>
              <GithubIcon size={15} />
              GitHub Repo
            </ExtLink>
            <ExtLink href={links?.apk} className="btn btn-ghost btn-sm" aria-label={`Download ${name} Android APK`}>
              <Download size={15} aria-hidden="true" />
              Android APK
            </ExtLink>
          </div>
        </div>
      </div>
    </article>
  );
}
