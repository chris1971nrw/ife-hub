# IFE Hub – Projektstruktur

## 📁 Verzeichnisstruktur `/data/ife-hub/`

```
/data/ife-hub/
├── .gitignore                      # Git-Sicherheitsdatei ✅ NEW
├── AGENTS.md                       # System-Verfassung (nicht für Git) ⚠️ Ignoriert in .gitignore
├── ANNOUNCEMENTS.md                # System-Ankündigungen ⚠️ Ignoriert in .gitignore
├── CHANGELOG.md                    # Versions-Historie ✅ FÜR GIT
├── GIT_SETUP.md                    # Git-Nutzungsdokumentation ✅ FÜR GIT
├── README.md                       # Hauptdokumentation ✅ FÜR GIT
├── server.js                       # Backend-Server ✅ FÜR GIT
├── config.json                     # IFE Hub Konfiguration ✅ FÜR GIT (IFE Hub Branding)
├── app/                            # Frontend (~160 kB) ✅ FÜR GIT
│   └── index.html                  # Single-File App (IFE Hub Branding)
├── bridge/                         # Optional: MSFS SimConnect Bridge ✅ FÜR GIT
├── tools/                          # Update-Paket Generierung ✅ FÜR GIT
│   ├── make-update.js
│   ├── make-update.ps1
│   └── make-update.sh
├── start.bat                       # Windows Startskript ✅ FÜR GIT
├── start.sh                        # Linux/macOS Startskript ✅ FÜR GIT
├── create.zip.sh                   # ZIP-Erzeuger-Skript ✅ FÜR GIT
├── download_instructions.md        # Lokaler Test-Anleitung ✅ FÜR GIT
├── GSX_manual_MSFS.pdf            # GSX Remote API Manual (35 MB) ⚠️ Nicht in Git (zu groß)
└── VOICENOTES.md                  # System-Ansagetexte ⚠️ Ignoriert in .gitignore

# Optional: backups/ Ordner für alte app/ nach Updates (nicht im git-Ordner enthalten)
```

## 🎯 `.gitignore` – Was NICHT in Git

❌ **AGENTS.md** – OpenClaw System-Verfassung  
❌ **ANNOUNCEMENTS.md** – System-Ankündigungen  
❌ **VOICENOTES.md** – System-Ansagetexte  

✅ **ALLE ANDEREN Dateien** werden in Git aufgenommen!

## 🚀 Git Initialisierung auf deinem PC

```bash
# 1. Daten kopieren (falls nötig)
cp -r /data/ife-hub/* ./ife-hub-repo/
cd ./ife-hub-repo/

# 2. Git initialisieren
git init
git lfs install         # Optional für große PDF-Dateien

# 3. Alles außer .gitignore Dateien committen
git add .
git commit -m "Initial commit – IFE Hub v1.0.0"

# 4. (Optional) Remote hinzufügen
git remote add origin https://github.com/dein-username/ife-hub.git
git push -u origin main
```

## 📦 Update-ZIP nach Änderungen

```bash
cd /data/ife-hub/
./create.zip.sh         # Erstellt Update-Paket (oder tar.gz)
# Dann: cp update.tar.gz dein-pc-ordner/
```

---

**Status:** Repository für Git **vollständig vorbereitet**! 🎉
