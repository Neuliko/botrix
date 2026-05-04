const express = require('express');
const path = require('path');
const BotManager = require('./bot.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname)));

// API routes
app.get('/api/guilds', async (req, res) => {
  try {
    const guilds = botManager.getGuilds();
    res.json(guilds);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/channels/:guildId', async (req, res) => {
  try {
    const channels = botManager.getChannels(req.params.guildId);
    res.json(channels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/send-message', express.json(), async (req, res) => {
  try {
    const { channelId, message } = req.body;
    const success = await botManager.sendMessage(channelId, message);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/logs', (req, res) => {
  const logs = botManager.getLogs();
  res.json(logs);
});

app.get('/api/bots', (req, res) => {
  const bots = botManager.getBotConfigs();
  res.json(bots);
});

app.post('/api/switch-bot', express.json(), (req, res) => {
  try {
    const { botId } = req.body;
    botManager.switchBot(botId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reconnect', (req, res) => {
  try {
    botManager.reconnect();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Serve index.html for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Initialize bot manager
const botManager = new BotManager();
botManager.init();

// Start server
app.listen(PORT, () => {
  console.log(`Local Bot Client web server running on http://localhost:${PORT}`);
  console.log('Access from mobile devices on the same network');
});