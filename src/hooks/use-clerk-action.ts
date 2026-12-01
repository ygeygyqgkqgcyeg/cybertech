import { useRef, useState } from 'react';

const FALLBACK_ERROR = 'Something went wrong. Please check your internet and try again.';

type ClerkResult = { error: { longMessage?: string; message: string } | null };

// Runs a Clerk call with a loading flag, and turns every failure into a message.
export function useClerkAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const running = useRef(false); // stops double taps

  // Each step runs in order. The first one that fails stops the rest.
  const run = async (...steps: (() => Promise<ClerkResult | void>)[]) => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError('');
    try {
      for (const step of steps) {
        const result = await step();
        if (result?.error) {
          setError(result.error.longMessage ?? result.error.message);
          return;
        }
      }
    } catch {
      setError(FALLBACK_ERROR); // never show a raw error
    } finally {
      running.current = false;
      setBusy(false);
    }
  };

  return { busy, error, run };
}
