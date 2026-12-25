# GSX Remote API – IFE Hub Couatl Integration

---

## 📌 Übersicht

Die GSX Integration erfolgt über die **Couatl Remote API v2** (WebSocket).  
IFE Hub kann Flugdienste auslösen (Catering, Boarding, Departure) und Status abfragen.

---

## 🔧 Konfiguration

### Port-Einstellung:

Der GSX-Port wird in `%APPDATA%\Virtuali\CouatlAddons.ini` gelesen:

```ini
[gsx]
remote_server_port=8744
```

**Default:** `8744` (falls nicht konfiguriert)

### Verbindungseinstellungen:

- **Protokoll:** WebSocket v1, JSON  
- **Trustzone:** localhost ist vertrauenswürdig  
- **Verbindungs-Kanäle:** `["state", "prompts", "toasts"]`

---

## 📨 Kommandos

### Service Trigger Beispiel:

```json
{
  "type": "command",
  "id": "<uuid>",
  "verb": "service.trigger",
  "args": { "service": "Catering" }
}
```

**Antwort:**

```json
{
  "type": "gsx-result",
  "id": "...",
  "ok": true,
  "payload": { "echo": "service.trigger", ... },
  "error": null
}
```

---

## 🔍 GSX Services:

| Service | Beschreibung | Verb |
|---------|--------------|------|
| `Boarding` | Gate öffnen für Passagiere | `open` / `close` |
| `Deboarding` | Flugzeug entleeren | `exit` / `cancel` |
| `Refueling` | Tanken durchführen | `service` |
| `Catering` | Kabineneinrichtung (Essen/Trinken) | `trigger` |
| `Departure` | Pushback (Startbereithalten) | `pushback` |
| `OperateJetways` | Podeste positionieren | `activate` / `deactivate` |
| `GPU` | Ground Power Unit ein-/ausschalten | `on` / `off` |
| `DeIce` | Enteisen (Winterbetrieb) | `apply` / `cancel` |
| `Water` | Wasserzufuhr für Toiletten | `fill` |
| `Lavatory` | WC-Anlage Status prüfen | `check` |
| `Cleaning` | Kabine reinigen lassen | `request` |

---

## 📊 Status-Werte:

| Status | Bedeutung |
|--------|-----------|
| `available` | Dienst verfügbar |
| `unavailable` | Dienst nicht verfügbar |
| `bypassed` | Dienst übersprungen (Bypass) |
| `requested` | Dienst angefordert |
| `performing` | Dienst wird ausgeführt |
| `completed` | Dienst abgeschlossen |
| `completing` | Dienst läuft gerade ab |
| `waiting` | Dienst wartet auf Befehl |

---

## 🧪 Testing

### Verbindungstest (curl + WebSocket):

```bash
# WebSocket-Verbinden mit Browser:
ws://localhost:8744/state

# Test-Kommando über Browser Console:
const ws = new WebSocket('ws://localhost:8744');
ws.onmessage = (e) => console.log(JSON.parse(e.data));
ws.send(JSON.stringify({
  "type": "command",
  "id": "test-123",
  "verb": "service.trigger",
  "args": { "service": "Catering" }
}));
```

### Response Codes:

| Code | Bedeutung | Aktion |
|------|-----------|--------|
| `ok: true` | Erfolgreich | Continue |
| `error: null` | Kein Fehler | OK |
| `ok: false` | Fehler | Error-Details in `error` Feld prüfen |

---

## 🔐 Sicherheit:

- ⚠️ **Nicht für Produktionssysteme** – GSX API nur in Test-Umgebungen verwenden
- ✅ **localhost Trustzone** – Nur lokale Verbindungen vertrauen (nicht extern)
- ✅ **API Token Validierung** bei `/api/update` Endpunkt

---

## 📚 Weiterführende Links:

- [Couatl Docs](https://couatl.dev/)  
- [GSX Remote API Spec](https://github.com/VirtualFlight/GSX-Couatl)  
- [IFE Hub GitHub](https://github.com/chris1971nrw/ife-hub)  

---

[📖 Back to README](../README.md) | [📁 FILES](./FILES.md) | [⚠️ BETA_README](./BETA_README.md)
