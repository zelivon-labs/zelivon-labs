import { useRef } from "react";
import { Link } from "react-router";
import { TerminalSquare, TriangleAlert } from "lucide-react";
import { Mark } from "./Logo.jsx";
import ExtLink from "./ExtLink.jsx";
import SecurityDialog from "./SecurityDialog.jsx";
import { githubUrl, studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Footer() {
  const dialogRef = useRef(null);
  const clinical = projects.filter((p) => p.disclaimer);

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
            <p>{studio.tagline}. {studio.thesis}</p>
          </div>

          <div>
            <h4>Divisions</h4>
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
                <a href={`mailto:${studio.contact.email}`}>{studio.contact.email}</a>
              </li>
            </ul>
          </div>

          <div>
            {clinical.map((p) => (
              <div className="disclaimer" key={p.id}>
                <strong>
                  <TriangleAlert size={13} aria-hidden="true" />
                  {p.name} Clinical Advisory
                </strong>
                {p.disclaimer}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {studio.copyrightYear} {studio.name}. All rights reserved.
          </span>
          <Link to="/control" className="owner-link">
            <TerminalSquare size={13} aria-hidden="true" />
            Owner Console
          </Link>
        </div>
      </div>
      <SecurityDialog ref={dialogRef} />
    </footer>
  );
}
