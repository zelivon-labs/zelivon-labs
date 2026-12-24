import { Link } from "react-router";
import { Icon } from "../lib/icons.jsx";
import { studio } from "../content/studio.js";

export function Mark({ size = 30, className }) {
  return (
    <picture>
      <source srcSet={studio.brand.mark} type="image/webp" />
      <img src={studio.brand.markPng} width={size} height={size} alt="" className={className} />
    </picture>
  );
}

export function FullLogo({ className }) {
  return (
    <picture>
      <source srcSet={studio.brand.logo} type="image/webp" />
      <img src={studio.brand.logoPng} width="720" height="661" alt={`${studio.name} logo`} className={className} />
    </picture>
  );
}

export function ProjectLogo({ project, size = 44, className = "", decorative = false }) {
  const tileClass = `icon-tile project-logo-tile ${className}`.trim();
  if (project?.logo) {
    return (
      <span className={tileClass} style={{ width: size, height: size }} aria-hidden={decorative ? "true" : undefined}>
        <img
          src={project.logo}
          alt={decorative ? "" : `${project.name} logo`}
          width={size}
          height={size}
          className="project-logo-img"
        />
      </span>
    );
  }
  return (
    <span className={`icon-tile ${className}`.trim()} style={{ width: size, height: size }} aria-hidden={decorative ? "true" : undefined}>
      <Icon name={project?.icon} size={Math.round(size * 0.48)} strokeWidth={1.75} />
    </span>
  );
}

export default function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" aria-label={`${studio.name} home`} onClick={onClick}>
      <Mark />
      <span className="wordmark">
        <span className="wordmark-main">ZELIVON</span>
        <span className="wordmark-sub">LABS</span>
      </span>
    </Link>
  );
}
