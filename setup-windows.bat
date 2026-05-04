@echo off
echo ========================================
echo  Botrix Quick Setup for Windows
echo ========================================
echo.

echo Step 1: Installing dependencies...
echo.
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo.
echo Dependencies installed successfully!
echo.

echo Step 2: Running quick fix...
echo.
call npm run fix
echo.

echo Step 3: Running diagnostic...
echo.
call npm run diagnose
echo.

echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit config\test-bot\.env with your Discord bot token
echo 2. Invite your bot to a Discord server
echo 3. Run: npm start
echo.
echo For help, check TROUBLESHOOTING.md
echo.
pause