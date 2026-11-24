import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime } from '../utils/audio';

interface SuperFidelKidsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActivateSuper: () => void;
  isAlreadySuper?: boolean;
}

export const SuperFidelKidsModal: React.FC<SuperFidelKidsModalProps> = ({
  isOpen,
  onClose,
  onActivateSuper,
  isAlreadySuper = false,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'annual' | 'monthly'>('annual');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'telebirr' | 'cbe' | 'card'>('telebirr');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = () => {
    playButtonPressTone();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      playSuccessChime();
      setTimeout(() => {
        onActivateSuper();
        setIsSuccess(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="super-modal-overlay" onClick={onClose}>
      <div
        className="super-modal-window slide-up"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header with Close Button */}
        <div className="super-modal-header">
          <button
            type="button"
            className="super-close-btn"
            onClick={onClose}
            title="Close"
          >
            ✕
          </button>
          <div className="super-brand-pill">
            <span className="super-lightning-icon">⚡</span>
            <span>SUPER FIDELKIDS</span>
          </div>
          <h2 className="super-modal-title">
            Learn Ethiopian Languages at Super Speed
          </h2>
          <p className="super-modal-subtitle">
            Say goodbye to ads, unlock unlimited hearts, and practice speaking with Addis AI.
          </p>
        </div>

        {isSuccess ? (
          <div className="super-success-view fade-in">
            <span className="super-congrats-lion">🦁✨</span>
            <h3>Welcome to Super FidelKids!</h3>
            <p>You now have Unlimited Hearts (❤️ ∞), zero ads, and full Addis AI speech powers.</p>
          </div>
        ) : (
          <div className="super-modal-body">
            {/* Value Proposition Cards */}
            <div className="super-features-grid">
              <div className="super-feature-item">
                <span className="super-feat-icon">❤️</span>
                <div className="super-feat-text">
                  <h4>Unlimited Hearts</h4>
                  <p>Never worry about mistakes stopping your learning streak.</p>
                </div>
              </div>

              <div className="super-feature-item">
                <span className="super-feat-icon">🚫</span>
                <div className="super-feat-text">
                  <h4>Zero Ads</h4>
                  <p>Pure, uninterrupted Amharic and Ge'ez immersion.</p>
                </div>
              </div>

              <div className="super-feature-item">
                <span className="super-feat-icon">🗣️</span>
                <div className="super-feat-text">
                  <h4>Addis AI Speaking Coach</h4>
                  <p>Get instant voice corrections & "Explain My Answer" hints.</p>
                </div>
              </div>

              <div className="super-feature-item">
                <span className="super-feat-icon">👑</span>
                <div className="super-feat-text">
                  <h4>Unlimited Legendary Attempts</h4>
                  <p>Earn golden crowns for your trophy shelf with no gem fee.</p>
                </div>
              </div>
            </div>

            {/* Plan Selector */}
            <div className="super-plans-container">
              <button
                type="button"
                onClick={() => {
                  playSelectTone();
                  setSelectedPlan('annual');
                }}
                className={`super-plan-card ${selectedPlan === 'annual' ? 'plan-selected' : ''}`}
              >
                <div className="plan-badge">BEST VALUE • SAVE 38%</div>
                <div className="plan-details-row">
                  <div>
                    <span className="plan-name">12 Months (Annual)</span>
                    <span className="plan-billing-note">1,490 ETB / year ($2.99/mo)</span>
                  </div>
                  <span className="plan-price">124 ETB<small>/mo</small></span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSelectTone();
                  setSelectedPlan('monthly');
                }}
                className={`super-plan-card ${selectedPlan === 'monthly' ? 'plan-selected' : ''}`}
              >
                <div className="plan-details-row">
                  <div>
                    <span className="plan-name">1 Month (Flexible)</span>
                    <span className="plan-billing-note">Billed monthly, cancel anytime</span>
                  </div>
                  <span className="plan-price">199 ETB<small>/mo</small></span>
                </div>
              </button>
            </div>

            {/* Payment Method Selector */}
            <div className="super-payment-methods">
              <span className="payment-label">Select Payment Method:</span>
              <div className="payment-options-row">
                <button
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    setSelectedPaymentMethod('telebirr');
                  }}
                  className={`payment-method-chip ${
                    selectedPaymentMethod === 'telebirr' ? 'method-selected' : ''
                  }`}
                >
                  📱 Telebirr
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    setSelectedPaymentMethod('cbe');
                  }}
                  className={`payment-method-chip ${
                    selectedPaymentMethod === 'cbe' ? 'method-selected' : ''
                  }`}
                >
                  🏦 CBE Birr
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    setSelectedPaymentMethod('card');
                  }}
                  className={`payment-method-chip ${
                    selectedPaymentMethod === 'card' ? 'method-selected' : ''
                  }`}
                >
                  💳 Visa / Mastercard
                </button>
              </div>
            </div>

            {/* Action CTA */}
            <div className="super-cta-box">
              <button
                type="button"
                disabled={isProcessing || isAlreadySuper}
                onClick={handleSubscribe}
                className="super-activate-btn"
              >
                {isProcessing
                  ? 'Processing via ' + (selectedPaymentMethod === 'telebirr' ? 'Telebirr...' : 'Payment Gateway...')
                  : isAlreadySuper
                  ? '✓ SUPER STATUS ACTIVE'
                  : 'START 7-DAY FREE TRIAL'}
              </button>
              <p className="super-guarantee-note">
                🔒 Cancel anytime in 1 tap • No commitment • Backed by Addis AI
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
