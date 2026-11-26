# Production Deployment Runbook

This runbook deploys the Next.js application to a Hostinger Ubuntu VPS behind Nginx and PM2. **It does not authorize or perform a production cutover.** Keep the current production website and its DNS/origin in service until staging has passed the checks below and the site owner has approved the cutover.

## Current application facts

- Next.js App Router, React, and TypeScript; package versions are declared in `package.json` and locked in `package-lock.json`.
- Build and serve with `npm run build` and `npm run start` (the supplied PM2 config invokes the same Next.js server directly).
- Canonical site origin is currently `https://webcrafting.in` in `src/lib/seo/site.ts`.
- Contact delivery reads `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and optional `CONTACT_TO_EMAIL` only on the server. The sender domain must be verified with Resend.
- Use Node.js 24 LTS on a new server, pinned/managed by the team. Next.js 16's documented minimum is Node 20.9; use an actively supported LTS release and verify compatibility at deployment time. [Next.js system requirements](https://nextjs.org/docs/app/getting-started/installation#system-requirements), [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

## Deployment topology

```text
Internet :443 / :80
       |
     Nginx — TLS, canonical redirects, static cache headers
       |
  127.0.0.1:3000
       |
  PM2 -> Next.js standalone Node server
```

Use a separate staging host such as `staging.webcrafting.in` (or a separate VPS) and a separate app root/port, for example `/var/www/webcrafting-staging` and `127.0.0.1:3100`. Protect staging with HTTP Basic Authentication and `X-Robots-Tag: noindex, nofollow`; do not repoint the apex or `www` DNS records for staging. If production and staging share a VPS, stage on a separately configured Nginx virtual host and never reuse production's port, release directory, `.env.production`, or PM2 process name.

## 1. Prepare the VPS

1. Create a non-root deploy user (here: `webcrafting`) with sudo access; use SSH keys and disable password/root SSH according to your server policy.
2. Apply Ubuntu security updates, configure the Hostinger firewall and UFW to allow SSH, HTTP (80), and HTTPS (443). Do not expose port 3000 publicly.
3. Install Node.js 24 LTS and npm using an approved package source or version manager. Install PM2 for that user (`npm install --global pm2`). Confirm `node --version`, `npm --version`, and `pm2 --version`.
4. Install Nginx and configure log rotation. Create release, shared, and log directories, owned by the deploy user where appropriate:

```bash
sudo install -d -o webcrafting -g webcrafting /var/www/webcrafting/releases
sudo install -d -o webcrafting -g webcrafting /var/www/webcrafting/shared
sudo install -d -o webcrafting -g webcrafting /var/log/webcrafting
```

Use the Node release that is supported by the application and security policy at deployment time; after upgrading Node, regenerate the PM2 startup integration. [PM2 startup and reboot persistence](https://pm2.keymetrics.io/docs/usage/startup/)

## 2. Stage without affecting production

1. Configure `staging.webcrafting.in` DNS to the staging server only. Keep existing `webcrafting.in` and `www.webcrafting.in` DNS records untouched.
2. Install an HTTP staging server block, provision its certificate, then enable its HTTPS server block. Add Basic Auth and a staging-only `X-Robots-Tag: noindex, nofollow` header. Staging must not be linked publicly or submitted to search engines.
3. Create `/var/www/webcrafting-staging/releases/<release-id>` and transfer the source (including `package-lock.json`). Create `/var/www/webcrafting-staging/shared/.env.production` with mode `600`, owned by `webcrafting`; use the values described in [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md). Do not copy a production secret into staging unless the owner explicitly provisions a separate credential.
4. In the release directory run:

```bash
npm ci
npm run typecheck
npm run lint
npm run test:contact
npm run build
```

5. Start staging on loopback port `3100` using PM2 with a distinct process name/configuration and point staging Nginx to that port. Run `npm run test:seo` against the staging URL if that test script supports an origin override; otherwise use the configured smoke test target and document any mismatch before relying on it.
6. Review every route, form behavior (including email provider configuration), metadata, redirects, sitemap, robots rules, mobile layout, and browser console on staging. Confirm logs, reboot persistence, certificate renewal, and rollback steps. Do not use a production enquiry recipient for test submissions unless the owner expects those emails.

## 3. Production build and release layout

After staging approval, schedule a cutover and capture the current DNS values and hosting/origin settings. Keep the old production website online and recoverable. Use immutable releases and a `current` symlink:

```text
/var/www/webcrafting/
  current -> releases/2026-11-27T120000Z
  releases/<release-id>/
  shared/.env.production
