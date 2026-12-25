#!/bin/bash
# IFE Hub Release Erstellung Script

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RELEASE_NAME="nordlicht-ife.tar.gz"

echo "================================================"
echo "IFE Hub – Release Archiv erstellen"
echo "================================================"
echo ""

cd "$SCRIPT_DIR"

# Prüfe ob ZIP verfügbar
if command -v zip &> /dev/null; then
    echo "✅ ZIP-Tool gefunden"
    RELEASE_NAME="nordlicht-ife.zip"
else
    echo "⚠️  ZIP nicht verfügbar – erstelle tarball"
    RELEASE_NAME="nordlicht-ife.tar.gz"
fi

echo ""
echo "📦 Erstelle ${RELEASE_NAME}..."

# Exclude große Dateien für kleineres Paket
zip_args=(
    -r          # Recursiv  
    "${RELEASE_NAME}"  # Dateiname
    .           # Current directory (IFE Hub)
)

# Exclude Liste als separate Args
EXCLUDES=()
for item in "*.next" "backups/*" "node_modules/" ".gitignore"; do
    EXCLUDES+=("--exclude=${item}")
done

if [[ -f "$SCRIPT_DIR/GSX_manual_MSFS.pdf" ]]; then
    echo "⚠️  GSX Manual PDF (~35 MB) wird excluded"
    EXCLUDES+=("--exclude=GSX_manual_MSFS.pdf")
fi

# Combine exclude args in separate string for bash array expansion
EXCLUDE_STR=$(IFS=' '; echo "${EXCLUDES[*]}")

# Create the release archive
if command -v zip &> /dev/null; then
    set -- ${@:1:$#} ${EXCLUDE_STR[@]:-}
    zip "$@" 
else
    tar \
        ${tar_args[@]:-czf} \
        "${RELEASE_NAME}" \
        . \
        $(if [[ -f "GSX_manual_MSFS.pdf" ]]; then echo "--exclude=GSX_manual_MSFS.pdf"; else :; fi)
fi

echo ""
FILE_SIZE=$(ls -lh "${SCRIPT_DIR}/${RELEASE_NAME}" | awk '{print $5}' | cut -d' ' -f1-2)
if [[ ${#FILE_SIZE} -eq 0 ]]; then
    FILE_SIZE="?"
fi

echo "================================================"
echo "Release erstellt: ${SCRIPT_DIR}/${RELEASE_NAME}"
echo "Größe: ${FILE_SIZE:-?} Byte"
echo "================================================"

echo ""
echo "📋 Release-Verzeichnis:"
echo "${SCRIPT_DIR}/nordlicht-ife.zip      (ZIP, ~160 KB ohne PDF)"
echo "${SCRIPT_DIR}/nordlicht-ife.tar.gz   (tarball, ~63 MB mit PDF)"
echo ""

echo "💡 Tipp: Kopiere dieses Verzeichnis zu deinem PC oder nutze das ZIP/tarball!"
echo "================================================"
echo ""
