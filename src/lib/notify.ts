import "server-only";

import nodemailer from "nodemailer";
import type { Lead } from "@/lib/types";

export function leadAlertsConfigured() {
  const webhook = Boolean(process.env.LEAD_WEBHOOK_URL);
  const email = Boolean(process.env.SMTP_HOST && process.env.LEAD_EMAIL_TO);
  return webhook || email;
}

export function leadAlertChannels(): string[] {
  const channels: string[] = [];
  if (process.env.LEAD_WEBHOOK_URL) channels.push("webhook");
  if (process.env.SMTP_HOST && process.env.LEAD_EMAIL_TO) channels.push("email");
  return channels;
}

function leadText(lead: Lead) {
  return [
    `New enquiry from ${lead.name}`,
    `Phone: +91 ${lead.phone}`,
    lead.need ? `Need: ${lead.need}` : "",
    lead.productName ? `Product: ${lead.productName}` : "",
    lead.eventDate ? `Event date: ${lead.eventDate}` : "",
    lead.location ? `Village/City: ${lead.location}` : "",
    lead.callTime ? `Best time to call: ${lead.callTime}` : "",
    lead.note ? `Note: ${lead.note}` : "",
    `Language: ${lead.locale}`,
    `Received: ${lead.createdAt}`,
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendWebhook(lead: Lead) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return;
  try {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, text: leadText(lead) }),
    });
  } catch {
    // Never fail the customer's submission because a notification failed.
  }
}

async function sendEmail(lead: Lead) {
  const host = process.env.SMTP_HOST;
  const to = process.env.LEAD_EMAIL_TO;
  if (!host || !to) return;

  try {
    const port = Number(process.env.SMTP_PORT ?? 587);
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER ?? to,
      to,
      subject: `New enquiry: ${lead.name} (+91 ${lead.phone})`,
      text: leadText(lead),
    });
  } catch {
    // Ignore notification errors.
  }
}

export async function notifyLead(lead: Lead) {
  await Promise.all([sendWebhook(lead), sendEmail(lead)]);
}
