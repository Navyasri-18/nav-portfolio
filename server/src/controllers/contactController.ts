import type { Request, Response } from "express";
import { Resend } from "resend";
import Message from "../models/Message";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContact(req: Request, res: Response) {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are all required." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    const saved = await Message.create({ name, email, message });

    // Email notification is optional — only fires if Resend env vars are set.
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const safeName = escapeHtml(String(name));
        const safeEmail = escapeHtml(String(email));
        const safeMessage = escapeHtml(String(message)).replace(/\r?\n/g, "<br />");

        const { error } = await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: process.env.CONTACT_TO_EMAIL,
          replyTo: String(email),
          subject: `New portfolio message from ${String(name)}`,
          text: String(message),
          html: `<p><strong>From:</strong> ${safeName} (${safeEmail})</p><p>${safeMessage}</p>`,
        });

        if (error) {
          console.error("Email notification failed:", error.name, error.message);
        }
      } catch (mailErr) {
        // Don't fail the request just because email delivery failed — the message is already saved.
        console.error(
          "Email notification failed:",
          mailErr instanceof Error ? mailErr.message : "Unknown error"
        );
      }
    }

    return res.status(201).json({ message: "Message received.", id: saved._id });
  } catch (err) {
    console.error("Contact submission failed:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
}
