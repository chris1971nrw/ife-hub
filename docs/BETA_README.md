# BETA Status – IFE Hub Dokumentation

---

## ⚠️ WICHTIG: BETA-Warnung!

**Die App befindet sich noch im Beta-Stadium:**

- 🛠 **Nicht für Produktionssysteme geeignet**  
- 🐛 **Fehler sind möglich** – Wir arbeiten hart daran, Bugs zu beheben und die Stabilität zu verbessern  
- 💪 **Wir brauchen deine Hilfe!** Bitte teste die App intensiv und melde jeden Fehler über GitHub Issues  
- 🤝 **Community-Zusammenarbeit willkommen** – Bug-Fixes und Feature-Vorschläge werden nach Review akzeptiert

---

## 🔍 Was ist BETA?

**Beta** bedeutet "Testphase" – die App ist funktional, aber nicht stabil. Wir bitten um intensives Testing durch die Community.

### Test-Bereich:

| Bereich | Status |
|---------|--------|
| **GSX-Integration** | ✅ Kernfunktionalität vorhanden, Fehlerbehandlung verbessern |
| **Medien-Player** | ⏳ In Entwicklung – Filme/Serien/Music soon |
| **Accessibility** | ⏳ Wird hinzugefügt (Aria-Labels, Screen Reader Support) |
| **Zero-Downtime Updates** | ⏳ Rollback-Funktion testen |

---

## 🎯 Test-Szenarien:

### 1. Grundfunktionalität testen:
- Starte App mit `node server.js` oder `./start.sh`
- Öffne `http://localhost:8080` im Browser
- Verifiziere: Home Screen, Fluginformationen, Medien-Player (falls verfügbar)

### 2. Edge Cases finden:
- Teste unter verschiedenen Betriebssystemen (Windows, macOS, Linux)
- Teste mit verschiedenen Browsern (Chrome, Firefox, Safari, Edge)
- Prüfe auf Mobile/Touchscreen-Displays

### 3. GSX Remote API testen:
- Verbinde mit Couatl (`ws://localhost:<gsx-port>`)
- Teste Service Trigger (Catering, Boarding, Departure)
- Prüfe Response Codes und Error Handling

---

## 🐛 Bug Reporten:

### Schritte zum Reporting:

1. **GitHub Issue öffnen** mit `[Bug] <Beschreibung>`
2. Reproduktionsschritte bereitstellen
3. Umgebungsinformationen (Browser/OS/Version) angeben
4. Log-Ausgaben (optional, falls vorhanden)

### Beispiel-Bug Report:

```markdown
### Title
[BUG] Medien-Player öffnet sich nicht nach Klick auf "Filme & Serien"

### Steps to Reproduce:
1. Starte `node server.js`
2. Öffne http://localhost:8080
3. Klicke auf "Filme & Serien" Tile
4. Browser zeigt Fehler oder keine Reaktion

### Expected Behavior:
- Medien-Screen sollte öffnen mit Filmliste

### Actual Behavior:
- Error im Console oder Screen bleibt leer

### Environment:
- OS: Linux (Ubuntu 22.04)
- Browser: Chrome 120
- Node Version: v18.20.0
```

---

## 🔒 Security-Hinweis:

Da die App Read-Only Public ist:

- ❌ **Keine sensiblen Daten** in der App speichern
- ✅ **Code Review** durch Community willkommen  
- ⚠️ **Production-Nutzung auf eigene Gefahr** – BETA ist nicht für kritische Systeme

---

## 📞 Kontakt & Feedback:

- **GitHub Issues:** https://github.com/chris1971nrw/ife-hub/issues
- **Email (kommerzielle Anfragen):** `ife-hub-support@example.dev`
- **Community Discord:** (wird hinzugefügt)

---

[⚠️ Back to README](../README.md) | [📖 Files Documentation](./FILES.md)
