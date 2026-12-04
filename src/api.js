
const API_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

const DEV_AUTH_KEY = import.meta.env.VITE_DEV_AUTH_KEY;
const DEV_USER_ID =
  import.meta.env.VITE_DEV_USER_ID || "test_customer_001";

function authHeaders(extra = {}) {
  if (!DEV_AUTH_KEY) {
    throw new Error("Missing VITE_DEV_AUTH_KEY in .env.local");
  }

  return {
    "X-Dev-Auth-Key": DEV_AUTH_KEY,
    "X-Dev-User-Id": DEV_USER_ID,
    ...extra,
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: authHeaders(options.headers || {}),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || data.message || `Request failed (${response.status})`
    );
  }

  return data;
}

export function getTickets() {
  return request("/tickets?source=main_pos");
}

export function createTicket(ticket) {
  return request("/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...ticket,
      source: "main_pos",
    }),
  });
}

export function getMessages(ticketId) {
  return request(
    `/tickets/${encodeURIComponent(ticketId)}/messages`
  );
}

export function sendMessage(ticketId, message) {
  return request(
    `/tickets/${encodeURIComponent(ticketId)}/messages`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    }
  );
}

export function closeTicket(ticketId) {
  return request(
    `/tickets/${encodeURIComponent(ticketId)}/close`,
    { method: "PATCH" }
  );
}

export function reopenTicket(ticketId, reason) {
  return request(
    `/tickets/${encodeURIComponent(ticketId)}/reopen`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason }),
    }
  );
}

export function uploadAttachment(ticketId, file) {
  const body = new FormData();
  body.append("file", file);

  return request(
    `/tickets/${encodeURIComponent(ticketId)}/attachments`,
    {
      method: "POST",
      body,
    }
  );
}

export function markMessagesRead(ticketId) {
  return request(
    `/tickets/${encodeURIComponent(ticketId)}/messages/read`,
    { method: "PATCH" }
  );
}
