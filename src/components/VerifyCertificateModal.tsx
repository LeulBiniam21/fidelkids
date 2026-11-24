import React, { useState } from 'react';
import { playButtonPressTone, playSuccessChime, playTone } from '../utils/audio';
import type { Language, Translations } from '../translations/translations';

interface VerifyCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  lang: Language;
  initialCode?: string;
}

interface VerificationResult {
  isValid: boolean;
  status: string;
  verificationCode?: string;
  candidateName?: string;
  overallScore?: number;
  cefrLevel?: string;
  subscores?: {
    literacy: number;
    comprehension: number;
    conversation: number;
    production: number;
  };
  language?: string;
  issuedAt?: string;
  securityStamp?: string;
  message?: string;
}

export const VerifyCertificateModal: React.FC<VerifyCertificateModalProps> = ({
  isOpen,
  onClose,
  t,
  lang,
  initialCode = 'FK-2026-ET-9842',
}) => {
  const [code, setCode] = useState(initialCode);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    playButtonPressTone();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/certificates/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode: code.trim() }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Verification query failed.');
      }

      setResult(data.verification);
      if (data.verification.isValid) {
        playSuccessChime();
      } else {
        playTone(300, 'sawtooth', 0.25);
      }
    } catch (err: any) {
      playTone(280, 'sawtooth', 0.2);
      setError(err.message || 'Error connecting to verification registry.');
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
        aria-labelledby="verify-modal-title"
      >
        {/* Header */}
        <div className="spec-modal-header">
          <div className="spec-modal-title-row">
            <span className="spec-modal-badge">🔒 {t.certVerifiedBadge}</span>
            <h2 id="verify-modal-title" className="spec-modal-title">
              {t.verifyCertModalTitle}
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

        {/* Input Form */}
        <form onSubmit={handleVerify} className="spec-verify-form">
          <label className="spec-field-label">
            {lang === 'gez'
              ? 'መለያ ሰርተፊኬት ዘይድለ ፈተናሁ'
              : lang === 'am'
              ? 'የሰርተፍኬት ማረጋገጫ መለያ ቁጥር'
              : 'Enter Official Certificate ID'}
          </label>
          <div className="spec-input-group">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={t.verifyCertPlaceholder}
              className="spec-verify-input"
              required
            />
            <button
              type="submit"
              disabled={isLoading || !code.trim()}
              className="duo-btn-green spec-verify-btn"
            >
              {isLoading ? '...' : t.verifyCertSubmit}
            </button>
          </div>
          <span className="spec-form-helper">
            {lang === 'gez'
              ? 'ምሳሌ፦ FK-2026-ET-9842 (ምስክረ ልሳነ ግዕዝ)'
              : lang === 'am'
              ? 'ምሳሌ፦ FK-2026-ET-9842 (ናሆም ታደሰ)'
              : 'Try sample official ID: FK-2026-ET-9842'}
          </span>
        </form>

        {error && <div className="spec-alert-box spec-alert-error">{error}</div>}

        {/* Verification Result Display */}
        {result && (
          <div className="spec-result-box slide-down">
            {result.isValid ? (
              <div className="spec-valid-card">
                <div className="spec-valid-header">
                  <div className="spec-valid-status-pill">
                    <span className="status-check-circle">✓</span>
                    <span>AUTHENTIC & VERIFIED</span>
                  </div>
                  <span className="spec-valid-code">{result.verificationCode}</span>
                </div>

                <div className="spec-candidate-meta">
                  <div className="meta-col">
                    <span className="meta-lbl">CANDIDATE</span>
                    <strong className="meta-val">{result.candidateName}</strong>
                  </div>
                  <div className="meta-col">
                    <span className="meta-lbl">LANGUAGE</span>
                    <strong className="meta-val">{result.language}</strong>
                  </div>
                  <div className="meta-col">
                    <span className="meta-lbl">DATE ISSUED</span>
                    <strong className="meta-val">
                      {new Date(result.issuedAt || '').toLocaleDateString()}
                    </strong>
                  </div>
                </div>

                <div className="spec-score-showcase">
                  <div className="spec-overall-block">
                    <span className="score-big">{result.overallScore}</span>
                    <span className="score-scale-denom">/ 160</span>
                    <span className="spec-tier-badge">{result.cefrLevel}</span>
                  </div>

                  <div className="spec-subscores-grid">
                    <div className="spec-sub-chip">
                      <span className="chip-label">{t.subscoreLitName}</span>
                      <strong className="chip-score">{result.subscores?.literacy}</strong>
                    </div>
                    <div className="spec-sub-chip">
                      <span className="chip-label">{t.subscoreCompName}</span>
                      <strong className="chip-score">{result.subscores?.comprehension}</strong>
                    </div>
                    <div className="spec-sub-chip">
                      <span className="chip-label">{t.subscoreConvName}</span>
                      <strong className="chip-score">{result.subscores?.conversation}</strong>
                    </div>
                    <div className="spec-sub-chip">
                      <span className="chip-label">{t.subscoreProdName}</span>
                      <strong className="chip-score">{result.subscores?.production}</strong>
                    </div>
                  </div>
                </div>

                <div className="spec-security-footer">
                  <span className="sec-stamp">🛡️ {result.securityStamp}</span>
                  <span className="sec-db">LibSQL / Turso Registry Ready</span>
                </div>
              </div>
            ) : (
              <div className="spec-invalid-card">
                <div className="spec-invalid-pill">
                  <span>⚠️ NOT FOUND / REVOKED</span>
                </div>
                <p className="spec-invalid-msg">{result.message}</p>
              </div>
            )}
          </div>
        )}

        {/* Legal Disclaimer compliant with Section 1.2 */}
        <div className="spec-modal-footer-disclaimer">
          <p>{t.legalDisclaimer}</p>
        </div>
      </div>
    </div>
  );
};
