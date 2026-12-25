# Deploy: GitHub + VPS

```
PC ──git push──▶ GitHub ──git pull──▶ VPS (Docker builds and serves the site)
```

Live address: https://shaadi.giantwavetech.com

- The container listens only on `127.0.0.1:8081`, so nobody can reach it directly.
- The VPS's own nginx takes the domain, adds HTTPS and forwards to the container.

## 1. One time: start the site on the VPS

The repo uses Git's newer SHA-256 format, so the VPS needs **Git 2.42 or newer** (`git --version`).

```bash
cd ~
git clone https://github.com/k-vishall/shaadi-invite.git
cd shaadi-invite
sudo docker compose up -d --build
curl -I http://127.0.0.1:8081
```

The last command must say `200 OK`.

If it says the port is busy, pick another number: `echo "SITE_PORT=8090" > .env`, start again,
and use the same number in the nginx file below.

If the repo is private, clone it with a read-only deploy key or token.

## 2. One time: domain and HTTPS

In your DNS, `shaadi.giantwavetech.com` needs an **A record** with the VPS IP address. Then:

```bash
sudo cp deploy/vps-nginx.conf /etc/nginx/sites-available/shaadi.giantwavetech.com
sudo ln -s /etc/nginx/sites-available/shaadi.giantwavetech.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d shaadi.giantwavetech.com
```

Do not copy the nginx file again after certbot, because that removes the HTTPS part.

## 3. Every update

On the PC:

```bash
git add -A
git commit -m "What changed"
git push
```

On the VPS:

```bash
cd ~/shaadi-invite && git pull && sudo docker compose up -d --build
```

`docker compose restart` alone is **not enough**. The website is inside the image, so it must be
built again with `--build`.

Do not edit the project files on the VPS. It can block `git pull`.

## Something is wrong

| Check | Run on the VPS |
|---|---|
| Is it running? | `sudo docker compose ps` |
| Messages from the container | `sudo docker compose logs --tail 50` |
| Go back to the last commit | `git revert HEAD` on the PC, then push and update |
