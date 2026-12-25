# Git Setup – IFE Hub Repository

## 📦 Initialisierung des Repositories

### Schritt 1: Clone oder Lokale Kopie

**Auf deinem PC (ohne Git):**

```bash
# Manuelles Kopieren von Dateien
cp -r /data/.openclaw/workspace-runwayhub/* ./ife-hub/
cd ./ife-hub/
./start.sh  # oder start.bat auf Windows
```

**Mit Git:**

```bash
git clone https://github.com/dein-username/dein-repo.git ife-hub
cd ife-hub
npm install node-gyp    # Falls benötigt
node server.js          # Startet den Server
```

### Schritt 2: Git Initialisieren (falls lokal ohne remote)

```bash
git init
git lfs install         # Optional für große Assets (Images/Video)

# Erstes Commit
git add .
git commit -m "Initial commit – IFE Hub mit IFE Hub Branding"
git branch -M main      # Haupt-Branch umbenennen
```

### Schritt 3: Remote hinzufügen (optional)

```bash
git remote add origin https://github.com/dein-username/dein-repo.git
git push -u origin main
```

## 🎯 Branch Strategy

| Branch | Zweck | Push-Frequenz |
|--------|-------|--------------|
| `main` | Production-ready, alle Updates stabilisiert | Nur mit Release/Versioning |
| `develop` | Entwicklung neuer Features | Häufige Commits |
| `gh-pages` | Deployment-Dokumentation | Nach jedem Version-Release |

## 📋 Commit Message Konvention

```
type(scope): description

z.B.:
feat(branding): Update IFE Hub Logo & Colors
fix(gsx): Handle GSX Remote API timeout gracefully
docs(readme): Add Git setup instructions
chore(update): Bump appVersion in config.json to 1.1.0
```

## 🌍 GitHub Release Notes

Nach jedem stabilen Update:

```bash
git tag -a "v1.0.1" -m "Release v1.0.1 – IFE Hub mit Demo-Mode"
git push origin "refs/tags/*"
```

GitHub automatisch erstellt Releases mit `CHANGELOG.md`.

## 🔒 Sicherheits-Hinweise

### `.gitignore` Dateien

- **Nicht committen:** `node_modules/`, `*.log`, IDE-Zustände
- **Sichere Credentials:** niemals API-Keys oder Tokens in Git pushen!
- **Backups:** `backups/` Ordner für alte app/ nach Updates (optional in `.gitignore`)

## 🚀 Deployment Workflow

1. **Branch wechseln** zu `develop`
2. **Feature implementieren** mit Tests/Docs
3. **Commit & Merge** zur `main` Branch
4. **Version Bump** in `config.json` (`appVersion`)
5. **Release Tag** erstellen
6. **Deploy ZIP** an Cloud-Host oder umbrelOS

## 📦 Update-ZIP nach Git Changes

```bash
# Nach Änderungen ein neues Update-ZIP generieren
cd /data/.openclaw/workspace-runwayhub
./create.zip.sh       # Erstellt nordlicht-ife.tar.gz oder zip
zip -r update.zip *   # Exaktes ZIP

# Commit & Push
git add .
git commit -m "feat(update): Generate new update package v1.0.2"
git push origin main:main
```

## 🌐 Web Deployment (Optional)

Für Cloud-Deployment mit **Vercel/Netlify** (statt lokalem Node.js):

```json
// vercel.json
{
  "builds": [{"src": "**", "use": "@vercel/static"}],
  "routes": [{"src": "/(.*)", "dest": "/"}]
}
```

**Aber:** Dieses Projekt ist optimiert für **lokale Node.js-Server** wegen Zero-Dependency-Ansatz und kein Build-Schritt nötig.

## 📞 Support

Bei Git-Problemen oder Repository-Management:
- Issue Tracker in GitHub (bei Remote vorhanden)
- Oder direkt an OpenClaw Team bei UmbrelOS
