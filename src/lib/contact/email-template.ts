import type { EnquiryFields } from "./schema";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character] ?? character);
}

function htmlMessage(message: string): string {
  return escapeHtml(message).replace(/\r?\n/g, "<br>");
}

export function enquiryNotification(enquiry: EnquiryFields) {
  const safeName = escapeHtml(enquiry.name);
  const rows = [
    ["Name", enquiry.name], ["Business email", enquiry.email], ["Phone", enquiry.phone],
    ["Company", enquiry.company || "Not provided"], ["Service", enquiry.service], ["Estimated budget", enquiry.budget],
  ].map(([label, value]) => `<tr><th align="left" style="padding:12px 16px;border-bottom:1px solid #e8e5df;color:#777;font-weight:500">${label}</th><td style="padding:12px 16px;border-bottom:1px solid #e8e5df;color:#171717">${escapeHtml(value)}</td></tr>`).join("");
  return {
    subject: `New project enquiry — ${enquiry.name.replace(/[\r\n]/g, " ").slice(0, 100)}`,
    html: `<div style="margin:0;background:#f5f3ef;padding:32px;font-family:Arial,sans-serif;color:#171717"><div style="max-width:680px;margin:auto;background:#fff;padding:36px"><p style="color:#a76a00;font-size:12px;letter-spacing:2px;text-transform:uppercase">Webcrafting · Project enquiry</p><h1 style="font-size:26px;line-height:1.2">A new project enquiry</h1><p>Submitted by ${safeName} via the website contact form.</p><table style="width:100%;border-collapse:collapse;margin:24px 0">${rows}</table><h2 style="font-size:17px">Project details</h2><p style="padding:18px;background:#f5f3ef;line-height:1.7">${htmlMessage(enquiry.message)}</p><p style="font-size:12px;color:#777">Reply directly to this email to contact the enquirer.</p></div></div>`,
    text: `New project enquiry\n\nName: ${enquiry.name}\nBusiness email: ${enquiry.email}\nPhone: ${enquiry.phone}\nCompany: ${enquiry.company || "Not provided"}\nService: ${enquiry.service}\nEstimated budget: ${enquiry.budget}\n\nProject details:\n${enquiry.message}`,
  };
}

export function acknowledgementEmail(enquiry: EnquiryFields) {
  return {
    subject: "We’ve received your project enquiry | Webcrafting",
    html: `<div style="margin:0;background:#f5f3ef;padding:32px;font-family:Arial,sans-serif;color:#171717"><div style="max-width:620px;margin:auto;background:#fff;padding:40px"><p style="color:#a76a00;font-size:12px;letter-spacing:2px;text-transform:uppercase">Webcrafting Digital Agency</p><h1 style="font-size:28px;line-height:1.2">Thank you, ${escapeHtml(enquiry.name)}.</h1><p style="font-size:16px;line-height:1.7">Your project enquiry has reached our team. We appreciate you sharing what you’re working on and will review the details.</p><div style="margin:24px 0;padding:18px;background:#f5f3ef"><strong>Your enquiry</strong><p style="margin-bottom:0;line-height:1.6">${escapeHtml(enquiry.service)} · ${escapeHtml(enquiry.budget)}</p></div><p style="line-height:1.7">If you need to add anything, reply to this email or write to <a href="mailto:hello@webcrafting.in" style="color:#171717">hello@webcrafting.in</a>.</p><p style="margin-top:32px">Webcrafting Digital Agency<br>Mumbai, India</p></div></div>`,
    text: `Thank you, ${enquiry.name}.\n\nYour project enquiry has reached our team. We appreciate you sharing what you’re working on and will review the details.\n\nService: ${enquiry.service}\nEstimated budget: ${enquiry.budget}\n\nIf you need to add anything, reply to this email or write to hello@webcrafting.in.\n\nWebcrafting Digital Agency\nMumbai, India`,
  };
}
