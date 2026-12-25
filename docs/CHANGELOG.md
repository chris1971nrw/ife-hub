# Changelog – IFE Hub Versionsgeschichte

---

**Alle Änderungen an IFE Hub werden hier dokumentiert.**  
GitHub Releases: https://github.com/chris1971nrw/ife-hub/releases (wird hinzugefügt)

---

## [v1.0.0] - 2026-12-25

### Hinzugefügt (v1.0.0):
- ✅ **Web Speech API Bordansagen** – Automatisierte Ankündigungen in deutscher Sprache (nur in Cruise-Phase)
- ✅ **User-Agent Rebranding** – Von 'NordlichtIFE/1.0' zu 'IFE Hub/1.0'
- ✅ **Flight Phase Bugfix** – Korrigiertes Array-Syntax für Simulated Flight Phases

### BETA

#### Hinzugefügt:
- ✅ **IFE Hub App** – Interactive Flight Entertainment System für Touchscreen-Kabinen Displays (16:9 Format)
- ✅ **GSX Remote API (Couatl)** Integration für Flugdienststeuerung (Catering, Boarding, Departure)
- ✅ **Leaflet.js Live Map** mit OpenStreetMap Tiles
- ✅ **Web Speech API** für Text-to-Speech Audioausgabe
- ✅ **SimBrief Integration** – Load OFP per userid/username
- ✅ **Zero-Dependency Node Server** + Single-File Browser App (SPA)

#### Frontend (`app/index.html`):
- Single HTML File (~13 KB) mit dunklem Glassmorphismus-Design (Gold/Cyan-Akzenten)
- Home Screen: Willkommen, Route, Sitzplatznummer
- Fluginformationen: Live Map, Höhenmesser, Geschwindigkeit, Flugphase
- Medien-Player Screens (Platzhalter für Filme/Serien/Musik)
- Speisekarte Menüstruktur
- Pilotenhilfe Screen mit GSX Debugging

#### Backend (`server.js`):
- Zero-Dependency Node Server (~31 KB)
- HTTP + WebSocket kombiniert auf Port 8080
- API Endpunkte: `/`, `/health`, `/config.json`, `/api/session`, `/api/telemetry`, `/api/update`
- Update-Pipeline mit Backup und Validierung

#### Konfiguration (`config.json`):
```json
{
  "appVersion": "1.0.0",
  "airline": { "name": "IFE Hub Airways", "code": "NL" },
  "passenger": { "seat": "14A", "cabin": "Premium Economy" },
  "defaultFlight": {
    "callsign": "NL400",
    "origin": "FRA",
    "destination": "JFK",
    "aircraft": "Boeing 787-9"
  }
}
```

#### Startskripte:
- `start.sh` (Linux/macOS) – Bash Script
- `start.bat` (Windows) – PowerShell mit Node/Bun Check

#### Release-Archive:
- `/tmp/nordlicht-ife.tar.gz` (~63 MB mit GSX Manual PDF)
- GitHub Releases ZIP (~160 KB ohne große Dateien)

#### BETA Status:
- ⚠️ Nicht für Produktionssysteme geeignet
- 🐛 Fehler sind möglich – bitte melde über GitHub Issues
- 💪 Community Testing und Bug-Fixes willkommen
- 🤝 Pull Requests nach Review akzeptiert

---

### Lizenz & Urheberrecht:

- **Lizenz:** [Apache 2.0](./LICENSE) mit Attribution-Erfordernis
- **Copyright:** Bleibt bei IFE Hub Team
- **Public Access:** Read-Only für Community (Code einsehbar, keine Distribution ohne Genehmigung)

---

[📖 README](../README.md) | [⚠️ BETA_README](./BETA_README.md) | [📁 FILES](./FILES.md)
