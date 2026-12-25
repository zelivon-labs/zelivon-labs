import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Mark } from "../components/Logo.jsx";
import ExtLink from "../components/ExtLink.jsx";
import { GithubIcon, LinkedinIcon } from "../lib/icons.jsx";
import { gmailComposeUrl, isHttpsUrl } from "../lib/format.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { githubUrl, studio } from "../content/studio.js";
import { founder } from "../content/founder.js";

export default function Founder() {
  usePageMeta("Founder & Contact", {
  description:
    "About Asutosh Mishra, CSE (AI & ML) student at NIST Berhampur and founder of Zelivon Labs.",
});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { contact } = studio;
  const { education, photo } = founder;
  const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent("Inquiry for Zelivon Labs")}`;
  const contactItems = [
    {
      href: gmailComposeUrl(contact.email, "Inquiry for Zelivon Labs"),
      label: "Email via Gmail",
      value: contact.email,
      icon: <Mail size={17} />,
    },
    {
      href: mailtoUrl,
      label: "Default Mail App",
      value: `Open in device mail app`,
      icon: <Mail size={17} />,
    },
    {
      href: githubUrl(contact.githubOrg),
      label: "Company GitHub",
      value: `github.com/${contact.githubOrg}`,
      icon: <GithubIcon size={17} />,
    },
    {
      href: contact.linkedinUrl,
      label: "LinkedIn",
      value: "LinkedIn profile",
      icon: <LinkedinIcon size={17} />,
    },
  ];

  const onCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = contact.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container page-head">
          <Link to="/" className="crumb">
            <ArrowLeft size={15} aria-hidden="true" />
            Home
          </Link>
          <span className="eyebrow" style={{ display: "block", marginTop: 18 }}>
            Founder & Studio Contact
          </span>
          <h1>{founder.headline || "Building dependable software at Zelivon Labs."}</h1>
          <p className="lead">
            Founder profile, background at Zelivon Labs, and direct contact details.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="founder-grid">
            <article className="card founder-card">
              <div className="founder-id">
                {photo?.jpg ? (
                  <picture className="founder-portrait">
                    {photo.webp && <source srcSet={photo.webp} type="image/webp" />}
                    <img src={photo.jpg} alt={photo.alt || founder.name} width={104} height={104} />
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
                  <p className="mini-head">Studio Focus Areas</p>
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
                Reach Zelivon Labs directly via Gmail in your browser, your device's default mail app, or copy {contact.email} in one tap.
              </p>
              <ul className="contact-list">
                {contactItems
                  .filter((item) => isHttpsUrl(item.href) || (typeof item.href === "string" && item.href.startsWith("mailto:")))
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
              <button type="button" className="btn btn-secondary btn-sm" onClick={onCopyEmail} style={{ justifySelf: "start" }}>
                {copiedEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copiedEmail ? `Copied ${contact.email}` : "Copy email address"}
              </button>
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
                {founder.principles.map((item) => (
                  <article className="card explore-card" key={item.title}>
                    <span className="eyebrow">How We Build</span>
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
