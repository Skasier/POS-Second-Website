
import { useEffect, useState } from "react";
import Button from "../Button/Button";
import "./TicketConversation.css";

function formatTime(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function makeMessage(text) {
  return {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    sender: "customer",
    author: "You",
    text,
    createdAt: new Date().toISOString(),
  };
}

export default function TicketConversation({
  ticket,
  messages: syncedMessages,
  onBack,
  onLoadMessages,
  onSendMessage,
  onUpdateTicketStatus,
}) {
  const [localMessages, setLocalMessages] = useState(ticket.conversation || []);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(Boolean(onLoadMessages));
  const [sending, setSending] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [error, setError] = useState("");
  const [showReopenDialog, setShowReopenDialog] = useState(false);
  const [reopenReason, setReopenReason] = useState("");

  const messages = Array.isArray(syncedMessages) ? syncedMessages : localMessages;

  useEffect(() => {
    if (!onLoadMessages) return undefined;

    let active = true;

    Promise.resolve(onLoadMessages(ticket))
      .then((loadedMessages) => {
        if (!Array.isArray(loadedMessages)) {
          throw new Error("The ticket message response was not a list.");
        }
        if (active) setLocalMessages(loadedMessages);
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError.message || "Could not load this conversation.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [ticket, onLoadMessages]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;

    setSending(true);
    setError("");

    try {
      const sentMessage = onSendMessage
        ? await onSendMessage(ticket, text)
        : makeMessage(text);

      if (
        sentMessage !== undefined &&
        (!sentMessage || typeof sentMessage.text !== "string")
      ) {
        throw new Error("The sent message response was invalid.");
      }

      setLocalMessages((current) => [
        ...current,
        sentMessage || makeMessage(text),
      ]);
      setDraft("");
    } catch (sendError) {
      setError(sendError.message || "Could not send this message.");
    } finally {
      setSending(false);
    }
  };

  const updateStatus = async (nextStatus, reason = "") => {
    if (updatingStatus || !onUpdateTicketStatus) return;

    setUpdatingStatus(true);
    setError("");

    try {
      await onUpdateTicketStatus(nextStatus, reason);
      setShowReopenDialog(false);
      setReopenReason("");
    } catch (statusError) {
      setError(statusError.message || "Could not update this ticket.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleStatusButton = () => {
    if (isResolved) {
      setReopenReason("");
      setError("");
      setShowReopenDialog(true);
    } else {
      updateStatus("Resolved");
    }
  };

  const handleConfirmReopen = (event) => {
    event.preventDefault();

    const reason = reopenReason.trim();

    if (!reason) {
      setError("Please explain why you want to reopen this ticket.");
      return;
    }

    updateStatus("Reopen", reason);
  };

  const isResolved = ticket.status === "Resolved";

  return (
    <section
      className="ticket-conversation"
      aria-label={`Ticket #${ticket.id} conversation`}
    >
      <header className="ticket-conversation__header">
        <button
          type="button"
          className="ticket-conversation__back"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span> Back to tickets
        </button>

        <div className="ticket-conversation__heading">
          <div>
            <h2>#{ticket.id} · {ticket.title}</h2>
            <p>{ticket.category} · {ticket.from} · {ticket.status}</p>
          </div>

          <div className="ticket-conversation__actions">
            <span className="ticket-conversation__count">
              {messages.length} {messages.length === 1 ? "message" : "messages"}
            </span>

            <Button
              variant={isResolved ? "outline" : "success"}
              size="sm"
              onClick={handleStatusButton}
              disabled={updatingStatus}
            >
              {updatingStatus
                ? "Updating…"
                : isResolved
                  ? "Reopen ticket"
                  : "Mark as resolved"}
            </Button>
          </div>
        </div>
      </header>

      <div className="ticket-conversation__thread" aria-live="polite">
        {loading && (
          <p className="ticket-conversation__state">
            Loading conversation…
          </p>
        )}

        {!loading && messages.length === 0 && (
          <p className="ticket-conversation__state">
            No messages yet. Send a reply to get started.
          </p>
        )}

        {!loading && messages.map((message) => {
          const isCustomer =
            message.sender === "customer" || message.sender === "user";

          return (
            <article
              className={`ticket-conversation__message ${
                isCustomer ? "ticket-conversation__message--customer" : ""
              }`}
              key={message.id}
            >
              <div className="ticket-conversation__message-meta">
                <strong>
                  {message.author || (isCustomer ? "You" : "Support")}
                </strong>
                <time dateTime={message.createdAt}>
                  {formatTime(message.createdAt)}
                </time>
              </div>
              <p>{message.text}</p>
            </article>
          );
        })}
      </div>

      {error && (
        <p className="ticket-conversation__error" role="alert">
          {error}
        </p>
      )}

      {isResolved && (
        <p className="ticket-conversation__resolved">
          This ticket is resolved. Reopen it to send another reply.
        </p>
      )}

      {!onSendMessage && (
        <p className="ticket-conversation__demo">
          Demo mode: replies are shown here only until a backend send handler is connected.
        </p>
      )}

      <form className="ticket-conversation__composer" onSubmit={sendMessage}>
        <label
          className="visually-hidden"
          htmlFor={`ticket-reply-${ticket.id}`}
        >
          Write a reply
        </label>

        <textarea
          id={`ticket-reply-${ticket.id}`}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a message…"
          rows={2}
          disabled={loading || sending || isResolved}
        />

        <button
          type="submit"
          disabled={loading || sending || isResolved || !draft.trim()}
        >
          {sending ? "Sending…" : "Send"}
        </button>
      </form>

      {showReopenDialog && (
        <div
          className="ticket-reopen-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !updatingStatus) {
              setShowReopenDialog(false);
            }
          }}
        >
          <section
            className="ticket-reopen-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ticket-reopen-title"
            aria-describedby="ticket-reopen-description"
          >
            <h2 id="ticket-reopen-title">Reopen ticket</h2>

            <p id="ticket-reopen-description">
              Please tell us why you want to reopen this ticket.
              This will help our support team understand what still needs attention.
            </p>

            <form onSubmit={handleConfirmReopen}>
              <label htmlFor="ticket-reopen-reason">
                Reason for reopening
              </label>

              <textarea
                id="ticket-reopen-reason"
                value={reopenReason}
                onChange={(event) => {
                  setReopenReason(event.target.value);
                  setError("");
                }}
                placeholder="Explain what is still unresolved..."
                rows={4}
                maxLength={1000}
                required
                disabled={updatingStatus}
                autoFocus
              />

              <p className="ticket-reopen-dialog__hint">
                {reopenReason.length}/1000 characters
              </p>

              {error && (
                <p className="ticket-conversation__error" role="alert">
                  {error}
                </p>
              )}

              <div className="ticket-reopen-dialog__actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowReopenDialog(false);
                    setError("");
                  }}
                  disabled={updatingStatus}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={updatingStatus || !reopenReason.trim()}
                >
                  {updatingStatus ? "Reopening…" : "Confirm reopen"}
                </Button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
