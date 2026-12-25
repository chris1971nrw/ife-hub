#!/bin/sh
# Erstellt update.zip aus app/index.html + app/assets (benötigt nur node oder bun, kein zip).
# Optional: ./tools/make-update.sh --include-server   (inkl. server.js, Server-Neustart)
# Optional: ./tools/make-update.sh --out /pfad/update.zip
set -e
cd "$(dirname "$0")/.."
if command -v node >/dev/null 2>&1; then
  JS=node
elif command -v bun >/dev/null 2>&1; then
  JS=bun
else
  echo "Node.js (oder Bun) wurde nicht gefunden. Bitte von https://nodejs.org installieren."
  exit 1
fi
exec "$JS" tools/make-update.js "$@"
