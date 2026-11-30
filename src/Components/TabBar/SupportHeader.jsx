import "./SupportHeader.css";

function SupportHeader() {
  return (
    <header className="support-header">
      <h1>Support</h1>
      <nav className="support-tabs" aria-label="Support sections">
        <button className="tab active" type="button">
          Make a support request
        </button>
        <button className="tab" type="button">
          Manage tickets <span className="ticket-count">2</span>
        </button>
      </nav>
    </header>
  );
}

export default SupportHeader;
