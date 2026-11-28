# Hostinger VPS deployment runbook

## Deployment boundary

Deploy first to a separate staging hostname such as `staging.webcrafting.in`. Do not change `webcrafting.in` or `www.webcrafting.in` DNS, disable the current WordPress service, or enable the production Nginx vhost until staging QA is complete and the owner has approved cutover. This runbook and the sample vhosts do not perform a deployment.

The application is a standalone Next.js Node.js server. It has no WordPress runtime, database, or external CMS dependency. Keep a single PM2 fork instance: the current enquiry rate limit is in process memory and would not be shared between multiple workers.

## Runtime and layout

- Ubuntu VPS with a supported Node.js LTS. The locked Next.js package declares Node `>=20.9.0`; verify the actual version in the release with `node -v` and `node -p "require('./node_modules/next/package.json').engines.node"`.
- Nginx listens on ports 80/443; Next listens on loopback only: staging `127.0.0.1:3001`, production `127.0.0.1:3000`.
- PM2 runs as an unprivileged `webcrafting` Linux user and is registered with systemd.
- Example layout:

```text
/var/www/webcrafting-staging/releases/<commit>/
/var/www/webcrafting-staging/current -> releases/<commit>/
/var/www/webcrafting-staging/shared/.env.production
/var/www/webcrafting/releases/<commit>/
/var/www/webcrafting/current -> releases/<commit>/
/var/www/webcrafting/shared/.env.production
```

Copy [ecosystem.staging.config.cjs](../ecosystem.staging.config.cjs), [ecosystem.config.cjs](../ecosystem.config.cjs), and the Nginx examples in `deploy/nginx/` to their server locations. The config examples assume the paths above.

## Provision staging

1. Create a separate DNS `A` record for `staging.webcrafting.in` to the VPS IP. Do not change the apex or `www` records.
2. Provision an Ubuntu service user and grant only the required deploy, PM2 and log access. Keep Nginx/Certbot administration under sudo; do not run the app as root.
3. Install a supported Node.js LTS and npm for the service user, then install Nginx and PM2. Check `node -v`, `npm -v`, `nginx -v`, and `pm2 -v`. Run `pm2 startup systemd` as `webcrafting`, then execute the exact privileged command PM2 prints. After the first app start, run `pm2 save` and verify the service survives a controlled reboot before production cutover.
4. Allow SSH, HTTP and HTTPS in the Hostinger firewall and Ubuntu firewall. Keep Node ports 3000/3001 private; verify SSH remains allowed before enabling UFW.
5. Create the staging HTTP challenge webroot `/var/www/certbot` and a temporary HTTP-only Nginx server for `staging.webcrafting.in` that serves `/.well-known/acme-challenge/` from that directory. Test and reload Nginx.
6. Issue the staging certificate with Certbot's Nginx or webroot method, then install `deploy/nginx/staging.webcrafting.in.conf.example` as the staging vhost. Run `sudo nginx -t` before `sudo systemctl reload nginx`. Verify automatic renewal with `sudo certbot renew --dry-run`.
7. Create release/shared directories owned by the app user. Put the staging SMTP values in `/var/www/webcrafting-staging/shared/.env.production`, mode `600`, owned by `webcrafting`. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_REQUIRE_TLS`, `SMTP_USER`, `SMTP_PASSWORD` and `SMTP_FROM` as documented in [ENQUIRY_CONFIGURATION.md](ENQUIRY_CONFIGURATION.md). Keep credentials out of Git, PM2 config, shell history, and logs.

## Build and start a staging release

Use the approved repository URL and commit. Build the same source revision that will be tested; do not deploy a moving branch head.

```bash
release=/var/www/webcrafting-staging/releases/<git-commit>
git clone <approved-repository-url> "$release"
cd "$release"
npm ci
npm run validate:content
npm run build
npm run lint
npx tsc --noEmit
npm run test:seo
npm run test:enquiry:e2e
ln -s /var/www/webcrafting-staging/shared/.env.production "$release/.env.production"
ln -sfn "$release" /var/www/webcrafting-staging/current.next
mv -Tf /var/www/webcrafting-staging/current.next /var/www/webcrafting-staging/current
pm2 startOrReload /var/www/webcrafting-staging/current/ecosystem.staging.config.cjs --update-env
pm2 save
```

`test:seo` and `test:enquiry:e2e` each perform a production build, so a CI pipeline can run the four checks once and promote that verified release artifact rather than rebuilding it. If the app's PM2 config is kept outside the release, update the command to its fixed server path.

The code's enquiry destination is the verified company address `hello@webcrafting.in`. Do not submit a real enquiry through staging unless a safe non-production mail recipient/delivery sink has been arranged. The automated enquiry E2E uses a local SMTP sink and does not email the company.

## Staging QA gate

Use the checklist and issue ledger in [PRODUCTION_QA_CHECKLIST.md](PRODUCTION_QA_CHECKLIST.md). Test the staging site over HTTPS on desktop, tablet and mobile. Check the browser console and network requests, keyboard behavior, navigation/menu states, all routes, images, animations, SEO endpoints, form validation, and redirect behavior. The Nginx staging vhost adds `X-Robots-Tag: noindex, nofollow, noarchive`; verify this remains present and do not remove it during staging.

Record the commit SHA, test date, QA results, Lighthouse/browser reports, SMTP test status and outstanding issues. Staging passes only when all release blockers in the checklist are resolved or explicitly accepted by the owner.

## Production cutover: approval required

After staging passes and written approval is given:

1. Export a complete WordPress files/database backup, DNS zone, current Nginx/CDN rules, redirects, canonicals, XML sitemaps, Search Console indexed URLs, and current TLS details. Store the backup encrypted and outside the VPS. Keep WordPress running and recoverable.
2. Confirm the legacy URL/redirect inventory and missing article/content issues in `SEO_MIGRATION.md` and `URL_REDIRECTS.md` are resolved or explicitly accepted. Verify the production SMTP account and complete a controlled delivery test.
3. Prepare the production release on the VPS, install the production `.env.production` as a mode-600 shared secret file, and run validation/build/lint/typecheck/SEO/form tests on that exact commit.
4. Issue the `webcrafting.in` and `www.webcrafting.in` certificate only when DNS/HTTP validation can succeed. Install `deploy/nginx/webcrafting.in.conf.example`, check `sudo nginx -t`, and reload Nginx. Do not alter the live DNS records before the approved maintenance/cutover window.
5. Start the single PM2 process on loopback port 3000, verify `curl -fsS http://127.0.0.1:3000/`, then check Nginx syntax and the staging/production vhost upstream before cutover.
6. In the approved window, update apex and `www` routing to the VPS and activate the production vhost. Keep the old WordPress host, files and database untouched. Verify HTTPS, canonical host/slash redirects, sitemap, robots, all critical routes, enquiry delivery and application/Nginx logs.
7. Monitor errors, 404s, SMTP delivery, resource use, Search Console and field Core Web Vitals for at least 24–72 hours. Keep rollback access and the previous Next release available.

