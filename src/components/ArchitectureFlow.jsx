import { useState } from "react";

// Interactive architecture flow built from a project's `pipeline` stages in projects.js.
export const kindColors = {
  client: { color: "#142157", label: "Client" },
  safety: { color: "#0D9488", label: "Safety" },
  edge: { color: "#2563EB", label: "Edge" },
  data: { color: "#475569", label: "Data" },
  ai: { color: "#4F46E5", label: "Inference" },
  output: { color: "#0E7490", label: "Output" },
};

const kindOf = (k) => kindColors[k] || { color: "#64748B", label: k || "Stage" };

export default function ArchitectureFlow({ stages = [], name }) {
  const [active, setActive] = useState(0);
  if (!stages.length) return null;
  const current = stages[Math.min(active, stages.length - 1)];
  const usedKinds = [...new Set(stages.map((s) => s.kind))];

  return (
    <div className="card flow-wrap ticks">
      <div className="flow-legend" aria-hidden="true">
        {usedKinds.map((k) => (
          <span key={k} style={{ "--k": kindOf(k).color }}>
            <i />
            {kindOf(k).label}
          </span>
        ))}
      </div>
      <ol className="flow" aria-label={`${name} architecture stages`}>
        {stages.map((s, i) => (
          <FlowItem key={s.title} stage={s} index={i} last={i === stages.length - 1} active={i === active} onSelect={setActive} />
        ))}
      </ol>
      <div className="flow-detail" style={{ "--k": kindOf(current.kind).color }} aria-live="polite">
        <span className="num">{String(active + 1).padStart(2, "0")}</span>
        <div>
          <h4>{current.title}</h4>
          <p>{current.detail}</p>
        </div>
      </div>
    </div>
  );
}

function FlowItem({ stage, index, last, active, onSelect }) {
  const k = kindOf(stage.kind);
  return (
    <>
      <li className="flow-node" style={{ "--k": k.color }}>
        <button
          type="button"
          aria-pressed={active}
          onClick={() => onSelect(index)}
          onMouseEnter={() => onSelect(index)}
          onFocus={() => onSelect(index)}
        >
          <span className="step">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="kind">{k.label}</span>
          </span>
          <span className="title">{stage.title}</span>
        </button>
      </li>
      {!last && (
        <li className="flow-link" aria-hidden="true">
          <svg viewBox="0 0 34 14">
            <line className="wire" x1="0" y1="7" x2="27" y2="7" />
            <path d="M26 2.5 L32 7 L26 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </li>
      )}
    </>
  );
}