```

For each approved release:

```bash
cd /var/www/webcrafting/releases/<release-id>
npm ci
ln -sfn /var/www/webcrafting/shared/.env.production .env.production
npm run typecheck
npm run lint
npm run test:contact
npm run build
```

Do not delete the previous release. Create the initial `current` symlink only after build validation. Install `ecosystem.config.cjs` from this repository at `/var/www/webcrafting/ecosystem.config.cjs`. It starts Next.js at `127.0.0.1:3000` and writes logs under `/var/log/webcrafting`.

Start and register PM2:

```bash
cd /var/www/webcrafting
pm2 start ecosystem.config.cjs --env production
pm2 status
pm2 save
pm2 startup systemd -u webcrafting --hp /home/webcrafting
```

Run the privileged command printed by `pm2 startup` (PM2 prints a command with the correct Node executable path), then run `pm2 save` again. Verify `curl -fsS http://127.0.0.1:3000/` and inspect `pm2 logs webcrafting --lines 100` before changing public traffic.

Configure bounded PM2 log retention (confirm available disk space and retention policy with the owner):

```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 14
pm2 set pm2-logrotate:compress true
```

Nginx logs are managed by Ubuntu's `logrotate` package; verify `/etc/logrotate.d/nginx` exists and test it with `sudo logrotate -d /etc/logrotate.d/nginx`.

## 4. Nginx and TLS

Use the production configuration in [NGINX_CONFIG.md](NGINX_CONFIG.md), adapted to the actual certificate path. Validate with `sudo nginx -t` and reload. For certificate issuance via Certbot's Nginx plugin, the domain must resolve to the server and HTTP validation must reach it. Because production is currently served elsewhere, use DNS-01 validation or issue the certificate during an approved DNS cutover; do not alter production DNS merely to obtain staging TLS. Test renewal with `sudo certbot renew --dry-run`. [Certbot Nginx instructions](https://certbot.eff.org/instructions?ws=nginx&os=ubuntufocal)

Only enable redirects from `www` to apex once both hostnames have valid TLS coverage and the production switch is approved. The final canonical host is `https://webcrafting.in`; HTTPS requests to `www.webcrafting.in` and HTTP requests to either hostname should 301 to the apex host, preserving the path and query.

## 5. Approved cutover checklist

Cut over only after the owner approves the reviewed staging website. Before doing so, ensure the old site can be restored at its previous origin and the URL redirect mapping in `URL_REDIRECTS.md` is deployed.

1. Take a backup/snapshot of the old website, DNS zone, Nginx config, and current app release. Record the previous A/AAAA/CNAME values and TTLs.
2. Confirm the app, form integration, canonical metadata, sitemap, robots rules, redirects, analytics/consent requirements, email sender, and security headers are ready.
3. Install and test Nginx config with `sudo nginx -t`; reload without changing DNS.
4. If the VPS is not already receiving production traffic, update DNS only in the approved maintenance window. Keep the old host serving the old site during DNS propagation. Do not shut it down.
5. Verify from the VPS and an external network: apex and www HTTP/HTTPS status codes, TLS certificate, canonical redirect, home and inner routes, form validation and a controlled test submission, `/sitemap.xml`, `/robots.txt`, static images, and Next assets.
6. Monitor PM2/Nginx logs and availability through the agreed observation window. If there is a critical fault, roll back using [BACKUP_AND_ROLLBACK.md](BACKUP_AND_ROLLBACK.md) and restore previous DNS/origin routing as appropriate.

Do not delete the former WordPress installation, database, media library, or backups until the owner confirms the new site is stable and retention requirements are satisfied.

## 6. Operational checks

```bash
pm2 status
pm2 monit
pm2 logs webcrafting --lines 100
sudo tail -n 100 /var/log/nginx/access.log
sudo tail -n 100 /var/log/nginx/error.log
sudo nginx -t
sudo systemctl status nginx
curl -fsSI https://webcrafting.in/
curl -fsS https://webcrafting.in/robots.txt
curl -fsS https://webcrafting.in/sitemap.xml
sudo certbot renew --dry-run
```

Set an external uptime monitor to check the canonical HTTPS home page and alert on non-2xx status/TLS expiry. Decide alert routing and retention with the site owner; no external monitoring account or alert target is configured by this repository. See [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) and [BACKUP_AND_ROLLBACK.md](BACKUP_AND_ROLLBACK.md).
