import StatusBadge from "../StatusBadge/StatusBadge";
import Button from "../Button/Button";
import "./TicketTable.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso) {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${hh}:${mm}`;
}

export default function TicketTable({ tickets, sortDir, onToggleSort, onOpen }) {
  return (
    <table className="tickets-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>From</th>
          <th>Status</th>
          <th>Messages</th>
          <th aria-sort={sortDir === "desc" ? "descending" : "ascending"}>
            <button type="button" className="tickets-table__sort" onClick={onToggleSort}>
              Last updated <span aria-hidden="true">{sortDir === "desc" ? "▼" : "▲"}</span>
            </button>
          </th>
          <th>
            <span className="visually-hidden">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {tickets.length === 0 && (
          <tr>
            <td colSpan={8} className="tickets-table__empty">
              No tickets match your filters.
            </td>
          </tr>
        )}
        {tickets.map((t) => (
          <tr key={t.id}>
            <td>
              {t.unread && (
                <span className="tickets-table__dot" title="Support has replied" />
              )}
              #{t.id}
            </td>
            <td className={t.unread ? "tickets-table__title--unread" : ""}>{t.title}</td>
            <td>{t.category}</td>
            <td>{t.from}</td>
            <td>
              <StatusBadge status={t.status} />
            </td>
            <td>{t.messages}</td>
            <td>{formatDate(t.updatedAt)}</td>
            <td className="tickets-table__action">
              <Button size="sm" onClick={() => onOpen?.(t)}>
                Open
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
