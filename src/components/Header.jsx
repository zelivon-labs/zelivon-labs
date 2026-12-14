import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Brand from "./Logo.jsx";
import ExtLink from "./ExtLink.jsx";
import StatusBadge from "./StatusBadge.jsx";
import { GithubIcon, Icon } from "../lib/icons.jsx";
import { githubUrl, studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const closeTimer = useRef(null);
  const dropdownRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    setProjectsOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setProjectsOpen(false);
        setOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProjectsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const isCurrent = (item) => {
    if (item.type === "projects") {
      return pathname.startsWith("/projects/") || (pathname === "/" && hash === "#divisions");
    }
    const [path, anchor] = item.href.split("#");
    if (!anchor) return pathname === path || pathname.startsWith(`${path}/`);
    return pathname === path && hash === `#${anchor}`;
  };

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProjectsOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setProjectsOpen(false), 150);
  };

  const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 901px)").matches;

  return (
    <header className="site-header">
      <div className="container">
        <Brand />
        <nav className={`nav${open ? " open" : ""}`} id="primary-nav" aria-label="Primary">
          {studio.nav.map((item) => {
            if (item.type === "projects") {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className={`nav-dropdown${projectsOpen ? " open" : ""}`}
                  onMouseEnter={() => {
                    if (isDesktop()) openMenu();
                  }}
                  onMouseLeave={() => {
                    if (isDesktop()) scheduleClose();
                  }}
                >
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={projectsOpen}
                    aria-controls="projects-dropdown-panel"
                    aria-current={isCurrent(item) ? "page" : undefined}
                    onClick={() => setProjectsOpen((v) => !v)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={15} className="nav-chevron" aria-hidden="true" />
                  </button>

                  <div className="projects-slider" id="projects-dropdown-panel" role="region" aria-label="Zelivon Labs projects">
                    <div className="projects-slider-inner">
                      <div className="projects-slider-head">
                        <span className="eyebrow">Product Divisions</span>
                        <Link
                          to="/#divisions"
                          className="slider-all-link"
                          onClick={() => {
                            setProjectsOpen(false);
                            setOpen(false);
                          }}
                        >
                          Overview
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                      <ul className="projects-slider-list">
                        {projects.map((p) => (
                          <li key={p.id}>
                            <Link
                              to={`/projects/${p.id}`}
                              className={`slider-project-item${pathname === `/projects/${p.id}` ? " active" : ""}`}
                              onClick={() => {
                                setProjectsOpen(false);
                                setOpen(false);
                              }}
                            >
                              <span className="icon-tile slider-icon">
                                <Icon name={p.icon} size={18} strokeWidth={1.75} />
                              </span>
                              <span className="slider-project-copy">
                                <span className="slider-project-top">
                                  <strong>{p.name}</strong>
                                  <StatusBadge status={p.status} />
                                </span>
                                <span className="slider-project-desc">{p.tagline}</span>
                              </span>
                              <ArrowRight size={15} className="slider-go" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isCurrent(item) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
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
