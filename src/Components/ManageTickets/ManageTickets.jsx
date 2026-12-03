import { useMemo, useState } from "react";
import SegmentedControl from "../SegmentedControl/SegmentedControl";
import StatCard from "../StatCard/StatCard";
import TicketFilters from "../TicketFilters/TicketFilters";
import TicketTable from "../TicketTable/TicketTable";
import TicketConversation from "../TicketConversation/TicketConversation";
import { SAMPLE_TICKETS } from "./sampleTickets";
import "./ManageTickets.css";

const DAY = 86400000;

const VIEW_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "history", label: "History" },
];

const RANGE_OPTIONS = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
  { value: "all", label: "All time" },
];

const STATUSES_BY_VIEW = {
  active: ["Waiting for you", "In progress"],
  history: ["Resolved"],
};

export default function ManageTickets({
  tickets = SAMPLE_TICKETS,
  onOpenTicket,
  ticketMessages,
  onLoadTicketMessages,
  onSendTicketMessage,
  onUpdateTicketStatus,
}) {
  const [view, setView] = useState("active");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [range, setRange] = useState("30");
  const [sortDir, setSortDir] = useState("desc");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketStatusOverrides, setTicketStatusOverrides] = useState({});
  const [previousTicketStatuses, setPreviousTicketStatuses] = useState({});

  const changeView = (next) => {
    setView(next);
    setStatus("all"); // the old status may not exist in the new view
  };

  const toggleSort = () => setSortDir((d) => (d === "desc" ? "asc" : "desc"));

  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    onOpenTicket?.(ticket);
  };

  const ticketsWithUpdatedStatuses = useMemo(
    () =>
      tickets.map((ticket) => {
        const override = ticketStatusOverrides[ticket.id];
        if (
          !override ||
          (ticket.status !== override.baseStatus && ticket.status !== override.status)
        ) {
          return ticket;
        }
        return { ...ticket, status: override.status };
      }),
    [tickets, ticketStatusOverrides]
  );

  const updateTicketStatus = async (ticket, nextStatus) => {
    const currentStatus = ticketsWithUpdatedStatuses.find((item) => item.id === ticket.id)?.status
      || ticket.status;
    await onUpdateTicketStatus?.(ticket, nextStatus);

    if (nextStatus === "Resolved" && currentStatus !== "Resolved") {
      setPreviousTicketStatuses((current) => ({ ...current, [ticket.id]: currentStatus }));
    }
    setTicketStatusOverrides((current) => ({
      ...current,
      [ticket.id]: {
        baseStatus: current[ticket.id]?.baseStatus || currentStatus,
        status: nextStatus,
      },
    }));
  };

  const selectedTicketStatus = selectedTicket
    ? ticketsWithUpdatedStatuses.find((ticket) => ticket.id === selectedTicket.id)?.status
      || selectedTicket.status
    : null;

  // Stat cards always count every ticket, not just the filtered ones
  const resolvedCount = ticketsWithUpdatedStatuses.filter((t) => t.status === "Resolved").length;
  const awaitingCount = ticketsWithUpdatedStatuses.filter((t) => t.status === "Waiting for you").length;
  const activeCount = ticketsWithUpdatedStatuses.filter((t) => t.status !== "Resolved").length;

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/^#/, "");
    const cutoff = range === "all" ? null : Date.now() - Number(range) * DAY;

    return ticketsWithUpdatedStatuses
      .filter((t) => (view === "history" ? t.status === "Resolved" : t.status !== "Resolved"))
      .filter((t) => status === "all" || t.status === status)
      .filter((t) => !q || String(t.id).includes(q) || t.title.toLowerCase().includes(q))
      .filter((t) => cutoff === null || new Date(t.updatedAt).getTime() >= cutoff)
      .sort((a, b) =>
        sortDir === "desc"
          ? new Date(b.updatedAt) - new Date(a.updatedAt)
          : new Date(a.updatedAt) - new Date(b.updatedAt)
      );
  }, [ticketsWithUpdatedStatuses, view, status, search, range, sortDir]);

  return (
    <section className="manage">
      {selectedTicket ? (
        <TicketConversation
          key={selectedTicket.id}
          ticket={{ ...selectedTicket, status: selectedTicketStatus }}
          messages={ticketMessages?.[selectedTicket.id]}
          onBack={() => setSelectedTicket(null)}
          onLoadMessages={onLoadTicketMessages}
          onSendMessage={onSendTicketMessage}
          onUpdateTicketStatus={async (nextStatus) => {
            const currentStatus = selectedTicketStatus;
            const restoredStatus = previousTicketStatuses[selectedTicket.id] || "In progress";
            await updateTicketStatus(
              { ...selectedTicket, status: currentStatus },
              nextStatus === "Resolved" ? "Resolved" : restoredStatus
            );
          }}
        />
      ) : (
        <>
          <header className="manage__header">
            <h2>Your tickets</h2>
            <SegmentedControl options={VIEW_OPTIONS} value={view} onChange={changeView} />
          </header>

          <div className="manage__stats">
            <StatCard value={resolvedCount} label="Resolved" />
            <StatCard value={awaitingCount} label="Awaiting your reply" />
            <StatCard value={activeCount} label="Active tickets" />
          </div>

          <TicketFilters
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            statusOptions={STATUSES_BY_VIEW[view]}
            range={range}
            onRangeChange={setRange}
            rangeOptions={RANGE_OPTIONS}
          />

          <p className="manage__count">
            {visible.length} {visible.length === 1 ? "ticket" : "tickets"} ·{" "}
            {sortDir === "desc" ? "Newest" : "Oldest"} first
          </p>

          <TicketTable
            tickets={visible}
            sortDir={sortDir}
            onToggleSort={toggleSort}
            onOpen={openTicket}
          />

          <p className="manage__footnote">
            A red dot means support has replied since you last opened the ticket.
          </p>
        </>
      )}
    </section>
  );
}
