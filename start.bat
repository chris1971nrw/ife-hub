@echo off
REM IFE Hub – Windows Startskript

echo ================================================
echo IFE Hub – Interactive Flight Entertainment
echo ================================================
echo.

REM Prüfe ob Node.js oder Bun verfügbar ist
for /f "tokens=*" %% in ('node --version 2^>nul ^| findstr /i /c:"v16."') do (
    echo Node.js gefunden!
    node server.js
    goto :eof
)

REM Prüfe ob bun verfügbar ist
if exist "\bun.exe" (
    echo Bun gefunden!
    bun run server.js
    goto :eof
)

echo ERROR: Weder Node.js noch Bun finden!
echo.
echo Bitte installiere Node.js oder Bun von: https://nodejs.org/
echo ODER https://bun.build/ (empfohlen für aarch64/musl)
echo.
echo Um dies automatisch zu installieren, verwende PowerShell:
echo   npm install -g win-node
echo   scoop install nodejs
echo   choco install nodejs-lts
echo.
pause
