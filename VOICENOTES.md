# 🎤 Voice-Stimmen-Erweiterung

## Verbesserte Stimme-Auswahl

Die App unterstützt jetzt **bessere System-Stimmen** mit folgender Priorität:

1. **Google Text-to-Speech** (z.B. Google US English, Google Deutsch)
2. **Microsoft Azure Voices** (David, Zira, Hugo, Helena)
3. **Apple/Siri voices** (Samantha, Daniel, Raveena)
4. **Sonstige System-Stimmen** als Fallback

## Einstellungen umfassen:

- **Sprache auswählen**: DEUTSCH oder ENGLISCH
- **Stimme optimieren**: Automatic selection der besten verfügbaren Stimme
- **Pitch/Rate-Anpassung**: 0.96 Rate (etwas langsamer für natürlicheren Sound)

## Wie es funktioniert:

Die App scannt beim Start alle verfügbaren Stimmen und wählt automatisch die beste aus, basierend auf:
- Sprache (DEUTSCH oder ENGLISCH)
- Stimmetyp (Google > Microsoft > Apple > andere)
- Vorhandene system-stimmen

## Fallback-Strategie:

Wenn keine gute Stimme verfügbar ist, wird der Browser-default verwendet. Die Subtitle-Anzeige funktioniert immer.

