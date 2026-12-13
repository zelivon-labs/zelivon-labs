import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Info, Mail } from "lucide-react";
import StatusPill from "../components/StatusPill.jsx";
import DivisionCard from "../components/DivisionCard.jsx";
import PostList from "../components/PostList.jsx";
import { FullLogo, Mark } from "../components/Logo.jsx";
import ExtLink from "../components/ExtLink.jsx";
import { GithubIcon, Icon, LinkedinIcon } from "../lib/icons.jsx";
import { isHttpsUrl } from "../lib/format.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { githubUrl, studio } from "../content/studio.js";
import { projects } from "../content/projects.js";
import { ideas, stages } from "../content/ideas.js";
import { sortedPosts } from "../content/journal.js";
import { founder } from "../content/founder.js";

const stageClass = (stage) => `badge badge-${stage.toLowerCase().replace(/\s+/g, "-")}`;

function SectionHead({ index, label, title, lead }) {
  return (
    <div className="section-head">
      <span className="eyebrow section-index">
        {index} / {label}
      </span>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

function Hero() {
  const liveCount = projects.filter((p) => p.links?.live).length;
  return (
    <section className="hero grid-backdrop" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <StatusPill />
          <h1 id="hero-title">
            Deterministic safety first. <span className="accent">Generative AI second.</span>
          </h1>
          <p className="lead">{studio.description}</p>
          <div className="hero-actions">
            <Link to="/#divisions" className="btn btn-primary">
              Explore Product Divisions
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/journal" className="btn btn-secondary">
              <BookOpen size={16} aria-hidden="true" />
              Engineering Journal
            </Link>
          </div>
        </div>
        <div className="card hero-plate">
          <div className="hero-plate-head">
            <span className="eyebrow">Parent Organization</span>
            <span className="eyebrow">github.com/{studio.contact.githubOrg}</span>
          </div>
          <FullLogo />
          <div className="hero-facts">
            <div>
              <strong>{projects.length}</strong>
              <span>Product divisions</span>
            </div>
            <div>
              <strong>{liveCount}</strong>
              <span>Live deployments</span>
            </div>
            <div>
              <strong>0</strong>
              <span>Client-side secrets</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Divisions() {
  return (
    <section className="section" id="divisions" aria-labelledby="divisions-title">
      <div className="container">
        <SectionHead
          index="01"
          label="Product Divisions"
          title={<span id="divisions-title">Every product originates from Zelivon Labs.</span>}
          lead="Each division is an independent product with its own repository, deployment and security model, built on the same engineering standard."
        />
        <div className="divisions-grid">
          {projects.map((p) => (
            <DivisionCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Standard() {
  return (
    <section className="section grid-backdrop" id="standard" aria-labelledby="standard-title">
      <div className="container">
        <SectionHead
          index="02"
          label="The Zelivon Standard"
          title={<span id="standard-title">Three rules every division follows.</span>}
          lead={studio.thesis}
        />
        <div className="pillars">
          {studio.pillars.map((pillar, i) => (
            <article className="card pillar ticks" key={pillar.title}>
              <div className="pillar-head">
                <span className="pillar-icon">
                  <Icon name={pillar.icon} size={20} strokeWidth={1.75} />
                </span>
                <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pipeline() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => (filter === "All" ? ideas : ideas.filter((i) => i.stage === filter)), [filter]);
  if (!ideas.length) return null;
  return (
    <section className="section" id="pipeline" aria-labelledby="pipeline-title">
      <div className="container">
        <div className="section-row">
          <SectionHead
            index="03"
            label="Lab Pipeline"
            title={<span id="pipeline-title">What the lab is exploring next.</span>}
            lead="Future ideas and research directions. None of these are shipped products."
          />
          <div className="filter-tabs" role="group" aria-label="Filter by stage">
            {["All", ...stages].map((s) => (
              <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="ideas-grid">
          {visible.map((idea) => (
            <article className="card idea" key={idea.title}>
              <div className="idea-head">
                <Icon name={idea.icon} size={20} strokeWidth={1.6} />
                <span className={stageClass(idea.stage)}>{idea.stage}</span>
              </div>
              <h3>{idea.title}</h3>
              <p>{idea.summary}</p>
              <span className="area">{idea.area}</span>
            </article>
          ))}
          {visible.length === 0 && <p className="empty">No items in this stage yet.</p>}
        </div>
        <p className="note">
          <Info size={15} aria-hidden="true" />
          Stages: Exploring means early investigation, In Research means active study, Planned means scheduled but not yet built.
        </p>
      </div>
    </section>
  );
}

function JournalPreview() {
  const posts = sortedPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="section" id="journal" aria-labelledby="journal-title">
      <div className="container">
        <div className="section-row">
          <SectionHead
            index="04"
            label="Engineering Journal"
            title={<span id="journal-title">Lab notes from the build.</span>}
            lead="Technical write-ups on how each division is designed, grounded in the public repositories."
          />
          <Link to="/journal" className="text-link">
            All entries
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <PostList posts={posts} />
      </div>
    </section>
  );
}

function FounderContact() {
  const { contact } = studio;
  const { education } = founder;
  const contactItems = [
    { href: `mailto:${contact.email}`, label: "Email", value: contact.email, icon: <Mail size={17} /> },
    { href: githubUrl(contact.githubOrg), label: "GitHub Organization", value: `github.com/${contact.githubOrg}`, icon: <GithubIcon size={17} /> },
    { href: githubUrl(contact.githubFounder), label: "Founder on GitHub", value: `@${contact.githubFounder}`, icon: <GithubIcon size={17} /> },
    { href: contact.linkedinUrl, label: "LinkedIn", value: "LinkedIn profile", icon: <LinkedinIcon size={17} /> },
  ];

  return (
    <section className="section grid-backdrop" id="founder" aria-labelledby="founder-title">
      <div className="container">
        <SectionHead index="05" label="Founder & Contact" title={<span id="founder-title">Built by one engineer, in the open.</span>} />
        <div className="founder-grid">
          <article className="card founder-card ticks">
            <div className="founder-id">
              <Mark size={64} />
              <div>
                <h3>{founder.name}</h3>
                <p>{founder.role}</p>
              </div>
            </div>
            <dl className="founder-facts">
              <div>
                <dt>Program</dt>
                <dd>{education.degree}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{education.year}</dd>
              </div>
              <div>
                <dt>Institution</dt>
                <dd>{education.institution}</dd>
              </div>
              <div>
                <dt>Location</dt>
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
                <p className="mini-head">Focus areas</p>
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
            <h3 id="contact-title">Get in touch</h3>
            <p style={{ color: "var(--muted)", fontSize: 15 }}>
              For collaboration, questions or security reports, email is the fastest route.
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
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(null);
  return (
    <>
      <Hero />
      <Divisions />
      <Standard />
      <Pipeline />
      <JournalPreview />
      <FounderContact />
    </>
  );
}
