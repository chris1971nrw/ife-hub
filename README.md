# 🛫 IFE Hub – Interactive Flight Entertainment System ⚠️ BETA

**GitHub:** https://github.com/chris1971nrw/ife-hub  

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](./app/docs/LICENSE.md)
[![BETA](https://img.shields.io/badge/status-BETA-orange.svg)](#beta-status--community)

---

## ⚠️ BETA Status – Community-Wichtig!

- 🛠 **App im Beta-Stadium** – Nicht für Produktionssysteme geeignet  
- 🐛 **Fehler möglich** – Bitte teste intensiv und melde Bugs via GitHub Issues  
- 💪 **Community-Zusammenarbeit willkommen!**  
  - Bug-Fixes & Feature-Vorschläge werden nach Review akzeptiert  
  - [Contributing Guidelines](./app/docs/CONTRIBUTING.md) lesen!  

---

## 🚀 Schnellstart

```bash
node app/server.js      # → http://localhost:8080
# oder
./app/scripts/app-start/start.sh          # Linux/macOS
.\app\scripts\app-start\start.bat         # Windows (PowerShell mit "./")
```

**Browser:** `http://localhost:8080`

---

## 🎯 Funktionen

- ✅ **Fluginformationen** – Live Map, Flugstatus, Restflugzeit  
- ✅ **GSX Remote API (Couatl)** – Flugdienststeuerung (Catering, Boarding, Departure)  
- ✅ **Web Speech API** – Text-to-Speech Audioausgabe  
- ✅ **SimBrief Integration** – Load Flight OFP per Pilot-ID/Username  

---

## 📁 Repository Struktur

```
ife-hub/
├── app/              ← Code + Docs (git-tracked, wird pushed)
│   ├── index.html   Frontend (~13 KB)
│   ├── server.js    Zero-Dependency Node Server (~31 KB)
│   ├── config.json  Flugkonfiguration
│   └── docs/        Vollständige Dokumentation
├── .gitignore       Ignoriert Root-Dateien (außer README!)
└── README.md        ← Diese App-Erklärung im ROOT

# ROOT = Arbeitsverzeichnis
- config.json        Lokale Flugdaten (nicht versioniert!)  
- *.sh, *.bat        Startskripte (im app/)
```

---

## 🔌 API Endpunkte

| Methode | Pfad            | Beschreibung                  |
|---------|-----------------|-------------------------------|
| GET     | `/`             | Served `app/index.html`       |
| GET     | `/health`       | `{ok, version, gsx}`          |
| POST    | `/api/telemetry`| Flugdaten-Telemetrie (JSON)  |
| GET     | `/api/simbrief` | Load OFP per Pilot-ID         |
| POST    | `/api/update`   | OTA Update via ZIP + Token    |

**WebSocket:** `ws://localhost:8080/ws`  
**GSX Port:** `8744` (default) oder aus `CouatlAddons.ini`

---

## 🐛 Fehler melden & Community helfen!

1. **GitHub Issue öffnen:** https://github.com/chris1971nrw/ife-hub/issues
2. **Schritte zur Reproduktion bereitstellen**  
3. **Umgebungsinformationen** (Browser/OS/Version)  

**Template:** `.github/ISSUE_TEMPLATE.md`

### 🤝 Community-Aufruf!

Du möchtest helfen?
- ✅ Melde Bugs oder Features im [Issues](https://github.com/chris1971nrw/ife-hub/issues)  
- ✅ Contribuete mit PRs für Bugfixes (wir reviewen alle!)  
- ✅ Lies die [Dokumentation](./app/docs/) bevor du Code änderst!  

**Danke, dass du Teil der IFE Hub Community bist!** ✈️

---

## 📖 Vollständige Dokumentation

Alle Detaildokumentation liegt in [`./app/docs`](./app/docs/):

- [`CHANGELOG.md`](./app/docs/CHANGELOG.md) – Versionsgeschichte  
- [`GSX_API.md`](./app/docs/GSX_API.md) – GSX Remote API Dokumentationen  
- [`BETA_README.md`](./app/docs/BETA_README.md) – Detaillierte BETA-Status Informationen
- [`FILES.md`](./app/docs/FILES.md) – Dateistruktur Übersicht  
- [`README_NODE_INSTALL.md`](./app/docs/README_NODE_INSTALL.md) – Node.js Installationsanleitung  

---

## ❌ Was nicht erlaubt ist

- Code für Produktionssysteme nutzen (BETA!)
- Unterlizenzieren oder Weiterverteilung ohne Genehmigung
- Modification im Root außer `README.md` und `.gitignore`
- Kommerzielle Nutzung ohne Lizenzvereinbarung

**Für kommerzielle Nutzung kontaktieren:** `ife-hub-support@example.dev`

---

[📖 Documentation](./app/docs/) | [🔐 LICENSE](./app/docs/LICENSE.md) | [🤝 CONTRIBUTING](./app/docs/CONTRIBUTING.md)  

⭐ **Star the repo to support!**