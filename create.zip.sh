#!/bin/bash
# Nordlicht IFE – ZIP erstellen (mit alternativen Methoden)

cd "$(dirname "$0")"

echo "📦 Nordlicht IFE Projekt-ZIP erstellen..."
echo ""
echo "Methode 1: Mit zip (falls installiert)"
if command -v zip &> /dev/null; then
    zip -r nordlicht-ife.zip . -x "*.next" || true
else
    echo ""
    echo "⚠️  'zip' nicht gefunden – alternative Methoden:"
    
    # Methode 2: Mit tar + gzip, dann manuell zu ZIP umbenennen (funktioniert auf meisten Linux)
    echo "Methode 2: Tarball erstellen (danach mit Online-Tool in ZIP konvertieren)"
    tar czf nordlicht-ife.tar.gz . -x "*.next"
    echo ""
    echo "✅ Projekt als 'nordlicht-ife.tar.gz' erstellt!"
    echo ""
    echo "Um zu ZIP umzuwandeln:"
    echo "  1. https://www.convertio.co/de/tar-to-zip.html oder similar Online-Tool"
    echo "  2. Auf deinem PC: tar -tzf nordlicht-ife.tar.gz (prüfen)"
    echo ""
fi

echo ""
echo "📋 Projekt-Inhalt:"
ls -la *.js *.json start.* app/*.html AGENTS.md 2>/dev/null | awk '{print $9, "$", $5}'
echo ""
echo "Größe:"
du -sh nordlicht-ife* 2>/dev/null || du -sh app/
