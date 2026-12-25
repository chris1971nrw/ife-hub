# Optionale MSFS-2024-Bridge

Die Web-App läuft ohne diese Bridge im Demo-Modus. Für echte Flugdaten aus MSFS 2024:

1. `pip install SimConnect`
2. MSFS 2024 starten und einen Flug laden
3. `python bridge/msfs_bridge.py`

Die Bridge liest SimConnect-Variablen und schickt sie per HTTP-POST an
`http://127.0.0.1:8080/api/telemetry`. Der Server verteilt sie per WebSocket
an alle geöffneten Ansichten (Fluggast + Pilotenhilfe).

Hinweise:
- SimConnect-Variablenamen können je nach MSFS-Version/Flugzeug abweichen.
- Das Anschnallzeichen wird, falls verfügbar, als `seatbelt_sign` mitgesendet.
- Distanz/ETA werden in der App aus der SimBrief-Route berechnet, sofern
  `distance_remaining_nm`/`eta_minutes` nicht von der Bridge geliefert werden.
- Wer eine andere Sprache/Anbindung nutzt, kann dasselbe JSON-Schema einfach
  selbst an `/api/telemetry` posten.
