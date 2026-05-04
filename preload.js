const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Bot management
  getGuilds: () => ipcRenderer.invoke('get-guilds'),
  getChannels: (guildId) => ipcRenderer.invoke('get-channels', guildId),
  sendMessage: (channelId, message) => ipcRenderer.invoke('send-message', channelId, message),
  getLogs: () => ipcRenderer.invoke('get-logs'),
  getBots: () => ipcRenderer.invoke('get-bots'),
  switchBot: (botId) => ipcRenderer.invoke('switch-bot', botId),
  reconnectBot: () => ipcRenderer.invoke('reconnect-bot'),

  // Settings and token management
  saveBotConfig: (token, name) => ipcRenderer.invoke('save-bot-config', token, name),
  getStoredTokens: () => ipcRenderer.invoke('get-stored-tokens'),
  clearAllData: () => ipcRenderer.invoke('clear-all-data'),

  // OAuth functionality
  startDiscordOAuth: () => ipcRenderer.invoke('start-discord-oauth')
});