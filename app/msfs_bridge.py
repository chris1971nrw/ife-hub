#!/usr/bin/env python3
"""
Optionale MSFS-2024-SimConnect-Bridge für Nordlicht IFE.

Voraussetzungen:
  pip install SimConnect
Läuft auf demselben Windows-PC wie MSFS und der lokale Server (Port 8080).
"""
import json
import math
import time
import urllib.request

try:
    from SimConnect import AircraftRequests, SimConnect
except ImportError:
    raise SystemExit("Bitte zuerst installieren: pip install SimConnect")

SERVER = "http://127.0.0.1:8080/api/telemetry"
UPDATE_INTERVAL = 0.5

sm = SimConnect()
aq = AircraftRequests(sm, _time=200)


def read(name, default=0.0):
    try:
        value = aq.get(name)
        if value is None:
            return default
        return value
    except Exception:
        return default


def main():
    last_phase = "Boarding"
    while True:
        try:
            lat = float(read("PLANE LATITUDE", 0.0))
            lon = float(read("PLANE LONGITUDE", 0.0))
            heading = float(read("PLANE HEADING DEGREES TRUE", 0.0))
            alt = float(read("PLANE ALTITUDE", 0.0))
            gs = float(read("GPS GROUND SPEED", 0.0))
            mach = float(read("AIRSPEED MACH", 0.0))
            oat = float(read("AMBIENT TEMPERATURE", 15.0))
            on_ground = bool(read("SIM ON GROUND", 1))
            atc_id = str(read("ATC ID", "") or "")
            vs = float(read("VERTICAL SPEED", 0.0))
            signs_raw = int(read("CABIN SEATBELT NO SMOKING SIGN", 0) or 0)
            seatbelt = signs_raw in (1, 2, 3)

            if on_ground:
                phase = "Taxi" if gs > 3 else ("Boarding" if gs < 1 else "Taxi")
            elif vs > 300 or alt < 10000 and gs > 100:
                phase = "Climb"
            elif vs < -300:
                phase = "Descent"
            else:
                phase = "Cruise"
            if on_ground and alt < 20 and gs < 1 and last_phase in ("Descent", "Climb"):
                phase = "Landed"
            last_phase = phase

            payload = {
                "latitude": lat,
                "longitude": lon,
                "heading": heading,
                "altitude_ft": alt,
                "groundspeed_kts": gs,
                "mach": mach,
                "outside_temp_c": oat,
                "flight_phase": phase,
                "seatbelt_sign": seatbelt,
                "on_ground": on_ground,
                "callsign": atc_id,
            }
            data = json.dumps(payload).encode("utf-8")
            req = urllib.request.Request(SERVER, data=data, headers={"Content-Type": "application/json"})
            try:
                urllib.request.urlopen(req, timeout=1).read()
            except Exception:
                pass
        except Exception as exc:
            print("Bridge-Fehler:", exc)
        time.sleep(UPDATE_INTERVAL)


if __name__ == "__main__":
    main()
