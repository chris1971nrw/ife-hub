# IFE HUB – Code (für git push)

Dieser Ordner enthält den **vollständigen Quellcode** der IFE Hub Application.

## 📦 Was ist hier?

- `app/index.html` – Frontend Single-Page App
- `app/server.js` – Node.js Backend (HTTP + WebSocket)
- `app/config.json` – Lokale Flugkonfiguration
- `app/docs/` – Dokumentation (CHANGELOG, API-Specs, BETA_STATUS)
- `app/scripts/app-start/` – Startskripte (start.sh, start.bat)
- `app/scripts/release/` – Release & Build Skripte
- `app/tools/` – Hilfs-Tools für Updates
- `app/github/ISSUE_TEMPLATE.md` – Issue/Pull Request Templates

## 🚀 Entwicklung auf diesem Repo

### 1. Arbeitsverzeichnis = Root (`ife-hub/`)

Der **Root-Ordner** ist dein Arbeitsverzeichnis:
```bash
cd /data/ife-hub
# Alle lokalen Änderungen, Tests, Skripte hier arbeiten!
node app/server.js        # → http://localhost:8080
./app/scripts/app-start/start.sh   # Starten via Skript
```

### 2. Git-Tracked Code = `app/`

Nur der **`app/` Ordner** wird von Git versioniert und pushen:
```bash
cd /data/ife-hub
git add app/
git commit -m "Beschreibung"
git push origin main    # → Nur app/ wurde pushed!
```

### 3. Root = Arbeitsverzeichnis (nicht pushen!)

Alles im Root ist für lokale Entwicklung:
- `config.json` (wird nach app/ kopiert)
- Test-Skripte
- Build-Arbeitsverzeichnisse
- Temp-Dateien

**Wichtig:** Vermeide Änderungen im Root außer für `.gitignore` und Setup.

## 📁 Dateistruktur

```
/data/ife-hub/
├── .git/                  # Git Repo (nur local)
├── .gitignore             # Ignoriert ALLES außer app/
└── app/                   ← NUR DIESER ORDNER WIRD PUSH T!
    ├── index.html         Frontend
    ├── server.js          Backend Code
    ├── config.json        Lokale Konfiguration
    ├── docs/              Dokumentation
    ├── scripts/           Start & Release Skripte
    ├── tools/             Update-Tools
    └── github/            Issue/Pull Request Templates
```

## 🔧 Setup für Neinstellungen

Wenn du das Repo klonst:

1. **Klonen:**
   ```bash
   git clone https://github.com/chris1971nrw/ife-hub.git ife-hub
   cd ife-hub
   ```

2. **Starten:**
   ```bash
   node app/server.js      # → http://localhost:8080
   # oder
   ./app/scripts/app-start/start.sh
   ```

3. **Push nur von `app/`:**
   ```bash
   git add app/
   git commit -m "Meine Änderungen"
   git push origin main    # Nur app/ wird pushed!
   ```

## 📝 Konfiguration anpassen

1. Bearbeite `/data/ife-hub/app/config.json` für Flugdaten
2. Committ nach `app/`
3. Optional: Update-Workflow testen via `/api/update` (ZIP upload)

## ⚠️ Wichtige Hinweise

- **Nicht pushen:** Root-Dateien außer `app/`, `.gitignore`, `.github/workflows/`
- **Updates:** Verwende den in-app Update-Workflow (`/api/update`) für ZIP-Updates
- **Local Dev:** Alle Tests im Root machen, committ nur `app/`

---

**Dokumentation:** Siehe `docs/CHANGELOG.md`, `docs/GSX_API.md`, `docs/BETA_README.md`
