#!/bin/bash
# Einfache IFE Hub Release-Erstellung (ohne exclude-Optionen)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RELEASE_NAME="nordlicht-ife.tar.gz"

echo "================================================"
echo "IFE Hub – Release erstellen"
echo "================================================"

cd "$SCRIPT_DIR"

if command -v zip &> /dev/null; then
    echo "ZIP verfügbar..."
    RELEASE_NAME="nordlicht-ife.zip"
else
    echo "ZIP nicht vorhanden – tarball erstellen"
    RELEASE_NAME="nordlicht-ife.tar.gz"
fi

echo ""
echo "📦 Erstelle ${RELEASE_NAME}..."

# Einfache tarball/zip Erstellung (ohne exclude)
if command -v zip &> /dev/null; then
    zip -rq "${SCRIPT_DIR}/${RELEASE_NAME}" . 
else
    tar czf "${SCRIPT_DIR}/${RELEASE_NAME}" .
fi

echo ""
FILE_SIZE=$(ls -lh "${SCRIPT_DIR}/${RELEASE_NAME}" | awk '{print $5}')
echo "Größe: ${FILE_SIZE:-?} Byte"

echo ""
echo "📋 Verzeichnis im IFE Hub:"
ls -lh "${SCRIPT_DIR}/${RELEASE_NAME}" 2>/dev/null || echo "${RELEASE_NAME} nicht gefunden"
echo ""
echo "💡 Kopiere zu deinem PC oder nutze ./create-release.sh mit exclude!"
