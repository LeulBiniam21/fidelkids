// Google OAuth 2.0 / Google Identity Services (GIS) Service
// Handles official accounts.google.com tokenClient flow and user info retrieval

export interface GoogleUserProfile {
  email: string;
  name: string;
  picture?: string;
  sub?: string;
}

/**
 * Check if a real Google Client ID is configured in the environment
 */
export function getGoogleClientId(): string {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  return (clientId && typeof clientId === 'string') ? clientId.trim() : '';
}

/**
 * Check if real Google Identity Services script is available
 */
export function isGoogleGsiLoaded(): boolean {
  return typeof window !== 'undefined' && !!(window as any).google?.accounts?.oauth2;
}

/**
 * Ensure Google Identity Services script is loaded into the document head
 */
export function ensureGoogleScriptLoaded(): Promise<boolean> {
  return new Promise((resolve) => {
    if (isGoogleGsiLoaded()) {
      resolve(true);
      return;
    }

    const existing = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      setTimeout(() => resolve(isGoogleGsiLoaded()), 1500);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

/**
 * Real Google OAuth 2.0 tokenClient authentication
 * Triggers the official accounts.google.com popup with prompt: 'select_account'
 */
export async function triggerOfficialGoogleSignIn(callbacks: {
  onSuccess: (profile: GoogleUserProfile, token: string) => void;
  onError: (errorMsg: string) => void;
}): Promise<boolean> {
  const clientId = getGoogleClientId();
  if (!clientId) {
    callbacks.onError('VITE_GOOGLE_CLIENT_ID is not set in .env');
    return false;
  }

  const loaded = await ensureGoogleScriptLoaded();
  if (!loaded || !isGoogleGsiLoaded()) {
    callbacks.onError('Unable to load Google Identity Services from accounts.google.com');
    return false;
  }

  try {
    const google = (window as any).google;
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email openid',
      callback: async (tokenResponse: any) => {
        if (tokenResponse.error) {
          callbacks.onError(tokenResponse.error_description || tokenResponse.error || 'Google sign-in was cancelled');
          return;
        }

        try {
          // Fetch verified user profile from Google's UserInfo API
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
          });

          if (!res.ok) {
            throw new Error(`Google UserInfo API responded with status ${res.status}`);
          }

          const profile = await res.json();
          callbacks.onSuccess(
            {
              email: profile.email,
              name: profile.name || profile.email.split('@')[0],
              picture: profile.picture,
              sub: profile.sub,
            },
            tokenResponse.access_token
          );
        } catch (err: any) {
          callbacks.onError(`Failed to retrieve profile from Google: ${err.message}`);
        }
      },
    });

    // Triggers the official Google Account Chooser popup
    tokenClient.requestAccessToken({ prompt: 'select_account' });
    return true;
  } catch (err: any) {
    callbacks.onError(`Google OAuth initialization error: ${err.message}`);
    return false;
  }
}
