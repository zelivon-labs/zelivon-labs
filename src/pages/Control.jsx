import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  Check,
  CircleCheck,
  CircleDashed,
  CircleX,
  Cloud,
  Copy,
  Database,
  ExternalLink,
  GitFork,
  Info,
  LayoutDashboard,
  Play,
  RefreshCw,
  Rocket,
  Star,
  Tag,
  TriangleAlert,
  CircleDot,
  Activity,
} from "lucide-react";
import ExtLink from "../components/ExtLink.jsx";
import { GithubIcon, Icon } from "../lib/icons.jsx";
import { useHealth } from "../lib/useHealth.js";
import { loadTelemetry, RateLimitError, readRate, trackedRepos } from "../lib/github.js";
import { formatDate, timeAgo } from "../lib/format.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { projects } from "../content/projects.js";
import { studio } from "../content/studio.js";

const repoLinks = (fullName) => {
  const base = `https://github.com/${fullName}`;
  return { repo: base, issues: `${base}/issues`, actions: `${base}/actions`, releases: `${base}/releases` };
};

function buildWeeklySummary(health, telemetry) {
  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
  const day = (d) => d.toISOString().slice(0, 10);
  const lines = [
    `# ${studio.name} Weekly Progress Summary`,
    "",
    `Period: ${day(start)} to ${day(end)} (generated ${end.toISOString()})`,
    "",
    "## Edge Health",
    "",
  ];

  if (health?.services?.length) {
    lines.push("| Product | State | HTTP | Latency |", "| :--- | :--- | :--- | :--- |");
    for (const s of health.services) {
      lines.push(`| ${s.name} | ${s.ok ? "Up" : "Down"} | ${s.httpStatus || "-"} | ${s.latencyMs} ms |`);
    }
    lines.push("", `Overall: ${health.status} (${health.summary.up}/${health.summary.total} up), checked ${health.checkedAt}.`);
  } else {
    lines.push("Health data unavailable at the time of generation.");
  }

  lines.push("", "## Repositories", "");
  if (!telemetry?.repos?.length) {
    lines.push("GitHub telemetry unavailable at the time of generation.");
  } else {
    let total = 0;
    for (const r of telemetry.repos) {
      lines.push(`### ${r.label} (${r.fullName})`, "");
      if (r.missing) {
        lines.push("- Repository not found or not public.", "");
        continue;
      }
      const count = r.weeklyCommits.length;
      total += count;
      lines.push(
        `- Commits in the last 7 days: ${count}${r.weeklyCapped ? "+" : ""}`,
        `- Latest release: ${r.latestRelease ? `${r.latestRelease.tag} (${day(new Date(r.latestRelease.date))})` : "none"}`,
        `- Open issues and pull requests: ${r.meta.openIssues}`,
        `- Stars: ${r.meta.stars}, forks: ${r.meta.forks}`,
        `- Last push: ${r.meta.pushedAt ? day(new Date(r.meta.pushedAt)) : "unknown"}`,
      );
      if (count) {
        lines.push("", "Recent commits:");
        for (const c of r.weeklyCommits.slice(0, 10)) {
          lines.push(`- \`${c.sha.slice(0, 7)}\` ${c.message} (${day(new Date(c.date))})`);
        }
      }
      lines.push("");
    }
    lines.push(`Total commits across tracked repositories this week: ${total}.`);
  }
  return lines.join("\n");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function UptimeSection({ health }) {
  const { loading, data, error, refresh } = health;
  const byId = new Map((data?.services || []).map((s) => [s.id, s]));
  const maxLatency = Math.max(1000, ...(data?.services || []).map((s) => s.latencyMs));

  return (
    <section className="control-section" aria-labelledby="uptime-title">
      <header>
        <div>
          <h2 id="uptime-title">
            <Activity size={20} color="var(--teal)" aria-hidden="true" />
            Edge Uptime & Latency
          </h2>
          <p>
            Probed server-side from the Cloudflare edge by <code className="mono">/api/health</code>. Zero secrets, no browser CORS limits.
            {data?.edge?.colo ? ` Edge location: ${data.edge.colo}.` : ""}
            {data?.checkedAt ? ` Checked ${timeAgo(data.checkedAt)}.` : ""}
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={refresh} disabled={loading}>
          <RefreshCw size={14} className={loading ? "spin" : undefined} aria-hidden="true" />
          Re-check
        </button>
      </header>
      {error && (
        <div className="alert error" style={{ marginBottom: 12 }}>
          <TriangleAlert size={16} aria-hidden="true" />
          Health endpoint unavailable ({error}). On Cloudflare Pages this is served by functions/api/health.js.
        </div>
      )}
      <div className="card table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">State</th>
              <th scope="col">HTTP</th>
              <th scope="col">Latency</th>
              <th scope="col">Endpoint</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => {
              const s = byId.get(p.id);
              if (!p.links?.live) {
                return (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>
                      <span className="state idle">
                        <CircleDashed size={15} aria-hidden="true" />
                        No live deployment
                      </span>
                    </td>
                    <td>-</td>
                    <td>-</td>
                    <td className="url">{p.status?.label}</td>
                  </tr>
                );
              }
              return (
                <tr key={p.id}>
                  <td><strong>{p.name}</strong></td>
                  <td>
                    {!s ? (
                      <span className="state idle">
                        <CircleDashed size={15} className={loading ? "spin" : undefined} aria-hidden="true" />
                        {loading ? "Checking" : "Unknown"}
                      </span>
                    ) : s.ok ? (
                      <span className="state ok">
                        <CircleCheck size={15} aria-hidden="true" />
                        Up
                      </span>
                    ) : (
                      <span className="state down" title={s.error || undefined}>
                        <CircleX size={15} aria-hidden="true" />
                        Down{s.error ? ` (${s.error})` : ""}
                      </span>
                    )}
                  </td>
                  <td className="latency">{s ? s.httpStatus || "-" : "-"}</td>
                  <td>
                    {s ? (
                      <span className="latency">
                        {s.latencyMs} ms
                        <span className="latency-bar" aria-hidden="true">
                          <i style={{ width: `${Math.min(100, (s.latencyMs / maxLatency) * 100)}%` }} />
                        </span>
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="url">
                    <ExtLink href={p.links.live}>{p.links.live.replace(/^https:\/\//, "")}</ExtLink>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RepoCard({ repo }) {
  if (repo.missing) {
    return (
      <article className="card repo-card">
        <header>
          <div>
            <h3>{repo.label}</h3>
            <span className="full">{repo.fullName}</span>
          </div>
        </header>
        <div className="alert warn">
          <TriangleAlert size={16} aria-hidden="true" />
          Repository not found or not public.
        </div>
      </article>
    );
  }
  const { meta, latestRelease, commits, weeklyCommits, weeklyCapped, issues } = repo;
  return (
    <article className="card repo-card">
      <header>
        <div>
          <h3>{repo.label}</h3>
          <span className="full">{repo.fullName}</span>
        </div>
        <ExtLink href={meta.htmlUrl} className="icon-btn" aria-label={`Open ${repo.fullName} on GitHub`}>
          <ExternalLink size={15} aria-hidden="true" />
        </ExtLink>
      </header>
      <div className="repo-stats">
        <div>
          <strong>{meta.stars}</strong>
          <span><Star size={11} aria-hidden="true" /> Stars</span>
        </div>
        <div>
          <strong>{meta.forks}</strong>
          <span><GitFork size={11} aria-hidden="true" /> Forks</span>
        </div>
        <div>
          <strong>{meta.openIssues}</strong>
          <span><CircleDot size={11} aria-hidden="true" /> Open</span>
        </div>
        <div>
          <strong>
            {weeklyCommits.length}
            {weeklyCapped ? "+" : ""}
          </strong>
          <span>7-day commits</span>
        </div>
      </div>
      <dl className="kv">
        <div>
          <dt>Latest release</dt>
          <dd>
            {latestRelease ? (
              <ExtLink href={latestRelease.url}>
                <Tag size={12} style={{ display: "inline", verticalAlign: "-1px" }} aria-hidden="true" /> {latestRelease.tag}
                {latestRelease.date ? ` \u00b7 ${formatDate(latestRelease.date)}` : ""}
              </ExtLink>
            ) : (
              "None published"
            )}
          </dd>
        </div>
        <div>
          <dt>Last push</dt>
          <dd>{meta.pushedAt ? `${formatDate(meta.pushedAt)} (${timeAgo(meta.pushedAt)})` : "Unknown"}</dd>
        </div>
        <div>
          <dt>Primary language</dt>
          <dd>{meta.language || "Not detected"}</dd>
        </div>
      </dl>
      <div>
        <p className="mini-head">Recent commits</p>
        {commits.length ? (
          <ul className="commit-list">
            {commits.slice(0, 5).map((c) => (
              <li key={c.sha}>
                <ExtLink href={c.url} className="sha">{c.sha.slice(0, 7)}</ExtLink>
                <span className="msg" title={c.message}>{c.message}</span>
                <span className="when">{timeAgo(c.date)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: 13, color: "var(--subtle)" }}>No commits found.</p>
        )}
      </div>
      {issues.length > 0 && (
        <div>
          <p className="mini-head">Open issues and pull requests</p>
          <ul className="commit-list">
            {issues.map((i) => (
              <li key={i.number}>
                <span className="sha">{i.isPr ? "PR" : "#"}{i.number}</span>
                <ExtLink href={i.url} className="msg">{i.title}</ExtLink>
                <span className="when">{timeAgo(i.createdAt)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function TelemetrySection({ gh, rate, onRefresh }) {
  const { loading, data, error } = gh;
  const repoCount = trackedRepos().length;
  return (
    <section className="control-section" aria-labelledby="gh-title">
      <header>
        <div>
          <h2 id="gh-title">
            <GithubIcon size={20} />
            GitHub Public API Telemetry
          </h2>
          <p>
            Unauthenticated requests to api.github.com, cached in this browser for {studio.control.githubCacheMinutes} minutes and revalidated
            with ETags.
            {data?.fetchedAt ? ` Data from ${timeAgo(new Date(data.fetchedAt).toISOString())}.` : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          {rate && Number.isFinite(rate.remaining) && (
            <span className="meter" title={`Resets ${new Date(rate.resetAt).toLocaleTimeString()}`}>
              API quota {rate.remaining}/{rate.limit}
              <span className="bar" aria-hidden="true">
                <i style={{ width: `${(rate.remaining / (rate.limit || 60)) * 100}%` }} />
              </span>
            </span>
          )}
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRefresh} disabled={loading}>
            <RefreshCw size={14} className={loading ? "spin" : undefined} aria-hidden="true" />
            Refresh from GitHub
          </button>
        </div>
      </header>
      {error && (
        <div className="alert error" style={{ marginBottom: 12 }}>
          <TriangleAlert size={16} aria-hidden="true" />
          {error}
        </div>
      )}
      <div className="repo-grid">
        {loading && !data
          ? Array.from({ length: repoCount }, (_, i) => <div className="skeleton" key={i} />)
          : data?.repos.map((r) => <RepoCard key={r.fullName} repo={r} />)}
      </div>
    </section>
  );
}

function Dock() {
  const { dashboards } = studio.control;
  const rows = [
    ...projects.map((p) => ({ key: p.id, name: p.name, sub: p.repo, icon: p.icon, repo: p.repo, live: p.links?.live, dash: p.dashboards || {} })),
    ...trackedRepos()
      .filter((r) => !r.projectId)
      .map((r) => ({ key: r.fullName, name: r.label, sub: r.fullName, icon: "LayoutDashboard", repo: r.fullName, live: null, dash: { cloudflare: true } })),
  ];

  return (
    <section className="control-section" aria-labelledby="dock-title" style={{ paddingBottom: 96 }}>
      <header>
        <div>
          <h2 id="dock-title">
            <Rocket size={20} color="var(--blue)" aria-hidden="true" />
            Owner Quick-Launch Dock
          </h2>
          <p>Direct links to each project&apos;s repository, issues, CI, releases and hosting dashboards. Dashboards require your own sign-in.</p>
        </div>
      </header>
      <div className="dock">
        {rows.map((r) => {
          const l = repoLinks(r.repo);
          return (
            <div className="card dock-row" key={r.key}>
              <div className="who">
                <span className="icon-tile">
                  <Icon name={r.icon} fallback={LayoutDashboard} size={17} strokeWidth={1.75} />
                </span>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.sub}</span>
                </div>
              </div>
              <div className="dock-links">
                <ExtLink href={r.live} className="btn btn-primary btn-sm">
                  <Play size={13} aria-hidden="true" /> Live
                </ExtLink>
                <ExtLink href={l.repo} className="btn btn-secondary btn-sm">
                  <GithubIcon size={14} /> Repo
                </ExtLink>
                <ExtLink href={l.issues} className="btn btn-secondary btn-sm">
                  <CircleDot size={14} aria-hidden="true" /> Issues
                </ExtLink>
                <ExtLink href={l.actions} className="btn btn-secondary btn-sm">
                  <Play size={14} aria-hidden="true" /> Actions
                </ExtLink>
                <ExtLink href={l.releases} className="btn btn-secondary btn-sm">
                  <Tag size={14} aria-hidden="true" /> Releases
                </ExtLink>
                {r.dash.cloudflare && (
                  <ExtLink href={dashboards.cloudflare} className="btn btn-ghost btn-sm">
                    <Cloud size={14} aria-hidden="true" /> Cloudflare
                  </ExtLink>
                )}
                {r.dash.supabase && (
                  <ExtLink href={dashboards.supabase} className="btn btn-ghost btn-sm">
                    <Database size={14} aria-hidden="true" /> Supabase
                  </ExtLink>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Control() {
  usePageMeta("Owner Control View", { noindex: true });
  const health = useHealth();
  const [gh, setGh] = useState({ loading: true, data: null, error: null });
  const [rate, setRate] = useState(() => readRate());
  const [copied, setCopied] = useState(null);

  const load = useCallback(async (force) => {
    setGh((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await loadTelemetry({ force });
      setGh({ loading: false, data, error: null });
    } catch (err) {
      const message =
        err instanceof RateLimitError
          ? `GitHub's unauthenticated rate limit is exhausted. It resets at ${new Date(err.resetAt).toLocaleTimeString()}.`
          : `GitHub telemetry failed: ${err.message}`;
      setGh((s) => ({ loading: false, data: s.data, error: message }));
    } finally {
      setRate(readRate());
    }
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  const summary = useMemo(() => buildWeeklySummary(health.data, gh.data), [health.data, gh.data]);

  const onCopy = async () => {
    const ok = await copyText(summary);
    setCopied(ok ? "ok" : "fail");
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <div>
      <div className="grid-backdrop">
        <div className="container control-hero">
          <Link to="/" className="crumb">
            <ArrowLeft size={15} aria-hidden="true" />
            Public site
          </Link>
          <div style={{ marginTop: 20 }}>
            <span className="eyebrow">Central Owner Control View</span>
            <h1>{studio.name} Operations</h1>
            <p>
              Live health, repository activity and quick links for every division. This view only reads public data: no tokens, no API keys
              and no sign-in.
            </p>
          </div>
          <div className="control-toolbar">
            <button type="button" className="btn btn-primary" onClick={onCopy} disabled={gh.loading && !gh.data}>
              {copied === "ok" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied === "ok" ? "Copied to clipboard" : copied === "fail" ? "Copy failed" : "Copy Weekly Progress Summary (Markdown)"}
            </button>
            <span className="meter">
              <Info size={13} aria-hidden="true" />
              Tracking {projects.length} divisions and {trackedRepos().length} repositories
            </span>
          </div>
          <details style={{ marginTop: 16 }}>
            <summary className="eyebrow" style={{ cursor: "pointer" }}>
              Preview summary
            </summary>
            <pre className="card" style={{ padding: 18, marginTop: 10, fontSize: 12.5, overflowX: "auto", whiteSpace: "pre-wrap", fontFamily: "var(--font-mono)" }}>
              {summary}
            </pre>
          </details>
        </div>
      </div>
      <div className="container">
        <UptimeSection health={health} />
        <TelemetrySection gh={gh} rate={rate} onRefresh={() => load(true)} />
        <Dock />
      </div>
    </div>
  );
}
