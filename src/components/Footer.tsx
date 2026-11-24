import React from 'react';
import { SOCIAL_PLATFORMS } from './SocialLinks';
import type { Translations } from '../translations/translations';

interface FooterProps {
  t: Translations;
  onOpenCoursePicker?: () => void;
  onOpenFidelChart?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onOpenCoursePicker, onOpenFidelChart }) => {
  return (
    <footer className="det-footer duo-footer">
      {/* Top 3-Color Ethiopian Ribbon */}
      <div className="tibeb-ribbon" />

      <div className="det-footer-main duo-footer-main">
        <div className="det-footer-container duo-footer-container">
          {/* Col 1: Brand Info & Mascot */}
          <div className="footer-col footer-col-brand">
            <div className="footer-brand-header">
              <span className="footer-mascot">🦁</span>
              <div>
                <span className="footer-brand-title">{t.brandName || 'FidelKids'}</span>
                <span className="footer-brand-badge">LEARN</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              The free, fun, and effective way to learn Amharic, Ge'ez, Oromo, and Tigrinya with bite-sized lessons and native Addis AI speech.
            </p>
            <div className="footer-social-quick-row">
              {SOCIAL_PLATFORMS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-social-icon"
                  title={s.name}
                  style={{ color: s.color }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Courses */}
          <div className="footer-col">
            <h4 className="footer-heading">Languages</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  🇪🇹 Amharic (አማርኛ)
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  📜 Ge'ez (ግዕዝ)
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  🦁 Afaan Oromoo
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  🏔️ Tigrinya (ትግርኛ)
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  🇬🇧 English for Amharic Speakers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Features */}
          <div className="footer-col">
            <h4 className="footer-heading">Learning Tools</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={onOpenFidelChart} className="footer-link-btn">
                  🔤 Interactive Fidel Guidebook
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursePicker} className="footer-link-btn">
                  🔊 Addis AI Native Voice TTS
                </button>
              </li>
              <li>
                <span className="footer-static-item">🔥 Daily Streaks & Habits</span>
              </li>
              <li>
                <span className="footer-static-item">🌸 Adey Abeba Gems & Shop</span>
              </li>
              <li>
                <span className="footer-static-item">🏆 Weekly Leaderboards</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Community & Safety */}
          <div className="footer-col">
            <h4 className="footer-heading">Community & Trust</h4>
            <ul className="footer-links">
              <li>
                <a href="https://t.me/fidelkids" target="_blank" rel="noreferrer">
                  Telegram Community 📢
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@fidelkids" target="_blank" rel="noreferrer">
                  YouTube Video Lessons ▶️
                </a>
              </li>
              <li>
                <a href="https://tiktok.com/@fidelkids" target="_blank" rel="noreferrer">
                  TikTok @fidelkids 📱
                </a>
              </li>
              <li>
                <span className="footer-static-item">🛡️ Safe & Kid-Friendly (COPPA)</span>
              </li>
              <li>
                <span className="footer-static-item">🇪🇹 Made for Diaspora Heritage</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Rights Row */}
        <div className="det-footer-bottom-bar duo-footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} FidelKids. All rights reserved. The Duolingo-style language learning experience for Ethiopian heritage languages.
          </p>
          <div className="footer-legal-links">
            <span className="legal-pill">Privacy Policy</span>
            <span>•</span>
            <span className="legal-pill">Terms of Service</span>
            <span>•</span>
            <span className="legal-pill">Child Safety & Consent</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
