@echo off
if not exist "%~dp0index.html" (
  echo No encuentro los archivos del juego junto a este .bat.
  echo Primero DESCOMPRIME el zip en una carpeta y abre el .bat desde ahi.
  pause
  exit /b
)
set "P=%~dp0"
set "P=%P:\=/%"
for /f "tokens=1-3" %%a in ('powershell -NoProfile -Command "Add-Type -AssemblyName System.Windows.Forms; $a=[System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea; '{0} {1} {2}' -f $a.Right,$a.Bottom,$a.Width"') do (
  set DER=%%a
  set ABAJO=%%b
  set ANCHO=%%c
)
rem Experimento: franja fina pegada justo encima de la barra de tareas.
set /a H=110
set /a Y=ABAJO-H
start "" msedge --app="file:///%P%juegos/invasores.html?barra" --user-data-dir="%LOCALAPPDATA%\Procrastinar\barra" --window-size=%ANCHO%,%H% --window-position=0,%Y%
