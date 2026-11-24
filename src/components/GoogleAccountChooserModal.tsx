import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime, playTone } from '../utils/audio';
import { getGoogleClientId, triggerOfficialGoogleSignIn } from '../services/googleAuth';
import type { UserProfile } from './AuthForm';

interface GoogleAccountChooserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: UserProfile) => void;
}

interface SavedAccount {
  name: string;
  email: string;
  avatarText: string;
}

const DEFAULT_ACCOUNTS: SavedAccount[] = [
  {
    name: 'Leul Biniam',
    email: 'leulbiniam2@gmail.com',
    avatarText: 'LB',
  },
];

export const GoogleAccountChooserModal: React.FC<GoogleAccountChooserModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isUsingCustomAccount, setIsUsingCustomAccount] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const clientId = getGoogleClientId();

  if (!isOpen) return null;

  // Sign in with selected Google account
  const handleSelectAccount = async (accountName: string, accountEmail: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    playSelectTone();

    try {
      const res = await fetch('/api/auth/sso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'Google',
          email: accountEmail.trim(),
          name: accountName.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Google SSO authentication failed.');
      }

      playSuccessChime();
      onSuccess({
        ...data.user,
        email: accountEmail.trim(),
        kidName: accountName.trim(),
        avatar: '🦁',
        provider: 'Google',
        isLocalFallback: data.isLocalFallback,
      });
      onClose();
    } catch (err: any) {
      playTone(280, 'sawtooth', 0.2);
      setErrorMessage(err.message || 'Error communicating with authentication server.');
    } finally {
      setIsLoading(false);
    }
  };

  // Live Google Popup if Client ID is configured
  const handleLiveGooglePopup = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    playButtonPressTone();

    const started = await triggerOfficialGoogleSignIn({
      onSuccess: async (profile) => {
        try {
          const res = await fetch('/api/auth/sso', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              provider: 'Google',
              email: profile.email,
              name: profile.name,
            }),
          });
          const data = await res.json();
          playSuccessChime();
          onSuccess({
            ...data.user,
            email: profile.email,
            kidName: profile.name,
            avatar: '🦁',
            provider: 'Google',
            isLocalFallback: data.isLocalFallback,
          });
          onClose();
        } catch (err: any) {
          setErrorMessage(err.message);
        } finally {
          setIsLoading(false);
        }
      },
      onError: (errMsg) => {
        setIsLoading(false);
        setErrorMessage(errMsg);
      },
    });

    if (!started) {
      setIsLoading(false);
    }
  };

  return (
    <div className="google-oauth-overlay" onClick={onClose}>
      <div
        className="google-oauth-window slide-up"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="google-chooser-title"
      >
        {/* Fake Browser URL Bar matching Google Accounts */}
        <div className="google-window-topbar">
          <div className="google-window-controls">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="google-url-pill">
            <svg className="lock-icon" viewBox="0 0 24 24" width="12" height="12">
              <path
                fill="currentColor"
                d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
              />
            </svg>
            <span>accounts.google.com/v3/signin/accountchooser</span>
          </div>
          <button type="button" onClick={onClose} className="google-close-btn" title="Close">
            ✕
          </button>
        </div>

        {/* Modal Main Content */}
        <div className="google-chooser-content">
          {/* Google Header */}
          <div className="google-header-brand">
            <svg className="google-brand-svg" viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="google-brand-text">Sign in with Google</span>
          </div>

          <h2 id="google-chooser-title" className="google-main-title">Choose an account</h2>
          <p className="google-subtitle">
            to continue to <strong className="app-highlight-name">FidelKids</strong>
          </p>

          {/* Client ID Status Notification */}
          {clientId ? (
            <div className="google-env-notice env-notice-configured">
              <span className="notice-icon">✓</span>
              <span>Google Client ID configured. You can use official accounts.google.com popup.</span>
              <button
                type="button"
                onClick={handleLiveGooglePopup}
                disabled={isLoading}
                className="google-launch-live-btn"
              >
                Launch Official Popup ↗
              </button>
            </div>
          ) : (
            <div className="google-env-notice env-notice-dev">
              <span className="notice-icon">ℹ️</span>
              <span>
                Select your Google account below to sign in instantly. (Or add <code>VITE_GOOGLE_CLIENT_ID</code> in <code>.env</code> for live cloud verification).
              </span>
            </div>
          )}

          {errorMessage && (
            <div className="google-error-banner">
              <span>⚠️</span> {errorMessage}
            </div>
          )}

          {/* Account Rows */}
          {!isUsingCustomAccount ? (
            <div className="google-accounts-list">
              {DEFAULT_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleSelectAccount(acc.name, acc.email)}
                  className="google-account-row"
                >
                  <div className="google-account-avatar">
                    <span className="avatar-initials">{acc.avatarText}</span>
                  </div>
                  <div className="google-account-info">
                    <span className="account-display-name">{acc.name}</span>
                    <span className="account-display-email">{acc.email}</span>
                  </div>
                  {isLoading && <span className="account-spinner">⏳</span>}
                </button>
              ))}

              <div className="google-divider" />

              <button
                type="button"
                disabled={isLoading}
                onClick={() => setIsUsingCustomAccount(true)}
                className="google-account-row use-another-row"
              >
                <div className="google-account-avatar use-another-avatar">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div className="google-account-info">
                  <span className="account-display-name">Use another account</span>
                </div>
              </button>
            </div>
          ) : (
            /* Custom Account Entry Form */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customEmail) {
                  const defaultName = customName || customEmail.split('@')[0];
                  handleSelectAccount(defaultName, customEmail);
                }
              }}
              className="google-custom-account-form"
            >
              <div className="custom-input-group">
                <label htmlFor="custom-google-email">Email or phone</label>
                <input
                  id="custom-google-email"
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="google-text-input"
                  autoFocus
                />
              </div>

              <div className="custom-input-group">
                <label htmlFor="custom-google-name">Your Name</label>
                <input
                  id="custom-google-name"
                  type="text"
                  placeholder="e.g. Leul Biniam"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="google-text-input"
                />
              </div>

              <div className="custom-form-actions">
                <button
                  type="button"
                  onClick={() => setIsUsingCustomAccount(false)}
                  className="google-btn-back"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !customEmail}
                  className="google-btn-submit"
                >
                  {isLoading ? 'Signing in...' : 'Next'}
                </button>
              </div>
            </form>
          )}

          {/* Bottom Legal Notice */}
          <div className="google-footer-disclaimer">
            <p>
              Before using this app, you can review FidelKids's{' '}
              <a href="#privacy">Privacy Policy</a> and{' '}
              <a href="#terms">Terms of Service</a>.
            </p>
          </div>

          <div className="google-bottom-meta">
            <div className="google-lang-selector">
              <span>English (United Kingdom)</span>
              <span>▾</span>
            </div>
            <div className="google-meta-links">
              <a href="#help">Help</a>
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
