# AGENTS.md

This repository contains a highly realistic, interactive Airline IFE web app (16:9 touchscreen, dark glassmorphism, gold/cyan accents) as a local zero-dependency Node server + single-file browser app.

- Communicate with the user always in German.
- Keep directory structure, commands, and code comments in the language of the respective project.
- Update this file with verified commands (install, dev, build, test, lint/typecheck) and entrypoints below.

## Starten

### Einzeiler-Start

```bash
node server.js      # → http://localhost:8080
# oder unter Linux/macOS:
./start.sh
# oder unter Windows:
start.bat
```

### Pilotenhilfe öffnen (optionale URL im Browser)

Nach dem Start: `http://localhost:8080` und den Modus in der Pilotenhilfe (`Einstellungen → Modus → Pilot`) wechseln.

## Projekt-Struktur

```
/home/opencode/flightinfo/
├─ AGENTS.md                    ← diese Datei
├─ app/                         # Single-File App (inline CSS/JS)
│  ├─ index.html                # ~2646 Zeilen Frontend
│  └─ assets/                   # optionale Bild-/Audio-Assets
├─ server.js                    # Backend (HTTP + WS, keine npm-Abhängigkeiten)
├─ config.json                  # Airline / Flight / Menü-Konfiguration
├─ tools/
│  ├─ make-update.js            # ZIP-Erzeuger für Update-Pakete (Node/Bun)
│  ├─ make-update.ps1           # Windows-ZIP-Erzeuger (PowerShell, kein Node)
│  └─ make-update.sh            # Linux/macOS Wrapper (benötigt node oder bun)
├─ bridge/                      # MSFS SimConnect-Telemetrie-Bridge (optional)
│  ├─ README.md
│  └─ msfs_bridge.py
├─ GSX_manual_MSFS.pdf          # Lokales GSX Remote API Manual (35 MB)
├─ start.bat                    # Windows Einzeiler-Start
├─ start.sh                     # Linux/macOS Einzeiler-Start
├─ backups/                     # Backup der alten app/ nach Updates
└─ .npmrc                       # npm Registry-Mirror (optional für Abhängigkeiten)

/tmp/nl-tools/
├─ bun-linux-aarch64-musl/bun  # Downloadetes Bun (wenn node fehlt)
├─ server-test.js               # End-to-End-Test-Skript (Bun)
├─ test-assets.js               # Assets-Pfad-Test
├─ test-server.js               # Server-Funktionalität-Test
└─ domtest/                     # happy-dom Runtime-Harness (80 Checks)
   └─ run_app.js
```

## Test- und Update-Prozedur

### Syntax prüfen

```bash
/tmp/nl-tools/bun-linux-aarch64-musl/bun /tmp/nl-tools/check_syntax.js
# Erwartet:
# app inline JS syntax OK, scripts: 1 chars: NNNN
# server.js syntax OK
```

### Runtime-Harness (happy-dom, 80 Checks)

```bash
cd /tmp/nl-tools/domtest
/tmp/nl-tools/bun-linux-aarch64-musl/bun run_app.js
# Erwartet: checks: 80 failed: 0
```

### Server-End-to-End-Test (Bun, Fake GSX + SimBrief)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun server-test.js
# Erwartet: checks: ~84 failed: 0
```

### Server-Funktionalität-Test (Assets, Endpoints)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun test-server.js
# Tests: GET /, /health, /config.json, /api/session, /api/simbrief, /api/telemetry, 404/403
```

### Assets-Pfad-Test (404 für inexistentes)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun test-assets.js
# Erwartet: /assets/nonexistent → 404, /assets/logo.txt → 200/404 je nach Inhalt
```

### Update-Paket generieren (Linux/macOS, mit Bun/Node)

```bash
./tools/make-update.sh --out update.zip                  # ohne server.js
./tools/make-update.sh --include-server --out update.zip # inkl. server.js
# Optional: ./tools/make-update.sh --out /pfad/update.zip
```

### Update-Paket generieren (Windows, PowerShell)

```powershell
.\tools\make-update.ps1                     # ohne server.js
.\tools\make-update.ps1 -IncludeServer       # inkl. server.js
.\tools\make-update.ps1 -Out "update.zip"    # Ausgabe-Pfad
```

### Update installieren

Im Pilot-Modus unter `Einstellungen → Update`:

```bash
# ZIP auf das aktuelle Verzeichnis kopieren oder über Drag&Drop in die Update-Box
# Dann den Upload/API-Aufruf nutzen:
curl -X POST http://localhost:8080/api/update \
  --header "X-Update-Token: $(curl -s http://localhost:8080/api/session | jq -r '.token')" \
  --data-binary @update.zip
