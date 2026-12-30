@echo off
cd /d "%~dp0"
python runtime.py || exit /b 1
python pack.py || exit /b 1
call compile.bat || exit /b 1
python pack.py pack || exit /b 1
python verify.py || exit /b 1
