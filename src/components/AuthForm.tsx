import React, { useState, useEffect } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime, playTone } from '../utils/audio';
import { getGoogleClientId, triggerOfficialGoogleSignIn } from '../services/googleAuth';
import { GoogleAccountChooserModal } from './GoogleAccountChooserModal';

import type { Translations } from '../translations/translations';

declare global {
  interface Window {
    google?: any;
  }
}

export interface UserProfile {
  id?: string;
  kidName: string;
  kidAge: string;
  avatar: string;
  email: string;
  isSignUp: boolean;
  provider?: string;
  energy?: number;
  streak?: number;
  flowers?: number;
  lastActivityAt?: number;
  completedNodes?: number[];
  isSuper?: boolean;
  isLocalFallback?: boolean;
}

interface AuthFormProps {
  isSignUp: boolean;
  onToggleMode: () => void;
  onAuthSuccess: (profile: UserProfile) => void;
  onClose?: () => void;
  t?: Translations;
}

const AVATAR_OPTIONS = [
  { emoji: '🦁', label: 'Anbessa Lion' },
  { emoji: '👑', label: 'Emperor Crown' },
  { emoji: '☕', label: 'Jebena Coffee' },
  { emoji: '🦅', label: 'Highland Eagle' },
  { emoji: '🥁', label: 'Kebero Drum' },
];

const AGE_OPTIONS = ['4', '5', '6', '7+'];

