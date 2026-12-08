@echo off
cd /d "%~dp0"
set SKIP_IMAGE_OPTIMIZE=1

if exist .env (
  echo Using CLOUDFLARE_API_TOKEN from .env ...
  call npm run deploy:token
  if not errorlevel 1 goto done
)

echo.
echo Wrangler is NOT logged in on this PC. Fastest fix:
echo   1. Open FIX-NOW-60SEC.md  OR paste cloudflare-dashboard-worker.js in Cloudflare Edit code
echo   2. OR create .env with CLOUDFLARE_API_TOKEN and run this script again
echo.
echo Trying interactive login anyway ...
call npx wrangler login
if errorlevel 1 goto fail
call npm run deploy:live
if errorlevel 1 goto fail

:done
echo.
echo Open https://overwatch2hacksnet.umaimaroziroti.workers.dev/
pause
exit /b 0

:fail
echo Deploy failed. Use FIX-NOW-60SEC.md (paste worker in dashboard).
pause
exit /b 1