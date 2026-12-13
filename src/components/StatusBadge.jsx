export default function StatusBadge({ status }) {
  if (!status) return null;
  const tone = String(status.tone || "").toLowerCase().replace(/\s+/g, "-");
  return (
    <span className={`badge badge-${tone}`}>
      <span className="dot" aria-hidden="true" />
      {status.label}
    </span>
  );
}