The supplied production Nginx file redirects HTTP to HTTPS and `www` to `https://webcrafting.in`, and proxies only to loopback. It is an example, not an enabled vhost. Certbot certificate paths are expected at `/etc/letsencrypt/live/webcrafting.in/`.

## Restart, logs and health checks

```bash
pm2 status
pm2 logs webcrafting --lines 100
pm2 restart webcrafting --update-env
curl -fsSI http://127.0.0.1:3000/
sudo nginx -t
sudo tail -n 100 /var/log/nginx/access.log /var/log/nginx/error.log
sudo certbot renew --dry-run
free -h
df -h
```

PM2 logs are under the service user's `~/.pm2/logs/`. Configure log rotation and disk monitoring. Application logs must not contain SMTP credentials, enquiry bodies, email addresses or IP addresses. Restrict access to Nginx access logs because they contain client addresses.

## Backup and rollback

- Before each cutover, save the current release commit, shared environment file, PM2 ecosystem config, enabled Nginx config, Certbot renewal config and DNS values. Encrypt backups containing secrets and store them off-server.
- Keep at least the current and previous known-good Next releases. There is no application database or user-uploaded content in this build; protect `.env.production` and infrastructure config as sensitive operational data.
- To roll back the Next release, atomically point `/var/www/webcrafting/current` to the last known-good release and restart/reload PM2, then verify the loopback health check and Nginx response.
- If the website cutover itself fails, restore the saved Nginx/DNS routing to the still-running WordPress host. Do not delete the WordPress files/database or cancel the old hosting until the owner approves retirement after the monitoring window.

## References

- [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting) and [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying)
- [PM2 ecosystem files](https://pm2.keymetrics.io/docs/usage/application-declaration/), [startup persistence](https://pm2.keymetrics.io/docs/usage/startup/), and [quick start/logs](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [Certbot Nginx instructions](https://certbot.eff.org/instructions?os=ubuntufocal&ws=nginx)
