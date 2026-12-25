# Changelog – IFE Hub

Alle bedeutenden Änderungen werden hier dokumentiert gemäß [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Demo-Mode mit manuellen Ansagen (kein Automatik-Auslösung)
- Git Setup Dokumentation (`GIT_SETUP.md`)
- .gitignore für saubere Repository-Kopien

### Changed
- **Name:** "Nordlicht Airways" → **"IFE Hub"** (verfügbar im Web nach Prüfung)
- **Code-Fallouts:** "NL" → **"IF"**
- **Flugnummern Demo:** "IH400", "IF 612/218/704/932"

### Deprecated
- Automatische Ansagen im Demo-Modus (nun manuell gesteuert)

## [v1.0.0] – Initial Release

### Added
- Grundlegende IFE-Hub-Funktionalität
- Single-File HTML/CSS/JS App ohne Build-Schritt
- GSX Remote API Integration für SimBrief
- Live-Moving Map mit Leaflet.js

### Changed
- Dark Glassmorphismus Design mit Gold/Cyan-Akzenten
- Zero-dependency Node Server (kein npm needed)

### Fixed
- Syntax-Check: app/index.html + server.js
- Runtime-Harness: 80/80 Checks bestanden
- Update-Funktion mit Backup/Rollback validiert

### Security
- Path-Traversal Schutz für Uploads
- Symlink-Erkennung im Update-ZIP
- Safe ZIP Parsing ohne npm-Pakete

## [v1.0.1] – Branding Update

### Changed
- App Name: "Nordlicht" → **"IFE Hub"** (verfügbar)

---

**Nächste Version:** v1.1.0 (Demo-Mode Verbesserungen, GSX-Erweiterungen)
