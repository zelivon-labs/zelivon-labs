import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../lib/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page Not Found", { noindex: true });
  return (
    <div className="container not-found">
      <span className="eyebrow">Error 404</span>
      <h1>This page does not exist.</h1>
      <p>The link may be outdated, or the page may have moved.</p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Zelivon Labs
      </Link>
    </div>
  );
}
