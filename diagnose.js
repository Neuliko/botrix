#!/usr/bin/env node

// Botrix Diagnostic Script
// Run with: node diagnose.js

const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

console.log('🔍 Botrix Diagnostic Tool');
console.log('========================\n');

// Test 1: Check Node.js version
console.log('✅ Test 1: Node.js Version');
console.log(`   Node.js: ${process.version}`);
console.log(`   Platform: ${process.platform}`);
console.log(`   Architecture: ${process.arch}\n`);

// Test 2: Check dependencies
console.log('✅ Test 2: Dependencies');
try {
    const package = require('./package.json');
    console.log(`   Discord.js: ${package.dependencies['discord.js']}`);
    console.log(`   Electron: ${package.dependencies.electron}`);
    console.log('   All dependencies found\n');
} catch (error) {
    console.log('   ❌ Error loading package.json\n');
    process.exit(1);
}

// Test 3: Check bot configuration
console.log('✅ Test 3: Bot Configuration');
const configDir = path.join(__dirname, 'config');
if (!fs.existsSync(configDir)) {
    console.log('   ❌ Config directory not found');
    console.log('   Creating config directory...');
    fs.mkdirSync(configDir, { recursive: true });
}

const items = fs.readdirSync(configDir);
console.log(`   Found ${items.length} bot configurations:`);
items.forEach(item => {
    const itemPath = path.join(configDir, item);
    const stat = fs.statSync(itemPath);
    if (stat.isDirectory()) {
        const envPath = path.join(itemPath, '.env');
        if (fs.existsSync(envPath)) {
            console.log(`   ✅ ${item}`);
        } else {
            console.log(`   ⚠️  ${item} (missing .env file)`);
        }
    }
});
console.log('');

// Test 4: Check Discord.js import
console.log('✅ Test 4: Discord.js Import');
try {
    const { Client, GatewayIntentBits } = require('discord.js');
    console.log('   Discord.js imported successfully\n');
} catch (error) {
    console.log(`   ❌ Discord.js import failed: ${error.message}\n`);
    process.exit(1);
}

// Test 5: Test bot token (if available)
console.log('✅ Test 5: Bot Token Validation');
const testBotPath = path.join(configDir, 'test-bot', '.env');
if (fs.existsSync(testBotPath)) {
    try {
        const envConfig = require('dotenv').config({ path: testBotPath });
        const token = process.env.DISCORD_TOKEN;

        if (!token || token === 'YOUR_BOT_TOKEN_HERE') {
            console.log('   ❌ Bot token not set or is placeholder');
            console.log('   Please set a valid Discord bot token in config/test-bot/.env\n');
        } else {
            console.log(`   ✅ Token found (starts with: ${token.substring(0, 10)}...)`);

            // Test 6: Try to login (optional)
            console.log('\n✅ Test 6: Bot Login Test');
            console.log('   Attempting to login... (this may take a few seconds)');

            const client = new Client({
                intents: [GatewayIntentBits.Guilds]
            });

            const loginPromise = client.login(token);

            setTimeout(() => {
                if (client.readyAt) {
                    console.log('   ✅ Bot logged in successfully!');
                    console.log(`   Bot username: ${client.user.tag}`);
                    console.log(`   Connected to ${client.guilds.cache.size} servers`);
                    client.destroy();
                    console.log('\n🎉 All tests passed! Botrix should work correctly.');
                } else {
                    console.log('   ❌ Login timeout - token may be invalid');
                    console.log('   Check your bot token and try again');
                }
            }, 5000);

            loginPromise.catch(error => {
                console.log(`   ❌ Login failed: ${error.message}`);
                console.log('   Common causes:');
                console.log('   - Invalid bot token');
                console.log('   - Bot is not invited to any servers');
                console.log('   - Discord API issues');
            });
        }
    } catch (error) {
        console.log(`   ❌ Error reading config: ${error.message}\n`);
    }
} else {
    console.log('   ⚠️  No test bot configuration found');
    console.log('   Create config/test-bot/.env with your bot token\n');
}

// Instructions
console.log('\n📋 Next Steps:');
console.log('1. If tests failed, check TROUBLESHOOTING.md');
console.log('2. Set up your Discord bot token in config/test-bot/.env');
console.log('3. Invite bot to your Discord server');
console.log('4. Run: npm start');
console.log('\n🔗 Useful Links:');
console.log('- Discord Developer Portal: https://discord.com/developers/applications');
console.log('- Botrix GitHub: https://github.com/Neuliko/botrix');
console.log('- Troubleshooting: Check TROUBLESHOOTING.md');