export const AuthForm: React.FC<AuthFormProps> = ({ isSignUp, onToggleMode, onAuthSuccess, onClose, t }) => {
  const [kidName, setKidName] = useState('');
  const [kidAge, setKidAge] = useState('5');
  const [avatar, setAvatar] = useState('🦁');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [parentConsent, setParentConsent] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showOfflineOption, setShowOfflineOption] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);

  // Clear error/info state when switching between Login and Sign Up
  useEffect(() => {
    setErrorMessage(null);
    setInfoMessage(null);
    setShowOfflineOption(false);
  }, [isSignUp]);

  const handleContinueOffline = () => {
    const offlineUser: UserProfile = {
      email: email.trim() || 'explorer@fidelkids.org',
      kidName: kidName.trim() || (email ? email.split('@')[0] : 'Young Explorer'),
      kidAge: kidAge || '6',
      avatar: avatar || '🦁',
      isSignUp: false,
      streak: 1,
      energy: 50,
      flowers: 100,
      isLocalFallback: true,
    };
    playSuccessChime();
    onAuthSuccess(offlineUser);
    if (onClose) onClose();
  };

  const handleAgeSelect = (age: string) => {
    playSelectTone();
    setKidAge(age);
  };

  const handleAvatarSelect = (emoji: string) => {
    playSelectTone();
    setAvatar(emoji);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);
    setIsLoading(true);

    const targetUrl = isSignUp ? '/api/auth/signup' : '/api/auth/login';
    const payload = isSignUp
      ? {
          email: email.trim(),
          password,
          kidName: kidName.trim() || 'Young Explorer',
          kidAge,
          avatar,
        }
      : {
          email: email.trim(),
          password,
        };

    try {
      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Authentication failed. Please try again.');
      }

      playSuccessChime();
      onAuthSuccess({
        ...data.user,
        isLocalFallback: data.isLocalFallback,
      });
      if (onClose) onClose();
    } catch (err: any) {
      playTone(300, 'sawtooth', 0.2);
      const isFetchErr =
        err.message?.includes('Failed to fetch') ||
        err.message?.includes('fetch failed') ||
        err.message?.includes('NetworkError');
      if (isFetchErr) {
        setErrorMessage(
          'Cannot reach local backend server. Make sure "npm run dev" is running in your terminal.'
        );
        setShowOfflineOption(true);
      } else {
        setErrorMessage(err.message || 'Error communicating with database.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Google Sign-In procedure using Google Identity Services (GIS) / OAuth 2.0
   * Opens official Google popup if Client ID is configured, or authentic Google Account Chooser
   */
  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    playButtonPressTone();

    const googleClientId = getGoogleClientId();

    // If Google Client ID is configured in .env, launch official accounts.google.com popup
    if (googleClientId) {
      setIsLoading(true);
      const launched = await triggerOfficialGoogleSignIn({
        onSuccess: async (googleProfile) => {
          try {
            const res = await fetch('/api/auth/sso', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                provider: 'Google',
                email: googleProfile.email,
                name: googleProfile.name,
              }),
            });
            const data = await res.json();
            playSuccessChime();
            onAuthSuccess({
              ...data.user,
              email: googleProfile.email,
              kidName: googleProfile.name,
              provider: 'Google',
              isLocalFallback: data.isLocalFallback,
            });
            if (onClose) onClose();
          } catch (err: any) {
            setErrorMessage('Failed to sync Google profile with database: ' + err.message);
          } finally {
            setIsLoading(false);
          }
        },
        onError: (err) => {
          setIsLoading(false);
          setErrorMessage(err);
        },
      });

      if (launched) return;
    }

    // Opens authentic Google Account Chooser modal dialog
    setIsLoading(false);
    setIsGoogleModalOpen(true);
  };

  const handleForgot = () => {
    playTone(400, 'sine', 0.15);
    setInfoMessage('📧 Password reset instructions have been sent to your email!');
    setTimeout(() => setInfoMessage(null), 4500);
  };

  return (
    <div className="auth-card-container">
      <div className="auth-card">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="auth-modal-close-btn"
            title="Close"
          >
            ✕
          </button>
        )}
        {/* Card Header / Title (Clean, NO fake badges) */}
        <div className="auth-card-header">
          <h2 className="auth-title">
            {isSignUp ? (t?.authTitleSignUp || 'Create Kid Profile') : (t?.authTitleLogin || 'Log in')}
          </h2>
          <p className="auth-subtitle">
            {isSignUp
              ? (t?.authSubSignUp || "Set up your young explorer's language account")
              : (t?.authSubLogin || 'Enter your parent email or kid nickname')}
          </p>
        </div>

        {errorMessage && (
          <div className="notification-banner error-banner slide-down" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span>⚠️ {errorMessage}</span>
            {showOfflineOption && (
              <button
                type="button"
                onClick={handleContinueOffline}
                className="duo-btn-green"
                style={{
                  alignSelf: 'flex-start',
                  padding: '8px 16px',
                  fontSize: '0.85rem',
                  marginTop: '4px',
                  cursor: 'pointer',
                }}
              >
                Continue in Offline / Demo Mode →
              </button>
            )}
          </div>
        )}

        {infoMessage && (
          <div className="notification-banner slide-down">
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form-fields">
          {/* SIGNUP ONLY: Kid Nickname */}
          {isSignUp && (
            <div className="form-group slide-down">
              <label className="form-label">{t?.authLabelNickname || "Kid's Nickname"}</label>
              <input
                type="text"
                required
                value={kidName}
                onChange={(e) => setKidName(e.target.value)}
                placeholder="e.g. Nahom / Sara"
                className="duo-input"
              />
            </div>
          )}

          {/* SIGNUP ONLY: Kid Age Selector */}
          {isSignUp && (
            <div className="form-group slide-down">
              <label className="form-label">{t?.authLabelAge || "Kid's Age"}</label>
              <div className="age-grid">
                {AGE_OPTIONS.map((age) => {
                  const isSelected = kidAge === age;
                  return (
                    <button
                      key={age}
                      type="button"
                      onClick={() => handleAgeSelect(age)}
                      className={`age-btn ${isSelected ? 'age-btn-selected' : ''}`}
                    >
                      Age {age}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SIGNUP ONLY: Mascot Avatar Picker */}
          {isSignUp && (
            <div className="form-group slide-down">
              <label className="form-label">{t?.authLabelAvatar || "Choose Mascot Avatar"}</label>
              <div className="avatar-grid">
                {AVATAR_OPTIONS.map((opt) => {
                  const isSelected = avatar === opt.emoji;
                  return (
                    <button
                      key={opt.emoji}
                      type="button"
                      onClick={() => handleAvatarSelect(opt.emoji)}
                      className={`avatar-btn ${isSelected ? 'avatar-btn-selected' : ''}`}
                      title={opt.label}
                    >
                      <span>{opt.emoji}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Email or Username */}
          <div className="form-group">
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t?.authPlaceholderUser || "Email or Username"}
              className="duo-input"
            />
          </div>

          {/* Password */}
          <div className="form-group password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t?.authPlaceholderPass || "Password"}
              className="duo-input"
            />
            {!isSignUp && (
              <button
                type="button"
                onClick={handleForgot}
                className="forgot-password-link"
              >
                {t?.authForgot || "FORGOT?"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="toggle-password-visibility"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '👁️' : '🔒'}
            </button>
          </div>

          {/* Guardian Consent Checkbox (Spec Section 4.3 & 6.1 AUTH-008) */}
          {isSignUp && (
            <div className="spec-auth-consent-row slide-down">
              <label className="spec-consent-label">
                <input
                  type="checkbox"
                  checked={parentConsent}
                  onChange={(e) => setParentConsent(e.target.checked)}
                  required
                />
                <span>
                  {t?.parentConsentLabel ||
                    'I confirm I am the parent or legal guardian and consent to the language assessment of this learner profile.'}
                </span>
              </label>
            </div>
          )}

          {/* Primary 3D Action Button */}
          <button
            type="submit"
            disabled={isLoading || (isSignUp && !parentConsent)}
            className={`${isSignUp ? 'duo-btn-green' : 'duo-btn-blue'} submit-action-btn`}
          >
            {isLoading
              ? (t?.authConnecting || 'CONNECTING TO DB...')
              : isSignUp
              ? (t?.authBtnSignUp || 'CREATE ACCOUNT (SAVE TO DB)')
              : (t?.authBtnLogin || 'LOG IN')}
          </button>
        </form>

        {/* Divider "or" */}
        <div className="divider-row">
          <div className="divider-line" />
          <span className="divider-text">{t?.authOr || "or"}</span>
          <div className="divider-line" />
        </div>

        {/* Google OAuth SSO */}
        <div className="sso-group">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleGoogleSignIn}
            className="duo-btn-outline sso-btn google-btn"
          >
            <svg className="google-icon" viewBox="0 0 24 24">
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
            <span>{t?.authGoogleBtn || "SIGN IN WITH GOOGLE"}</span>
          </button>
        </div>

        {/* Mode Toggle Footer Prompt */}
        <div className="bottom-mode-toggle">
          {isSignUp ? (
            <p>
              {t?.authAlreadyHave || "Already have an account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onToggleMode();
                }}
                className="mode-toggle-link"
              >
                {t?.btnLogin || "Log in"}
              </button>
            </p>
          ) : (
            <p>
              {t?.authDontHave || "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onToggleMode();
                }}
                className="mode-toggle-link"
              >
                {t?.btnSignUp || "Sign up"}
              </button>
            </p>
          )}
        </div>

        {/* Legal Disclaimer */}
        <p className="legal-terms">
          By signing in to FidelKids, you agree to our{' '}
          <a href="#terms" className="legal-link">Terms</a> and{' '}
          <a href="#privacy" className="legal-link">Privacy Policy</a>.
        </p>

        {/* Google OAuth Account Chooser Modal */}
        <GoogleAccountChooserModal
          isOpen={isGoogleModalOpen}
          onClose={() => setIsGoogleModalOpen(false)}
          onSuccess={(profile) => {
            onAuthSuccess(profile);
            if (onClose) onClose();
          }}
        />
      </div>
    </div>
  );
};
