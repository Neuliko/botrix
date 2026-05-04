# Botrix Troubleshooting Guide

## Common Errors & Solutions

### ❌ Error: "Cannot find module 'discord.js'"
**Solution:**
```bash
npm install
```
Make sure all dependencies are installed.

### ❌ Error: "Authentication failed" or "Invalid token"
**Solution:** Your bot token is invalid or missing.

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Select your application or create a new one
3. Go to "Bot" section
4. Copy the "Token" (not the Client ID!)
5. Replace `YOUR_BOT_TOKEN_HERE` in `config/test-bot/.env` with your actual token

### ❌ Error: "Missing Permissions" or "Missing Access"
**Solution:** Your bot needs proper permissions in your Discord server.

1. In Discord Developer Portal → "OAuth2" → "URL Generator"
2. Select `bot` scope
3. Select these permissions:
   - ✅ Send Messages
   - ✅ Read Message History
   - ✅ View Channels
   - ✅ Use Slash Commands (optional)
4. Use the generated URL to invite the bot to your server

### ❌ Error: "Client is not logged in"
**Solution:** The bot token is not set correctly.

Check your `.env` file:
```env
DISCORD_TOKEN=your_actual_token_here
```
Make sure there are no extra spaces or quotes.

### ❌ Error: "Port 3000 already in use"
**Solution:** Another application is using port 3000.

For web version:
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
PORT=3001 npm run web
```

### ❌ Error: "Electron failed to install correctly"
**Solution:** Try reinstalling Electron.

```bash
npm uninstall electron
npm install electron
```

### ❌ Error: "Cannot read property 'guilds' of undefined"
**Solution:** The bot is not connected. Check:
1. Bot token is correct
2. Bot is online in your server
3. Bot has necessary permissions

### ❌ Error: "NODE_ENV is not recognized"
**Solution:** Use cross-platform scripts.

For Windows:
```bash
set NODE_ENV=development && npm run dev
```

For macOS/Linux:
```bash
NODE_ENV=development npm run dev
```

## Quick Test Commands

### Test 1: Check Node.js & npm
```bash
node --version
npm --version
```

### Test 2: Install Dependencies
```bash
npm install
```

### Test 3: Check Bot Configuration
```bash
# Should show your bot token (first few characters)
node -e "require('dotenv').config({path:'config/test-bot/.env'}); console.log('Token starts with:', process.env.DISCORD_TOKEN.substring(0, 10) + '...')"
```

### Test 4: Test Discord.js Import
```bash
node -e "const { Client } = require('discord.js'); console.log('Discord.js loaded successfully')"
```

### Test 5: Test Bot Connection
```bash
node -e "
const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config({path:'config/test-bot/.env'});
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.login(process.env.DISCORD_TOKEN).then(() => {
  console.log('Bot logged in successfully!');
  client.destroy();
}).catch(err => console.error('Login failed:', err.message));
"
```

## Step-by-Step Setup

### 1. Get Discord Bot Token
1. Visit https://discord.com/developers/applications
2. Click "New Application"
3. Name it "Botrix Test Bot"
4. Go to "Bot" section → "Add Bot"
5. Copy the token from "Token" field
6. Paste it in `config/test-bot/.env`

### 2. Invite Bot to Server
1. In Developer Portal → "OAuth2" → "URL Generator"
2. Select `bot` scope
3. Select permissions: Send Messages, Read Message History, View Channels
4. Copy the generated URL
5. Paste in browser and invite to your server

### 3. Test the Application
```bash
# Install dependencies
npm install

# Start the app
npm start
```

### 4. Verify Bot is Working
1. Open Botrix app
2. Select "test-bot" from dropdown
3. Click on your server
4. Click on a text channel
5. Type a message and press Enter
6. Check logs panel for confirmation

## Development Mode

For debugging with DevTools:
```bash
npm run dev
```

## Web Version (Alternative)

If Electron has issues:
```bash
npm run web
# Open http://localhost:3000
```

## Common Windows Issues

### Issue: "electron.exe has stopped working"
**Solution:**
```bash
# Clear electron cache
npm run build
```

### Issue: "MSVCP140.dll missing"
**Solution:** Install Visual C++ Redistributables
- Download from Microsoft website
- Or reinstall Node.js

## Need More Help?

1. Check the logs in Botrix app
2. Open DevTools (F12) for console errors
3. Verify your bot token is correct
4. Make sure bot is online in Discord
5. Check bot permissions in server settings

## Emergency Reset

If everything is broken:
```bash
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear config and start fresh
rm -rf config/
mkdir config
```

Then follow the setup steps again.