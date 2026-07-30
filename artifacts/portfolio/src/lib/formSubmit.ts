/**
 * Dual-channel form submission:
 *   1. EmailJS  — delivers email directly to Gmail (no backend required)
 *   2. Netlify Forms — stores submission in Netlify dashboard
 *
 * Set these env vars in Netlify → Site Settings → Environment Variables:
 *   VITE_EMAILJS_SERVICE_ID
 *   VITE_EMAILJS_TEMPLATE_ID
 *   VITE_EMAILJS_PUBLIC_KEY
 */
import emailjs from "@emailjs/browser";

const EJS_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID  ?? "";
const EJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "";
const EJS_KEY      = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  ?? "";

export interface SubmitPayload {
  /** Must match a hidden <form name="..."> in index.html for Netlify detection */
  formName: "contact" | "consultancy" | "service-order" | "audit-request";
  name: string;
  email: string;
  phone?: string;
  service?: string;
  business?: string;
  budget?: string;
}

/** Encode as application/x-www-form-urlencoded */
function encode(data: Record<string, string>): string {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
}

/** Submit to Netlify Forms via AJAX (stores in Netlify dashboard) */
async function toNetlify(p: SubmitPayload): Promise<void> {
  const body = encode({
    "form-name": p.formName,
    name:     p.name,
    email:    p.email,
    phone:    p.phone    ?? "",
    service:  p.service  ?? "",
    business: p.business ?? "",
    budget:   p.budget   ?? "",
  });
  const res = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Netlify Forms responded ${res.status}`);
}

/** Send email via EmailJS → Gmail (primary delivery) */
async function toEmailJS(p: SubmitPayload): Promise<void> {
  if (!EJS_SERVICE || !EJS_TEMPLATE || !EJS_KEY) {
    // EmailJS not configured — skip silently in dev, warn in prod
    if (import.meta.env.PROD) {
      console.error("EmailJS env vars missing — email not sent.");
    }
    return;
  }
  await emailjs.send(
    EJS_SERVICE,
    EJS_TEMPLATE,
    {
      from_name:   p.name,
      from_email:  p.email,
      phone:       p.phone    ?? "Not provided",
      service:     p.service  ?? "General enquiry",
      business:    p.business ?? "Not specified",
      budget:      p.budget   ?? "Not specified",
      form_source: p.formName,
    },
    EJS_KEY,
  );
}

/**
 * Submit to both EmailJS (email delivery) and Netlify Forms (dashboard storage).
 * Throws if EmailJS fails. Netlify errors are logged but non-fatal.
 */
export async function submitForm(payload: SubmitPayload): Promise<void> {
  const [emailResult, netlifyResult] = await Promise.allSettled([
    toEmailJS(payload),
    toNetlify(payload),
  ]);

  if (emailResult.status === "rejected") {
    throw new Error(
      (emailResult.reason as Error)?.message ??
        "Failed to send. Please try again or reach out via WhatsApp.",
    );
  }

  if (netlifyResult.status === "rejected") {
    // Non-fatal — email was delivered; just log for debugging
    console.warn("Netlify Forms submission failed:", netlifyResult.reason);
  }
}
