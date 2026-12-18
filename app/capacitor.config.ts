import type { CapacitorConfig } from '@capacitor/cli';

/**
 * The app is a shell around the live presentation library. The library needs
 * the server for everything it does — listing folders, minting signed links,
 * converting decks to PDF — so there is nothing to gain from bundling a copy
 * of the site: the app shows the same pages the browser does, and a change on
 * the site is live in the app without shipping a new build.
 *
 * www/index.html is only the start screen. It hands over to the live site at
 * once, and is what stays on screen when the phone has no connection.
 */
const config: CapacitorConfig = {
  appId: 'com.europackindia.library',
  appName: 'Europack Library',
  webDir: 'www',

  server: {
    androidScheme: 'https',
    // Everything the library itself links to stays inside the app. Anything
    // else — a mailto:, a third-party link — is handed to the phone.
    allowNavigation: [
      'europackindia.com',
      '*.europackindia.com',
      // Microsoft's viewer, the fallback for Office files the server could
      // not convert itself.
      'view.officeapps.live.com',
    ],
  },

  // Lets the web app tell it is running inside the shell rather than a browser
  // tab, so /ppt can adjust where it sends a file to be opened.
  appendUserAgent: 'EuropackLibraryApp',

  android: {
    allowMixedContent: false,
  },

  ios: {
    contentInset: 'always',
    limitsNavigationsToAppBoundDomains: false,
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 500,
      backgroundColor: '#0f172a',
      showSpinner: false,
    },
  },
};

export default config;
