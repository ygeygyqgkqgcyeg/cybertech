import { useAuth } from '@clerk/expo';
import { useEffect, useRef } from 'react';

import { postToApi } from '@/api/post';

// Tells our server about the signed-in user, once per app session.
// The server reads the user from the Clerk token, never from anything we send.
export function useUserSync() {
  const { isSignedIn, getToken } = useAuth();
  const done = useRef(false);

  useEffect(() => {
    if (!isSignedIn || done.current) return;
    done.current = true;

    (async () => {
      try {
        await postToApi('/api/users/sync', await getToken());
      } catch {
        done.current = false; // try again next time the layout mounts
      }
    })();
  }, [isSignedIn, getToken]);
}
