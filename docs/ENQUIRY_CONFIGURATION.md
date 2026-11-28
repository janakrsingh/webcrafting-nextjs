# Project enquiry delivery

The contact page posts to the same-origin `POST /api/enquiries` route. React Hook Form and the shared Zod schema validate in the browser; the route repeats validation before generating an email. Nodemailer and all SMTP credentials stay in the Node.js server route. No email address, SMTP username or password is sent to client JavaScript.

## Environment variables

Copy `.env.example` to `.env.local` for local development and configure the SMTP values supplied by the company’s mail provider:

| Variable | Description |
|---|---|
| `SMTP_HOST` | Provider SMTP hostname. |
| `SMTP_PORT` | Provider port, commonly `587` for STARTTLS or `465` for implicit TLS. |
| `SMTP_SECURE` | `false` for STARTTLS on port 587; `true` for implicit TLS on port 465. |
| `SMTP_REQUIRE_TLS` | Defaults to `true`; require transport encryption for SMTP connections. Keep enabled in production. |
| `SMTP_USER` | SMTP account username. |
| `SMTP_PASSWORD` | SMTP password or provider app password. |
| `SMTP_FROM` | Sender address or display-name address authorized by the provider. |

The destination is read from `siteConfig.contact.email` in `src/content/site-config.ts` and is the verified `hello@webcrafting.in`. The reply-to is the submitter’s validated email address. Set the same values in the production hosting environment’s **server-side** secrets panel. Never prefix these secrets with `NEXT_PUBLIC_`, commit `.env.local`, or paste production credentials into source files.

SMTP is not configured in this repository. Until a provider’s values are supplied, the endpoint returns a generic delivery error and the form keeps the enquiry available for retry; it does not claim success.

## Abuse and request handling

- Zod validates the request on the server, including the service slug and bounded text lengths.
- The route rejects cross-origin browser requests, malformed/oversized JSON, and limits each observed client address to five attempts per 15 minutes.
- A visually hidden honeypot is silently accepted without sending mail.
- The in-memory rate limit stores a salted hash of the observed IP and expires entries. It is effective within one running Node.js process. If production is deployed across multiple instances/serverless workers, use a shared rate-limit store at the hosting edge or add a shared Redis-backed limiter before relying on a global quota.
- Keep the route on the Node.js runtime. Do not add request bodies, addresses, email addresses, or SMTP errors to application logs.

## Email contents

The notification includes the validated contact fields, selected service and budget, project description, and received time in India Standard Time. HTML values are escaped, a plain-text alternative is sent, and the submitter’s address is set as `Reply-To`; the `From` remains the configured company sender so SMTP domain alignment is preserved.

## Local end-to-end check

Run `npm run test:enquiry:e2e`. This builds the production app, starts a local SMTP sink and the Next.js production server, submits a realistic payload through the actual API route, and asserts that the sink received the notification at the verified company address with the expected content. The test does not deliver email externally and uses throwaway SMTP credentials. It also checks invalid input, same-origin rejection, the honeypot, and the rate limit.
