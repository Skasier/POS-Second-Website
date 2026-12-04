
import { useCallback, useEffect, useState } from "react";
import SupportPage from "./Components/SupportPage/SupportPage";
import {
  getTickets,
  createTicket,
  uploadAttachment,
  getMessages,
  sendMessage,
  closeTicket,
  reopenTicket,
  markMessagesRead,
} from "./api";
import "./App.css";

function formatStatus(status) {
  if (status === "Awaiting Reply") return "Waiting for you";
  if (status === "Open" || status === "In Progress") return "In progress";
  return status;
}

function formatTicket(ticket) {
  return {
    id: ticket.ticket_number,
    ticketId: ticket.ticket_id,
    title: ticket.title,
    category: ticket.category,
    status: formatStatus(ticket.status),
    from: "POSperity",
    updatedAt: ticket.updated_at || ticket.created_at,
    messageCount: ticket.message_count || 0,
    hasUnread: ticket.has_unread_staff_messages || false,
  };
}

function formatMessage(message) {
  const isCustomer = message.sender_type === "customer";

  return {
    id: message.message_id,
    sender: isCustomer ? "customer" : "support",
    author: isCustomer ? "You" : (message.staff_name || "Support"),
    text: message.message,
    createdAt: message.created_at,
  };
}

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [ticketMessages, setTicketMessages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTickets = useCallback(async () => {
    try {
      setError("");

      const data = await getTickets();
      const formattedTickets = (data.tickets || []).map(formatTicket);

      setTickets(formattedTickets);
      return formattedTickets;
    } catch (err) {
      setError(err.message || "Could not load tickets.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets().catch(() => {});
  }, [loadTickets]);

  // Create a ticket and upload its attachments.
  const handleCreateTicket = async ({ title, category, description, files }) => {
    const result = await createTicket({
      title,
      category,
      description,
    });

    const createdTicket = result.ticket || result;
    let ticketId = createdTicket.ticket_id;

    // Upload attachments after the ticket has been created.
    if (files?.length) {
      if (!ticketId) {
        throw new Error(
          "The ticket was created, but its ID was not returned. Attachments could not be uploaded."
        );
      }

      for (const file of files) {
        await uploadAttachment(ticketId, file);
      }
    }

    await loadTickets();

    return {
      id: createdTicket.ticket_number || "Created",
      ticketId,
      title: createdTicket.title || title,
      category: createdTicket.category || category,
      status: formatStatus(createdTicket.status || "Open"),
    };
  };

  const handleLoadTicketMessages = async (ticket) => {
    const data = await getMessages(ticket.ticketId);
    const messages = (data.messages || []).map(formatMessage);

    setTicketMessages((current) => ({
      ...current,
      [ticket.id]: messages,
    }));

    return messages;
  };

  const handleSendTicketMessage = async (ticket, text) => {
    const result = await sendMessage(ticket.ticketId, text);

    const data = await getMessages(ticket.ticketId);
    const messages = (data.messages || []).map(formatMessage);

    setTicketMessages((current) => ({
      ...current,
      [ticket.id]: messages,
    }));

    return messages.find(
      (message) => message.id === result.message_id
    );
  };

  const handleUpdateTicketStatus = async (ticket, nextStatus, reason = "") => {
  if (nextStatus === "Resolved") {
    await closeTicket(ticket.ticketId);
    await loadTickets();
    return;
  }

  if (nextStatus === "Reopen") {
    if (!reason.trim()) {
      throw new Error("Please provide a reason for reopening this ticket.");
    }

    await reopenTicket(ticket.ticketId, reason.trim());
    await loadTickets();
    return;
  }

  throw new Error("Invalid ticket status.");
};

  const handleOpenTicket = async (ticket) => {
    try {
      await markMessagesRead(ticket.ticketId);
      await loadTickets();
    } catch (err) {
      console.error("Could not mark messages as read:", err);
    }
  };

  if (loading) {
    return <main className="support-page">Loading support tickets...</main>;
  }

  return (
    <>
      {error && (
        <p role="alert" className="support-page__error">
          {error}
        </p>
      )}

      <SupportPage
        tickets={tickets}
        ticketMessages={ticketMessages}
        onLoadTicketMessages={handleLoadTicketMessages}
        onSendTicketMessage={handleSendTicketMessage}
        onUpdateTicketStatus={handleUpdateTicketStatus}
        onOpenTicket={handleOpenTicket}
        onCreateTicket={handleCreateTicket}
      />
    </>
  );
}
