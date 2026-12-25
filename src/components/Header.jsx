import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Brand, { ProjectLogo } from "./Logo.jsx";
import ExtLink from "./ExtLink.jsx";
import StatusBadge from "./StatusBadge.jsx";
import { GithubIcon } from "../lib/icons.jsx";
import { githubUrl, studio } from "../content/studio.js";
import { projects } from "../content/projects.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const closeTimer = useRef(null);
  const openedByHover = useRef(false);
  const dropdownRef = useRef(null);
  const progressRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setProjectsOpen(false);
    openedByHover.current = false;
  }, [pathname, hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setProjectsOpen(false);
        setOpen(false);
        openedByHover.current = false;
      }
    };
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProjectsOpen(false);
        openedByHover.current = false;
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

  const openFromHover = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!projectsOpen) {
      openedByHover.current = true;
      setProjectsOpen(true);
    }
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setProjectsOpen(false);
      openedByHover.current = false;
    }, 150);
  };

  const onTriggerClick = () => {
    if (projectsOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setProjectsOpen((v) => !v);
  };

  const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 901px)").matches;

  return (
    <header className="site-header">
      {open && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => {
            setOpen(false);
            setProjectsOpen(false);
          }}
        />
      )}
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
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && isDesktop()) openFromHover();
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse" && isDesktop()) scheduleClose();
                  }}
                >
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={projectsOpen}
                    aria-controls="projects-dropdown-panel"
                    aria-current={isCurrent(item) ? "page" : undefined}
                    onClick={onTriggerClick}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={15} className="nav-chevron" aria-hidden="true" />
                  </button>

                  <div className="projects-slider" id="projects-dropdown-panel" role="region" aria-label="Zelivon Labs projects" aria-hidden={!projectsOpen}>
                    {projectsOpen && (
                      <div className="projects-slider-inner">
                        <div className="projects-slider-head">
                          <span className="eyebrow">Projects</span>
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
                                <ProjectLogo project={p} size={40} className="slider-icon" decorative />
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
                    )}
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
            onClick={() => {
              setOpen((v) => {
                if (v) setProjectsOpen(false);
                return !v;
              });
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
