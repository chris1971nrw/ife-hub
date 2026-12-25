# 🛫 IFE Hub – Interactive Flight Entertainment System

Ein **lokales In-Flight Entertainment (IFE) System** für Flugzeuge, entwickelt mit Node.js und Zero-Dependency-Architektur.

---

## 🚀 Schnellstart

```bash
node app/server.js      # → http://localhost:8080
./app/scripts/app-start/start.sh   # Starten via Skript
```

**Browser:** [http://localhost:8080](http://localhost:8080)

---

## ✨ Funktionen

- ✅ **Fluginformationen** – Live Map, Flugstatus, Restflugzeit  
- ✅ **GSX Remote API (Couatl)** – Flugdienststeuerung (Catering, Boarding, Departure)  
- ✅ **Web Speech API** – Text-to-Speech Audioausgabe  
- ✅ **SimBrief Integration** – Load Flight OFP per Pilot-ID/Name  

---

## 📁 Repository Struktur

```
ife-hub/
├── app/                   ← Code + Docs (git-tracked, wird pushed)
│   ├── index.html        Frontend
│   ├── server.js         Backend (HTTP + WebSocket)
│   ├── config.json       Flugkonfiguration
│   └── docs/             Vollständige Dokumentation
│       ├── CHANGELOG.md
│       ├── GSX_API.md
│       ├── BETA_README.md
│       └── ...
├── .gitignore            Ignoriert Root-Dateien (außer README)
└── README.md             ← Diese kurze App-Erklärung (im ROOT)
```

---

## 🛠️ API Endpunkte

| Methode | Pfad               | Beschreibung              |
|---------|--------------------|---------------------------|
| GET     | `/`                | Frontend                   |
| GET     | `/health`          | `{ok, version, gsx}`      |
| POST    | `/api/telemetry`   | Flugdaten-Telemetrie      |
| GET     | `/api/simbrief`    | Load OFP per Pilot-ID     |
| POST    | `/api/update`      OTA Update via ZIP        |

**WebSocket:** `ws://localhost:8080/ws`

---

## 📦 Deployment

1. **Starten:**
   ```bash
   cd /data/ife-hub
   node app/server.js
   ```

2. **Update installieren:**
   - Navigiere zu `/settings` in der Web-Oberfläche
   - Upload `manifest.json + files/*` ZIP
   - Server startet neu mit neuen Version

3. **MSFS Bridge (optional):**
   - Starte `app/scripts/app-start/start.sh` für MSFS-Simulation
   - Flight-Telemetrie wird per WebSocket empfangen

---

## 🐛 Fehler melden

1. Öffne [GitHub Issues](https://github.com/chris1971nrw/ife-hub/issues)
2. Fülle Issue Template mit Logs und Umgebungsinformationen
3. Warte auf Review → PR erstellen

**Nicht erlaubt:** Kommerzielle Nutzung ohne Lizenzvereinbarung  
**Lizenz:** Apache 2.0 – Für kommerzielle Nutzung: `ife-hub-support@example.dev`

---

[📖 Vollständige Dokumentation](https://github.com/chris1971nrw/ife-hub/tree/main/app/docs) | [🔐 Lizenz](./LICENSE.md in app/docs/) | [🤝 Contributing](./CONTRIBUTING.md in app/docs/)

⭐ **Star the repo to support!**