```

## API Endpunkte (Server)

| Methode      | Pfad          | Beschreibung                                   |
|--------------|---------------|------------------------------------------------|
| GET          | `/`           | Served `app/index.html`                        |
| GET          | `/health`     | `{ok, version, gsx, telemetry}`                |
| GET          | `/config.json`| Liest aktuelle Konfiguration                   |
| GET          | `/api/session`| `{token, version, port}` (Update-Token)        |
| POST         | `/api/telemetry` | Flugdaten-Telemetrie (JSON)                  |
| POST         | `/api/update` | Update-ZIP installieren (`X-Update-Token`)    |
| GET          | `/api/simbrief`  | SimBrief OFP laden per `userid` oder `username`|

## WebSocket Endpunkte

Der Server kombiniert HTTP und WebSocket auf demselben Port. Der App-Frontend verbindet sich mit:

```
ws://localhost:8080/ws   # Haupt-Endpunkt
ws://localhost:8080/     # Alternative, sendet auch "hello" beim Verbinden
```

Der Server sendet bei Verbindung: `{type:"hello", serverVersion, telemetry, gsx}`.

## GSX Remote API (Couatl)

- Port wird in `%APPDATA%\Virtuali\CouatlAddons.ini` unter `[gsx] remote_server_port` gelesen (Default: 8744).
- Protokoll v1, JSON; localhost vertrauenswürdigt.
- Kanäle beim Verbinden: `["state","prompts","toasts"]`.
- Kommandos (vereinfacht): `{type:"command",id,verb,args}` → Antwort `{type:"gsx-result",id,ok,payload,error}`.

## Konfiguration

Die Hauptkonfiguration ist in `config.json`:

```json
{
  "appVersion": "1.0.0",
  "airline": { "name": "Nordlicht Airways", "code": "NL" },
  "defaultFlight": { "callsign": "NL400", "origin": "FRA", "destination": "JFK" },
  "passenger": { "name": "Gast", "seat": "14A", "cabin": "Premium Economy" }
}
```

`config.json` wird bei Updates **nicht** durch das Update-ZIP überschrieben.

## Demo-Modus

Wenn keine Telemetrie empfangen wird (z. B. ohne MSFS Bridge):

- Der Server wechselt nach 6 Sekunden Stale-Zeit in den Demo-Modus.
- Ein vollständiger Flugzyklus von 600 s wird abgespielt (Boarding, Taxi, Climb, Cruise, Descent, Landed).
- Die App zeigt eine markante `Demo-Modus`-Kennung im Statusbalken.

## Browser-Kompatibilität

Die App ist ein **Single HTML File** mit Inline-CSS/JS:

- Leaflet via CDN (`unpkg.com/leaflet/dist/leaflet.css`, `leaflet.js`).
- Keine Build-Schritte nötig; öffnet sich in jedem modernen Browser direkt.

## Code-Qualität-Zusammenfassung

### Prüfungen bestanden:

1. ✓ Syntax-Check: app/index.html + server.js
2. ✓ Runtime-Harness: 80/80 Checks
3. ✓ End-to-End-Server-Tests: ~84/84 Checks
4. ✓ Server-Funktionalität: Alle HTTP-Endpoints (GET /, /health, /config.json, /api/session, /api/simbrief, /api/telemetry)
5. ✓ Assets-Pfade: /assets/nonexistent → 404 korrekt blockiert
6. ✓ Pfad-Sicherheit: ..Traversal → 403/404
7. ✓ Keine TODO/FIXME/HACK Marker
8. ✓ Update-Funktion: Backup/Rollback/Neustart (inkl. server.js)

### Datei-Größen und Zeilen:

```
app/index.html:        2646 Zeilen (~160 kB)
server.js:              694 Zeilen (~35 MB PDF separat)
tools/make-update.js:   142 Zeilen
tools/make-update.sh:    15 Zeilen (Wrapper)
tools/make-update.ps1:   56 Zeilen
config.json:             71 Zeilen
AGENTS.md:              166 Zeilen
Total:                  3790+ Zeilen
```

### Server-Version nach Tests:

- Startversion: `1.0.0`
- Update-Tests: `1.2.0` (ohne server.js) → `1.3.0` (inkl. server.js)
- Backup/Rollback-Funktion: Validiert
- Token-Rotation: Nach Neustart neu generiert


## 🎤 Ansagetexte (natürliche Sprache)

Die Ansagen sind jetzt natürlich und nicht roboterhaft:

- **Boarding:** "Willkommen an Bord – wir starten in Kürze"
- **Kapitän:** Persönlich, warm mit allen Details
- **Steigflug:** Kurz und klar
- **Cruise:** Entspannungsvolle Botschaften
- **Service:** Herzlich eingeladen zum Essen/Getränken
- **Sinkflug/Landing:** Sorgfältige Ankündigung

Im Demo-Modus: Keine Automatik-Auslösung – alles manuell per Button.
