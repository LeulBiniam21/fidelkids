import React from 'react';
import type { UserProfile } from './AuthForm';
import { playButtonPressTone, playMascotGreeting } from '../utils/audio';

interface SuccessViewProps {
  user: UserProfile;
  onLogout: () => void;
  onContinue: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ user, onLogout, onContinue }) => {
  return (
    <div className="success-view-container">
      <div className="success-card">
        {/* Ethiopian flag strip */}
        <div className="tibeb-mini-strip" />

        <div className="success-avatar-badge">
          <span className="success-avatar-emoji">{user.avatar || '🦁'}</span>
        </div>

        <h2 className="success-title">
          {user.isSignUp ? '🎉 እንኳን ደህና መጣችሁ!' : '🎉 እንኳን በደህና ተመለሳችሁ!'}
        </h2>
        <p className="success-subtitle">
          {user.isSignUp
            ? `Welcome aboard, ${user.kidName}! Your Ethiopian language safari begins today.`
            : `Welcome back, ${user.kidName}! Let's keep your learning streak on fire!`}
        </p>

        {/* Stats */}
        <div className="stats-box">
          <div className="stat-card">
            <span className="stat-icon">🔥</span>
            <div className="stat-info">
              <span className="stat-val">1 DAY</span>
              <span className="stat-lbl">Streak</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <div className="stat-info">
              <span className="stat-val">5 / 5</span>
              <span className="stat-lbl">Energy</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🌼</span>
            <div className="stat-info">
              <span className="stat-val">+10</span>
              <span className="stat-lbl">Flowers</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="success-actions">
          <button
            type="button"
            onClick={() => {
              playMascotGreeting();
              onContinue();
            }}
            className="duo-btn-green success-btn"
          >
            START LEARNING (፩ ፪ ፫)
          </button>

          <button
            type="button"
            onClick={() => {
              playButtonPressTone();
              onLogout();
            }}
            className="duo-btn-outline logout-btn"
          >
            ← SWITCH ACCOUNT / LOG OUT
          </button>
        </div>

        {user.provider && (
          <p className="verified-badge">
            ✓ Verified with {user.provider}
          </p>
        )}
      </div>
    </div>
  );
};
