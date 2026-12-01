// Vercel runs this file. It passes every request to the Expo Router API routes in src/app/api.
// Setup from https://docs.expo.dev/router/web/api-routes/ (Vercel section).
declare const __dirname: string; // provided by Node on the server

const { createRequestHandler } = require('expo-server/adapter/vercel');

module.exports = createRequestHandler({
  build: require('path').join(__dirname, '../dist/server'),
});
