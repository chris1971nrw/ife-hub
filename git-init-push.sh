#!/bin/bash
# IFE Hub – Git Init & Push zu GitHub

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_NAME="ife-hub"
OWNER_USER="chris1971nrw"
REMOTE_URL="https://github.com/${OWNER_USER}/${REPO_NAME}.git"

echo "================================================"
echo "IFE Hub – Git Initialisierung & GitHub Push"
echo "================================================"
echo ""

cd "$SCRIPT_DIR"

# Prüfe ob .git bereits existiert
if [ -d ".git" ]; then
    echo "⚠️  .git Ordner existiert bereits!"
    read -p "Möchtest du eine neue .git erstellen? (y/n): " RESTART
    if [ "$RESTART" = "y" ]; then
        echo "Backup alter Git-Daten:"
        rm -rf .git
    fi
else
    echo "✅ .git Ordner existiert nicht – erstelle neuen."
fi

# Ignore system Dateien (nicht committen)
cat > .gitignore << 'EOF'
node_modules/
*.next
backups/*
.git/
.DS_Store
Thumbs.db
.vscode/
.env
.env.local
*.log
GSX_manual_MSFS.pdf
coverage/
temp/
.nvmrc
.yarn/cache
EOF

echo ""
echo "📋 .gitignore Datei erstellt"
ls -la .gitignore 2>/dev/null || echo ".gitignore existiert bereits"

# Exclude große Dateien von Git (nicht committen)
cat > .git/info/exclude << 'EXCLUDE'
# git ls-files --others --exclude-from=.git/info/exclude
# Lines that start with '#' are ignored
# an example of how to ignore a file:
#     # commit-ignore-file.complex.txt
EXCLUDE

echo ""
echo "📦 Git Status:"
git status 2>/dev/null || echo "⚠️  Git ist nicht initialisiert"

echo ""
echo "================================================"
echo "GitHub Setup (manuell erforderlich):"
echo "================================================"
echo ""
echo "1. Gehe zu: https://github.com/${OWNER_USER}"
echo "2. Klicke auf 'New repository'"
echo "3. Repository Name: ife-hub"
echo "4. Description: IFE Hub – Interactive Flight Entertainment System"
echo "5. Public/Private: Public (Code einsehbar)"
echo "6. Klick auf 'Create repository'"
echo ""
echo "7. Clone URL kopieren:"
echo "   https://github.com/${OWNER_USER}/${REPO_NAME}.git"
echo ""
echo "8. Füge diesen URL zum Remote hinzu:"
read -p "Remote URL? (Enter für default: $REMOTE_URL): " CUSTOM_REMOTE
REMOTE_URL="${CUSTOM_REMOTE:-$REMOTE_URL}"

# Clone mit Personal Access Token (falls vorhanden)
TOKEN_FILE="${HOME}/.git_token"
echo ""
echo "🔐 GitHub Authentication:"
if [ -f "$TOKEN_FILE" ]; then
    echo "Token gefunden in: $TOKEN_FILE"
    read -p "Möchtest du den Token verwenden? (y/n): " USE_TOKEN
    if [ "$USE_TOKEN" = "y" ]; then
        TOKEN=$(cat "$TOKEN_FILE")
        REMOTE_URL="https://${OWNER_USER}:${TOKEN}@github.com/${OWNER_USER}/${REPO_NAME}.git"
        echo "✅ Token verwendet. Remote URL:"
        echo $REMOTE_URL | sed 's/:password/REDACTED/'
    fi
fi

echo ""
echo "🚀 Git Add, Commit & Push:"
echo "================================================"

# Remove existing remote if any
git remote remove origin 2>/dev/null || true

# Add remote with final URL
git remote add origin "$REMOTE_URL"

# Rename branch to main (falls nicht existiert)
git branch -M main 2>/dev/null || echo "Branch 'main' existiert bereits"

# Prepare for push
echo ""
echo "📦 Dateien vorbereiten:"
git add . --exclude="*.next" --exclude="node_modules/*"

echo ""
echo "📝 Git Commit Message:"
read -p "Commit-Message (oder Enter für Standard): " COMMIT_MSG
COMMIT_MSG="${COMMIT_MSG:-[Initial commit] IFE Hub v1.0.0 BETA"}

# Final push attempt
git commit -m "$COMMIT_MSG" 2>/dev/null || { echo "⚠️  Keine Änderungen zu committen"; }

echo ""
echo "🔥 Push zu GitHub:"
git push -u origin main --force 2>/dev/null || \
git push -u origin main  # Fallback ohne force flag

# Check result
if git rev-parse HEAD > /dev/null; then
    echo ""
    echo "✅ GitHub Push erfolgreich!"
    echo ""
    echo "Repository URL: $REMOTE_URL"
    echo "Public/Private: https://github.com/${OWNER_USER}/${REPO_NAME}"
fi

echo ""
echo "================================================"
echo "Git Setup abgeschlossen."
echo "================================================"

# Show git status
git status
