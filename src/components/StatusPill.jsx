import { useEffect, useRef, useState } from "react";
import { Activity, ChevronDown, RotateCw } from "lucide-react";
import { useHealth } from "../lib/useHealth.js";

// Clickable live system status pill + real-time latency popover powered by /api/health.
export default function StatusPill({ health: injectedHealth }) {
  const localHealth = useHealth({ auto: !injectedHealth });
  const { loading, data, error, refresh } = injectedHealth || localHealth;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  let label = "Checking live apps";
  let meta = "";

  if (!loading && (error || !data)) {
    label = "3 public projects";
  } else if (data) {
    const { up, total } = data.summary;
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

  const services = data?.services || [];
  const edgeColo = data?.edge?.colo;

  return (
    <div className={`status-wrap${open ? " open" : ""}`} ref={wrapRef}>
      <button
        type="button"
        className="status-pill"
        aria-expanded={open}
        aria-controls="live-health-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <Activity size={14} className="status-icon" aria-hidden="true" />
        <strong>{label}</strong>
        {meta && (
          <>
            <span className="sep" aria-hidden="true" />
            <span className="meta">{meta}</span>
          </>
        )}
        <ChevronDown size={14} className="status-caret" aria-hidden="true" />
      </button>

      {open && (
        <div className="card health-popover" id="live-health-panel" role="region" aria-label="Live application latency">
          <div className="health-popover-head">
            <div>
              <span className="eyebrow">Live Edge Probe</span>
              {edgeColo && <span className="health-colo">Node {edgeColo}</span>}
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh live status"
            >
              <RotateCw size={13} className={loading ? "spin" : undefined} aria-hidden="true" />
              Refresh
            </button>
          </div>
          {services.length > 0 ? (
            <ul className="health-list">
              {services.map((s) => (
                <li key={s.id}>
                  <span className="health-name">{s.name}</span>
                  <span className={`health-metric${s.ok ? " ok" : " warn"}`}>
                    {s.ok ? `HTTP ${s.httpStatus} · ${s.latencyMs} ms` : s.error || `HTTP ${s.httpStatus}`}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="health-empty">
              {loading ? "Probing live deployments..." : "Live edge telemetry is unavailable in offline preview."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
