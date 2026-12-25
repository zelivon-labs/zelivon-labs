import { useRef, useState } from "react";
import { Link } from "react-router";
import { Mark } from "./Logo.jsx";
import ExtLink from "./ExtLink.jsx";
import SecurityDialog from "./SecurityDialog.jsx";
import { gmailComposeUrl } from "../lib/format.js";
import { githubUrl, studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Footer() {
  const dialogRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(studio.contact.email);
    } catch {
      /* ignore clipboard fallback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label={`${studio.name} home`}>
              <Mark />
              <span className="wordmark">
                <span className="wordmark-main">ZELIVON</span>
                <span className="wordmark-sub">LABS</span>
              </span>
            </Link>
            <p>{studio.tagline}. Built cleanly in Odisha, India.</p>
          </div>

          <div>
            <h4>Projects</h4>
            <ul>
              {projects.map((p) => (
                <li key={p.id}>
                  <Link to={`/projects/${p.id}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Studio</h4>
            <ul>
              <li>
                <Link to="/company">Company & Focus</Link>
              </li>
              <li>
                <Link to="/journal">Engineering Journal</Link>
              </li>
              <li>
                <Link to="/founder">Founder & Contact</Link>
              </li>
              <li>
                <button type="button" onClick={() => dialogRef.current?.showModal()}>
                  Security Policy
                </button>
              </li>
              <li>
                <ExtLink href={githubUrl(studio.contact.githubOrg)}>GitHub</ExtLink>
              </li>
              <li>
                <ExtLink href={gmailComposeUrl(studio.contact.email, "Inquiry for Zelivon Labs")}>{studio.contact.email}</ExtLink>
              </li>
              <li>
                <button type="button" onClick={onCopy}>
                  {copied ? `Copied ${studio.contact.email}` : "Copy email address"}
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            &copy; {studio.copyrightYear} {studio.name}. All rights reserved.
          </span>
        </div>
      </div>
      <SecurityDialog ref={dialogRef} />
    </footer>
  );
}
