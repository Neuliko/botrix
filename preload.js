const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  getGuilds: () => ipcRenderer.invoke('get-guilds'),
  getChannels: (guildId) => ipcRenderer.invoke('get-channels', guildId),
  sendMessage: (channelId, message) => ipcRenderer.invoke('send-message', channelId, message),
  getLogs: () => ipcRenderer.invoke('get-logs'),
  getBots: () => ipcRenderer.invoke('get-bots'),
  switchBot: (botId) => ipcRenderer.invoke('switch-bot', botId),
  reconnectBot: () => ipcRenderer.invoke('reconnect-bot')
});