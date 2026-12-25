# Nordlicht IFE – Projekt für lokalen Test auf deinem PC

## 📥 **Projekt herunterladen**

### Option 1: Manuell kopieren (empfohlen)

Kopiere die folgenden Ordner/Dateien zu einem neuen Verzeichnis auf deinem PC:

```bash
/data/.openclaw/workspace-runwayhub/
├── server.js              # Node.js Backend-Server
├── config.json            # Flug-Konfiguration
├── app/                   # Single-File Frontend App (~160 kB)
│   └── index.html         # Enthält alles (HTML + CSS + JS inline)
├── start.sh               # Linux/macOS Startskript
├── start.bat              # Windows Startskript
└── AGENTS.md              # Dokumentation & Arbeitsweisen

# Optional für Updates:
└── tools/                 # Update-Paket-Generierung
    ├── make-update.js
    ├── make-update.sh
    └── make-update.ps1
```

### Option 2: ZIP erstellen (Automatisch)

Kopiere den Inhalt von `/data/.openclaw/workspace-runwayhub/` in ein ZIP-Archiv:

```bash
# Mit shell auf dem Gateway
cd /data/.openclaw/workspace-runwayhub
zip -r ../nordlicht-ife.zip . -x "*.next"
# Dann das ZIP auf deinen PC kopieren
```

## 🚀 **Lokaler Start nach Download**

### Linux/macOS:
```bash
./start.sh      # oder
node server.js  # → http://localhost:8080
```

### Windows (PowerShell):
```powershell
.\\start.bat    # oder
.\tools\make-update.ps1
```

## 🌐 **Browser öffnen**
```
http://localhost:8080
```

## ✅ **Demo-Modus starten (Pilotenhilfe)**

1. Klicke auf **"Pilotenhilfe"** in der Statusbar
2. Gehe zu **"Einstellungen"** (Zahnrad)
3. Klicke auf **"Demo-Modus starten ⏯️"**
4. Der Flugzyklus beginnt ohne automatische Ansagen!

## 🔧 **Verfügbare Tools für Entwicklung**

- **`node-inspect-debugger`**: Debugging mit Breakpoints, Heap/CPU Profile
  ```bash
  node --inspect-brk server.js
  ```
- **`python-debugpy`**: Für die MSFS Bridge (optional)
  ```bash
  python3 -m debugpy --listen 127.0.0.1:5678 bridge/msfs_bridge.py
  ```
- **`systematic-problem-solving`**: Strukturierte Fehlerbehebung

## 📝 **Nächste Schritte**

Möchtest du:
1. Eine vollständige ZIP erstellen? 
2. Den Server mit Debugger starten?
3. Testfälle schreiben für bestimmte Funktionen?
4. Dokumentation verbessern (AGENTS.md/README)?

Sag einfach Bescheid! 🚀
