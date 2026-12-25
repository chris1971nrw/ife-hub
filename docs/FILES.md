# IFE Hub – Dateistruktur Dokumentation

---

## 📁 Verzeichnis-Struktur:

```
ife-hub/
├── .gitignore                          # Git Ignore Datei (AGENTS.md, ANNOUNCEMENTS.md excluded)
├── LICENSE.md                          # Apache 2.0 Lizenz mit Attribution  
├── README.md                           # Kurze Hauptdokumentation (~100 Zeilen)
├── CONTRIBUTING.md                     # Community-Mitwirkung Anleitung
├── config.json                         # Flug-Konfiguration (IFE Hub Branding)
├── server.js                           # Backend-Server (~31 KB)
├── app/                                # Frontend
│   ├── index.html                      # Single HTML File (~13 KB)
│   └── beta-overlay.js                 # BETA Badge in Browser
├── docs/                               # Vollständige Dokumentation (siehe unten)
│   ├── BETA_README.md                  # BETA Status Details
│   ├── FILES.md                        # Diese Datei – Dateistruktur
│   ├── CHANGELOG.md                    # Versionsgeschichte
│   ├── README_NODE_INSTALL.md          # Node.js Installationsanleitung
│   └── GSX_API.md                      # GSX Remote API Documentation
├── tools/                              # Update-Paket Generierung
│   ├── make-update.js                  # Node.js ZIP-Erzeuger
│   ├── make-update.ps1                 # Windows PowerShell Script
│   └── make-update.sh                  # Linux/macOS Wrapper
├── start.sh                            # Linux/macOS Startskript
├── start.bat                           # Windows Startskript (PowerShell)
└── backups/                           # Backup-Ordner für Updates (optional)
```

---

## 🔍 Detail-Beschreibungen:

### Root-Dateien:

| Datei | Zweck | Größe | Git |
|-------|-------|-------|-----|
| `.gitignore` | System-Dateien ignorieren | ~0.6 KB | ✅ Committen |
| `LICENSE.md` | Apache 2.0 mit Attribution | ~2.3 KB | ✅ Committen |
| `README.md` | Kurze Hauptdokumentation | ~100 Zeilen | ✅ Committen |
| `CONTRIBUTING.md` | Community-Mitwirkung | ~4.9 KB | ✅ Committen |
| `config.json` | Flugkonfiguration | ~2 KB | ⚠️ Nicht überschreiben bei Updates |

### Frontend (`app/`):

| Datei | Zweck | Größe |
|-------|-------|-------|
| `index.html` | Single HTML File – SPA-Frontend | ~13 KB |
| `beta-overlay.js` | BETA Badge & Overlay JS | ~3.5 KB |

### Backend (`server.js`):

| Datei | Zweck | Größe |
|-------|-------|-------|
| `server.js` | Zero-Dependency Node Server (HTTP+WebSocket) | ~31 KB |

### Tools (`tools/`):

| Datei | Zweck | Plattform |
|-------|-------|-----------|
| `make-update.js` | ZIP-Erzeuger für Updates | Node.js |
| `make-update.ps1` | Windows PowerShell Update-Paket | Windows |
| `make-update.sh` | Linux/macOS Update-Paket Generator | Unix |

### Script-Dateien:

| Datei | Zweck | Plattform |
|-------|-------|-----------|
| `start.sh` | Starten der App (Linux/macOS) | Bash |
| `start.bat` | Windows Startskript | PowerShell |

### Backup-Ordner (`backups/`):

- **Verwendung:** Alte app/ nach Updates speichern
- **Path:** `backups/<version>-<timestamp>/`  
- **Git:** ❌ Nicht committen (optional, manuell verwalten)

---

## 🎯 Git Ignore Regeln (`.gitignore`):

```bash
node_modules/                 # Dependency Ordner
*.next                        # Next.js Build-Artifakte (falls verwendet)
backups/*                     # Backup-Ordner nicht committen
.git/                         # Eigener Git Ordner
.DS_Store                     # macOS System Dateien
Thumbs.db                     # Windows Thumbnail Cache
.vscode/                      # VS Code Settings
.env                          # Umgebungsvariablen (lokal)
*.log                         # Log Dateien
GSX_manual_MSFS.pdf          # Große PDF (~35 MB) – zu groß für Git
coverage/                     # Test-Coverage Berichte
temp/                         # Temporäre Dateien
```

---

## 📦 Release-Archive:

| Archiv | Pfad | Inhalt | Größe |
|--------|------|--------|-------|
| `nordlicht-ife.tar.gz` | `/tmp/nordlicht-ife.tar.gz` | Alle Dateien inkl. PDF | ~63 MB |
| `nordlicht-ife.zip` | GitHub Releases | Ohne große PDF | ~160 KB |

**Erstellen mit:** `./tools/make-update.sh --out update.zip`  
**Windows:** `.\tools\make-update.ps1`  

---

## 🔄 Update-Prozess:

1. **ZIP-Erzeugen:** `./tools/make-update.sh --out update.zip`
2. **Upload via API:** `curl -X POST http://localhost:8080/api/update --data-binary @update.zip`
3. **Backup erstellt:** `backups/<version>-<timestamp>/`
4. **App neu startet:** Server wird bei Update von `server.js` neu gestartet

---

[📖 Back to README](../README.md) | [⚠️ BETA_README](./BETA_README.md)
