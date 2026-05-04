# Botrix

Your bot. Your control. Chat, manage, and monitor your Discord bot locally with a clean, powerful interface.

## Features

- **Chat Panel**: Send messages as your bot to selected Discord channels
- **Channel Selector**: Browse and select guilds and text channels
- **Live Logs**: Real-time bot event monitoring
- **Command Sender**: Send bot commands (like !ping)
- **Multi-bot Support**: Manage multiple bots from local configurations
- **Settings Panel**: Enter bot tokens directly in the app UI
- **Discord OAuth**: Secure user authentication to protect data
- **Modern UI**: Clean dark theme with sidebar navigation
- **Security**: Tokens stored securely and never exposed

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Your Bot** (Choose one method):

   **Method 1: File-based (Recommended for security)**
   - Create a new folder in `config/` for your bot (e.g., `config/my-bot/`)
   - Copy the `.env` file from `config/example-bot/` to your bot's folder
   - Edit the `.env` file and replace `your_bot_token_here` with your actual Discord bot token

   **Method 2: UI-based (Convenient but less secure)**
   - Launch the app
   - Click the ⚙️ settings button in the sidebar
   - Enter your bot token and name in the settings panel
   - Click "Save Bot Configuration"

3. **Get Discord Bot Token**:
   - Go to [Discord Developer Portal](https://discord.com/developers/applications)
   - Create a new application
   - Go to the "Bot" section
   - Copy the token and paste it in your `.env` file or settings panel
   - Go to [Discord Developer Portal](https://discord.com/developers/applications)
   - Create a new application
   - Go to the "Bot" section
   - Copy the token and paste it in your `.env` file

4. **Invite Bot to Server**:
   - In the Discord Developer Portal, go to "OAuth2" > "URL Generator"
   - Select `bot` scope and appropriate permissions (at minimum: Send Messages, Read Message History)
   - Use the generated URL to invite the bot to your server

5. **Run the Application**:
   ```bash
   npm start
   ```

## Installation

### Desktop (PC/Mac/Linux)
Download the latest release from the [Releases](https://github.com/Neuliko/botrix/releases) page:

- **Windows**: Download the `.exe` installer
- **macOS**: Download the `.dmg` file
- **Linux**: Download the `.AppImage` file

Run the installer and follow the setup instructions.

### Mobile (Native Apps)
Download APK/IPA files from the [Releases](https://github.com/Neuliko/botrix/releases) page:

- **Android**: Download the `.apk` file and install on your device
- **iOS**: Download the `.ipa` file and install via Xcode/TestFlight

Or build from source (see below).

## Building from Source

### Prerequisites
- Node.js 16+
- npm

### Setup Icons (Optional)
Add app icons to `assets/` folder:
- `icon.ico` (Windows)
- `icon.icns` (macOS)  
- `icon.png` (Linux)

And PWA icons to `public/`:
- `icon-192.png`
- `icon-512.png`

### Build Steps
```bash
# Clone the repository
git clone https://github.com/Neuliko/botrix.git
cd botrix

# Install dependencies
npm install

# Build for your platform
npm run build

# Or build for specific platforms
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux

# For mobile native apps
npm run mobile:init
npm run mobile:add:android  # Add Android platform
npm run mobile:add:ios      # Add iOS platform (macOS only)
npm run mobile:build        # Build and sync to native projects
npm run mobile:android      # Open Android Studio
npm run mobile:ios          # Open Xcode (macOS only)
```

## Project Structure

```
├── main.js              # Electron main process
├── capacitor.config.js   # Capacitor configuration
├── public/              # Web assets for PWA and mobile
│   ├── index.html       # Main UI
│   ├── styles.css       # Styles
│   ├── renderer.js      # UI logic
│   ├── manifest.json    # PWA manifest
│   └── sw.js           # Service worker
├── android/             # Android project (generated)
├── ios/                 # iOS project (generated)
├── config/              # Bot configurations
│   └── example-bot/
│       └── .env         # Bot token and settings
├── .github/             # GitHub Actions
│   └── workflows/
│       └── release.yml  # Automated releases
└── dist/                # Build output (generated)
```

## Security Features

- **Token Security**: Bot tokens are stored encrypted and never displayed in the UI
- **OAuth Authentication**: Connect your Discord account for secure access control
- **Data Protection**: All sensitive data is stored locally and never transmitted
- **Secure IPC**: Electron context isolation prevents token exposure
- **Environment Variables**: File-based tokens use secure environment loading

## Development

For development with auto-reload:
```bash
npm run dev
```

## Requirements

- Node.js 16+
- Discord bot token with appropriate permissions
- Bot invited to at least one Discord server
