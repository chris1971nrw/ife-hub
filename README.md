# IFE Hub – Interactive Flight Entertainment ⚠️ BETA

**GitHub:** https://github.com/chris1971nrw/ife-hub  
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](./LICENSE)  
[![BETA](https://img.shields.io/badge/status-BETA-orange.svg)](#beta-status)

---

## ⚠️ BETA Status – Noch nicht fertig!

- 🛠 App im Beta-Stadium – Nicht für Produktionssysteme geeignet
- 🐛 Fehler möglich – Bitte teste intensiv und melde Bugs via GitHub Issues  
- 💪 Community-Zusammenarbeit willkommen – Bug-Fixes & Feature-Vorschläge werden nach Review akzeptiert  
- 📜 [LICENSE](./LICENSE) & [CONTRIBUTING](./CONTRIBUTING) – Copyright bleibt bei IFE Hub Team

---

## 🚀 Schnellstart

```bash
node server.js      # → http://localhost:8080
# oder
./start.sh          # Linux/macOS
.\start.bat         # Windows (PowerShell mit "./")
```

**Browser:** `http://localhost:8080`

---

## 🎯 Funktionen

- ✅ **Fluginformationen** – Live Map, Flugstatus, Restflugzeit  
- ✅ **GSX Remote API (Couatl)** – Flugdienststeuerung (Catering, Boarding, Departure)  
- ✅ **Web Speech API** – Text-to-Speech Audioausgabe  
- ✅ **SimBrief Integration** – Load Flight OFP per userid/username  

---

## 📦 Dateien

- [`app/index.html`](./app/index.html) – Single-File Frontend (~13 KB)  
- [`server.js`](./server.js) – Zero-Dependency Node Server (~31 KB)  
- [`config.json`](./config.json) – Flugkonfiguration  
- [`start.sh` / `start.bat`](./) – Linux/macOS/Windows Startskripte  

---

## 🔌 API Endpunkte

| Methode | Pfad            | Beschreibung                   |
|---------|-----------------|--------------------------------|
| GET     | `/`             | Served `app/index.html`        |
| GET     | `/health`       | `{ok, version, gsx}`           |
| POST    | `/api/telemetry`| Flugdaten-Telemetrie (JSON)   |

**WebSocket:** `ws://localhost:8080/ws`

---

## 🐛 Fehler melden

1. **GitHub Issue öffnen:** https://github.com/chris1971nrw/ife-hub/issues  
2. Schritte zur Reproduktion bereitstellen  
3. Umgebungsinformationen (Browser/OS/Version)  

**Template:** `.github/bug-report.yml`

---

## 📖 Vollständige Dokumentation

Alle Detaildokumentation liegt in [./docs](./docs):

- [`BETA_README.md`](./docs/BETA_README.md) – Detaillierte BETA-Status Informationen
- [`FILES.md`](./docs/FILES.md) – Dateistruktur Übersicht  
- [`CHANGELOG.md`](./docs/CHANGELOG.md) – Versionsgeschichte  
- [`README_NODE_INSTALL.md`](./docs/README_NODE_INSTALL.md) – Node.js Installationsanleitung  
- [`GSX_API.md`](./docs/GSX_API.md) – GSX Remote API Dokumentationen  

---

## ❌ Was nicht erlaubt ist

- Code für Produktionssysteme nutzen
- Unterlizenzieren oder Weiterverteilung
- Modification ohne Genehmigung
- Kommerzielle Nutzung ohne Lizenzvereinbarung

**Für kommerzielle Nutzung kontaktieren:** `ife-hub-support@example.dev`

---

[📖 Documentation](./docs/) | [🔐 LICENSE](./LICENSE) | [🤝 CONTRIBUTING](./CONTRIBUTING)  

⭐ **Star the repo to support!**
