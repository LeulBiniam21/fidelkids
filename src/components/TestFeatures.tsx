import React from 'react';
import type { Translations } from '../translations/translations';

interface TestFeaturesProps {
  t: Translations;
}

export const TestFeatures: React.FC<TestFeaturesProps> = ({ t }) => {
  return (
    <section className="features-section" id="about-test">
      <div className="features-container">
        <div className="features-header">
          <span className="section-eyebrow">{t.featEyebrow}</span>
          <h2 className="section-title">{t.featTitle}</h2>
          <p className="section-subtitle">{t.featSubtitle}</p>
        </div>

        <div className="features-grid">
          {/* Feature 1: Convenient */}
          <div className="feature-card">
            <div className="feature-icon-wrapper feature-icon-green">
              <span>🏠</span>
            </div>
            <h3 className="feature-title">{t.featConvenientTitle}</h3>
            <p className="feature-desc">{t.featConvenientDesc}</p>
          </div>

          {/* Feature 2: Fast */}
          <div className="feature-card">
            <div className="feature-icon-wrapper feature-icon-blue">
              <span>⚡</span>
            </div>
            <h3 className="feature-title">{t.featFastTitle}</h3>
            <p className="feature-desc">{t.featFastDesc}</p>
          </div>

          {/* Feature 3: Affordable */}
          <div className="feature-card">
            <div className="feature-icon-wrapper feature-icon-gold">
              <span>💰</span>
            </div>
            <h3 className="feature-title">{t.featAffordableTitle}</h3>
            <p className="feature-desc">{t.featAffordableDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
