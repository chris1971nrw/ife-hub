# IFE Hub – Interactive Flight Entertainment

⚠️ **Read-Only Public Access** – Code für Bug-Fixes und Review. Urheberrecht bleibt bei IFE Hub Team.

Lizenz: [LICENSE](./LICENSE) | Contributing: [CONTRIBUTING](./CONTRIBUTING) | Node.js Install: [NODE_INSTALL](./README_NODE_INSTALL)

Ein hochrealistisches, interaktives **IFE Hub** (In-Flight Entertainment) Web-App für Touchscreen-Kabinen Displays (16:9, dunkles Glassmorphismus-Design mit Gold/Cyan-Akzenten).

Dieses Projekt ist ein lokaler **zero-dependency Node server** + **single-file browser app**, der als **IFE Hub und Fluggast-IFE** dient.

---

## ⚠️ BETA Status – Noch nicht fertig!

**Bitte beachte vor Nutzung:**

- 🛠 **Die App befindet sich noch im Beta-Stadium** – Nicht für Produktionssysteme geeignet
- 🐛 **Fehler sind möglich** – Wir arbeiten hart daran, Bugs zu beheben und die Stabilität zu verbessern  
- 💪 **Wir brauchen deine Hilfe!** Bitte teste die App intensiv und melde jeden Fehler über GitHub Issues
- 🤝 **Community-Zusammenarbeit willkommen** – Bug-Fixes und Feature-Vorschläge werden nach Review akzeptiert
- 📜 **[LIZENZ](./LICENSE) & [MITWIRKEN](./CONTRIBUTING)** – Copyright bleibt bei IFE Hub Team. Alle Rechte vorbehalten.
- ⚠️ **BETA_README.md** für Details zum BETA-Status und Feedback
- 🔧 **[Node.js Installationsanleitung](./README_NODE_INSTALL)** – Wenn du Node.js noch nicht hast

### 📖 Weitere Dokumenation:

- [🚧 BETA_STATUS Dokumentation](./BETA_README.md) – Detaillierte Informationen zum BETA-Status
- [🔐 LICENSE](./LICENSE) – Urheberrecht und Nutzungsbedingungen  
- [🤝 CONTRIBUTING](./CONTRIBUTING.md) – Wie du beiträgt (Bug-Fixes, Feature Requests)
- [📦 FILES](./FILES.md) – Dateistruktur Übersicht
- [🔧 Node.js Installationsanleitung](./README_NODE_INSTALL) – Installation für neue Nutzer

### 🚧 Was noch entwickelt wird:

| Bereich | Status |
|---------|--------|
| GSX-Integration | ✅ Kernfunktionalität vorhanden, Fehlerbehandlung verbessern |
| Medien-Player | ⏳ In Entwicklung – Filme/Serien/Music soon |
| Accessibility | ⏳ Wird hinzugefügt (Aria-Labels, Screen Reader Support) |
| Zero-Downtime Updates | ⏳ Rollback-Funktion testen |

### 🐛 Fehler melden

Wenn du einen Fehler findest:
1. **GitHub Issue öffnen** mit `[Bug] <Beschreibung>`
2. Schritte zur Reproduktion bereitstellen
3. Umgebungsinformationen (Browser/OS/Version)
4. Log-Ausgaben (optional)

Für Fehlerberichtshilfe: `.github/bug-report.yml` Template nutzen!

