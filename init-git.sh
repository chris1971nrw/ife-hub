#!/bin/bash
# IFE Hub Git Initialisierung-Skript

set -e

echo "================================================"
echo "IFE Hub – Git Repository Initialisierung"
echo "================================================"
echo ""

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$SCRIPT_DIR"
GIT_ROOT="$REPO_DIR"

# 1. Git initisieren (falls noch nicht)
if [ ! -d ".git" ]; then
    echo "📦 Initialisiere Git-Repository..."
    git init
    git lfs install  # Optional für große Assets
else
    echo "✅ Git-Repository bereits existiert"
fi

echo ""

# 2. Status prüfen
echo "📋 Verzeichnisstatus:"
git status --short | head -5
git add .
git status --short
echo ""

# 3. Uncommitted Changes anzeigen
echo "🔍 Nicht-committete Dateien:"
if [ "$(git diff --cached)" ]; then
    echo "⚠️  HINWEIS: Änderungen vorhanden – Committen erforderlich!"
else
    echo "✅ Keine ungecommiteten Änderungen"
fi

# 4. Erstes Commit (optional)
echo ""
read -p "Wollen Sie jetzt committen? (y/n): " COMMIT_CONFIRM
if [ "$COMMIT_CONFIRM" = "y" ]; then
    git add .
    git commit -m "Initial commit – IFE Hub v1.0.0 mit IFE Hub Branding und Read-Only Policy"
fi

# 5. Branch umbenennen
echo ""
git branch -M main
echo "✅ Main-Branch ist jetzt Haupt-Branch"

# 6. Git Remotes hinzufügen (optional)
echo ""
read -p "GitHub Repository URL? (oder 'skip' zum Überspringen): " GITHUB_URL
if [ "$GITHUB_URL" != "skip" ] && [ -n "$GITHUB_URL" ]; then
    git remote add origin "$GITHUB_URL" 2>/dev/null || echo "⚠️  Remote könnte nicht hinzugefügt werden (bereits existierend oder Netzwerkfehler)"
fi

# 7. .github Ordner Struktur prüfen
echo ""
echo "📂 Prüfe GitHub-Templates:"
if [ -f ".bug-report.yml" ] && [ -f ".feature-request.yml" ]; then
    echo "✅ Bug- und Feature-Templates vorhanden!"
else
    echo "⚠️  Templates könnten fehlten – manuell nach .github/ kopieren?"
fi

echo ""
echo "================================================"
echo "Git Repository Initialisierung abgeschlossen!"
echo "================================================"
echo ""
echo "Nächste Schritte:"
echo "1. git push origin main (falls Remote konfiguriert)"
echo "2. GitHub Settings: Branch Protection aktivieren"
echo "3. Repository als Public markieren für Community Access"
echo ""
echo "🔐 Copyright © 2026 IFE Hub Team. All Rights Reserved."
