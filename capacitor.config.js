const config = {
  appId: 'com.localbotclient.app',
  appName: 'Local Bot Client',
  webDir: 'public',
  bundledWebRuntime: false,
  plugins: {
    // Add plugins here if needed
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
    },
  },
  ios: {
    path: 'ios',
  },
};

module.exports = config;