const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const BotManager = require('./bot.js');

let mainWindow;
let botManager;

function createWindow() {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js') // We'll create this for secure IPC
    },
    title: 'Local Bot Client',
    icon: path.join(__dirname, 'assets', 'icon.png') // Optional icon
  });

  // Load the app's index.html
  mainWindow.loadFile('index.html');

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  // Initialize bot manager
  botManager = new BotManager();
  botManager.init();

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
    if (botManager) {
      botManager.cleanup();
    }
  });
}

// App event listeners
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers for communication with renderer
ipcMain.handle('get-guilds', async () => {
  return botManager.getGuilds();
});

ipcMain.handle('get-channels', async (event, guildId) => {
  return botManager.getChannels(guildId);
});

ipcMain.handle('send-message', async (event, channelId, message) => {
  return botManager.sendMessage(channelId, message);
});

ipcMain.handle('get-logs', () => {
  return botManager.getLogs();
});

ipcMain.handle('get-bots', () => {
  return botManager.getBotConfigs();
});

ipcMain.handle('switch-bot', (event, botId) => {
  botManager.switchBot(botId);
});

ipcMain.handle('reconnect-bot', () => {
  botManager.reconnect();
});

ipcMain.handle('save-bot-config', async (event, token, name) => {
  return botManager.saveBotConfig(token, name);
});

ipcMain.handle('get-stored-tokens', async () => {
  return botManager.getStoredTokens();
});

ipcMain.handle('clear-all-data', async () => {
  return botManager.clearAllData();
});

ipcMain.handle('start-discord-oauth', async () => {
  // For desktop app, open browser for OAuth
  const { shell } = require('electron');
  const clientId = process.env.DISCORD_CLIENT_ID || 'YOUR_DISCORD_CLIENT_ID';
  const redirectUri = encodeURIComponent('http://localhost:3000/oauth/callback');
  const scope = 'identify';
  const oauthUrl = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;

  shell.openExternal(oauthUrl);
  return true;
});