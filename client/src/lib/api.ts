const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export async function sendContactMessage(payload: ContactPayload) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Something went wrong. Please try again.");
  }

  return res.json();
}
