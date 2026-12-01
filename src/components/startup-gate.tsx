import { useAuth, useClerk } from '@clerk/expo';
import { reloadAppAsync } from 'expo';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { ReactNode, useEffect, useState } from 'react';

import { ErrorScreen } from '@/components/error-screen';

// If sign-in has not loaded by now (for example, no internet), offer a retry.
const TIMEOUT_MS = 15_000;

// Add custom font files here. The splash screen waits for them.
const FONTS = {};

async function restart() {
  try {
    await reloadAppAsync();
  } catch {
    // Nothing else to do: the learner can close and reopen the app.
  }
}

// Keeps the splash screen up until fonts and Clerk have loaded.
export function StartupGate({ children }: { children: ReactNode }) {
  const { isLoaded } = useAuth();
  const { status } = useClerk();
  const [fontsLoaded, fontError] = useFonts(FONTS);
  const [timedOut, setTimedOut] = useState(false);

  // A font that fails to load falls back to the system font.
  const ready = isLoaded && (fontsLoaded || fontError !== null);

  useEffect(() => {
    if (ready) {
      SplashScreen.hide();
      return;
    }
    const timer = setTimeout(() => setTimedOut(true), TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [ready]);

  if (ready) return children;

  if (timedOut || status === 'error') {
    return (
      <ErrorScreen
        title="We can't connect right now"
        message="Please check your internet connection, then try again."
        onRetry={restart}
      />
    );
  }

  return null; // the splash screen is still showing
}