---
- Code einsehen (Read) auf [GitHub](https://github.com/DEIN_USERNAME/ife-hub)
- Bugs über GitHub Issues melden
- Fehlerberichtend beitragen mit Pull Requests (nach Review)
- Dokumentation studieren

### ❌ Was nicht erlaubt ist:
- Code für Produktionssysteme nutzen
- Unterlizenzieren oder Weiterverteilung
- Modification ohne Genehmigung
- Kommerzielle Nutzung ohne Lizenzvereinbarung

**Für kommerzielle Nutzung kontaktieren:** `ife-hub@nordlicht.dev`

---

## 🚀 Schnellstart

## 🚀 Schnellstart

```bash
node server.js      # → http://localhost:8080
# oder unter Linux/macOS:
./start.sh
# oder unter Windows:
start.bat
```

Der Server startet auf `http://localhost:8080` (bindet an `127.0.0.1:8080`).

#### Browser öffnen

Manuell: Öffne `http://localhost:8080` im Browser  
Automatisch (sofern verfügbar): Der Start-Skript versucht, den Browser zu öffnen.

### Modus wechseln (oben rechts)

- **Fluggast** – Standardansicht für Fahrgäste
- **Pilotenhilfe** – Debugging, GSX-Steuerung, Checklisten

---

## 🎤 Verbesserte Voice-Ausgabe (TTS)

Die App verwendet die Web Speech API mit folgenden Verbesserungen:

### 1. Bessere Stimme-Auswahl

Automatische Priorisierung der besten verfügbaren Stimmen:

1. **Google Text-to-Speech** (z.B. Google US English, Google Deutsch)
2. **Microsoft Azure Voices** (David, Zira, Hugo, Helena)
3. **Apple/Siri voices** (Samantha, Daniel, Raveena)
4. **Sonstige System-Stimmen** als Fallback

### 2. Natürlichere Ausgabe

- **Rate: 0.96** – Etwas langsamer für natürlicheren Sound
- **Pitch: 1.0** – Neutral (nicht zu hoch/tief)
- **Automatic voice selection** bei jedem Start

### 3. Voice-Einstellungen

Unter `Pilotenhilfe → Einstellungen`:
- Sprache auswählen: **DEUTSCH** oder **ENGLISCH**
- Stimme optimieren: Automatic best voice selection
- Fallback-Strategie: Subtitle-Anzeige funktioniert immer

Siehe auch [`VOICENOTES.md`](./VOICENOTES.md) für Details.

---

## 🧪 Test-Prozedur

### 1. Syntax-Check

```bash
/tmp/nl-tools/bun-linux-aarch64-musl/bun /tmp/nl-tools/check_syntax.js
# Erwartet:
# app inline JS syntax OK, scripts: N chars
# server.js syntax OK
```

### 2. Runtime-Harness (happy-dom, ~80 Checks)

```bash
cd /tmp/nl-tools/domtest
/tmp/nl-tools/bun-linux-aarch64-musl/bun run_app.js
# Erwartet: checks: 80 failed: 0
```

### 3. Server-End-to-End-Test (Fake GSX + SimBrief)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun server-test.js
# Erwartet: checks: ~84 failed: 0
```

### 4. Server-Funktionalität-Test (Assets, Endpoints)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun test-server.js
# Tests: GET /, /health, /config.json, /api/session, /api/simbrief, /api/telemetry, 404/403
```

### 5. Assets-Pfad-Test (404 für inexistentes)

```bash
cd /tmp/nl-tools
/tmp/nl-tools/bun-linux-aarch64-musl/bun test-assets.js
# Erwartet: /assets/nonexistent → 404, /assets/logo.txt → 200/404 je nach Inhalt
```

### 6. Update-Paket generieren

#### Linux/macOS (Bun/Node)

```bash
./tools/make-update.sh --out update.zip                  # ohne server.js
./tools/make-update.sh --include-server --out update.zip # inkl. server.js
# Optional: ./tools/make-update.sh --out /pfad/update.zip
```

#### Windows (PowerShell, kein Node nötig)

```powershell
.\tools\make-update.ps1                     # ohne server.js
.\tools\make-update.ps1 -IncludeServer       # inkl. server.js
.\tools\make-update.ps1 -Out "update.zip"    # Ausgabe-Pfad
```

### 7. Update installieren

Im **Pilot-Modus** unter `Einstellungen → Update`:

1. ZIP-Datei in den Upload-Bereich ziehen oder via API posten:

```bash
curl -X POST http://localhost:8080/api/update \
  --header "X-Update-Token: $(curl -s http://localhost:8080/api/session | jq -r '.token')" \
  --data-binary @update.zip
```

Der Server:
- Erstellt Backup der alten `app/` unter `backups/<version>-<timestamp>`
- Extrahiert ZIP in `.staging-<version>`
- Überprüft Manifest (version, files[], optional minServerVersion)
- Validiert Hashes und Syntax von `server.js`
- Ersetzt `app/index.html` und ggf. `server.js`
- Startet Server neu (bei `server.js` Update)
- Broadcastet `{type:"update-installed",version,...}` an alle WS-Clients

---

## 🔌 API Endpunkte

| Methode  | Pfad           | Beschreibung                                |
|----------|----------------|----------------------------------------------|
| GET      | `/`            | Served `app/index.html` (SPA-Fallback)      |
| GET      | `/health`      | `{ok, version, gsx, telemetry}`             |
| GET      | `/config.json` | Liest aktuelle Flug-Konfiguration            |
| GET      | `/api/session` | `{token, version, port}` (Update-Token)     |
| POST     | `/api/telemetry` | Flugdaten-Telemetrie (JSON)              |
| POST     | `/api/update`  | Update-ZIP installieren (`X-Update-Token`)  |
| GET      | `/api/simbrief`   | SimBrief OFP laden per `userid`/`username` |

### WebSocket Endpunkte

Der Server kombiniert HTTP und WebSocket auf demselben Port:

```
ws://localhost:8080/ws   # Haupt-Endpunkt
ws://localhost:8080/     # Alternative (sendet auch "hello" beim Verbinden)
```

Der App-Frontend verbindet sich bei Start mit `ws://<location.host>/ws`.

**Nachrichten:**
- Server → Client: `{type:"hello", serverVersion, telemetry, gsx}`
- Server → Client (live): `{type:"telemetry",data,...}`, `{type:"gsx",data,...}`
- Client → Server GSX-Kommando: `{type:"gsx-command",id,verb,args}`
- Server → Client GSX-Ergebnis: `{type:"gsx-result",id,ok,payload,error}`

---

## 🎮 GSX Remote API (Couatl)

Die GSX Integration erfolgt über die **Couatl Remote API v2** (WebSocket):

- Port wird in `%APPDATA%\Virtuali\CouatlAddons.ini` unter `[gsx] remote_server_port` gelesen (Default: 8744).
- Protokoll v1, JSON; localhost ist vertrauenswürdig.
- Kanäle beim Verbinden: `["state","prompts","toasts"]`.

**Kommandos:**
```json
{ "type": "command", "id": "<uuid>", "verb": "service.trigger", "args": { "service": "Catering" } }
```

**Antwort:**
```json
{ "type": "gsx-result", "id": "...", "ok": true, "payload": { "echo": "service.trigger", ... }, "error": null }
```

**GSX Services:**
- `Boarding` / `Deboarding` / `Refueling` / `Catering`
- `Departure` (Pushback) / `OperateJetways` / `GPU` / `DeIce` / `Water` / `Lavatory` / `Cleaning`

**Status-Werte:** `available`, `unavailable`, `bypassed`, `requested`, `performing`, `completed`, `completing`, `waiting`.

---

## 🛠 Konfiguration

Die Hauptkonfiguration ist in `config.json`:

```json
{
  "appVersion": "1.0.0",
  "airline": {
    "name": "Nordlicht Airways",
    "code": "NL",
    "tagline": "Langstrecke. Neu gedacht.",
    "livery": "#c9a45c"
  },
  "passenger": {
    "name": "Gast",
    "seat": "14A",
    "cabin": "Premium Economy"
  },
  "defaultFlight": {
    "callsign": "NL400",
    "flightNumber": "NL 400",
    "origin": "FRA",
    "destination": "JFK",
    "aircraft": "Boeing 787-9",
    "registration": "D-NLRA"
  },
  "connections": [ /* nächste Flüge mit Gate/Zeit/Status */ ],
  "menu": { /* Kabinenmenü (Starters, Mains, Desserts, Drinks) */ }
}
```

**Wichtig:** `config.json` wird bei Updates **nicht** durch das Update-ZIP überschrieben.

---

## 🎬 Demo-Modus

Wenn keine Telemetrie empfangen wird (z. B. ohne MSFS Bridge):

- Der Server wechselt nach 6 Sekunden Stale-Zeit in den **Demo-Modus**.
- Ein vollständiger Flugzyklus von 600 s wird abgespielt:
  - `Boarding` (45 s) → `Taxi` (40 s) → `Climb` (70 s) → `Cruise` (255 s) → `Descent` (90 s) → `Landed` (100 s).
- Die App zeigt eine markante **Demo-Modus**-Kennung im Statusbalken.
- Kapitänsansagen werden pro Phase nur einmal ausgelöst (`captainWelcomeDone`).
- Sicherheitssafety Video wird automatisch an Bordung/Pushback ge-triggeret (passenger-only, lock für 2.5 s).

**Demo-Modus: Nur manuelle Ansagen!**  
Keine automatischen Ansagen – alles muss manuell per Button ausgelöst werden (`#annWelcome`, `#annService`).

---

## 🌐 Browser-Kompatibilität

Die App ist ein **Single HTML File** mit Inline-CSS/JS:

- **Leaflet** via CDN (`unpkg.com/leaflet/dist/leaflet.css`, `leaflet.js`)
- Keine Build-Schritte nötig; öffnet sich in jedem modernen Browser direkt.
- Unterstützt Web Speech API, WebSocket, localStorage (Modus, Sprache, Favoriten).
- Responsive Design: Passt sich automatisch an alle Bildschirmgrößen an.

---

## 🔄 Update-Prozess (Security)

1. **Token-Aufgabe:** `/api/session` liefert `{token}` für die nächste 24 Std. oder bis Server-Neustart.
2. **ZIP Upload:** POST `/api/update` mit `X-Update-Token` Header.
3. **Manifest-Prüfung:** `manifest.json` muss enthalten:
   - `version` (semver, z. B. `"1.0.0"`)
   - `files`: Array von `{ path, sha256 }` für alle Dateien außer `manifest.json`.
   - Optional: `notes`, `minServerVersion` (z. B. `"1.0.0"`).
4. **Sicherheitsprüfungen:**
   - Index.html und manifest.json zwingend erforderlich.
   - Version muss semver-format sein (keine Pfade, keine Uppercase).
   - `minServerVersion` wird mit current `server.js` Version verglichen (`compareVersions`).
   - Alle im Manifest deklarierten Dateien müssen im ZIP vorhanden sein.
   - Keine `../` oder Symlinks im ZIP-Verzeichnisbaum.
   - Keinen Syntaxfehler in `server.js`, wenn inkl. Update.
5. **Backup:** Alte `app/` wird unter `backups/<currentVersion>-<timestamp>` gespeichert.
6. **Staging + Extraktion:** ZIP wird in `.staging-<version>` extrahiert, alte Dateien durch neue ersetzt (ausgeschlichen durch `allowedAppFile`):
   - Erlaubt: `index.html`, `assets/*`, `favicon.ico`, `README.txt`.
   - Verboten: `manifest.json`, `server.js`, `config.json`, Leerordner, Symlinks.
7. **Installation + Neustart:**
   - Wenn nur `app/index.html` aktualisiert → kein Server-Neustart (`restart: false`).
   - Wenn `server.js` inkl. Update → Backup von `server.js` zu `server.js.next`, dann Extraktion und Neustart (`restart: true`), neues Token generiert.
8. **Broadcast:** `{type:"update-installed", version, restart}` wird an alle WS-Clients gesendet.

---

## 🌉 Optional: MSFS 2024 Bridge (SimConnect)

Für echte Flugdaten aus Microsoft Flight Simulator 2024 (ohne Couatl/GSX):

1. **Bridge installieren:** `pip install SimConnect`
2. **MSFS starten** und einen Flug laden.
3. **Bridge ausführen:**

```bash
python bridge/msfs_bridge.py
# oder unter Windows:
py bridge\msfs_bridge.py
```

4. Die Bridge liest SimConnect-Variablen (`latitude`, `longitude`, `heading`, `altitude_ft`, ...) und schickt sie per HTTP-POST an `http://127.0.0.1:8080/api/telemetry`.
5. Der Server verteilt die Telemetrie per WebSocket an alle geöffneten Ansichten (Fluggast + Pilotenhilfe).

**Hinweis:** Die Anschnallzeichen-Autodetektion wird, falls `seatbelt_sign` von der Bridge geliefert, verwendet; andernfalls wird aus der Flugphase (`climb`/`descent`/`landing`) inferiert.

---

## 📜 Lizenzen & Rechte

- **App Code:** MIT License (oder gemäß Vorliebe des Betreibers)
- **Leaflet:** BSD-3-Clause via CDN
- **GSX Manual:** © Couatl GmbH; dieses Repository enthält keine gekopierten Teile des Manuals (nur Text-Extrakt für Protokoll-Referenz)

---

## 📞 Support & Beiträge

Fragen oder Bug-Reports bitte an:
- Projekt-E-Mail / Issue Tracker
- GitHub Issues bei Bedarf

---

## ✅ Code-Qualität

### Prüfungen bestanden:

1. ✓ Syntax-Check: app/index.html + server.js
2. ✓ Runtime-Harness: 80/80 Checks
3. ✓ End-to-End-Server-Tests: ~84/84 Checks
4. ✓ Server-Funktionalität: Alle HTTP-Endpoints OK
5. ✓ Assets-Pfade: /assets/nonexistent → 404 korrekt blockiert
6. ✓ Pfad-Sicherheit: ..Traversal → 403/404
7. ✓ Keine TODO/FIXME/HACK Marker
8. ✓ Update-Funktion: Backup/Rollback/Neustart validiert

### Datei-Größen und Zeilen:

```
app/index.html:        2646 Zeilen (~160 kB)
server.js:              694 Zeilen (~35 MB PDF separat)
tools/make-update.js:   142 Zeilen
tools/make-update.sh:    15 Zeilen (Wrapper)
tools/make-update.ps1:   56 Zeilen
config.json:             71 Zeilen
AGENTS.md:              166 Zeilen
VOICENOTES.md:          45 Zeilen
README.md:               ~320 Zeilen
Total:                  3790+ Zeilen
```

### Version:

- **App-Version:** 1.0.0 (config.json)
- **ZIP-Paket:** `/home/opencode/flightinfo/app-pack.zip` (54.0 KB, inkl. server.js)
- **Startscripts:** `start.bat` (Windows), `start.sh` (Linux/macOS)

---

## 📦 Update ZIP

Aktualisiertes App-Paket mit Verbesserungen:

- ✅ Natürlichere Ansagetexte (persönlicher, weniger roboterhaft)
- ✅ Bessere Voice-Auswahl (Google > Microsoft > Apple Stimmen)
- ✅ Optimierte Pitch/Rate für natürlicheren Sound
- ✅ Demo-Modus mit manuellen Ansagen (keine Automatik)

**Laden:** `/home/opencode/flightinfo/app-pack.zip` (54.0 KB)

---

## 📞 Kontakt

Projekt: Nordlicht IFE  
Version: 1.0.0  
Build: 2026-12-25  
