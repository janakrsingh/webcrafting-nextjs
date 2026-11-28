/* eslint @typescript-eslint/no-require-imports: "off" */
const assert = require("node:assert/strict");
const net = require("node:net");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { SMTPServer } = require("smtp-server");

const messages = [];

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") return reject(new Error("Could not allocate a local test port."));
      server.close((error) => error ? reject(error) : resolve(address.port));
    });
  });
}

async function waitForServer(url, child) {
  const start = Date.now();
  while (Date.now() - start < 30_000) {
    if (child.exitCode !== null) throw new Error("Next.js test server exited before becoming ready.");
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch { /* Wait for the local server to bind. */ }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  throw new Error("Timed out waiting for the local Next.js test server.");
}

function startSmtpServer() {
  const server = new SMTPServer({
    authOptional: false,
    disabledCommands: ["STARTTLS"],
    onAuth(auth, _session, callback) {
      if (auth.username !== "local-test" || auth.password !== "local-test-password") return callback(new Error("Invalid test SMTP credentials."));
      callback(null, { user: auth.username });
    },
    onData(stream, _session, callback) {
      let message = "";
      stream.on("data", (chunk) => { message += chunk.toString("utf8"); });
      stream.on("end", () => {
        messages.push(message);
        callback(null);
      });
    },
  });
  return server;
}

async function post(url, payload, origin) {
  return fetch(`${url}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(payload),
  });
}

async function main() {
  const smtp = startSmtpServer();
  const smtpPort = await freePort();
  await new Promise((resolve, reject) => smtp.listen(smtpPort, "127.0.0.1", (error) => error ? reject(error) : resolve()));

  const appPort = Number(process.env.ENQUIRY_E2E_APP_PORT) || await freePort();
  const baseUrl = `http://127.0.0.1:${appPort}`;
  const server = spawn(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", String(appPort)], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      SMTP_HOST: "127.0.0.1",
      SMTP_PORT: String(smtpPort),
      SMTP_SECURE: "false",
      SMTP_REQUIRE_TLS: "false",
      SMTP_USER: "local-test",
      SMTP_PASSWORD: "local-test-password",
      SMTP_FROM: "Webcrafting Test <test-sender@localhost.test>",
      NEXT_TELEMETRY_DISABLED: "1",
    },
    stdio: "ignore",
  });

  try {
    await waitForServer(baseUrl, server);
    if (process.env.ENQUIRY_E2E_KEEP_OPEN === "1") {
      console.log(`Local enquiry form is ready at ${baseUrl}/contact/ (SMTP stays in the local sink). Press Ctrl+C to stop.`);
      await new Promise((resolve) => process.once("SIGINT", resolve));
      return;
    }
    const payload = {
      name: "Taylor Example",
      email: "taylor@example.com",
      phone: "+91 98765 43210",
      company: "Example Studio",
      service: "web-development",
      budget: "₹3–5 lakh",
      description: "We need a responsive website for a new service launch and would like to discuss the project scope.",
    };

    const first = await post(baseUrl, payload, baseUrl);
    assert.equal(first.status, 201, `Valid enquiry should return 201, got ${first.status}.`);
    assert.deepEqual(await first.json(), { success: true });
    assert.equal(messages.length, 1, "One valid request should deliver one message to the local SMTP sink.");
    assert.match(messages[0], /hello@webcrafting\.in/i, "Message must be addressed to the verified company email.");
    assert.match(messages[0], /taylor@example\.com/i, "Reply-to contact should appear in the notification.");
    assert.match(messages[0], /Example Studio/i, "Company should appear in the notification.");
    assert.match(messages[0], /Web Development/i, "Selected service should appear in the notification.");

    const crossOrigin = await post(baseUrl, payload, "https://attacker.example");
    assert.equal(crossOrigin.status, 403, "Cross-origin requests should be rejected.");

    const invalid = await post(baseUrl, { ...payload, email: "invalid" }, baseUrl);
    assert.equal(invalid.status, 422, "Invalid email should fail server-side validation.");
    assert.equal(messages.length, 1, "Invalid payload must not send a notification.");

    const honeypot = await post(baseUrl, { ...payload, website: "bot-filled-value" }, baseUrl);
    assert.equal(honeypot.status, 201, "Honeypot submission should receive a quiet success response.");
    assert.equal(messages.length, 1, "Honeypot submission must not send a notification.");

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const additional = await post(baseUrl, { ...payload, email: `taylor${attempt}@example.com` }, baseUrl);
      assert.equal(additional.status, 201, "Requests under the configured rate limit should pass.");
    }
    const rateLimited = await post(baseUrl, payload, baseUrl);
    assert.equal(rateLimited.status, 429, "The sixth request in the window should be rate limited.");
    assert.equal(messages.length, 3, "Only the three valid, non-honeypot requests should reach SMTP.");
    console.log("Enquiry end-to-end checks passed: UI route build, server validation, same-origin check, honeypot, SMTP delivery and rate limiting.");
  } finally {
    server.kill();
    await new Promise((resolve) => smtp.close(resolve));
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
