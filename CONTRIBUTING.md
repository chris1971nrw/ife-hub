# Contributing to IFE Hub

Danke, dass du beitragen möchtest! 🙏

## 📋 Code of Conduct

- **Respektvoll** sein gegenüber allen Maintainer und Beitragenden
- **Konstruktiv** konstruierte Kritik (nicht personal)
- **Transparenz**: Alle Entscheidungen im Issue-Thread diskutieren
- **Keine Spam/Bots ohne Genehmigung**

---

## 🐛 Bug Reports (Hauptbeitragungsart)

### Wie einen Bug melden:

1. **GitHub Issue öffnen** mit Titel: `[Bug] <Beschreibung>`
2. Schritte zur Reproduktion
3. Erwartetes vs. Tatsächliches Verhalten
4. Umgebungsinfo: Browser, Node-Version, OS
5. Eventuell Log-Ausgaben (optional)

### Beispiel Issue:

```markdown
### Bug Title
[BUG] GSX-Verbindung abbricht nach 5 Minuten

### Steps to Reproduce
1. Starte http://localhost:8080
2. Klicke "Pilotenhilfe"
3. Verbinde mit GSX ws://127.0.0.1:8744
4. Nach 5 Minuten Verbindung verloren

### Expected Behavior
Verbindung sollte sich automatisch neu verbinden

### Actual Behavior  
Keine automatische Rekonstruktion, nur "Demo-Modus" Anzeige

### Environment
- Browser: Chrome 120
- OS: Ubuntu 24.04
- GSX Port: 8744
```

---

## ✨ Feature Requests (Community Features)

Feature-Erweiterungen sind willkommen! 🎉

### Zielkonformität für neue Features:

**Zulässig:**
✅ Neue Medien-Funktionen (Filme, Serien, Musik) – falls Rights klar  
✅ UI/UX Verbesserungen (Accessibility, Responsive Design)  
✅ Kabinenservice Erweiterungen (Service-Bestellung)  
✅ Navigation Tools (Airport-Guides, Flight Planner)  
✅ Social Features (Flight Tracker Sharing)  

**Nicht Zulässig:**
❌ Kommerzielle Features ohne Lizenz-Verhandlung  
❌ Hardware-Abhängigkeiten (nicht-zero-dependency-Ansatz)  
❌ API Breaking Changes ohne Major Version-Bump  
❌ Große Architekturänderungen (>50% neue Dateien)  

### Feature Request Prozess:

1. **GitHub Issue öffnen:** `[Feature] \u003cBeschreibung\u003e`
2. Beschreibung nutzen:
   - Warum ist das Feature nützlich?
   - Wer profitiert davon (Fluggäste, Piloten, Betreiber)?
   - Wie soll technisch implementiert werden (optional)
   - Code-Snippets für Implementierung (wenn bekannt)
3. Community diskutiert → Maintainer review in 48h
4. Falls genehmigt: PR erstellen mit `feat/feature-name` branch
5. Pull Request nach Review merge zur `main`

### Feature Priorisierung:

| Priority | Beschreibung | Beispiel |
|----------|-------------|----------|
| **High** | Kritische Features für Core-Funktionalität | Neue Medien-Player, Accessibility |
| **Medium** | Nützliche Verbesserungen | Flight Planner Tools, Social Sharing |
| **Low** | Nice-to-have Enhancements | UI Mikro-Ergänzungen |

---

## 🛠 Code Changes (Bug-Fixes \u0026 Genehmigte Features)

Pull Requests sind willkommen!

### Branch Naming Convention:

- `fix/bug-beschreibung` – Bug-Fixes
- `feat/media-feature` – Genehmigte Feature-Erweiterungen  
- `refactor/ui-improvements` – Code-Qualität ohne Breaking Changes

### Review Process:

1. PR öffnen → 24h Review-Fenster (oder 48h für Features)
2. Maintainer prüft auf:
   - Code-Qualität (keine TODO/FIXME/HACK Marker)
   - Tests bestanden (falls vorhanden)
   - Documentation-Ergänzung (Code-Kommentare + README)
   - Security-Checks (SQL-Injection/XSS/API-Key)
   - Feature-Begründung (nicht reine Refactor ohne Grund)
3. Nur dann merge zur `main` nach Approval
4. PR-Status: `draft` → `ready-for-review` → `merged`

### Code-Qualitäts-Anforderungen:

- **Maximale Commit-Zeilen:** 500 Zeilen pro Commit (kleine Änderungen)
- **Tests:** Unit/Integration Tests für neue Features (Min. 80% Coverage)
- **Dokumentation:** Neue Features brauchen Code-Kommentare + README-Ergänzung
- **No Breaking Changes:** API/Protokolländerungen nur mit `major` Version-Bump

### Merge Criteria:

✅ Bug-Fix oder genehmigtes Feature (nicht reine Performance-Optimierung ohne Reasoning)  
✅ Alle CI-Pipelines bestanden (Test-Suite läuft grün)  
✅ Maintainer-Approval erhalten (min. 1 Reviewer erforderlich)  
✅ CHANGELOG.md Eintrag vorhanden  

### Was wir ablehnen:

❌ Ohne Tests oder Coverage  
❌ Breaking Changes ohne Maintainer-Zustimmung  
❌ Zu große Commits (>500 Zeilen ohne Aufteilung in kleinere)  
❌ "Ich habe etwas Besseres gefunden" – erkläre Warum nötig ist  

---

## 📜 License Compliance

Bei allen Contributions:

- **Copyright bleibt bei IFE Hub Team** (Attribution Required)
- Keine kommerzielle Nutzung ohne Genehmigung
- Read-only policy für Distribution ohne Genehmigung
- Apache 2.0 mit Attribution für Code-Sharing erlaubt

---

## 🔒 Security Issues

**Sicherheits-Fehlmelder bitte per Email:** `ife-hub-support@example.dev`  
**Nicht öffentlich im GitHub Issue offenbaren!**

---

**Vielen Dank für deine Mitwirkung!** 🙏  
🔐 **Copyright © 2026 IFE Hub Team. All Rights Reserved.**  
✨ **Feature-Erweiterungen willkommen – bitte Issue öffnen mit Begründung!**
