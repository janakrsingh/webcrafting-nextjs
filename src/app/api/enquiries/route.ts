import { createHash, randomBytes } from "node:crypto";
import nodemailer, { type Transporter } from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site-config";
import { enquirySchema } from "@/lib/enquiries/schema";

export const runtime = "nodejs";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16 * 1024;
const ipSalt = randomBytes(16).toString("hex");

type RateEntry = { count: number; expiresAt: number };
type RateLimitGlobal = typeof globalThis & { __webcraftingEnquiryLimits?: Map<string, RateEntry> };
const rateLimits = ((globalThis as RateLimitGlobal).__webcraftingEnquiryLimits ??= new Map());
let smtpTransporter: Transporter | undefined;

function responseError(status: number, error: string, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ error, ...extra }, { status });
}

function requestHasSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const requestHost = request.headers.get("host") ?? new URL(request.url).host;
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}

function getClientAddress(request: NextRequest) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean);
  return forwarded?.at(-1) ?? "unknown";
}

function checkRateLimit(request: NextRequest) {
  const now = Date.now();
  for (const [key, value] of rateLimits) if (value.expiresAt <= now) rateLimits.delete(key);
  const addressKey = createHash("sha256").update(`${ipSalt}:${getClientAddress(request)}`).digest("hex");
  const entry = rateLimits.get(addressKey);
  if (!entry || entry.expiresAt <= now) {
    if (rateLimits.size >= 10_000) {
      const oldest = rateLimits.keys().next().value;
      if (oldest) rateLimits.delete(oldest);
    }
    rateLimits.set(addressKey, { count: 1, expiresAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  if (entry.count >= MAX_REQUESTS) return { allowed: false, retryAfter: Math.max(1, Math.ceil((entry.expiresAt - now) / 1000)) };
  entry.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function getSmtpTransporter() {
  if (smtpTransporter) return smtpTransporter;
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const secureFlag = process.env.SMTP_SECURE;
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !password || !from || !["true", "false"].includes(secureFlag ?? "")) {
    throw new Error("SMTP configuration is incomplete.");
  }
  smtpTransporter = nodemailer.createTransport({
    host,
    port,
    secure: secureFlag === "true",
    requireTLS: process.env.SMTP_REQUIRE_TLS !== "false",
    auth: { user, pass: password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return smtpTransporter;
}

async function readBoundedBody(request: NextRequest) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("body_too_large");
    }
    chunks.push(value);
  }
  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export async function POST(request: NextRequest) {
  if (!requestHasSameOrigin(request)) return responseError(403, "request_rejected");

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return responseError(413, "request_too_large");

  const limit = checkRateLimit(request);
  if (!limit.allowed) {
    return NextResponse.json({ error: "rate_limited", retryAfter: limit.retryAfter }, { status: 429, headers: { "Retry-After": String(limit.retryAfter) } });
  }

  let payload: unknown;
  try {
    const rawBody = await readBoundedBody(request);
    payload = JSON.parse(rawBody);
  } catch (error) {
    if (error instanceof Error && error.message === "body_too_large") return responseError(413, "request_too_large");
    return responseError(400, "invalid_request");
  }

  if (!payload || typeof payload !== "object") return responseError(400, "invalid_request");
  const raw = payload as Record<string, unknown>;
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    // Quietly accept honeypot submissions without delivering them.
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= issue.message;
    }
    return responseError(422, "invalid_fields", { fieldErrors });
  }

  const enquiry = parsed.data;
  const service = services.find((item) => item.slug === enquiry.service);
  if (!service) return responseError(422, "invalid_fields", { fieldErrors: { service: "Choose a service from the list." } });

  const submittedAt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date());
  const safe = {
    name: escapeHtml(enquiry.name),
    email: escapeHtml(enquiry.email),
    phone: escapeHtml(enquiry.phone || "Not provided"),
    company: escapeHtml(enquiry.company || "Not provided"),
    service: escapeHtml(service.title),
    budget: escapeHtml(enquiry.budget),
    description: escapeHtml(enquiry.description).replace(/\n/g, "<br />"),
    submittedAt: escapeHtml(submittedAt),
  };

  const text = [
    "New project enquiry",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "Not provided"}`,
    `Company: ${enquiry.company || "Not provided"}`,
    `Service: ${service.title}`,
    `Budget: ${enquiry.budget}`,
    "",
    "Project description:",
    enquiry.description,
    "",
    `Received: ${submittedAt} IST`,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#f5f3ef;color:#171717;font-family:Arial,sans-serif;padding:32px"><main style="max-width:680px;margin:0 auto;background:#fff;padding:32px"><p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#777">Webcrafting Digital Agency · Project enquiry</p><h1 style="font-size:28px;margin:12px 0 28px">${safe.name} is interested in working together</h1><table style="width:100%;border-collapse:collapse"><tbody>${[["Email", safe.email], ["Phone", safe.phone], ["Company", safe.company], ["Service", safe.service], ["Budget", safe.budget], ["Received", `${safe.submittedAt} IST`]].map(([label, value]) => `<tr><th align="left" style="width:150px;border-top:1px solid #e4e1db;padding:12px 8px 12px 0;color:#777;font-size:13px;font-weight:500">${label}</th><td style="border-top:1px solid #e4e1db;padding:12px 0;font-size:14px">${value}</td></tr>`).join("")}</tbody></table><h2 style="font-size:18px;margin:28px 0 8px">Project description</h2><p style="font-size:15px;line-height:1.7">${safe.description}</p></main></body></html>`;

  try {
    const transporter = getSmtpTransporter();
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: siteConfig.contact.email,
      replyTo: { name: enquiry.name, address: enquiry.email },
      subject: `New project enquiry — ${enquiry.name}`,
      text,
      html,
    });
  } catch {
    // Do not log request data or credentials. SMTP errors are surfaced as a generic retry message.
    return responseError(503, "delivery_unavailable");
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
