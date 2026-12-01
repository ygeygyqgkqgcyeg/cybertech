import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { ErrorBoundary } from '@/components/error-boundary';
import { ErrorScreen } from '@/components/error-screen';
import { StartupGate } from '@/components/startup-gate';
import { env, envProblems } from '@/config/env';

// Called outside the component so it runs before the first screen is drawn.
// StartupGate (or ErrorScreen) hides the splash screen later.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  if (envProblems.length > 0) {
    return (
      <ErrorScreen
        title="App setup is incomplete"
        message="Please tell the person who built this app:"
        details={envProblems}
      />
    );
  }

  return (
    <ErrorBoundary>
      {/* Public key only. Secret keys never go in the app. */}
      <ClerkProvider publishableKey={env.clerkPublishableKey} tokenCache={tokenCache}>
        <StartupGate>
          <Slot />
        </StartupGate>
      </ClerkProvider>
    </ErrorBoundary>
  );
}
