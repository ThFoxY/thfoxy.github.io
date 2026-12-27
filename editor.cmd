@echo off
rem Starts the local editor: dev server in the background, then Chrome (the editor needs its file access API).
rem shortcut: assumes port 4321 is free, read the URL from .astro/dev.json if another project uses it.
cd /d "%~dp0"
call npx astro dev --background || (pause & exit /b 1)
start "" chrome "http://localhost:4321/admin/index.html"
