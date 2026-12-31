#!/bin/sh
# alwaysdata Node.js site: run sh deploy/alwaysdata.sh from the
# repository after npm install --omit=dev. Keep state outside the checkout.
set -eu
umask 077
cd "$(dirname "$0")/.."
export NODE_ENV=production
export HOST="${IP:-${HOST:?Missing site IP or HOST}}"
: "${PORT:?Missing site PORT}"
export PUBLIC_ORIGIN="${PUBLIC_ORIGIN:-https://duongd.alwaysdata.net}"
export DATA_DIR="${DATA_DIR:-$HOME/.profile-fullstack}"
mkdir -p "$DATA_DIR"
# Retrieve the initial admin password privately from $DATA_DIR/admin-password.
secret_file() {
  if [ ! -e "$1" ]; then
    (set -C; node -p "require('node:crypto').randomBytes(36).toString('hex')" > "$1")
  fi
  cat "$1"
}
SESSION_SECRET="${SESSION_SECRET:-$(secret_file "$DATA_DIR/session-secret")}"
ADMIN_PASSWORD="${ADMIN_PASSWORD:-$(secret_file "$DATA_DIR/admin-password")}"
export SESSION_SECRET ADMIN_PASSWORD
exec node server.js
