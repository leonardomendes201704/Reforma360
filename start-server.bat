@echo off
setlocal
cd /d "%~dp0"

set PORT=8765
set URL=http://127.0.0.1:%PORT%/pages/nova-simulacao.html

echo Liberando porta %PORT%...
powershell -NoProfile -Command "$p=%PORT%; Get-NetTCPConnection -LocalPort $p -ErrorAction SilentlyContinue | Where-Object { $_.OwningProcess -gt 0 } | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }"
timeout /t 1 /nobreak >nul

echo.
echo Servidor: %URL%
echo Pressione Ctrl+C para parar.
echo.
echo IMPORTANTE: use 127.0.0.1 (nao use localhost nesta maquina).
echo.

start "" "%URL%"
python -m http.server %PORT% --bind 127.0.0.1
