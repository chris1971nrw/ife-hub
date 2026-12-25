#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js wurde nicht gefunden. Bitte von https://nodejs.org installieren."
  exit 1
fi
(sleep 1; (command -v xdg-open >/dev/null 2>&1 && xdg-open http://localhost:8080 >/dev/null 2>&1) || (command -v open >/dev/null 2>&1 && open http://localhost:8080 >/dev/null 2>&1)) &
exec node server.js
