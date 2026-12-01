import InfoBar from "../InfoBar/InfoBar";
import DetailsTable from "../DetailsTable/DetailsTable";
import StatusBadge from "../StatusBadge/StatusBadge";
import Button from "../Button/Button";
import "./TicketConfirmation.css";

export default function TicketConfirmation({
  ticket, // { id, subject, category, status }
  user, // { username, email }
  phone,
  onHome,
  onManage,
}) {
  const rows = [
    { label: "Ticket", value: `#${ticket.id}` },
    { label: "Subject", value: ticket.subject },
    { label: "Category", value: ticket.category },
    { label: "Submitted by", value: `${user.username} · ${user.email}` },
    { label: "Status", value: <StatusBadge status={ticket.status} /> },
  ];

  return (
    <section className="confirmation" aria-live="polite">
      <header className="confirmation__header">
        <div className="confirmation__title">
          <span className="confirmation__tick" aria-hidden="true">
            ✓
          </span>
          <div>
            <h2>Your ticket has been sent</h2>
            <p>Our team will reply in the Support Centre.</p>
          </div>
        </div>
        <p className="confirmation__email">
          A confirmation has been sent to your email.
        </p>
      </header>

      <InfoBar>
        Ticket number: <strong className="confirmation__number">#{ticket.id}</strong>
      </InfoBar>

      <DetailsTable rows={rows} />

      <InfoBar
        size="sm"
        aside={
          <>
            If it’s urgent call us on <span>{phone}</span>
          </>
        }
      >
        Average first reply: under 30 minutes.
      </InfoBar>

      <div className="confirmation__actions">
        <Button variant="outline" onClick={onHome}>
          Back to Home
        </Button>
        <Button variant="primary" onClick={onManage}>
          Go to Manage tickets
        </Button>
      </div>
    </section>
  );
}
