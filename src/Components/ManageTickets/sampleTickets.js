// Placeholder data. Replace with a fetch to your API.
const DAY = 86400000;

function daysAgo(days, hours, minutes) {
  const d = new Date(Date.now() - days * DAY);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
}

export const SAMPLE_TICKETS = [
  {
    id: 1048,
    title: "Online orders missing",
    category: "Website",
    from: "Website",
    status: "Waiting for you",
    messages: 4,
    updatedAt: daysAgo(14, 18, 40),
    unread: true,
    conversation: [
      { id: "1048-1", sender: "customer", author: "You", text: "Customers can pay on our website but the orders don't appear on the till.", createdAt: daysAgo(14, 18, 12) },
      { id: "1048-2", sender: "support", author: "SK", text: "Thanks Joe. Is your till showing as Online in Settings?", createdAt: daysAgo(14, 18, 20) },
      { id: "1048-3", sender: "customer", author: "You", text: "It says Offline.", createdAt: daysAgo(14, 18, 24) },
      { id: "1048-4", sender: "support", author: "JB", text: "Could you tell us the order number of one missing order, so we can trace it?", createdAt: daysAgo(14, 18, 40) },
    ],
  },
  { id: 1042, title: "Receipt printer offline", category: "Printer", from: "POS", status: "In progress", messages: 4, updatedAt: daysAgo(14, 10, 5), unread: true },
  { id: 1031, title: "Menu prices not updating", category: "Menu", from: "Dashboard", status: "In progress", messages: 1, updatedAt: daysAgo(16, 14, 2), unread: false },
  { id: 1027, title: "Driver app login", category: "Deliveries", from: "POS", status: "Resolved", messages: 5, updatedAt: daysAgo(17, 16, 20), unread: false },
  { id: 1019, title: "VAT report totals wrong", category: "Reports", from: "Dashboard", status: "Resolved", messages: 3, updatedAt: daysAgo(21, 12, 45), unread: false },
  { id: 1012, title: "Add new staff account", category: "Accounts", from: "Website", status: "In progress", messages: 2, updatedAt: daysAgo(23, 9, 30), unread: false },
  { id: 1004, title: "Card machine pairing", category: "Payments", from: "POS", status: "Resolved", messages: 6, updatedAt: daysAgo(28, 17, 5), unread: false },
];
