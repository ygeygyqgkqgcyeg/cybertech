import { Platform } from 'react-native';

// Public app settings. Only EXPO_PUBLIC_ values belong here - they ship inside the app.
// Expo only inlines them when written out in full as process.env.EXPO_PUBLIC_NAME.
const clerkKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() ?? '';
const apiUrl = (process.env.EXPO_PUBLIC_API_URL?.trim() ?? '').replace(/\/+$/, '');

// Addresses that only work on the computer running the server, never on a phone.
const LOCAL_ADDRESS = /\/\/(localhost|127\.|0\.0\.0\.0|10\.0\.2\.2|\[::1\])/i;

function findProblems(): string[] {
  const problems: string[] = [];

  if (!clerkKey) {
    problems.push('EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is missing.');
  } else if (!/^pk_(test|live)_/.test(clerkKey)) {
    problems.push('EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY must start with pk_test_ or pk_live_.');
  }

  if (!apiUrl) {
    // While developing, the dev server answers /api requests, so no address is needed.
    // On the web, the API is on the same address as the pages.
    if (!__DEV__ && Platform.OS !== 'web') problems.push('EXPO_PUBLIC_API_URL is missing.');
  } else if (LOCAL_ADDRESS.test(apiUrl)) {
    problems.push('EXPO_PUBLIC_API_URL must not point to localhost.');
  } else if (!__DEV__ && !apiUrl.startsWith('https://')) {
    problems.push('EXPO_PUBLIC_API_URL must start with https://');
  }

  return problems;
}

export const env = { clerkPublishableKey: clerkKey, apiUrl };
export const envProblems = findProblems();
