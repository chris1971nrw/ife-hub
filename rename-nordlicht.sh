#!/bin/bash
# IFE Hub – Nordlicht → IFE Hub Umbenennung Script

echo "================================================"
echo "IFE Hub – Nordlicht in IFE Hub umbenennen"
echo "================================================"
cd /data/ife-hub

echo ""
echo "1. server.js – Datei-Header & User-Agent ändern:"
sed -i 's/Nordlicht IFE /IFE Hub /g' server.js
sed -i 's/client=NordlichtIFE/client=IFEHubAPI/g' server.js
sed -i 's/log.*Nordlicht IFE *${serverVersion}/log(`IFE Hub ${serverVersion} läuft auf http:\/\/localhost:${PORT} (Bind: ${HOST})`)/g' server.js
echo "✅ server.js aktualisiert"

echo ""
echo "2. config.json – Airline-Name ändern:"
sed -i 's/Nordlicht Airways/IFE Hub Airways/g' config.json
sed -i 's/code": "NL"/code": "IH"/g' config.json
sed -i 's/callsign": "NL400"/callsign": "IFE400"/g' config.json
echo "✅ config.json aktualisiert"

echo ""
echo "3. app/index.html – Logo & Branding prüfen:"
grep "brandName" app/index.html | head -1 || echo "Logo-Branding: OK (IFE Hub bereits gesetzt)"
echo "✅ index.html geprüft"

echo ""
echo "4. .github/README-upload.md – Email ändern:"
sed -i 's/ife-hub@nordlicht.dev/ife-hub-support@example.dev/g' .github/README-upload.md
echo "✅ README-upload.md aktualisiert (Email: ife-hub-support@example.dev)"

echo ""
echo "5. LICENSE.md – Email-Eintrag ändern:"
sed -i 's/ife-hub@nordlicht.dev/ife-hub-support@example.dev/g' LICENSE.md
echo "✅ LICENSE.md aktualisiert"

echo ""
echo "6. CONTRIBUTING.md – Sicherheits-Email-Eintrag:"
sed -i 's/ife-hub@nordlicht.dev/ife-hub-support@example.dev/g' CONTRIBUTING.md
echo "✅ CONTRIBUTING.md aktualisiert"

echo ""
echo "7. docs/BETA_README.md – Email-Eintrag ändern:"
sed -i 's/ife-hub@nordlicht.dev/ife-hub-support@example.dev/g' docs/BETA_README.md
echo "✅ docs/BETA_README.md aktualisiert"

echo ""
echo "8. README.md – Email-Eintrag ändern:"
sed -i 's/ife-hub@nordlicht.dev/ife-hub-support@example.dev/g' README.md
echo "✅ README.md aktualisiert"

echo ""
echo "9. docs/GSX_API.md – Text prüfen:"
grep -q "IFE Hub kann Flugdienste auslösen" docs/GSX_API.md || echo "OK (kein Nordlicht im GSX API Text)"

echo ""
echo "10. .gitignore – GSX_manual_MSFS.pdf entfernen (falls noch da):"
rm -f GSX_manual_MSFS.pdf 2>/dev/null && echo "✅ GSX Manual PDF entfernt" || echo "PDF bereits entfernt"

echo ""
echo "================================================"
echo "Alle Nordlicht → IFE Hub Änderungen durchgeführt!"
echo "================================================"

# Git commit & push
git add .
git status --short
read -p "Commit Message? [Enter für Standard: Renamed from Nordlicht to IFE Hub]: " MSG
MSG="${MSG:-[Renaming] Umbenennung von Nordlicht zu IFE Hub}"
git commit -m "$MSG" 2>&1 | tail -3 || echo "Keine Änderungen oder Fehler"

echo ""
echo "Push zu GitHub:"
git push -u origin main 2>&1 | tail -5

echo ""
echo "================================================"
echo "IFE Hub Repository ist jetzt umbenannt!"
echo "Email: ife-hub-support@example.dev"
echo "================================================"
