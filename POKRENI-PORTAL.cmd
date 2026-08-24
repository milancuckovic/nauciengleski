@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Instaliram zavisnosti...
  call npm.cmd install || goto :error
)
echo Portal ce biti dostupan na http://localhost:3000/
start "" "http://localhost:3000/"
call npm.cmd run dev
goto :eof
:error
echo.
echo Pokretanje nije uspelo. Proverite da li je instaliran Node.js 20 ili noviji.
pause
