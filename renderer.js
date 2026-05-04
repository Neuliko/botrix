// renderer.js - UI logic for the Electron app and web app

let selectedGuildId = null;
let selectedChannelId = null;
let currentBotId = null;

// Check if running in Electron or web
const isElectron = typeof window.electronAPI !== 'undefined';

// API wrapper for Electron and web
const api = {
  async getGuilds() {
    if (isElectron) {
      return window.electronAPI.getGuilds();
    } else {
      const response = await fetch('/api/guilds');
      return response.json();
    }
  },

  async getChannels(guildId) {
    if (isElectron) {
      return window.electronAPI.getChannels(guildId);
    } else {
      const response = await fetch(`/api/channels/${guildId}`);
      return response.json();
    }
  },

  async sendMessage(channelId, message) {
    if (isElectron) {
      return window.electronAPI.sendMessage(channelId, message);
    } else {
      const response = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelId, message })
      });
      const result = await response.json();
      return result.success;
    }
  },

  async getLogs() {
    if (isElectron) {
      return window.electronAPI.getLogs();
    } else {
      const response = await fetch('/api/logs');
      return response.json();
    }
  },

  async getBots() {
    if (isElectron) {
      return window.electronAPI.getBots();
    } else {
      const response = await fetch('/api/bots');
      return response.json();
    }
  },

  async switchBot(botId) {
    if (isElectron) {
      return window.electronAPI.switchBot(botId);
    } else {
      const response = await fetch('/api/switch-bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botId })
      });
      return response.json();
    }
  },

  async reconnectBot() {
    if (isElectron) {
      return window.electronAPI.reconnectBot();
    } else {
      const response = await fetch('/api/reconnect', { method: 'POST' });
      return response.json();
    }
  }
};

// DOM elements
const botSelect = document.getElementById('bot-select');
const reconnectBtn = document.getElementById('reconnect-btn');
const guildsContainer = document.getElementById('guilds');
const channelsContainer = document.getElementById('channels');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const chatMessages = document.getElementById('chat-messages');
const logsContainer = document.getElementById('logs');

// Initialize the app
async function init() {
    await loadBots();
    await loadGuilds();
    startLogUpdates();
}

// Load available bots
async function loadBots() {
    try {
        const bots = await api.getBots();
        botSelect.innerHTML = '<option value="">Select Bot</option>';
        bots.forEach(bot => {
            const option = document.createElement('option');
            option.value = bot.id;
            option.textContent = bot.name;
            botSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading bots:', error);
    }
}

// Load guilds (servers)
async function loadGuilds() {
    try {
        const guilds = await api.getGuilds();
        guildsContainer.innerHTML = '';
        guilds.forEach(guild => {
            const guildElement = document.createElement('div');
            guildElement.className = 'guild-item';
            guildElement.textContent = guild.name;
            guildElement.dataset.guildId = guild.id;
            guildElement.addEventListener('click', () => selectGuild(guild.id));
            guildsContainer.appendChild(guildElement);
        });
    } catch (error) {
        console.error('Error loading guilds:', error);
    }
}

// Select a guild and load its channels
async function selectGuild(guildId) {
    selectedGuildId = guildId;
    selectedChannelId = null;

    // Update UI
    document.querySelectorAll('.guild-item').forEach(item => {
        item.classList.remove('selected');
    });
    document.querySelector(`[data-guild-id="${guildId}"]`).classList.add('selected');

    // Load channels
    try {
        const channels = await api.getChannels(guildId);
        channelsContainer.innerHTML = '';
        channels.forEach(channel => {
            const channelElement = document.createElement('div');
            channelElement.className = 'channel-item';
            channelElement.textContent = `#${channel.name}`;
            channelElement.dataset.channelId = channel.id;
            channelElement.addEventListener('click', () => selectChannel(channel.id));
            channelsContainer.appendChild(channelElement);
        });
    } catch (error) {
        console.error('Error loading channels:', error);
    }
}

// Select a channel
function selectChannel(channelId) {
    selectedChannelId = channelId;

    // Update UI
    document.querySelectorAll('.channel-item').forEach(item => {
        item.classList.remove('selected');
    });
    document.querySelector(`[data-channel-id="${channelId}"]`).classList.add('selected');

    // Clear chat messages and show channel selected
    chatMessages.innerHTML = `
        <div class="welcome-message">
            <p>Channel selected! You can now send messages.</p>
        </div>
    `;
}

// Send a message
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message || !selectedChannelId) return;

    try {
        const success = await api.sendMessage(selectedChannelId, message);
        if (success) {
            messageInput.value = '';
            // Add message to chat (optional, since bot events will be logged)
            addChatMessage('You', message);
        }
    } catch (error) {
        console.error('Error sending message:', error);
    }
}

// Add a message to the chat display
function addChatMessage(author, content) {
    const messageElement = document.createElement('div');
    messageElement.className = 'chat-message';
    messageElement.innerHTML = `
        <strong>${author}:</strong> ${content}
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Update logs display
async function updateLogs() {
    try {
        const logs = await api.getLogs();
        logsContainer.innerHTML = '';
        logs.forEach(log => {
            const logElement = document.createElement('div');
            logElement.className = 'log-entry';
            if (log.includes('error') || log.includes('Error')) {
                logElement.classList.add('error');
            } else if (log.includes('ready') || log.includes('sent')) {
                logElement.classList.add('success');
            }
            logElement.textContent = log;
            logsContainer.appendChild(logElement);
        });
        logsContainer.scrollTop = logsContainer.scrollHeight;
    } catch (error) {
        console.error('Error updating logs:', error);
    }
}

// Start periodic log updates
function startLogUpdates() {
    updateLogs();
    setInterval(updateLogs, 1000); // Update every second
}

// Event listeners
botSelect.addEventListener('change', async (e) => {
    const botId = e.target.value;
    if (botId) {
        currentBotId = botId;
        await api.switchBot(botId);
        await loadGuilds();
    }
});

reconnectBtn.addEventListener('click', async () => {
    await api.reconnectBot();
});

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('public/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered');
            })
            .catch(error => {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);