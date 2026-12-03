import { useState } from "react";
import Tabs from "../Tabs/Tabs";
import SupportForm from "../SupportForm/SupportForm";
import TicketConfirmation from "../TicketConfirmation/TicketConfirmation";
import ManageTickets from "../ManageTickets/ManageTickets";
import "./SupportPage.css";

// Replace with your real logged-in user and phone number
const CURRENT_USER = { username: "gooober", email: "alex@goofygoober.co.uk" };
const URGENT_PHONE = "0777777777";

export default function SupportPage({
  tickets,
  ticketMessages,
  onLoadTicketMessages,
  onSendTicketMessage,
  onUpdateTicketStatus,
  onOpenTicket,
}) {
  const [activeTab, setActiveTab] = useState("make");
  const [openTickets, setOpenTickets] = useState(2);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const tabs = [
    { id: "make", label: "Make a support request" },
    { id: "manage", label: "Manage tickets", badge: openTickets },
  ];

  const handleTabChange = (id) => {
    setActiveTab(id);
    setSubmittedTicket(null);
  };

  const handleSubmitted = (ticket) => {
    setOpenTickets((n) => n + 1);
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
            <SupportForm onSubmitted={handleSubmitted} />
          )}
        </div>
      )}
    </main>
  );
}
