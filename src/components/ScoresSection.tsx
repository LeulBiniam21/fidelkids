import React from 'react';
import type { Language, Translations } from '../translations/translations';

interface ScoresSectionProps {
  t: Translations;
  lang: Language;
  onOpenVerifyModal?: () => void;
  onOpenShareModal?: () => void;
}

export const ScoresSection: React.FC<ScoresSectionProps> = ({
  t,
  lang,
  onOpenVerifyModal,
  onOpenShareModal,
}) => {
  return (
    <section className="scores-section" id="scores">
      <div className="scores-container">
        <div className="scores-header">
          <span className="section-eyebrow">{t.scoresEyebrow}</span>
          <h2 className="section-title">{t.scoresTitle}</h2>
          <p className="section-subtitle">{t.scoresSubtitle}</p>
        </div>

        <div className="scores-grid">
          {/* Left: 4 Integrated Subscores */}
          <div className="subscores-column">
            <h3 className="column-title">{t.subscoresHeading}</h3>

            <div className="subscore-card">
              <div className="subscore-badge subscore-literacy">📖</div>
              <div className="subscore-info">
                <div className="subscore-title-row">
                  <span className="subscore-name">{t.subscoreLitName}</span>
                  <span className="subscore-amharic">{t.subscoreLitAm}</span>
                </div>
                <p className="subscore-desc">{t.subscoreLitDesc}</p>
              </div>
            </div>

            <div className="subscore-card">
              <div className="subscore-badge subscore-comprehension">🎧</div>
              <div className="subscore-info">
                <div className="subscore-title-row">
                  <span className="subscore-name">{t.subscoreCompName}</span>
                  <span className="subscore-amharic">{t.subscoreCompAm}</span>
                </div>
                <p className="subscore-desc">{t.subscoreCompDesc}</p>
              </div>
            </div>

            <div className="subscore-card">
              <div className="subscore-badge subscore-conversation">🗣️</div>
              <div className="subscore-info">
                <div className="subscore-title-row">
                  <span className="subscore-name">{t.subscoreConvName}</span>
                  <span className="subscore-amharic">{t.subscoreConvAm}</span>
                </div>
                <p className="subscore-desc">{t.subscoreConvDesc}</p>
              </div>
            </div>

            <div className="subscore-card">
              <div className="subscore-badge subscore-production">✍️</div>
              <div className="subscore-info">
                <div className="subscore-title-row">
                  <span className="subscore-name">{t.subscoreProdName}</span>
                  <span className="subscore-amharic">{t.subscoreProdAm}</span>
                </div>
                <p className="subscore-desc">{t.subscoreProdDesc}</p>
              </div>
            </div>
          </div>

          {/* Right: Official Certificate Mockup */}
          <div className="certificate-column">
            <div className="certificate-mockup-card">
              <div className="cert-top-stripe" />
              <div className="cert-header">
                <div className="cert-logo-group">
                  <span className="cert-icon">🦁</span>
                  <div>
                    <h4 className="cert-brand">{t.brandName}</h4>
                    <span className="cert-brand-sub">{t.brandTagline}</span>
                  </div>
                </div>
                <span className="cert-verified-stamp">{t.certVerifiedBadge}</span>
              </div>

              <div className="cert-candidate-box">
                <span className="cert-lbl">{t.certIssuedTo}</span>
                <h3 className="cert-candidate-name">{t.certCandidateName}</h3>
                <span className="cert-test-date">{t.certDate}</span>
              </div>

              <div className="cert-score-highlight">
                <div className="cert-overall-circle">
                  <span className="cert-score-number">{lang === 'gez' ? '፻፴፭' : '135'}</span>
                  <span className="cert-score-max">/ {lang === 'gez' ? '፻፷' : '160'}</span>
                </div>
                <div className="cert-overall-text">
                  <h4 className="cert-tier-title">{t.certOverallTier}</h4>
                  <p className="cert-tier-desc">{t.certOverallDesc}</p>
                </div>
              </div>

              {/* Subscores Bar Chart */}
              <div className="cert-subscores-bars">
                <div className="cert-bar-row">
                  <span className="cert-bar-label">{t.subscoreLitName.split(' ')[0]}</span>
                  <div className="cert-bar-track">
                    <div className="cert-bar-fill" style={{ width: '85%' }} />
                  </div>
                  <span className="cert-bar-value">{lang === 'gez' ? '፻፴፭' : '135'}</span>
                </div>
                <div className="cert-bar-row">
                  <span className="cert-bar-label">{t.subscoreCompName.split(' ')[0]}</span>
                  <div className="cert-bar-track">
                    <div className="cert-bar-fill" style={{ width: '90%' }} />
                  </div>
                  <span className="cert-bar-value">{lang === 'gez' ? '፻፵፭' : '145'}</span>
                </div>
                <div className="cert-bar-row">
                  <span className="cert-bar-label">{t.subscoreConvName.split(' ')[0]}</span>
                  <div className="cert-bar-track">
                    <div className="cert-bar-fill" style={{ width: '80%' }} />
                  </div>
                  <span className="cert-bar-value">{lang === 'gez' ? '፻፴' : '130'}</span>
                </div>
                <div className="cert-bar-row">
                  <span className="cert-bar-label">{t.subscoreProdName.split(' ')[0]}</span>
                  <div className="cert-bar-track">
                    <div className="cert-bar-fill" style={{ width: '82%' }} />
                  </div>
                  <span className="cert-bar-value">{lang === 'gez' ? '፻፴' : '130'}</span>
                </div>
              </div>

              <div className="cert-footer">
                <span className="cert-id">Certificate ID: FK-2026-ET-9842</span>
                <span className="cert-security">{t.certSecurity}</span>
              </div>

              {/* Certificate Verification & Sharing Actions (Spec Section 6.6 & 6.7) */}
              <div className="cert-action-buttons">
                {onOpenVerifyModal && (
                  <button
                    type="button"
                    onClick={onOpenVerifyModal}
                    className="duo-btn-outline cert-verify-action-btn"
                  >
                    🔍 {t.btnVerifyCert}
                  </button>
                )}
                {onOpenShareModal && (
                  <button
                    type="button"
                    onClick={onOpenShareModal}
                    className="duo-btn-green cert-share-action-btn"
                  >
                    📤 {t.btnShareScore}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Calibrated Non-Overlapping CEFR Scale Bands (Spec Section 7.2) */}
        <div className="scores-scale-grid">
          <div className="scale-band-card band-advanced">
            <span className="scale-band-tag">C1 / C2</span>
            <h4>{t.scaleBand1}</h4>
            <p>
              {lang === 'gez'
                ? 'ምእራፈ ልሳን ዘፈጸመ ወይትናገር በቅልጡፍ'
                : lang === 'am'
                ? 'የላቀ የንግግር፣ የንባብ እና የጽሕፈት ሙሉ ብቃት'
                : 'Advanced fluency in Amharic speech, reading Fidel families 1–7, and Ge\'ez counting.'}
            </p>
          </div>
          <div className="scale-band-card band-upper">
            <span className="scale-band-tag">B2</span>
            <h4>{t.scaleBand2}</h4>
            <p>
              {lang === 'gez'
                ? 'ይክል ተናግሮ ወተረድኦ'
                : lang === 'am'
                ? 'ማኅበራዊ ውይይቶችን እና ጽሑፎችን የመረዳት አቅም'
                : 'Can understand main ideas of complex text and converse naturally on cultural topics.'}
            </p>
          </div>
          <div className="scale-band-card band-intermediate">
            <span className="scale-band-tag">B1</span>
            <h4>{t.scaleBand3}</h4>
            <p>
              {lang === 'gez'
                ? 'ይሬሲ ቃላተ ሰላምታ'
                : lang === 'am'
                ? 'መደበኛ የዕለት ተዕለት ቃላትን እና ንግግሮችን ማወቅ'
                : 'Understands common everyday expressions and basic Amharic/Ge\'ez dialogue.'}
            </p>
          </div>
          <div className="scale-band-card band-elementary">
            <span className="scale-band-tag">A1 / A2</span>
            <h4>{t.scaleBand4}</h4>
            <p>
              {lang === 'gez'
                ? 'ቀዳሚ ደረጃ ዘፊደል'
                : lang === 'am'
                ? 'መሰረታዊ የፊደላት ንባብ እና ቀላል ቃላት'
                : 'Familiar with primary alphabet Fidel letters, greetings, and numbers.'}
            </p>
          </div>
        </div>

        {/* Legal Positioning & Independent Certification Notice (Spec Section 1.2) */}
        <div className="scores-legal-note">
          <p>{t.legalDisclaimer}</p>
        </div>
      </div>
    </section>
  );
};
