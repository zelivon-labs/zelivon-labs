import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Mark } from "../components/Logo.jsx";
import ExtLink from "../components/ExtLink.jsx";
import { GithubIcon, LinkedinIcon } from "../lib/icons.jsx";
import { isHttpsUrl } from "../lib/format.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { githubUrl, studio } from "../content/studio.js";
import { founder } from "../content/founder.js";

export default function Founder() {
  usePageMeta("About Me");
  const { contact } = studio;
  const { education, photo } = founder;
  const contactItems = [
    { href: `mailto:${contact.email}`, label: "Official Email", value: contact.email, icon: <Mail size={17} /> },
    { href: githubUrl(contact.githubOrg), label: "GitHub Organization", value: `github.com/${contact.githubOrg}`, icon: <GithubIcon size={17} /> },
    { href: githubUrl(contact.githubFounder), label: "Personal GitHub", value: `@${contact.githubFounder}`, icon: <GithubIcon size={17} /> },
    { href: contact.linkedinUrl, label: "LinkedIn", value: "LinkedIn profile", icon: <LinkedinIcon size={17} /> },
  ];

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container page-head">
          <Link to="/" className="crumb">
            <ArrowLeft size={15} aria-hidden="true" />
            Home
          </Link>
          <span className="eyebrow" style={{ display: "block", marginTop: 18 }}>
            About Me & Contact
          </span>
          <h1>{founder.headline || "Building useful software from my college desk."}</h1>
          <p className="lead">
            Who I am, why I started Zelivon Labs, what I am learning, and how you can reach me.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="founder-grid">
            <article className="card founder-card ticks">
              <div className="founder-id">
                {photo?.jpg ? (
                  <picture className="founder-portrait">
                    {photo.webp && <source srcSet={photo.webp} type="image/webp" />}
                    <img src={photo.jpg} alt={photo.alt || founder.name} width={92} height={92} />
                  </picture>
                ) : (
                  <Mark size={64} />
                )}
                <div>
                  <h2>{founder.name}</h2>
                  <p>{founder.role}</p>
                </div>
              </div>
              <dl className="founder-facts">
                <div>
                  <dt>Course</dt>
                  <dd>{education.degree}</dd>
                </div>
                <div>
                  <dt>Founded</dt>
                  <dd>{founder.foundedDate || studio.copyrightYear}</dd>
                </div>
                <div>
                  <dt>College</dt>
                  <dd>{education.institution}</dd>
                </div>
                <div>
                  <dt>Place</dt>
                  <dd>{education.location}</dd>
                </div>
              </dl>
              <div className="narrative">
                {founder.narrative.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
              {founder.focus?.length > 0 && (
                <div>
                  <p className="mini-head">What I work on</p>
                  <div className="chips">
                    {founder.focus.map((f) => (
                      <span className="chip" key={f}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>

            <aside className="card contact-card" id="contact" aria-labelledby="contact-title">
              <span className="eyebrow">Contact</span>
              <h2 id="contact-title" style={{ fontSize: 24, marginTop: 6 }}>
                Get in touch
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 15 }}>
                If you have feedback, a question about any project, or want to report a bug or safety issue, please send an email.
              </p>
              <ul className="contact-list">
                {contactItems
                  .filter((item) => isHttpsUrl(item.href) || item.href.startsWith("mailto:"))
                  .map((item) => (
                    <li key={item.label}>
                      <ExtLink href={item.href}>
                        <span className="ico">{item.icon}</span>
                        <span>
                          <span className="label">{item.label}</span>
                          <span className="value">{item.value}</span>
                        </span>
                        <ArrowUpRight className="go" size={16} aria-hidden="true" />
                      </ExtLink>
                    </li>
                  ))}
              </ul>
              <div style={{ marginTop: 12, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
                <Link to="/company" className="text-link">
                  Read more about Zelivon Labs
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {founder.principles?.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <div className="explore-grid">
                {founder.principles.map((item, idx) => (
                  <article className="card explore-card ticks" key={item.title}>
                    <span className="eyebrow">{String(idx + 1).padStart(2, "0")} / How I Build</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
