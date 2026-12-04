// Small "In progress" tag. Renders nothing when there's no status (finished projects).
export default function StatusPill({ status }) {
  if (!status) return null;
  return (
    <span className="status-pill">
      <span className="status-pill__dot" aria-hidden="true" />
      {status}
    </span>
  );
}
