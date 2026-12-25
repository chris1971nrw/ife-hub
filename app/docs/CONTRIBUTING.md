# Contributing Guidelines

## 🙏 Danke für dein Engagement!

Wir freuen uns über **Bug-Fixes, Feature-Vorschläge und Code-Reviews**.

---

## 📋 Vorgehensweise

### 1. Issue öffnen

- Gehe zu [GitHub Issues](https://github.com/chris1971nrw/ife-hub/issues)
- Beschreibe das Problem: Reproduktionsschritte, Umgebung (Browser/OS), Logs
- Warte auf Review → PR erstellen

### 2. Pull Request erstellen

**Anforderungen:**
- Nur Änderungen in `app/` Ordner
- Keine Root-Dateien außer `.gitignore` und `.github/workflows/`
- Clear Commit-Message (`git commit -m "Beschreibung"`)
- Code-Review von Maintainer nötig → dann Merge

### 3. Bessere Docs?

Bearbeite `app/docs/`:
- `CHANGELOG.md` – Versionsgeschichte
- `GSX_API.md` – GSX Remote API Dokumentation  
- `BETA_README.md` – Detaillierte Beta-Info

---

## ⚠️ WAS NICHT GEERLAUBT IST

- Kommerzielle Nutzung ohne Lizenz (Apache 2.0, aber bitte fragen!)
- Code-Distribution ohne Genehmigung
- Modifikation im Root-Verzeichnis (Arbeitsverzeichnis)
- Push von Root-Dateien außer `app/` und `.gitignore`

---

## 📦 Setup für Neue Contributors

1. **Klonen:**
   ```bash
   git clone https://github.com/chris1971nrw/ife-hub.git ife-hub
   cd ife-hub
   ```

2. **Starten:**
   ```bash
   node app/server.js      # → http://localhost:8080
   ./app/scripts/app-start/start.sh
   ```

3. **Ändern & Push:**
   ```bash
   # Änderungen in app/ machen
   git add app/
   git commit -m "Deine Änderung"
   git push origin main    # Nur app/ wird pushed!
   ```

---

## 🐛 Bug Report Template

Fülle `.github/ISSUE_TEMPLATE.md` mit:
- Browser/OS
- Reproduktionsschritte
- Konsolen-Logs / Screenshot
- Erwartetes vs. aktuelles Verhalten
