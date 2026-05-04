#!/bin/bash

echo "========================================"
echo " Botrix Quick Setup for macOS/Linux"
echo "========================================"
echo

echo "Step 1: Installing dependencies..."
echo
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi
echo
echo "Dependencies installed successfully!"
echo

echo "Step 2: Running quick fix..."
echo
npm run fix
echo

echo "Step 3: Running diagnostic..."
echo
npm run diagnose
echo

echo "========================================"
echo " Setup Complete!"
echo "========================================"
echo
echo "Next steps:"
echo "1. Edit config/test-bot/.env with your Discord bot token"
echo "2. Invite your bot to a Discord server"
echo "3. Run: npm start"
echo
echo "For help, check TROUBLESHOOTING.md"
echo