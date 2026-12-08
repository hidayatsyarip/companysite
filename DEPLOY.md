# Deploying to www.verointiprima.com (replacing WordPress)

> **Status (2026-10-23): live.** The site runs on the server (`ssh erpware-vps`) in `/root/companysite`
> as container `companysite` on `127.0.0.1:5004`. nginx (`/etc/nginx/sites-available/webvip`) forwards
> www.verointiprima.com to it. WordPress was stopped on 2026-12-08 (container kept, auto-restart off; `docker start wordpress` + nginx back to 5001 to roll back); backups are in
> `/root/backups/wordpress-before-newsite-20261023-022850/`.
> Rollback: in `webvip` change `proxy_pass` back to `http://127.0.0.1:5001;`, then `nginx -t && systemctl reload nginx`.

The new site runs as one more Docker container on the **same server**, next to the existing ones.
The domain keeps pointing to the same IP — nothing changes at the DNS provider. The only switch is
in the reverse proxy on the server: it currently forwards the domain to WordPress (port **5001**);
we point it to the new site (port **5004**) instead.

```
Internet ──► server IP :80/:443 ──► reverse proxy (nginx/Apache/Caddy on the host)
                                        │
                     before:            └──► 127.0.0.1:5001  wordpress
                     after:             └──► 127.0.0.1:5004  companysite (new)
```

WordPress keeps running untouched until you're happy, so rolling back is a one-line change.

---

## 0. Before you start — check two things on the server

```bash
# CPU architecture: x86_64 → build for linux/amd64, aarch64 → linux/arm64
uname -m

# Which program owns ports 80/443, and where the domain is configured
sudo ss -tlnp | grep -E ':(80|443)\b'
sudo grep -rn "5001" /etc/nginx/ /etc/apache2/ /etc/httpd/ /etc/caddy/ 2>/dev/null
```

The last command shows the file that forwards the domain to WordPress — that's the file you'll edit in step 5.

Also back up WordPress before changing anything:

```bash
docker exec mysql-db sh -c 'exec mysqldump --all-databases -uroot -p"$MYSQL_ROOT_PASSWORD"' > ~/wordpress-db-$(date +%F).sql
docker cp wordpress:/var/www/html ~/wordpress-files-$(date +%F)
```

## 1. Build and push the image (on your Mac)

Same pattern as your other apps (`hidayatsyarip/...` on Docker Hub). Use the architecture from step 0:

```bash
docker buildx build --platform linux/amd64 -t hidayatsyarip/companysite:latest --push .
```

> Make the `companysite` repository **private** on Docker Hub if you prefer (then run `docker login` on the server).

## 2. Package the current content (on your Mac)

```bash
./scripts/prepare-prod-data.sh
```

This creates `deploy/data/site.db` (all products, projects, pages, settings) and `deploy/media/` (uploaded images).

## 3. Copy files to the server

```bash
ssh user@SERVER 'mkdir -p ~/companysite'
scp docker-compose.prod.yml user@SERVER:~/companysite/docker-compose.yml
scp -r deploy/data deploy/media user@SERVER:~/companysite/
```

On the server, create `~/companysite/.env`:

```bash
cd ~/companysite
cat > .env <<EOF
PAYLOAD_SECRET=$(openssl rand -hex 32)
SITE_URL=https://www.verointiprima.com
EOF
chmod 600 .env
sudo chown -R 1001:1001 data media   # the container runs as user 1001
```

> Keep `PAYLOAD_SECRET` the same forever — changing it logs everyone out of the admin.

## 4. Start the new site and test it privately

```bash
cd ~/companysite
docker compose pull && docker compose up -d
docker compose logs -f --tail=50     # wait for "Ready", then Ctrl+C
curl -I http://127.0.0.1:5004/id     # should be HTTP 200
```

The site is only reachable from the server itself (127.0.0.1), so the public still sees WordPress.
To view it in your own browser before switching, open an SSH tunnel from your Mac:

```bash
ssh -L 5004:127.0.0.1:5004 user@SERVER
```

…then browse http://localhost:5004 and http://localhost:5004/admin — **create the first admin account now**.

## 5. Switch the domain (the actual cutover)

In the proxy config found in step 0, change the WordPress upstream **5001 → 5004**.

**nginx** (most common) — the relevant part usually looks like this; only `proxy_pass` changes, and
add the other lines if they're missing:

```nginx
server {
    server_name www.verointiprima.com verointiprima.com;
    # ... existing listen 443 ssl / ssl_certificate lines stay as they are ...

    client_max_body_size 20m;                      # allow image uploads in the admin

    location / {
        proxy_pass http://127.0.0.1:5004;          # was http://127.0.0.1:5001
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

Then test and reload (no downtime):

```bash
sudo nginx -t && sudo systemctl reload nginx
```

For **Apache**: change `ProxyPass / http://127.0.0.1:5001/` and `ProxyPassReverse` to `5004`, then `sudo apachectl configtest && sudo systemctl reload apache2`.
For **Caddy**: change `reverse_proxy 127.0.0.1:5001` to `5004`, then `sudo systemctl reload caddy`.

SSL certificates stay valid — same domain, same server.

Open https://www.verointiprima.com — you should see the new site.

**Rollback:** change 5004 back to 5001 and reload. That's it.

## 6. After a week or so

When everything is confirmed:

```bash
docker stop wordpress    # keep the container & backups a while longer before removing
```

Old WordPress addresses (e.g. `/about-us/`) will show "page not found" on the new site. Send the list of
important old URLs (from Google Search Console) and redirects can be added.

---

## Updating the site later

Content changes (products, projects, texts) are made in **/admin** — no deploy needed.

Code/design changes — build on the Mac and copy the image straight to the server over SSH
(pushing to Docker Hub was refused for this account; once that's fixed, `docker push` + `docker compose pull` also works):

```bash
# on your Mac, in this project
docker buildx build --platform linux/amd64 -t hidayatsyarip/companysite:latest --load .
docker save hidayatsyarip/companysite:latest | gzip -1 | ssh erpware-vps 'gunzip | docker load'
ssh erpware-vps 'cd /root/companysite && docker compose up -d --pull never --force-recreate'
```

If a change adds or alters CMS fields, first run `npm run payload migrate:create <name>` locally;
the server applies new migrations automatically on startup.

## Backups

Everything lives in two folders on the server: `~/companysite/data` and `~/companysite/media`.

```bash
# daily, e.g. via cron
sqlite3 ~/companysite/data/site.db ".backup '/backup/site-$(date +%F).db'"
tar czf /backup/media-$(date +%F).tgz -C ~/companysite media
```
