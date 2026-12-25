#!/usr/bin/env bash
# Connects the domain to the container and turns on HTTPS.
# Run once on the VPS, after the container is running:
#   sudo bash deploy/setup-domain.sh
# It is safe to run again.
set -euo pipefail

DOMAIN=shaadi.giantwavetech.com

repo=$(cd "$(dirname "$0")/.." && pwd)
available=/etc/nginx/sites-available/$DOMAIN
enabled=/etc/nginx/sites-enabled/$DOMAIN

stop() {
    echo "STOPPED: $*" >&2
    exit 1
}

[ "$(id -u)" = 0 ] || stop "use sudo: sudo bash deploy/setup-domain.sh"
for tool in docker curl nginx certbot; do
    command -v "$tool" >/dev/null || stop "$tool is not installed"
done
[ -d /etc/nginx/sites-available ] && [ -d /etc/nginx/sites-enabled ] ||
    stop "nginx has no sites-available and sites-enabled folders"

# Ask Docker for the address, so a different SITE_PORT also works.
address=$(docker compose --project-directory "$repo" port site 80 2>/dev/null) && [ -n "$address" ] ||
    stop "the container is not running. Start it first: sudo docker compose up -d --build"
code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "http://$address/" || true)
[ "$code" = 200 ] || stop "the container does not answer on $address (got $code)"
echo "1/3 Container is running on $address"

# Never replace a file that is already there: certbot has added the HTTPS part to it.
if [ -e "$available" ]; then
    sed -i "s#proxy_pass http://127\.0\.0\.1:[0-9]*;#proxy_pass http://$address;#" "$available"
else
    sed "s#proxy_pass http://127\.0\.0\.1:[0-9]*;#proxy_pass http://$address;#" "$repo/deploy/vps-nginx.conf" >"$available"
fi
new_link=no
if [ ! -e "$enabled" ]; then
    ln -sf "$available" "$enabled"
    new_link=yes
fi
if ! nginx -t; then
    [ "$new_link" = no ] || rm -f "$enabled"
    stop "nginx found a mistake (see above). It was not reloaded, so your other sites keep running."
fi
systemctl reload nginx
echo "2/3 nginx forwards $DOMAIN to the container"

certbot --nginx -d "$DOMAIN" --redirect --keep-until-expiring ||
    stop "certbot could not turn on HTTPS (see above). Fix that and run this script again."
echo "3/3 HTTPS is on"

code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "https://$DOMAIN/" || true)
[ "$code" = 200 ] || stop "https://$DOMAIN does not answer yet (got $code). Wait a minute and open it in a browser."
echo "Done: https://$DOMAIN"
