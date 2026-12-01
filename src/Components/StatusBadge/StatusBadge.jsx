import "./StatusBadge.css";

const VARIANTS = {
  "Waiting for you": "waiting",
  "In progress": "progress",
  Open: "open",
  Resolved: "resolved",
};

export default function StatusBadge({ status }) {
  const variant = VARIANTS[status] ?? "open";
  return <span className={`status-badge status-badge--${variant}`}>{status}</span>;
}
