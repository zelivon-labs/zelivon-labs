// GET /api/health
// Probes every live product URL configured in src/content/projects.js from the Cloudflare edge
// and returns status, up/down state and latency. Targets come only from that config file, never
// from the request, so this endpoint cannot be used to fetch arbitrary URLs.
// No secrets, no bindings, no storage.

import { healthTargets } from "../../src/content/projects.js";

const TIMEOUT_MS = 8000;
const CACHE_SECONDS = 30;

const baseHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": `public, max-age=${CACHE_SECONDS}`,
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex",
};

async function probe(target) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = Date.now();
  try {
    const res = await fetch(target.url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "ZelivonLabs-HealthCheck/1.0", accept: "text/html,*/*;q=0.8" },
    });
    const latencyMs = Date.now() - started;
    // Only the status line matters; discard the body without downloading it.
    try {
      await res.body?.cancel();
    } catch {
      /* body already consumed or unavailable */
    }
    return {
      ...target,
      httpStatus: res.status,
      ok: res.status >= 200 && res.status < 400,
      latencyMs,
      error: null,
    };
  } catch (err) {
    return {
      ...target,
      httpStatus: 0,
      ok: false,
      latencyMs: Date.now() - started,
      error: err?.name === "AbortError" ? `Timed out after ${TIMEOUT_MS} ms` : "Network error",
    };
  } finally {
    clearTimeout(timer);
  }
}

async function buildHealthReport(request) {
  const services = await Promise.all(healthTargets().map(probe));
  const up = services.filter((s) => s.ok).length;
  const total = services.length;
  const status = total === 0 ? "unconfigured" : up === total ? "operational" : up === 0 ? "down" : "degraded";
  return {
    status,
    summary: { up, total },
    checkedAt: new Date().toISOString(),
    edge: { colo: request?.cf?.colo ?? null },
    services,
  };
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...baseHeaders, allow: "GET, HEAD" },
    });
  }

  // Short edge cache so repeated page loads do not re-probe every product.
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(new URL("/api/health", request.url).toString(), { method: "GET" });
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return request.method === "HEAD" ? new Response(null, hit) : hit;
  }

  const report = await buildHealthReport(request);
  const response = new Response(JSON.stringify(report), { status: 200, headers: baseHeaders });
  if (cache && context.waitUntil) context.waitUntil(cache.put(cacheKey, response.clone()));
  return request.method === "HEAD" ? new Response(null, response) : response;
}
