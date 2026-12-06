#!/usr/bin/env bash
# One-shot Study Line server setup. Run on the VPS:
#   curl -fsSL https://raw.githubusercontent.com/Paul-Coman/study-line/main/setup.sh | bash -s -- study.example.com
# Optional: ANTHROPIC_API_KEY=sk-ant-... before `bash` to enable the AI buddy.
set -euo pipefail

# Everything is inside main() so bash reads the whole script before running it (safe with curl | bash).
main() {

  DOMAIN="${1:-}"
  DIR="${STUDY_LINE_DIR:-$HOME/study-line}"
  REPO="https://github.com/Paul-Coman/study-line.git"
say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
die() { printf '\n\033[31mError:\033[0m %s\n' "$*" >&2; exit 1; }

  [ -n "$DOMAIN" ] || die "Pass your domain, e.g.: bash -s -- study.motogna.tech"
  SUDO=""; [ "$(id -u)" -eq 0 ] || SUDO="sudo"

  say "1/6 Checking that $DOMAIN points to this server"
  MYIP="$(curl -fsS4 https://api.ipify.org || true)"
  DNSIP="$(getent ahostsv4 "$DOMAIN" 2>/dev/null | awk 'NR==1{print $1}' || true)"
  if [ -z "$DNSIP" ]; then die "$DOMAIN doesn't resolve yet. Add an A record pointing to ${MYIP:-the IP of this server}, wait a few minutes, then run this again."; fi
  if [ -n "$MYIP" ] && [ "$DNSIP" != "$MYIP" ]; then die "$DOMAIN points to $DNSIP, but this server is $MYIP. Fix the A record, then run again."; fi
  echo "OK: $DOMAIN -> $DNSIP"

  say "2/6 Checking ports 80 and 443"
  BUSY="$($SUDO ss -ltnpH 2>/dev/null | awk '$4 ~ /:(80|443)$/' || true)"
  if [ -n "$BUSY" ] && ! echo "$BUSY" | grep -q 'docker-proxy'; then
    echo "$BUSY"
    die "Something else already uses port 80/443 (shown above). Set HTTP_PORT and HTTPS_PORT in .env to free ports and route your existing proxy to them (see README)."
  fi
  echo "OK"

  say "3/6 Installing Docker (if missing)"
  if ! command -v docker >/dev/null 2>&1; then curl -fsSL https://get.docker.com | $SUDO sh; fi
  $SUDO docker compose version >/dev/null 2>&1 || die "Docker compose plugin is missing. Install docker-compose-plugin and run again."
  echo "OK: $($SUDO docker --version)"

  say "4/6 Getting the code into $DIR"
  if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only; else
    command -v git >/dev/null 2>&1 || { $SUDO apt-get update -qq && $SUDO apt-get install -y -qq git; }
    git clone -q "$REPO" "$DIR"
  fi
  cd "$DIR"

  say "5/6 Writing .env"
  if [ -f .env ] && grep -q '^APP_TOKEN=.\{16,\}' .env; then
    echo "Keeping the existing .env (and its APP_TOKEN)."
    sed -i "s#^DOMAIN=.*#DOMAIN=$DOMAIN#" .env
    [ -n "${ANTHROPIC_API_KEY:-}" ] && sed -i "s#^ANTHROPIC_API_KEY=.*#ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY#" .env
  else
    TOKEN="$(openssl rand -hex 24)"
    cp .env.example .env
    sed -i "s#^DOMAIN=.*#DOMAIN=$DOMAIN#; s#^APP_TOKEN=.*#APP_TOKEN=$TOKEN#; s#^ANTHROPIC_API_KEY=.*#ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY:-}#" .env
  fi
  chmod 600 .env
  mkdir -p data && $SUDO chown 1000:1000 data

  say "6/6 Building and starting (first time: a few minutes)"
  $SUDO docker compose up -d --build

  printf 'Waiting for HTTPS'
  for _ in $(seq 1 40); do
    if curl -fsS "https://$DOMAIN/api/health" >/dev/null 2>&1; then OK=1; break; fi
    printf '.'; sleep 5
  done; echo

  TOKEN="$(grep '^APP_TOKEN=' .env | cut -d= -f2-)"
  if [ "${OK:-}" = 1 ]; then say "Done. Enter these in the app (Connect your server):"; else
    say "Started, but https://$DOMAIN isn't answering yet (certificates can take a minute; check the firewall allows 80/443)."
    echo "Logs: cd $DIR && $SUDO docker compose logs --tail=50"
    say "When it answers, enter these in the app:"; fi
  echo "  Server URL:   https://$DOMAIN"
  echo "  Access token: $TOKEN"
  grep -q '^ANTHROPIC_API_KEY=.\+' .env || echo "  (AI buddy is off: no ANTHROPIC_API_KEY. Running code and sync work.)"
}
main "$@"
