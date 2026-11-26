# Nginx Reverse Proxy Configuration

This configuration is a template for the **approved production cutover**. Do not enable it against the production hostname before the current website is backed up and the replacement is approved. Staging should use its own server block, certificate, port, password file, and `X-Robots-Tag: noindex`.

## Production virtual host

Create `/etc/nginx/sites-available/webcrafting` and adjust certificate paths if Certbot uses a different lineage. Place the `map` in the `http {}` context (for Ubuntu, a file under `/etc/nginx/conf.d/` is normally included there). The `map` is needed for WebSocket upgrade compatibility; the app does not currently require a custom WebSocket endpoint.

```nginx
# /etc/nginx/conf.d/webcrafting-upgrade-map.conf (http context)
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}
```

```nginx
# /etc/nginx/sites-available/webcrafting

# HTTP always canonicalizes to HTTPS on the apex domain.
server {
    listen 80;
    listen [::]:80;
    server_name webcrafting.in www.webcrafting.in;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/letsencrypt;
        default_type "text/plain";
        try_files $uri =404;
    }

    location / {
        return 301 https://webcrafting.in$request_uri;
    }
}

# www TLS is required so the browser can receive a valid certificate before
# following the canonical redirect. Certificate must include both names.
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.webcrafting.in;

    ssl_certificate     /etc/letsencrypt/live/webcrafting.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/webcrafting.in/privkey.pem;

    return 301 https://webcrafting.in$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name webcrafting.in;

    ssl_certificate     /etc/letsencrypt/live/webcrafting.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/webcrafting.in/privkey.pem;

    server_tokens off;
    client_max_body_size 20k;

    # Next.js emits content-hashed files under this path. Keep this cache rule
    # limited to build assets; public filenames can change between releases.
    location ^~ /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_hide_header Cache-Control;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
        access_log off;
    }

    # Stable names in /public must not get a year-long immutable cache.
    location ^~ /images/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_hide_header Cache-Control;
        add_header Cache-Control "public, max-age=86400, must-revalidate" always;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_read_timeout 60s;
        proxy_send_timeout 60s;
        proxy_buffering off;
    }
}
```

If static assets exist under other stable public paths, decide their cache policy individually. Next.js itself sets long-lived immutable cache headers for fingerprinted assets; do not apply an immutable policy to HTML, API routes, or stable public filenames. Streaming is supported by self-hosted App Router; proxy buffering must be disabled to preserve streaming. [Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting)

## Enable and validate

```bash
sudo ln -s /etc/nginx/sites-available/webcrafting /etc/nginx/sites-enabled/webcrafting
sudo nginx -t
sudo systemctl reload nginx
```

Do not remove the pre-existing production virtual host until the replacement has been approved. Ensure there is exactly one active virtual host claiming each server name after cutover. Avoid editing Nginx configuration generated/managed by another Hostinger service without first exporting it.

## Staging requirements

Use a separate file/server block for staging; do not copy the production redirect rules verbatim. Add these directives to staging responses, and protect it with a password file (`htpasswd`) that is not stored in the repository:

```nginx
auth_basic "Webcrafting staging";
auth_basic_user_file /etc/nginx/.htpasswd-webcrafting-staging;
add_header X-Robots-Tag "noindex, nofollow, noarchive" always;
```

The staging hostname must have its own valid TLS certificate. Keep staging out of the production XML sitemap and do not remove Basic Auth until it is shut down.

## TLS issuance and renewal

Issue a certificate containing both `webcrafting.in` and `www.webcrafting.in` only when validation can be completed safely. Certbot's HTTP-01 Nginx flow requires the domain to resolve to the server and port 80 to be reachable; DNS-01 is an option where production DNS should stay pointed elsewhere. Test renewal with `sudo certbot renew --dry-run`. [Certbot instructions](https://certbot.eff.org/instructions?ws=nginx&os=ubuntufocal)
