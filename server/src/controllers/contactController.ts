import type { Request, Response } from "express";
import nodemailer from "nodemailer";
import Message from "../models/Message";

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

    // Email notification is optional — only fires if SMTP env vars are set.
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO_EMAIL) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: false,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          to: process.env.CONTACT_TO_EMAIL,
          replyTo: email,
          subject: `New portfolio message from ${name}`,
          text: message,
          html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`,
        });
      } catch (mailErr) {
        // Don't fail the request just because email delivery failed — the message is already saved.
        console.error("Email notification failed:", mailErr);
      }
    }

    return res.status(201).json({ message: "Message received.", id: saved._id });
  } catch (err) {
    console.error("Contact submission failed:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
}
