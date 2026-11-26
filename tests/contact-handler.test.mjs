import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const build = path.join(root, ".contact-test-build");
const contactSource = path.join(root, "src", "lib", "contact");
mkdirSync(path.join(build, "lib", "contact"), { recursive: true });
for (const filename of ["schema.ts", "email-template.ts", "rate-limit.ts", "handler.ts"]) {
  const source = readFileSync(path.join(contactSource, filename), "utf8");
  const { outputText, diagnostics } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    reportDiagnostics: true,
  });
  assert.equal(diagnostics?.some((item) => item.category === ts.DiagnosticCategory.Error), false, `${filename} transpiles`);
  writeFileSync(path.join(build, "lib", "contact", filename.replace(/\.ts$/, ".js")), outputText);
}
const require = createRequire(import.meta.url);
const { handleContactPost } = require(path.join(build, "lib", "contact", "handler.js"));
const validEnquiry = {
  name: "Alex Example", email: "alex@example.com", phone: "+91 98765 43210", company: "Example Co",
  service: "Web Development", budget: "₹2–5 lakh", message: "We need a new website for our growing business.",
  website: "", startedAt: Date.now() - 5000,
};
const post = (data, ip) => new Request("http://localhost/api/contact", {
  method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(data),
});

after(() => rmSync(build, { recursive: true, force: true }));

test("valid enquiry sends agency notification and acknowledgement", async () => {
  process.env.RESEND_API_KEY = "test-only-key";
  process.env.CONTACT_FROM_EMAIL = "Webcrafting <enquiries@example.com>";
  process.env.CONTACT_TO_EMAIL = "hello@webcrafting.in";
  const delivered = [];
  const response = await handleContactPost(post(validEnquiry, "198.51.100.10"), async (email) => { delivered.push(email); return true; });
  assert.equal(response.status, 200);
  assert.equal(delivered.length, 2);
  assert.equal(delivered[0].to, "hello@webcrafting.in");
  assert.equal(delivered[0].replyTo, "alex@example.com");
  assert.equal(delivered[1].to, "alex@example.com");
  assert.match(delivered[0].text, /We need a new website/);
  assert.equal((await response.json()).acknowledgementSent, true);
});

test("invalid enquiry is rejected before email delivery", async () => {
  let calls = 0;
  const response = await handleContactPost(post({ ...validEnquiry, email: "invalid" }, "198.51.100.11"), async () => { calls += 1; return true; });
  assert.equal(response.status, 400);
  assert.equal(calls, 0);
  assert.ok((await response.json()).errors.length > 0);
});

test("honeypot submissions are accepted quietly without delivery", async () => {
  let calls = 0;
  const response = await handleContactPost(post({ ...validEnquiry, website: "filled by bot" }, "198.51.100.13"), async () => { calls += 1; return true; });
  assert.equal(response.status, 200);
  assert.equal(calls, 0);
});

test("rate limit rejects the sixth request from the same source", async () => {
  let response;
  for (let index = 0; index < 6; index += 1) {
    response = await handleContactPost(post({ ...validEnquiry, startedAt: Date.now() - 5000 }, "198.51.100.14"), async () => true);
  }
  assert.equal(response.status, 429);
  assert.ok(Number(response.headers.get("retry-after")) > 0);
});

test("provider failure returns a safe server error", async () => {
  const response = await handleContactPost(post({ ...validEnquiry, startedAt: Date.now() - 5000 }, "198.51.100.12"), async () => { throw new Error("provider secret should not reach response"); });
  assert.equal(response.status, 502);
  const body = await response.json();
  assert.match(body.message, /email hello@webcrafting.in/);
  assert.doesNotMatch(body.message, /provider secret/);
});

test("missing email configuration returns a safe unavailable response", async () => {
  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  try {
    const response = await handleContactPost(post({ ...validEnquiry, startedAt: Date.now() - 5000 }, "198.51.100.15"), async () => true);
    assert.equal(response.status, 503);
    assert.match((await response.json()).message, /hello@webcrafting.in/);
  } finally {
    if (apiKey === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = apiKey;
    if (sender === undefined) delete process.env.CONTACT_FROM_EMAIL; else process.env.CONTACT_FROM_EMAIL = sender;
  }
});
