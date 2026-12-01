import FormField from "../FormField/FormField";
import "./TicketFilters.css";

export default function TicketFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  statusOptions, // ["Waiting for you", "In progress"]
  range,
  onRangeChange,
  rangeOptions, // [{ value: "30", label: "Last 30 days" }]
}) {
  return (
    <div className="filters">
      <FormField id="ticket-search" label="Search tickets">
        <input
          id="ticket-search"
          className="form-control"
          type="search"
          placeholder="Search by ID or subject"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </FormField>

      <FormField id="ticket-status" label="Status">
        <select
          id="ticket-status"
          className="form-control"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="ticket-range" label="Date">
        <select
          id="ticket-range"
          className="form-control"
          value={range}
          onChange={(e) => onRangeChange(e.target.value)}
        >
          {rangeOptions.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  );
}
