# Environment Setup

## Required server-side variables

The contact API reads these variables on the server. Do not prefix secrets with `NEXT_PUBLIC_`, include them in client bundles, print them in logs, or commit a populated environment file.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes for email delivery | Server credential used to submit contact and acknowledgement email through Resend. |
| `CONTACT_FROM_EMAIL` | Yes for email delivery | Sender such as `Webcrafting <enquiries@webcrafting.in>`; the domain must be verified in Resend. |
| `CONTACT_TO_EMAIL` | Optional | Notification destination; defaults to `hello@webcrafting.in`. |

The repository's `.env.example` is a template only. Populate values directly on the server through a secure administrative channel. Do not paste secrets into tickets, chat, source control, build logs, or screenshots.

## Production file

Store production values outside the release and repository at `/var/www/webcrafting/shared/.env.production`:

```dotenv
RESEND_API_KEY=<secret issued by Resend>
CONTACT_FROM_EMAIL=Webcrafting <enquiries@webcrafting.in>
CONTACT_TO_EMAIL=hello@webcrafting.in
```

Apply restrictive ownership and permissions:

```bash
sudo chown webcrafting:webcrafting /var/www/webcrafting/shared/.env.production
sudo chmod 600 /var/www/webcrafting/shared/.env.production
```

Link the file into each release before building/starting it:

```bash
ln -sfn /var/www/webcrafting/shared/.env.production /var/www/webcrafting/releases/<release-id>/.env.production
```

Next.js loads `.env.production` for production builds and server execution. Environment files should be available to the build step if build-time code needs them; avoid making secrets available to unrelated build jobs. For this app, Resend credentials are read in the contact route at request time. Restart PM2 after changing a runtime variable. See [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables).

## Staging values

Create a separate staging file with a separate Resend key/sender where available, and route to a controlled test mailbox. If a separate provider account is unavailable, disable outbound contact delivery on staging or use an explicit test mode before exposing the form. Never send test enquiries to real prospects unintentionally. Protect the staging hostname with Basic Auth and return `X-Robots-Tag: noindex, nofollow`.

## Security and rotation

- Keep `.env.production` outside Git; the repository `.gitignore` excludes `.env*` except `.env.example`.
- Restrict server access to deploy/admin users. Do not make the secret file web-readable.
- Rotate a key immediately if disclosed, then restart the app and verify a controlled submission.
- Set a verified sender domain and maintain the required DNS records in the authoritative DNS provider.
- If values change, update shared secret storage first, restart/reload the PM2 process, then validate delivery without logging the secret.
- The `CONTACT_TO_EMAIL` default is `hello@webcrafting.in`; configure it explicitly when routing is intended to differ.
