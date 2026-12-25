# IFE Hub – Interactive Flight Entertainment System ⚠️ BETA

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](./LICENSE)  
[![BETA](https://img.shields.io/badge/status-BETA-orange.svg)](#beta-status)  
[![Node.js](https://img.shields.io/badge/node-16+-green.svg)](./README_NODE_INSTALL.md)

## ⚠️ BETA Status – Noch nicht fertig!

**Bitte beachte vor Nutzung:**

- 🛠 **Die App befindet sich noch im Beta-Stadium** – Nicht für Produktionssysteme geeignet
- 🐛 **Fehler sind möglich** – Wir arbeiten hart daran, Bugs zu beheben und die Stabilität zu verbessern  
- 💪 **Wir brauchen deine Hilfe!** Bitte teste die App intensiv und melde jeden Fehler über GitHub Issues
- 🤝 **Community-Zusammenarbeit willkommen** – Bug-Fixes und Feature-Vorschläge werden nach Review akzeptiert
- 📜 **[LICENSE](./LICENSE) & [CONTRIBUTING](./CONTRIBUTING)** – Copyright bleibt bei IFE Hub Team. Alle Rechte vorbehalten.

## 🚀 Was ist IFE Hub?

Ein **hochrealistisches In-Flight Entertainment (IFE)** Web-App für **Touchscreen-Kabinen Displays** (16:9 Format, dunkles Glassmorphismus-Design mit Gold/Cyan-Akzenten).

**Technische Highlights:**
- ✅ **Zero-Dependency Node.js Server** + Single-File Browser App
- ✅ **GSX Remote API (Couatl)** für Flugdienststeuerung (Catering, Boarding, Departure)
- ✅ **Leaflet.js Live Map** mit OpenStreetMap Tiles
- ✅ **Web Speech API** für Text-to-Speech Audioausgabe
- ✅ **SimBrief Integration** – Load Flight OFP per userid/username

## 🎯 Funktionen:

### Für Fluggäste:
1. **Fluginformationen** – Live Moving Map, Flugstatus, Restflugzeit
2. **Medien-Player** – Filme, Serien, Musik (in Entwicklung)
3. **Kabinenmenü** – Speisekarte mit Starters, Mains, Desserts, Drinks
4. **Sitzplatz-Information** – Aktuelle Sitzplatznummer und Kabine

### Für Piloten/Maintenance:
1. **Pilotenhilfe** – Debugging, GSX-Steuerung, Checklisten, Live-Flugdaten
2. **GSX Remote API** – Flugdienststeuerung (Boarding, Catering, Departure)
3. **SimBrief Integration** – Load OFP per userid/username

## 🛠️ Schnellstart:

```bash
# Starten auf Linux/macOS:
node server.js      # → http://localhost:8080
./start.sh          # Alternativ: ./start.sh

# Starten auf Windows:
.\start.bat         # PowerShell: .\start.bat (mit "./")

# Browser öffnen:
http://localhost:8080
```

## ⚠️ BETA Status – Noch nicht fertig!

Die App befindet sich im **Beta-Stadium**:

| Bereich | Status |
|---------|--------|
| GSX-Integration | ✅ Kernfunktionalität vorhanden, Fehlerbehandlung verbessern |
| Medien-Player | ⏳ In Entwicklung – Filme/Serien/Music soon |
| Accessibility | ⏳ Wird hinzugefügt (Aria-Labels, Screen Reader Support) |
| Zero-Downtime Updates | ⏳ Rollback-Funktion testen |

## 🔧 API Endpunkte:

| Methode  | Pfad           | Beschreibung                                |
|----------|----------------|----------------------------------------------|
| GET      | `/`            | Served `app/index.html` (SPA-Fallback)      |
| GET      | `/health`      | `{ok, version, gsx, telemetry}`             |
| GET      | `/config.json` | Liest aktuelle Flug-Konfiguration            |
| POST     | `/api/telemetry` | Flugdaten-Telemetrie (JSON)              |
| POST     | `/api/update`  | Update-ZIP installieren (`X-Update-Token`)  |

## 📦 Download:

[ZIP](https://github.com/chris1971nrw/ife-hub/archive/refs/heads/main.zip) – Alle Dateien  
[tar.gz](https://github.com/chris1971nrw/ife-hub/archive/refs/heads/main.tar.gz) – Ohne große PDF-Dateien

## 🐛 Fehler melden:

1. **GitHub Issue öffnen** mit `[Bug] <Beschreibung>`
2. Schritte zur Reproduktion bereitstellen
3. Umgebungsinformationen (Browser/OS/Version)
4. Log-Ausgaben (optional)

Für Fehlerberichtshilfe: `.github/bug-report.yml` Template nutzen!

## ❌ Was nicht erlaubt ist:

- Code für Produktionssysteme nutzen
- Unterlizenzieren oder Weiterverteilung
- Modification ohne Genehmigung
- Kommerzielle Nutzung ohne Lizenzvereinbarung

**Für kommerzielle Nutzung kontaktieren:** `ife-hub-support@example.dev`

---

[📖 README.md](./README.md) | [🔐 LICENSE](./LICENSE) | [🤝 CONTRIBUTING](./CONTRIBUTING) | [🧪 Test-Prozedur](#test-prozedur)

## 🎬 Demo-Modus

Die App startet im **Demo-Modus** mit manuell startbarem Button. Keine automatische Auslösung.

```bash
node server.js      # → http://localhost:8080
./start.sh          # Linux/macOS
.\start.bat         # Windows (PowerShell)
```

Der Browser öffnet `http://localhost:8080` und zeigt Fluggast-IFE mit Live Map, Menüstruktur, Medien-Player-Placeholdern.

## 📋 Datei-Struktur

- `app/index.html` – Single-File Frontend (~13 KB)
- `server.js` – Zero-Dependency Node Server (~31 KB)
- `config.json` – Flugkonfiguration (IFE Hub Branding)
- `start.sh` / `.bat` – Linux/macOS/Windows Startskripte
- `README.md` – Hauptdokumentation mit BETA-Warnung

## 🎯 Kontakt

**GitHub:** https://github.com/chris1971nrw/ife-hub  
**Email:** ife-hub-support@example.dev (für kommerzielle Anfragen)

---

**Star the repo to support!** ⭐
