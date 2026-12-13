import { useHealth } from "../lib/useHealth.js";

// Live system status, powered by /api/health (probed at the Cloudflare edge).
export default function StatusPill() {
  const { loading, data, error } = useHealth();

  let tone = "loading";
  let label = "Checking live systems";
  let meta = "";

  if (!loading && (error || !data)) {
    tone = "";
    label = "Live status unavailable";
  } else if (data) {
    const { up, total } = data.summary;
    tone = data.status === "operational" ? "ok" : data.status === "degraded" ? "warn" : data.status === "down" ? "down" : "";
    label =
      data.status === "operational"
        ? "All systems operational"
        : data.status === "degraded"
          ? "Partial outage"
          : data.status === "down"
            ? "Live systems unreachable"
            : "No live endpoints configured";
    const avg = data.services.filter((s) => s.ok).map((s) => s.latencyMs);
    const avgMs = avg.length ? Math.round(avg.reduce((a, b) => a + b, 0) / avg.length) : null;
    meta = `${up}/${total} live${avgMs !== null ? ` \u00b7 avg ${avgMs} ms` : ""}${data.edge?.colo ? ` \u00b7 edge ${data.edge.colo}` : ""}`;
  }

  return (
    <div className="status-pill" role="status" aria-live="polite">
      <span className={`pulse ${tone}`} aria-hidden="true" />
      <strong>{label}</strong>
      {meta && (
        <>
          <span className="sep" aria-hidden="true" />
          <span className="meta">{meta}</span>
        </>
      )}
    </div>
  );
}
