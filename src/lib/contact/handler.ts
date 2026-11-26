import { createHash } from "node:crypto";
import { acknowledgementEmail, enquiryNotification } from "./email-template";
import { checkContactRateLimit } from "./rate-limit";
import { enquirySchema } from "./schema";

type MailPayload = { from: string; to: string; replyTo?: string; subject: string; html: string; text: string };
type SendMail = (payload: MailPayload) => Promise<boolean>;
const json = (body: Record<string, unknown>, status = 200, headers?: HeadersInit) => Response.json(body, { status, headers });

async function sendResendEmail(payload: MailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Email provider is not configured");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: payload.from, to: [payload.to], reply_to: payload.replyTo, subject: payload.subject, html: payload.html, text: payload.text }),
    signal: AbortSignal.timeout(10000),
  });
  return response.ok;
}

function requesterKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(forwarded).digest("hex");
}

export async function handleContactPost(request: Request, sendEmail: SendMail = sendResendEmail): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_000) return json({ message: "This enquiry is too large. Please shorten the project details and try again." }, 413);
  let body: unknown;
  let rawBody: string;
  try {
    rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16_000) return json({ message: "This enquiry is too large. Please shorten the project details and try again." }, 413);
    body = JSON.parse(rawBody);
  } catch { return json({ message: "Please submit the form again with valid details." }, 400); }

  const limit = checkContactRateLimit(requesterKey(request));
  if (!limit.allowed) return json({ message: "Too many enquiries were submitted from this connection. Please try again shortly." }, 429, { "Retry-After": String(limit.retryAfter) });

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json({ message: "Please check the fields highlighted below.", errors: parsed.error.issues.map(({ path, message }) => ({ field: path[0], message })) }, 400);
  }
  const { website, startedAt, ...enquiry } = parsed.data;
  if (website) return json({ message: "Thank you. Your enquiry has been received." }, 200);
  const elapsed = Date.now() - startedAt;
  if (elapsed < 2500 || elapsed > 24 * 60 * 60 * 1000) return json({ message: "Please wait a moment and submit the form again." }, 400);

  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "hello@webcrafting.in";
  if (!process.env.RESEND_API_KEY || !from) {
    console.error("Contact email delivery is not configured (RESEND_API_KEY and CONTACT_FROM_EMAIL are required).");
    return json({ message: "Our enquiry service is temporarily unavailable. Please email hello@webcrafting.in directly." }, 503);
  }

  try {
    const notification = enquiryNotification(enquiry);
    const delivered = await sendEmail({ from, to, replyTo: enquiry.email, ...notification });
    if (!delivered) throw new Error("Notification delivery failed");
    let acknowledgementSent = false;
    try {
      acknowledgementSent = await sendEmail({ from, to: enquiry.email, ...acknowledgementEmail(enquiry) });
    } catch (error) {
      console.error("Contact acknowledgement email failed.", error);
    }
    return json({ message: "Thank you. Your enquiry has been received by our team.", acknowledgementSent });
  } catch (error) {
    console.error("Contact enquiry delivery failed.", error);
    return json({ message: "We couldn’t send your enquiry just now. Please try again or email hello@webcrafting.in." }, 502);
  }
}
