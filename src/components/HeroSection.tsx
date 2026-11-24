import React from 'react';
import { playButtonPressTone, playSelectTone } from '../utils/audio';
import type { Language, Translations } from '../translations/translations';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
  onPracticeClick: () => void;
  onBuyTestClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  lang,
  onPracticeClick,
  onBuyTestClick,
}) => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Left Column: Big Headline & Dual CTA Buttons */}
        <div className="hero-text-column">
          <div className="hero-eyebrow-pill">
            <span className="eyebrow-badge">{t.heroEyebrowBadge}</span>
            <span className="eyebrow-text">{t.heroEyebrowText}</span>
          </div>

          <h1 className="hero-main-title">{t.heroTitle}</h1>

          <p className="hero-subtitle">{t.heroSubtitle}</p>

          <div className="hero-actions-group">
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onPracticeClick();
              }}
              className="duo-btn-green hero-primary-btn"
            >
              {t.heroBtnPractice}
            </button>

            <button
              type="button"
              onClick={() => {
                playButtonPressTone();
                onBuyTestClick();
              }}
              className="duo-btn-blue hero-secondary-btn"
            >
              {t.heroBtnBuyTest}
            </button>
          </div>

          <div className="hero-trust-bullets">
            <div className="trust-bullet">
              <span className="trust-check">✓</span>
              <span>{t.heroTrust1}</span>
            </div>
            <div className="trust-bullet">
              <span className="trust-check">✓</span>
              <span>{t.heroTrust2}</span>
            </div>
            <div className="trust-bullet">
              <span className="trust-check">✓</span>
              <span>{t.heroTrust3}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Duolingo Certified Test Result Card */}
        <div className="hero-preview-column">
          <div className="det-hero-cert-badge">
            <div className="det-cert-card-header">
              <div className="det-cert-avatar-wrap">
                <span className="det-cert-mascot">🦁</span>
                <div>
                  <h3 className="det-cert-title">{t.brandName.toUpperCase()} {t.brandSubbadge}</h3>
                  <span className="det-cert-tagline">{t.brandTagline}</span>
                </div>
              </div>
              <span className="det-cert-live-badge">{t.certVerifiedBadge}</span>
            </div>

            <div className="det-cert-hero-score">
              <div className="det-score-ring">
                <span className="det-score-num">{lang === 'gez' ? '፻፴፭' : '135'}</span>
                <span className="det-score-max">/ {lang === 'gez' ? '፻፷' : '160'}</span>
              </div>
              <div className="det-score-meta">
                <span className="det-score-tier-chip">{t.certOverallTier}</span>
                <p className="det-score-level-summary">
                  {lang === 'gez'
                    ? 'ብቁዕ ወምሁር • መደብ ፫'
                    : lang === 'am'
                    ? 'ከፍተኛ የቋንቋ ችሎታ • CEFR C1'
                    : 'Advanced Proficiency • CEFR C1'}
                </p>
              </div>
            </div>

            {/* 4 Clean Subscores Grid */}
            <div className="det-cert-subscores-grid">
              <div className="det-subscore-mini">
                <div className="mini-sub-top">
                  <span className="mini-sub-label">{t.subscoreLitName}</span>
                  <span className="mini-sub-val">{lang === 'gez' ? '፻፴፭' : '135'}</span>
                </div>
                <div className="mini-sub-bar">
                  <div className="mini-sub-fill" style={{ width: '85%' }} />
                </div>
              </div>

              <div className="det-subscore-mini">
                <div className="mini-sub-top">
                  <span className="mini-sub-label">{t.subscoreCompName}</span>
                  <span className="mini-sub-val">{lang === 'gez' ? '፻፵፭' : '145'}</span>
                </div>
                <div className="mini-sub-bar">
                  <div className="mini-sub-fill" style={{ width: '90%' }} />
                </div>
              </div>

              <div className="det-subscore-mini">
                <div className="mini-sub-top">
                  <span className="mini-sub-label">{t.subscoreConvName}</span>
                  <span className="mini-sub-val">{lang === 'gez' ? '፻፴' : '130'}</span>
                </div>
                <div className="mini-sub-bar">
                  <div className="mini-sub-fill" style={{ width: '80%' }} />
                </div>
              </div>

              <div className="det-subscore-mini">
                <div className="mini-sub-top">
                  <span className="mini-sub-label">{t.subscoreProdName}</span>
                  <span className="mini-sub-val">{lang === 'gez' ? '፻፴' : '130'}</span>
                </div>
                <div className="mini-sub-bar">
                  <div className="mini-sub-fill" style={{ width: '82%' }} />
                </div>
              </div>
            </div>

            {/* Bottom Card Footer */}
            <div className="det-cert-card-footer">
              <span className="det-footer-pill">
                ⚡ {lang === 'gez' ? 'ውጤት በ፵፰ ሰዓታት' : lang === 'am' ? 'ውጤት በ48 ሰዓት ውስጥ' : 'Results in 48 hours'}
              </span>
              <button
                type="button"
                onClick={onPracticeClick}
                className="duo-btn-green det-hero-try-btn"
              >
                {t.heroBtnPractice} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
