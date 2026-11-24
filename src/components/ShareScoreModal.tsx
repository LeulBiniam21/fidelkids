import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime } from '../utils/audio';
import type { Language, Translations } from '../translations/translations';

interface ShareScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  lang: Language;
  verificationCode?: string;
}

const PRESET_INSTITUTIONS = [
  'Columbia University (African Studies)',
  'Yale University (Language Program)',
  'New York University (NYU)',
  'Addis Ababa University',
  'Johns Hopkins University',
  'McGill University',
  'Imperial College London',
  'University of Toronto',
  'Ethiopian Community Heritage School (D.C.)',
];

export const ShareScoreModal: React.FC<ShareScoreModalProps> = ({
  isOpen,
  onClose,
  t,
  lang,
  verificationCode = 'FK-2026-ET-9842',
}) => {
  const [recipient, setRecipient] = useState(PRESET_INSTITUTIONS[0]);
  const [customEmail, setCustomEmail] = useState('');
  const [hasConsented, setHasConsented] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successData, setSuccessData] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleShareSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasConsented) {
      setError(
        lang === 'gez'
          ? 'እባክዎ ይስጡ ፈቃደ'
          : lang === 'am'
          ? 'እባክዎ መጀመሪያ ፈቃድዎን ያረጋግጡ።'
          : 'Please check the consent authorization box.'
      );
      return;
    }

    playButtonPressTone();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/certificates/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          verificationCode,
          recipientName: recipient,
          recipientEmail: customEmail.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to issue score share grant.');
      }

      playSuccessChime();
      setSuccessData(data.share);
    } catch (err: any) {
      setError(err.message || 'Error communicating with sharing service.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="spec-modal-backdrop" onClick={onClose}>
      <div
        className="spec-modal-container slide-down"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
      >
        <div className="spec-modal-header">
          <div className="spec-modal-title-row">
            <span className="spec-modal-badge">📤 {t.btnShareScore}</span>
            <h2 id="share-modal-title" className="spec-modal-title">
              {t.shareScoreModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="spec-modal-close-btn"
            title="Close"
          >
            ✕
          </button>
        </div>

        {!successData ? (
          <form onSubmit={handleShareSubmit} className="spec-share-form">
            <div className="spec-field-group">
              <label className="spec-field-label">{t.shareRecipientLabel}</label>
              <select
                value={recipient}
                onChange={(e) => {
                  playSelectTone();
                  setRecipient(e.target.value);
                }}
                className="spec-select-input"
              >
                {PRESET_INSTITUTIONS.map((inst) => (
                  <option key={inst} value={inst}>
                    🏛️ {inst}
                  </option>
                ))}
                <option value="Custom Institution">➕ Custom Organization / School...</option>
              </select>
            </div>

            <div className="spec-field-group">
              <label className="spec-field-label">{t.shareEmailLabel}</label>
              <input
                type="email"
                value={customEmail}
                onChange={(e) => setCustomEmail(e.target.value)}
                placeholder="admissions@university.edu"
                className="spec-text-input"
              />
            </div>

            {/* Explicit Candidate / Guardian Consent (Section 6.7 SHARE-001) */}
            <div className="spec-consent-box">
              <label className="spec-consent-checkbox-row">
                <input
                  type="checkbox"
                  checked={hasConsented}
                  onChange={(e) => setHasConsented(e.target.checked)}
                  required
                />
                <span className="spec-consent-text">
                  {t.shareConsentDisclaimer}
                </span>
              </label>
            </div>

            {error && <div className="spec-alert-box spec-alert-error">{error}</div>}

            <div className="spec-modal-actions">
              <button
                type="button"
                onClick={onClose}
                className="duo-btn-outline spec-cancel-btn"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || !hasConsented}
                className="duo-btn-green spec-submit-btn"
              >
                {isLoading ? '...' : t.shareSubmitBtn}
              </button>
            </div>
          </form>
        ) : (
          <div className="spec-success-box slide-down">
            <div className="spec-success-badge">🎉 REPORT DELIVERED</div>
            <h3 className="spec-success-title">
              {lang === 'gez'
                ? 'ተፈነወ ውጤተከ'
                : lang === 'am'
                ? 'ውጤትዎ በተሳካ ሁኔታ ተልኳል!'
                : 'Score Share Grant Issued!'}
            </h3>
            <p className="spec-success-desc">
              Official language report for <strong>{successData.candidateName}</strong> (Code: <code>{successData.verificationCode}</code>) has been securely transmitted to <strong>{successData.recipientName}</strong>.
            </p>
            <div className="spec-share-code-card">
              <span>Grant ID: <code>{successData.grantId}</code></span>
              <span>Status: <strong style={{ color: '#58cc02' }}>Active & Verifiable</strong></span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="duo-btn-green spec-done-btn"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
