@echo off
cd /d "%~dp0"
echo Starting Django server on http://127.0.0.1:8000/ ...
".\venv\Scripts\python.exe" manage.py runserver
pause
