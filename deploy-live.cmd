@echo off
cd /d "%~dp0"
echo === Cloudflare: replacing Hello World with your Astro site ===
call npx wrangler login
if errorlevel 1 exit /b 1
set SKIP_IMAGE_OPTIMIZE=1
call npm run deploy:live
if errorlevel 1 (
  echo.
  echo Deploy failed. Copy cloudflare-dashboard-worker.js into Cloudflare Quick edit if needed.
  pause
  exit /b 1
)
echo.
echo Done. Open https://overwatch2hacksnet.umaimaroziroti.workers.dev/
pause