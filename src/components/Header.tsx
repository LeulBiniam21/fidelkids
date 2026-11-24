import React from 'react';
import { playButtonPressTone, playSelectTone } from '../utils/audio';
import type { UserProfile } from './AuthForm';
import type { Language, Translations } from '../translations/translations';
import { COURSES } from './CoursePicker';

interface HeaderProps {
  currentView: 'home' | 'coursePicker' | 'learn' | 'auth' | 'lesson' | 'practice' | 'institutions';
  currentUser: UserProfile | null;
  activeCourseId: string;
  isSignUp: boolean;
  darkMode: boolean;
  language: Language;
  t: Translations;
  isHeaderHidden?: boolean;
  onToggleDarkMode: () => void;
  onChangeLanguage: (lang: Language) => void;
  onOpenCoursePicker: () => void;
  onOpenLogin: () => void;
  onOpenSignUp: () => void;
  onToggleAuthMode: () => void;
  onBackToHome: () => void;
  onOpenFidelChart: () => void;
  onOpenPractice?: () => void;
  onOpenInstitutions?: () => void;
  onOpenVerifyModal?: () => void;
  onOpenAiModal?: () => void;
  onLogout: () => void;
  onOpenSuperModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  currentUser,
  activeCourseId,
  isSignUp,
  darkMode,
  language,
  t,
  isHeaderHidden = false,
  onToggleDarkMode,
  onChangeLanguage,
  onOpenCoursePicker,
  onOpenLogin,
  onOpenSignUp,
  onToggleAuthMode,
  onBackToHome,
  onOpenFidelChart,
  onOpenPractice,
  onOpenInstitutions,
  onOpenVerifyModal,
  onOpenAiModal,
  onLogout,
  onOpenSuperModal,
}) => {
  const activeCourse = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];

  // In coursePicker or lesson view, the component has its own dedicated top layout
  if (currentView === 'coursePicker' || currentView === 'lesson') {
    return null;
  }

  return (
    <header className={`det-header duo-header ${isHeaderHidden ? 'header-hidden' : ''}`}>
      {/* 3-Color Ethiopian Ribbon */}
      <div className="tibeb-ribbon" />

      <div className="det-header-container duo-header-container">
        {/* Left: Brand or Course Switcher */}
        {currentView === 'learn' ? (
          <div className="header-learn-left">
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenCoursePicker();
              }}
              className="course-switcher-pill"
              title="Switch Language Course"
            >
              <span className="course-flag-icon">{activeCourse.flag}</span>
              <span className="course-name-text">{activeCourse.name}</span>
              <span className="course-dropdown-arrow">▾</span>
            </button>
          </div>
        ) : (
          <div
            className="det-brand-group duo-brand-group"
            onClick={() => {
              playButtonPressTone();
              onBackToHome();
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="det-logo-avatar duo-logo-circle">🦁</div>
            <div className="det-brand-text">
              <div className="det-brand-row">
                <span className="det-brand-name duo-brand-title">FidelKids</span>
                <span className="det-brand-subbadge duo-brand-pill">LEARN</span>
              </div>
              <span className="det-brand-tagline">Duolingo for Ethiopian Languages</span>
            </div>
          </div>
        )}

        {/* Center: In Learn mode, show Game Vitals (Streak, Gems, Hearts & Super) */}
        {currentView === 'learn' ? (
          <div className="duo-game-vitals">
            <div className="vital-item streak-vital" title="Daily Streak">
              <span className="vital-icon">🔥</span>
              <span className="vital-val">{currentUser?.streak || 1}</span>
            </div>
            <div className="vital-item gems-vital" title="Adey Abeba Flower Gems">
              <span className="vital-icon">🌸</span>
              <span className="vital-val">{currentUser?.flowers || 120}</span>
            </div>
            <div
              className={`vital-item hearts-vital ${currentUser?.isSuper ? 'super-vital-glow' : ''}`}
              title={currentUser?.isSuper ? 'Super FidelKids: Unlimited Hearts!' : 'Hearts (Tap to refill or upgrade)'}
              onClick={() => {
                playSelectTone();
                onOpenSuperModal?.();
              }}
              style={{ cursor: 'pointer' }}
            >
              <span className="vital-icon">❤️</span>
              <span className="vital-val">{currentUser?.isSuper ? '∞' : '5'}</span>
            </div>
            <button
              type="button"
              className={`header-super-pill ${currentUser?.isSuper ? 'super-active-pill' : ''}`}
              onClick={() => {
                playSelectTone();
                onOpenSuperModal?.();
              }}
              title="Super FidelKids Subscription"
            >
              <span className="super-bolt">⚡</span>
              <span className="super-text">{currentUser?.isSuper ? 'SUPER' : 'GET SUPER'}</span>
            </button>
          </div>
        ) : (
          /* Center Nav for Landing / Auth / Test / Institutions */
          <nav className="det-nav-links duo-header-nav-links">
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenCoursePicker();
              }}
              className="det-nav-link"
            >
              🌍 COURSES
            </button>
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenFidelChart();
              }}
              className="det-nav-link"
            >
              🔤 FIDEL GUIDEBOOK
            </button>
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenPractice?.();
              }}
              className={`det-nav-link ${currentView === 'practice' ? 'active-det-nav-link' : ''}`}
            >
              📝 PRACTICE TEST
            </button>
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenInstitutions?.();
              }}
              className={`det-nav-link ${currentView === 'institutions' ? 'active-det-nav-link' : ''}`}
            >
              🏛️ INSTITUTIONS
            </button>
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenVerifyModal?.();
              }}
              className="det-nav-link"
            >
              🔍 VERIFY
            </button>
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenAiModal?.();
              }}
              className="det-nav-link ai-nav-link"
              title="Addis AI Amharic Voice & Mascot Assistant"
            >
              🤖 AI TUTOR
            </button>
          </nav>
        )}

        {/* Right: Controls + Auth Action Buttons */}
        <div className="det-header-actions duo-header-actions">
          {/* Language Switcher Dropdown */}
          <div className="lang-switcher-pill" title="Site Language">
            <span className="lang-icon">🌐</span>
            <select
              value={language}
              onChange={(e) => {
                playSelectTone();
                onChangeLanguage(e.target.value as Language);
              }}
              className="lang-dropdown-select"
            >
              <option value="en">🇬🇧 English</option>
              <option value="am">🇪🇹 አማርኛ</option>
              <option value="gez">📜 ግዕዝ</option>
            </select>
          </div>

          {/* Dark Mode Toggle Button */}
          <button
            type="button"
            onClick={() => {
              playButtonPressTone();
              onToggleDarkMode();
            }}
            className="theme-toggle-btn"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {currentView === 'auth' ? (
            <button
              type="button"
              onClick={() => {
                playButtonPressTone();
                onToggleAuthMode();
              }}
              className="duo-btn-outline header-switch-btn"
            >
              {isSignUp ? (t.btnLogin || 'LOG IN') : (t.btnSignUp || 'SIGN UP')}
            </button>
          ) : currentUser ? (
            <div className="det-user-logged-box">
              <div className="det-user-pill">
                <span className="det-user-avatar">{currentUser.avatar || '🦁'}</span>
                <span className="det-user-name">{currentUser.kidName || 'Explorer'}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onLogout();
                }}
                className="header-logout-btn"
                title={t.btnLogout || 'Log out'}
              >
                {t.btnLogout || 'Log Out'}
              </button>
            </div>
          ) : (
            <div className="header-auth-buttons">
              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onOpenLogin();
                }}
                className="duo-btn-outline header-login-btn"
              >
                {t.btnLogin || 'LOG IN'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onOpenSignUp();
                }}
                className="duo-btn-green header-signup-btn"
              >
                {t.btnSignUp || 'GET STARTED'}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
