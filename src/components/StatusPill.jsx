import { useHealth } from "../lib/useHealth.js";

// Live system status, powered by /api/health.
export default function StatusPill() {
  const { loading, data, error } = useHealth();

  let tone = "loading";
  let label = "Checking live apps";
  let meta = "";

  if (!loading && (error || !data)) {
    tone = "";
    label = "3 public projects";
  } else if (data) {
    const { up, total } = data.summary;
    tone = data.status === "operational" ? "ok" : data.status === "degraded" ? "warn" : data.status === "down" ? "down" : "";
    label =
      data.status === "operational"
        ? `All ${total} projects live`
        : data.status === "degraded"
          ? `${up} of ${total} projects live`
          : data.status === "down"
            ? "Live apps unreachable"
            : "Projects listed below";
    meta = data.status === "operational" ? "Online now" : "";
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
