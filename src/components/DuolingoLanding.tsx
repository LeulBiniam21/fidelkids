import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone } from '../utils/audio';
import { playNativeAmharicVoice } from '../services/addisAi';

interface DuolingoLandingProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onOpenFidelChart?: () => void;
  onOpenPractice?: () => void;
  onOpenInstitutions?: () => void;
  onOpenVerifyModal?: () => void;
  onOpenAiModal?: () => void;
}

const SAMPLE_SPEECH_WORDS = [
  { am: 'ሰላም', en: 'Selam (Hello/Peace)', voice: 'am-hamen' },
  { am: 'አንበሳ', en: 'Anbessa (Lion 🦁)', voice: 'am-sara' },
  { am: 'አመሰግናለሁ', en: 'Amesegenalehu (Thank you)', voice: 'am-hamen' },
  { am: 'እንኳን ደህና መጣህ', en: 'Welcome!', voice: 'am-simon' },
];

export const DuolingoLanding: React.FC<DuolingoLandingProps> = ({
  onGetStarted,
  onLogin,
  onOpenFidelChart,
  onOpenPractice,
  onOpenInstitutions,
  onOpenVerifyModal,
  onOpenAiModal,
}) => {
  const [playingWord, setPlayingWord] = useState<string | null>(null);

  const handleTestAudio = async (word: string, voice: string) => {
    playSelectTone();
    setPlayingWord(word);
    try {
      await playNativeAmharicVoice(word, voice);
    } catch {
      //
    } finally {
      setTimeout(() => setPlayingWord(null), 1000);
    }
  };

  return (
    <div className="duo-landing-page">
      {/* Hero Section */}
      <section className="duo-landing-hero">
        <div className="duo-landing-container">
          {/* Mascot Visual with Animated Orbitals */}
          <div className="duo-hero-illustration">
            <div className="illustration-backdrop">
              <span className="floating-globe" title="World of Ethiopian Languages">🌍</span>
              <span className="floating-flower" title="Adey Abeba Flower">🌸</span>
              <span className="floating-fidel-1">ሀ</span>
              <span className="floating-fidel-2">ሰ</span>
              <span className="floating-fidel-3">፩</span>
            </div>
            <div className="hero-mascot-lion" role="img" aria-label="Anbessa the Lion mascot">
              🦁
            </div>
          </div>

          {/* Headline & CTAs */}
          <div className="duo-hero-content">
            <div className="hero-announcement-pill">
              <span className="pill-star">✨</span>
              <span>THE #1 ETHIOPIAN LANGUAGE LEARNING APP</span>
            </div>

            <h1 className="duo-hero-headline">
              The free, fun, and effective way to learn Ethiopian languages!
            </h1>
            <p className="duo-hero-subheadline">
              Master Amharic, Ge'ez, Afaan Oromoo, and Tigrinya with bite-sized gamified lessons, native Addis AI speech models, and Adey Abeba streaks.
            </p>

            <div className="duo-hero-actions">
              <button
                type="button"
                onClick={() => {
                  playSelectTone();
                  onGetStarted();
                }}
                className="duo-btn-green landing-get-started-btn"
              >
                START LEARNING FREE
              </button>

              {onOpenPractice && (
                <button
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    onOpenPractice();
                  }}
                  className="duo-btn-blue landing-practice-btn"
                >
                  📝 TAKE PRACTICE TEST
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  playButtonPressTone();
                  onLogin();
                }}
                className="duo-btn-outline landing-login-btn"
              >
                I ALREADY HAVE AN ACCOUNT
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats Ribbon */}
      <section className="duo-trust-ribbon">
        <div className="trust-ribbon-container">
          <div className="trust-stat-item">
            <span className="trust-stat-val">500,000+</span>
            <span className="trust-stat-lbl">Active Learners</span>
          </div>
          <div className="trust-stat-divider" />
          <div className="trust-stat-item">
            <span className="trust-stat-val">6 LANGUAGES</span>
            <span className="trust-stat-lbl">Amharic, Ge'ez, Oromo & more</span>
          </div>
          <div className="trust-stat-divider" />
          <div className="trust-stat-item">
            <span className="trust-stat-val">100% FREE</span>
            <span className="trust-stat-lbl">Accessible to every kid & adult</span>
          </div>
          <div className="trust-stat-divider" />
          <div className="trust-stat-item">
            <span className="trust-stat-val">ADDIS AI SPEECH</span>
            <span className="trust-stat-lbl">Authentic Native Voices</span>
          </div>
        </div>
      </section>

      {/* Interactive Audio Demo Strip */}
      <section className="duo-interactive-audio-strip">
        <div className="audio-strip-container">
          <div className="audio-strip-label">
            <span className="sound-wave-icon">🔊</span>
            <strong>Hear Native Addis AI Speech:</strong>
            <span>Tap any phrase below</span>
          </div>
          <div className="audio-strip-chips">
            {SAMPLE_SPEECH_WORDS.map((w) => (
              <button
                key={w.am}
                type="button"
                onClick={() => handleTestAudio(w.am, w.voice)}
                className={`audio-demo-chip ${playingWord === w.am ? 'chip-playing' : ''}`}
                title={`Listen to ${w.am}`}
              >
                <span className="chip-play-icon">{playingWord === w.am ? '⏸️' : '▶'}</span>
                <span className="chip-fidel">{w.am}</span>
                <span className="chip-translation">{w.en}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works: 3 Fun Steps */}
      <section className="duo-how-it-works">
        <div className="how-it-works-container">
          <div className="section-title-group">
            <span className="section-eyebrow">HOW FIDELKIDS WORKS</span>
            <h2 className="section-heading">Learn a new language in 3 simple steps</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number-badge">1</div>
              <span className="step-icon">🌍</span>
              <h3>Choose your language</h3>
              <p>Pick from Amharic, ancient Ge'ez, Afaan Oromoo, or Tigrinya to start from scratch or find your level.</p>
            </div>

            <div className="step-card">
              <div className="step-number-badge">2</div>
              <span className="step-icon">⚡</span>
              <h3>Practice 5 mins a day</h3>
              <p>Bite-sized interactive games, native audio listening, and Fidel matching that fit any schedule.</p>
            </div>

            <div className="step-card">
              <div className="step-number-badge">3</div>
              <span className="step-icon">🔥</span>
              <h3>Keep your streak alive</h3>
              <p>Earn Adey Abeba flowers, unlock crowns, climb weekly league leaderboards, and converse with pride!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="duo-features-showcase">
        <div className="showcase-container">
          <div className="section-title-group">
            <span className="section-eyebrow">WHY LEARNERS LOVE US</span>
            <h2 className="section-heading">Built with love for Ethiopian heritage</h2>
          </div>

          <div className="showcase-cards-grid">
            <div className="showcase-card card-accent-green">
              <span className="showcase-icon">🎮</span>
              <h3>Gamified & Addictive</h3>
              <p>
                Streaks, hearts, and Adey Abeba flower rewards turn language study into a delightful daily adventure.
              </p>
            </div>

            <div className="showcase-card card-accent-blue">
              <span className="showcase-icon">🔊</span>
              <h3>Native Addis AI Voices</h3>
              <p>
                Train your ear with authentic native Ethiopian pronunciations powered by Addis AI state-of-the-art TTS models.
              </p>
            </div>

            <div className="showcase-card card-accent-orange">
              <span className="showcase-icon">🔤</span>
              <h3>Fidel Script Mastery</h3>
              <p>
                Learn the ancient Ethiopic Abugida step by step with our interactive letter guidebook and syllable audio drills.
              </p>
              {onOpenFidelChart && (
                <button
                  type="button"
                  onClick={onOpenFidelChart}
                  className="card-mini-action-btn"
                >
                  Explore Fidel Guidebook →
                </button>
              )}
            </div>

            <div className="showcase-card card-accent-yellow">
              <span className="showcase-icon">👨‍👩‍👧</span>
              <h3>Diaspora Family Pride</h3>
              <p>
                Created especially for Ethiopian kids and adults worldwide to converse with grandparents and heritage community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DET Certification Banner */}
      <section className="duo-det-certification-section" style={{
        margin: '2rem auto',
        maxWidth: '1060px',
        padding: '2rem',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, rgba(88, 204, 2, 0.1) 0%, rgba(28, 176, 246, 0.12) 100%)',
        border: '2px solid rgba(88, 204, 2, 0.3)',
        textAlign: 'center',
      }}>
        <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: '16px', background: '#58cc02', color: '#fff', fontWeight: 800, fontSize: '0.85rem', marginBottom: '1rem' }}>
          OFFICIAL CERTIFICATION (DET REPLICA)
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.75rem' }}>
          Certify Your Amharic & Ge'ez Fluency Online
        </h2>
        <p style={{ maxWidth: '650px', margin: '0 auto 1.5rem', color: '#666', lineHeight: 1.6, fontSize: '1.05rem' }}>
          Calibrated on the 10–160 CEFR scale. Accepted by Columbia, Yale, AAU, and universities worldwide. Take the test from home in under 1 hour.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {onOpenPractice && (
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenPractice();
              }}
              className="duo-btn-green"
              style={{ minWidth: '180px' }}
            >
              📝 PRACTICE TEST
            </button>
          )}
          {onOpenInstitutions && (
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenInstitutions();
              }}
              className="duo-btn-blue"
              style={{ minWidth: '180px' }}
            >
              🏛️ ACCEPTED UNIVERSITIES
            </button>
          )}
          {onOpenVerifyModal && (
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenVerifyModal();
              }}
              className="duo-btn-outline"
              style={{ minWidth: '180px' }}
            >
              🔍 VERIFY A CERTIFICATE
            </button>
          )}
          {onOpenAiModal && (
            <button
              type="button"
              onClick={() => {
                playSelectTone();
                onOpenAiModal();
              }}
              className="duo-btn-yellow"
              style={{ minWidth: '180px' }}
            >
              🤖 ADDIS AI TUTOR
            </button>
          )}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="duo-cta-banner">
        <div className="cta-banner-container">
          <div className="cta-lion-avatar">🦁</div>
          <div className="cta-text-content">
            <h2>Start your Ethiopian language adventure today.</h2>
            <p>Join over 500,000 learners mastering Amharic and Ge'ez with Anbessa!</p>
          </div>
          <button
            type="button"
            onClick={() => {
              playSelectTone();
              onGetStarted();
            }}
            className="duo-btn-green cta-banner-btn"
          >
            GET STARTED FOR FREE
          </button>
        </div>
      </section>
    </div>
  );
};
