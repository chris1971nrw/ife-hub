# IFE Hub – Dateistruktur & Dateien

## 📁 Verzeichnisbaum

```
ife-hub/
├── .gitignore                    # Git: Ignoriert System-Dateien (AGENTS.md, etc.)
├── LICENSE                       # Apache 2.0 mit Attribution-Erfordernis ⚠️ READ-ONLY
├── CONTRIBUTING                  # Wie man beiträgt (nur Bug-Fixes)
├── README                        # Hauptdokumentation
├── CHANGELOG                     # Versionsgeschichte
├── GIT_SETUP                     # Git-Nutzungsdokumentation
├── download_instructions         # Lokaler Test-Anleitung
├── PROJECT_SUMMARY               # Projektzusammenfassung

├── server.js                     # Backend-Server (Node.js, HTTP + WS) ✅ GIT
├── config.json                   # IFE Hub Konfiguration ✅ GIT
├── app/                          # Frontend (~160 kB) ✅ GIT
│   └── index.html                # Single-File App (IFE Hub Branding)
├── bridge/                       # Optional: MSFS SimConnect Bridge ✅ GIT
│   ├── msfs_bridge.py            # Python-Skript für MSFS Telemetrie
│   └── README.md                 # Bridge-Dokumentation
├── tools/                        # Update-Paket Generierung ✅ GIT
│   ├── make-update.js            # Node.js ZIP-Erzeuger
│   ├── make-update.sh            # Linux/macOS Wrapper
│   └── make-update.ps1           # Windows PowerShell Script
├── start.sh                      # Linux/macOS Startskript ✅ GIT
├── start.bat                     # Windows Startskript ✅ GIT
├── create.zip.sh                 # ZIP-Erzeuger-Skript ✅ GIT

├── GSX_manual_MSFS.pdf           # GSX Remote API Manual (35 MB) ⚠️ Nicht in Git
└── backups/                      # Backup der alten app/ nach Updates ⚠️ Nicht in Git
    └── <version>-<timestamp>/    # Archivierter alter code
```

## 🎯 .gitignore Dateien

```
# System-Dateien (nicht für Git):
AGENTS.md          # OpenClaw Team-Verfassung
ANNOUNCEMENTS.md   # System-Ankündigungen
VOICENOTES.md      # System-Ansagetexte

# Build/Cache:
.DS_Store, Thumbs.db, node_modules/, .cache/

# ZIP-Staging:
.staging-*         # Temp. Ordner nach Update

# Logs & IDE-State:
*.log, logs/*.log  # Debug-Logs (optional)
.idea/, .vscode/   # Editor-Einstellungen

# Large Files:
backups/app/*      # Große Backup-Ordner
GSX_manual_MSFS.pdf# Zu groß für Git (~35 MB)
```

## ✅ Dateien in Git (ca. 160 KB ohne PDF)

### Frontend:
- `app/index.html` – Single HTML File mit inline CSS/JS

### Backend:
- `server.js` – HTTP + WebSocket Server

### Konfiguration:
- `config.json` – Airline / Flug / Menü-Konfiguration

### Startskripte:
- `start.sh` – Linux/macOS
- `start.bat` – Windows

### Update-Tools:
- `tools/make-update.js`
- `tools/make-update.sh`
- `tools/make-update.ps1`

### Dokumentation (in Git):
- `README.md`
- `CHANGELOG.md`
- `GIT_SETUP.md`
- `download_instructions.md`

⚠️ **Nicht in Git:**
- `.gitignore` selbst (außer als Root-Dokument)
- `GSX_manual_MSFS.pdf` (zu groß)
- `backups/` Ordner (Große Backup-Dateien)

---

**© 2026 IFE Hub Team. All Rights Reserved.**
