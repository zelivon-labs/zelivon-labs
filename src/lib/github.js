// Unauthenticated GitHub REST telemetry for the owner console.
// No tokens. Responses are slimmed and cached in localStorage with their ETag and a timestamp.
// Within the TTL nothing is requested; after it, a conditional request (If-None-Match) is sent,
// and a 304 reuses the cached data. This keeps usage far below the 60 requests/hour limit.

import { projects } from "../content/projects.js";
import { studio } from "../content/studio.js";

const API = "https://api.github.com";
const PREFIX = "zl-gh:v1:";
const RATE_KEY = "zl-gh:rate";

export class RateLimitError extends Error {
  constructor(resetAt) {
    super("GitHub API rate limit reached");
    this.resetAt = resetAt;
  }
}

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable: telemetry still works, just uncached */
  }
};

function recordRate(res) {
  const remaining = res.headers.get("x-ratelimit-remaining");
  const limit = res.headers.get("x-ratelimit-limit");
  const reset = res.headers.get("x-ratelimit-reset");
  if (remaining !== null) {
    write(RATE_KEY, { remaining: Number(remaining), limit: Number(limit), resetAt: Number(reset) * 1000, ts: Date.now() });
  }
}

export const readRate = () => read(RATE_KEY);

async function ghGet(path, slim, { ttlMs, force }) {
  const key = PREFIX + path;
  const cached = read(key);
  if (cached && !force && Date.now() - cached.ts < ttlMs) return { data: cached.data, ts: cached.ts, source: "cache" };

  const headers = { Accept: "application/vnd.github+json" };
  if (cached?.etag) headers["If-None-Match"] = cached.etag;

  let res;
  try {
    res = await fetch(API + path, { headers, cache: "no-store" });
  } catch (err) {
    if (cached) return { data: cached.data, ts: cached.ts, source: "stale" };
    throw err;
  }
  recordRate(res);

  if (res.status === 304 && cached) {
    const next = { ...cached, ts: Date.now() };
    write(key, next);
    return { data: next.data, ts: next.ts, source: "revalidated" };
  }
  if ((res.status === 403 || res.status === 429) && res.headers.get("x-ratelimit-remaining") === "0") {
    if (cached) return { data: cached.data, ts: cached.ts, source: "stale" };
    throw new RateLimitError(Number(res.headers.get("x-ratelimit-reset")) * 1000);
  }
  if (res.status === 404 || res.status === 409) {
    // 404: repo missing or private. 409: empty repository with no commits.
    const entry = { data: null, etag: null, ts: Date.now() };
    write(key, entry);
    return { data: null, ts: entry.ts, source: "network" };
  }
  if (!res.ok) {
    if (cached) return { data: cached.data, ts: cached.ts, source: "stale" };
    throw new Error(`GitHub API ${res.status} for ${path}`);
  }

  const data = slim(await res.json());
  const entry = { data, etag: res.headers.get("etag"), ts: Date.now() };
  write(key, entry);
  return { data, ts: entry.ts, source: "network" };
}

const slimRepo = (r) => ({
  name: r.name,
  fullName: r.full_name,
  description: r.description,
  htmlUrl: r.html_url,
  stars: r.stargazers_count,
  forks: r.forks_count,
  watchers: r.subscribers_count ?? r.watchers_count,
  openIssues: r.open_issues_count,
  language: r.language,
  pushedAt: r.pushed_at,
  createdAt: r.created_at,
  defaultBranch: r.default_branch,
  archived: r.archived,
});

const slimCommits = (list) =>
  (Array.isArray(list) ? list : []).map((c) => ({
    sha: c.sha,
    message: (c.commit?.message || "").split("\n")[0],
    date: c.commit?.author?.date || c.commit?.committer?.date,
    author: c.author?.login || c.commit?.author?.name || "unknown",
    url: c.html_url,
  }));

const slimReleases = (list) =>
  (Array.isArray(list) ? list : [])
    .filter((r) => !r.draft)
    .map((r) => ({ tag: r.tag_name, name: r.name, date: r.published_at, url: r.html_url, prerelease: r.prerelease }));

const slimIssues = (list) =>
  (Array.isArray(list) ? list : []).map((i) => ({
    number: i.number,
    title: i.title,
    url: i.html_url,
    isPr: Boolean(i.pull_request),
    createdAt: i.created_at,
  }));

// Repositories tracked by the console: every project repo plus configured extras.
export function trackedRepos() {
  const list = projects
    .filter((p) => typeof p.repo === "string" && p.repo.includes("/"))
    .map((p) => ({ fullName: p.repo, label: p.name, projectId: p.id }));
  for (const name of studio.control.extraRepos || []) {
    const fullName = name.includes("/") ? name : `${studio.contact.githubOrg}/${name}`;
    if (!list.some((r) => r.fullName.toLowerCase() === fullName.toLowerCase())) {
      list.push({ fullName, label: fullName.split("/")[1], projectId: null });
    }
  }
  return list;
}

export async function loadTelemetry({ force = false } = {}) {
  const ttlMs = (studio.control.githubCacheMinutes || 15) * 60 * 1000;
  const opts = { ttlMs, force };
  const org = studio.contact.githubOrg;

  const orgRepos = await ghGet(
    `/orgs/${org}/repos?per_page=100&sort=pushed`,
    (list) => (Array.isArray(list) ? list.map(slimRepo) : []),
    opts,
  );

  const repos = await Promise.all(
    trackedRepos().map(async (t) => {
      let meta = (orgRepos.data || []).find((r) => r.fullName.toLowerCase() === t.fullName.toLowerCase());
      if (!meta) meta = (await ghGet(`/repos/${t.fullName}`, slimRepo, opts)).data;
      if (!meta) return { ...t, missing: true };

      const [commits, releases, issues] = await Promise.all([
        ghGet(`/repos/${t.fullName}/commits?per_page=30`, slimCommits, opts),
        ghGet(`/repos/${t.fullName}/releases?per_page=5`, slimReleases, opts),
        meta.openIssues > 0
          ? ghGet(`/repos/${t.fullName}/issues?state=open&per_page=5`, slimIssues, opts)
          : Promise.resolve({ data: [] }),
      ]);

      const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      const commitList = commits.data || [];
      return {
        ...t,
        meta,
        commits: commitList,
        weeklyCommits: commitList.filter((c) => new Date(c.date).getTime() >= weekAgo),
        weeklyCapped: commitList.length === 30 && commitList.every((c) => new Date(c.date).getTime() >= weekAgo),
        latestRelease: (releases.data || [])[0] || null,
        issues: issues.data || [],
      };
    }),
  );

  return {
    org,
    orgRepoCount: (orgRepos.data || []).length,
    repos,
    fetchedAt: orgRepos.ts,
    source: orgRepos.source,
  };
}
