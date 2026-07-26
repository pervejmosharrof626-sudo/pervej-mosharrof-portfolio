import { Resend } from "resend";
import { logger } from "./logger";

const SITE_OWNER_EMAIL = "pervejmosharrof626@gmail.com";
const FROM_ADDRESS = "Pervej Portfolio <onboarding@resend.dev>";

let resendClient: Resend | null = null;

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderRows(rows: Array<[string, string | undefined]>): string {
  return rows
    .filter(([, value]) => value && value.trim().length > 0)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;font-weight:600;color:#5f6368;background:#f8f9fa;border:1px solid #e8eaed;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;color:#202124;border:1px solid #e8eaed;white-space:pre-wrap;">${escapeHtml(value as string)}</td>
        </tr>`,
    )
    .join("");
}

function wrapHtml(title: string, bodyRowsHtml: string): string {
  return `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#202124;">
    <div style="border-top:4px solid #4285F4;background:#ffffff;border-radius:12px;padding:24px;border:1px solid #e8eaed;">
      <h1 style="font-size:20px;margin:0 0 8px 0;color:#202124;">${escapeHtml(title)}</h1>
      <p style="margin:0 0 20px 0;color:#5f6368;font-size:14px;">A new submission was received from your portfolio site.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${bodyRowsHtml}</table>
    </div>
    <p style="font-size:12px;color:#9aa0a6;text-align:center;margin-top:16px;">Sent automatically by your portfolio site.</p>
  </div>`;
}

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type AuditPayload = {
  name: string;
  businessName: string;
  website?: string;
  service: string;
  spend: string;
  phone: string;
  email: string;
  challenge: string;
};

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const client = getResend();
  if (!client) {
    logger.error("RESEND_API_KEY is not configured; cannot send contact email");
    throw new Error("Email service is not configured");
  }
  const subject = `New contact message from ${payload.name}`;
  const html = wrapHtml(
    "New Contact Message",
    renderRows([
      ["Name", payload.name],
      ["Email", payload.email],
      ["Message", payload.message],
    ]),
  );
  const text = `New contact message\n\nName: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`;

  const { error } = await client.emails.send({
    from: FROM_ADDRESS,
    to: SITE_OWNER_EMAIL,
    replyTo: payload.email,
    subject,
    html,
    text,
  });
  if (error) {
    logger.error({ err: error }, "Resend failed to send contact email");
    throw new Error(typeof error === "string" ? error : error.message || "Email delivery failed");
  }
}

export async function sendAuditEmail(payload: AuditPayload): Promise<void> {
  const client = getResend();
  if (!client) {
    logger.error("RESEND_API_KEY is not configured; cannot send audit email");
    throw new Error("Email service is not configured");
  }
  const subject = `New free audit request — ${payload.businessName}`;
  const html = wrapHtml(
    "New Free Audit Request",
    renderRows([
      ["Name", payload.name],
      ["Business", payload.businessName],
      ["Website", payload.website],
      ["Service Interested In", payload.service],
      ["Email", payload.email],
      ["Phone", payload.phone],
      ["Monthly Ad Spend", payload.spend],
      ["Biggest Challenge", payload.challenge],
    ]),
  );
  const text = [
    "New free audit request",
    "",
    `Name: ${payload.name}`,
    `Business: ${payload.businessName}`,
    payload.website ? `Website: ${payload.website}` : null,
    `Service Interested In: ${payload.service}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Monthly Ad Spend: ${payload.spend}`,
    "",
    "Biggest Challenge:",
    payload.challenge,
  ]
    .filter(Boolean)
    .join("\n");

  const { error } = await client.emails.send({
    from: FROM_ADDRESS,
    to: SITE_OWNER_EMAIL,
    replyTo: payload.email,
    subject,
    html,
    text,
  });
  if (error) {
    logger.error({ err: error }, "Resend failed to send audit email");
    throw new Error(typeof error === "string" ? error : error.message || "Email delivery failed");
  }
}
