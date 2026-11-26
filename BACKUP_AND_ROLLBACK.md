# Backup and Rollback

Rollback must preserve the existing WordPress website until the new site is approved and stable. Keep the old hosting account, DNS/origin information, WordPress database, uploads, and backup archives recoverable through the agreed retention period.

## Before a production cutover

Capture and verify:

1. A full backup/snapshot of the existing production files and database using the current host's supported method.
2. The current DNS zone records and TTLs, including apex, `www`, mail, and verification records. Save a dated copy outside the VPS.
3. Current WordPress/Nginx/hosting configuration, redirect rules, TLS setup, and any CDN/cache configuration.
4. A copy of the release being replaced, the selected Next.js release, Nginx site config, PM2 config, and migration redirect map.
5. A secure, encrypted backup of `/var/www/webcrafting/shared/.env.production`. Restrict access; never commit or attach the cleartext file.

Prefer Hostinger VPS snapshots plus a separate off-server backup. A snapshot on the same VPS is not a complete disaster-recovery copy. Do not store the only backup on the server being changed.

## Release rollback (application only)

Releases are immutable directories. To return to a previous Next.js release, identify its exact release directory and repoint `current`:

```bash
ls -l /var/www/webcrafting/current
ls -1 /var/www/webcrafting/releases
sudo -u webcrafting ln -sfn /var/www/webcrafting/releases/<known-good-release> /var/www/webcrafting/current
sudo -u webcrafting pm2 restart webcrafting --update-env
curl -fsS http://127.0.0.1:3000/ >/dev/null
sudo nginx -t && sudo systemctl reload nginx
```

If PM2 is run as the `webcrafting` user, execute its command as that user (for example, `sudo -iu webcrafting pm2 restart webcrafting --update-env`). Confirm the app is healthy and review PM2 and Nginx logs. For a rollback of a bad Nginx change, restore the saved config, run `sudo nginx -t`, then reload. Keep the failed release for investigation until it is safe to remove.

The PM2 process in this project is a single forked Next.js server. `pm2 reload` is not guaranteed to provide zero-downtime replacement for a single fork; use an external health check and the release rollback procedure. If uninterrupted deploys become a hard requirement, plan multiple instances with a shared Next.js cache strategy first. [Next.js self-hosting and cache coordination](https://nextjs.org/docs/app/guides/self-hosting)

## DNS/origin rollback

If users encounter a critical production issue after traffic has moved:

1. Decide whether the fault is application-only (use release rollback) or requires restoring the old site.
2. Restore the recorded DNS records or reverse-proxy routing to the prior production origin. DNS caching means recovery is not instantaneous; keep the old site operational and monitor both origins while propagation completes.
3. If the old origin was not changed, switch traffic back without modifying its files. Do not remove the new server or backups while investigating.
4. Confirm apex and `www` resolve as expected, TLS works, old page routes load, and enquiry/contact delivery is restored.
5. Record the incident, affected release/configuration, restoration time, and follow-up work.

Do not use the new site's Nginx configuration to redirect traffic back to WordPress unless the old origin's routing has been explicitly configured and tested. The authoritative recovery path is the saved DNS/origin configuration.

## Backup cadence and monitoring

Agree backup frequency, retention, encryption, and restore testing with the owner and Hostinger plan. At minimum, back up before every cutover and after material server, DNS, or environment changes. Periodically verify that the archived WordPress database/files can actually be restored. Monitor PM2 process status, Nginx errors, disk space, certificate renewal, uptime, and contact email delivery. A backup is useful only if its location and restoration procedure are accessible to the responsible operator.
