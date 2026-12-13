import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import Brand from "./Logo.jsx";
import ExtLink from "./ExtLink.jsx";
import { GithubIcon } from "../lib/icons.jsx";
import { githubUrl, studio } from "../content/studio.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  const isCurrent = (href) => {
    const [path, anchor] = href.split("#");
    if (!anchor) return pathname === path || pathname.startsWith(`${path}/`);
    return pathname === path && hash === `#${anchor}`;
  };

  return (
    <header className="site-header">
      <div className="container">
        <Brand />
        <nav className={`nav${open ? " open" : ""}`} id="primary-nav" aria-label="Primary">
          {studio.nav.map((item) => (
            <Link key={item.href} to={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ExtLink href={githubUrl(studio.contact.githubOrg)} className="btn btn-secondary btn-sm" aria-label="Zelivon Labs on GitHub">
            <GithubIcon size={16} />
            <span className="btn-github-label">GitHub</span>
          </ExtLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
