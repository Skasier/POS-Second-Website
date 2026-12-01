import "./DetailsTable.css";

/** rows: [{ label: "Ticket", value: "#1048" }] — value can be any JSX. */
export default function DetailsTable({ rows }) {
  return (
    <dl className="details">
      {rows.map((row) => (
        <div className="details__row" key={row.label}>
          <dt className="details__label">{row.label}</dt>
          <dd className="details__value">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
