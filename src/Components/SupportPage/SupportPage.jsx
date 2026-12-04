
import { useState } from "react";
import Tabs from "../Tabs/Tabs";
import SupportForm from "../SupportForm/SupportForm";
import TicketConfirmation from "../TicketConfirmation/TicketConfirmation";
import ManageTickets from "../ManageTickets/ManageTickets";
import "./SupportPage.css";

const CURRENT_USER = { username: "Customer", email: "" };
const URGENT_PHONE = "";

export default function SupportPage({
  tickets,
  ticketMessages,
  onLoadTicketMessages,
  onSendTicketMessage,
  onUpdateTicketStatus,
  onOpenTicket,
  onCreateTicket,
}) {
  const [activeTab, setActiveTab] = useState("make");
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const openTickets = tickets.filter(
    (ticket) => ticket.status !== "Resolved"
  ).length;

  const tabs = [
    { id: "make", label: "Make a support request" },
    { id: "manage", label: "Manage tickets", badge: openTickets },
  ];

  const handleTabChange = (id) => {
    setActiveTab(id);
    setSubmittedTicket(null);
  };

  const handleSubmitted = (ticket) => {
    setSubmittedTicket(ticket);
  };

  return (
    <main className="support-page">
      <h1 className="support-page__heading">Support</h1>

      <Tabs tabs={tabs} activeId={activeTab} onChange={handleTabChange} />

      {activeTab === "manage" ? (
        <ManageTickets
          tickets={tickets}
          ticketMessages={ticketMessages}
          onLoadTicketMessages={onLoadTicketMessages}
          onSendTicketMessage={onSendTicketMessage}
          onUpdateTicketStatus={onUpdateTicketStatus}
          onOpenTicket={onOpenTicket}
        />
      ) : (
        <div className="support-page__card">
          {submittedTicket ? (
            <TicketConfirmation
              ticket={submittedTicket}
              user={CURRENT_USER}
              phone={URGENT_PHONE}
              onHome={() => handleTabChange("make")}
              onManage={() => handleTabChange("manage")}
            />
          ) : (
            <SupportForm
              onSubmitted={handleSubmitted}
              onCreateTicket={onCreateTicket}
            />
          )}
        </div>
      )}
    </main>
  );
}
