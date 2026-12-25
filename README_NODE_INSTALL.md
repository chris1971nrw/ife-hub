# Node.js Installation für IFE Hub

## 📋 Voraussetzungen

**Node.js ist erforderlich:** Mindestens `v16.x` oder höher (empfohlen: `v20+`)

Dieses Dokument erklärt, wie du Node.js auf deinem System installierst.

---

## 🔧 Installation nach Betriebssystem

### Linux (Debian/Ubuntu)

```bash
# Methode 1: Offizielles NodeSource Repository (Empfohlen)
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - \u0026\u0026 sudo apt-get install -y nodejs

# Nach Installation prüfen
node --version      # Sollte v16.x oder höher zeigen
```

### Linux (RHEL/CentOS/Fedora)

```bash
sudo yum install -y https://rpm.nodesource.com/setup_lts.x \u0026\u0026 sudo yum install -y nodejs
# Oder mit dnf:
sudo dnf install -y https://rpm.nodesource.com/setup_lts.x \u0026\u0026 sudo dnf install -y nodejs

node --version      # Sollte v16.x oder höher zeigen
```

### macOS (Homebrew)

```bash
# Homebrew installieren falls noch nicht vorhanden:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Node.js installieren:
brew install node

node --version      # Sollte v16.x oder höher zeigen
```

### macOS (MacPorts)

```bash
sudo port selfupdate \u0026\u0026 sudo port install nodejs
node --version
```

### Windows (Manueller Install)

1. Besuche https://nodejs.org/
2. Klicke auf den grauen **Download** Button
3. Führe den Installer aus
4. Starte deinen PC neu

**Nach Installation:**  
Öffne eine neue Command Prompt/Terminal und tippe:

```bash
node --version      # Sollte v16.x oder höher zeigen
npm --version       # npm 8.x oder höher sollte angezeigt werden
```

### Windows (PowerShell/WSL)

```powershell
# PowerShell installieren Node.js global:
npm install -g win-node

# ODER mit Scoop:
scoop install nodejs

# Nach Installation prüfen:
node --version      # Sollte v16.x oder höher zeigen
```

### Windows (Chocolatey)

```powershell
choco install nodejs-lts
node --version      # Sollte v16.x oder höher zeigen
```

### Linux/macOS/Windows (nvm - Node Version Manager)

```bash
# NVM installieren (empfohlen für multiple Node-Versionen):
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash

# Node.js LTS installieren:
source ~/.bashrc || source ~/.zshrc  # Load nvm
nvm install --lts \u0026\u0026 nvm alias default 'lts/*' \u0026\u0026 nvm use default

node --version      # Sollte v16.x oder höher zeigen
```

---

## ✅ Installation prüfen

Nach erfolgreicher Installation:

```bash
node --version      # Beispiel: v24.22.1 (oder v18.x, v20.x)
npm --version       # Beispiel: 10.9.0 oder höher

# Optional: NPM Registry Mirror für Europa/Deutschland:
npm config set registry https://registry.npmmirror.com
```

---

## 🚫 Fehlerbehebung

### "command not found: node" (Linux/macOS)

Füge `~/.bashrc` hinzu oder reloaden Source-Datei:

```bash
source ~/.bashrc     # Linux/Bash
source ~/.zshrc      # macOS/Zsh
```

### "module not found: 'fs'" (Node Version zu alt)

Update auf `v16.x` oder höher:

```bash
# Check current version:
node --version

# Install update wenn v\u003c16:
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - \u0026\u0026 sudo apt-get install -y nodejs
```

### NPM registry langsam (Europa/Deutschland)

Setze Registry-Mirror für bessere Performance:

```bash
npm config set registry https://registry.npmmirror.com
npm config set save-exact true
```

---

## 📚 Ressourcen

- **Offizieller Node.js Download:** https://nodejs.org/  
- **NVM (Node Version Manager):** https://github.com/nvm-sh/nvm  
- **NodeSource Repository:** https://nodesource.com/products/community-packages  
- **npm Registry Mirror:** https://registry.npmmirror.com  

---

**Nach erfolgreicher Installation kannst du `./start.sh` oder `node server.js` verwenden!** 🚀
