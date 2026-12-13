import { Link } from "react-router";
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
