@echo off
echo ========================================
echo    Botrix EXE Builder for Windows
echo ========================================
echo.

echo Step 1: Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)
echo ✓ Node.js found
echo.

echo Step 2: Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm not found!
    pause
    exit /b 1
)
echo ✓ npm found
echo.

echo Step 3: Cleaning previous builds...
if exist dist rmdir /s /q dist
if exist build rmdir /s /q build
echo ✓ Cleaned previous builds
echo.

echo Step 4: Installing dependencies...
echo This may take a few minutes...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed
echo.

echo Step 5: Running diagnostics...
npm run diagnose
echo ✓ Diagnostics completed
echo.

echo Step 6: Building EXE file...
echo This will create a Windows installer (.exe)
echo Building may take 5-10 minutes...
npm run build:win
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    echo.
    echo Common solutions:
    echo 1. Run as Administrator
    echo 2. Install Windows Build Tools: npm install -g windows-build-tools
    echo 3. Clear npm cache: npm cache clean --force
    echo 4. Reinstall dependencies: npm install
    pause
    exit /b 1
)
echo ✓ Build completed successfully!
echo.

echo Step 7: Checking build output...
if exist dist (
    echo ✓ Build files created:
    dir /b dist
) else (
    echo ERROR: No build output found!
    pause
    exit /b 1
)
echo.

echo ========================================
echo         BUILD SUCCESSFUL!
echo ========================================
echo.
echo Your Botrix EXE file is ready!
echo.
echo Files created in 'dist' folder:
dir /b dist
echo.
echo To install Botrix:
echo 1. Go to the 'dist' folder
echo 2. Run the .exe installer
echo 3. Follow the installation wizard
echo.
echo After installation, Botrix will be available in your Start Menu!
echo.
echo Need help? Check TROUBLESHOOTING.md or run 'npm run diagnose'
echo.
pause