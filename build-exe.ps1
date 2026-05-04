# Botrix Build Script for Windows
# Run this in PowerShell as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    Botrix EXE Builder for Windows" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Step 1: Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found! Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Clean previous builds
Write-Host "Step 2: Cleaning previous builds..." -ForegroundColor Yellow
if (Test-Path "dist") {
    Remove-Item -Recurse -Force "dist"
    Write-Host "✓ Cleaned dist directory" -ForegroundColor Green
} else {
    Write-Host "✓ No previous dist directory found" -ForegroundColor Green
}

if (Test-Path "build") {
    Remove-Item -Recurse -Force "build"
    Write-Host "✓ Cleaned build directory" -ForegroundColor Green
} else {
    Write-Host "✓ No previous build directory found" -ForegroundColor Green
}

Write-Host ""

# Install dependencies
Write-Host "Step 3: Installing dependencies..." -ForegroundColor Yellow
Write-Host "This may take a few minutes..." -ForegroundColor Gray

try {
    npm install
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to install dependencies: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Run diagnostics
Write-Host "Step 4: Running diagnostics..." -ForegroundColor Yellow
try {
    npm run diagnose
    Write-Host "✓ Diagnostics completed" -ForegroundColor Green
} catch {
    Write-Host "⚠ Diagnostics had issues, but continuing..." -ForegroundColor Yellow
}

Write-Host ""

# Build the application
Write-Host "Step 5: Building EXE file..." -ForegroundColor Yellow
Write-Host "This will create a Windows installer (.exe)..." -ForegroundColor Gray
Write-Host "Building may take 5-10 minutes..." -ForegroundColor Gray

try {
    npm run build:win
    Write-Host "✓ Build completed successfully!" -ForegroundColor Green
} catch {
    Write-Host "✗ Build failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common solutions:" -ForegroundColor Yellow
    Write-Host "1. Run as Administrator" -ForegroundColor White
    Write-Host "2. Install Windows Build Tools: npm install -g windows-build-tools" -ForegroundColor White
    Write-Host "3. Clear npm cache: npm cache clean --force" -ForegroundColor White
    Write-Host "4. Reinstall dependencies: npm install" -ForegroundColor White
    exit 1
}

Write-Host ""

# Check build output
Write-Host "Step 6: Checking build output..." -ForegroundColor Yellow
if (Test-Path "dist") {
    $buildFiles = Get-ChildItem -Path "dist" -Recurse -File
    Write-Host "✓ Build files created:" -ForegroundColor Green
    foreach ($file in $buildFiles) {
        $size = [math]::Round($file.Length / 1MB, 2)
        Write-Host "  - $($file.Name) ($size MB)" -ForegroundColor White
    }
} else {
    Write-Host "✗ No build output found in dist directory" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Success message
Write-Host "========================================" -ForegroundColor Green
Write-Host "         BUILD SUCCESSFUL!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your Botrix EXE file is ready!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Files created in 'dist' folder:" -ForegroundColor White
Get-ChildItem -Path "dist" -File | ForEach-Object {
    Write-Host "• $($_.Name)" -ForegroundColor White
}
Write-Host ""
Write-Host "To install Botrix:" -ForegroundColor Yellow
Write-Host "1. Go to the 'dist' folder" -ForegroundColor White
Write-Host "2. Run the .exe installer" -ForegroundColor White
Write-Host "3. Follow the installation wizard" -ForegroundColor White
Write-Host ""
Write-Host "After installation, Botrix will be available in your Start Menu!" -ForegroundColor Green
Write-Host ""
Write-Host "Need help? Check TROUBLESHOOTING.md or run 'npm run diagnose'" -ForegroundColor Gray