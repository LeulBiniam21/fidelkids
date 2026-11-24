import React, { useState } from 'react';
import { playNativeAmharicVoice, translateText, chatWithAmharicAI } from '../services/addisAi';
import { playButtonPressTone, playSelectTone } from '../utils/audio';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVAILABLE_VOICES = [
  { id: 'am-hamen', name: 'Hamen (ጋሽ ሀመን)' },
  { id: 'am-sara', name: 'Sara (እህት ሳራ)' },
  { id: 'am-simon', name: 'Simon (ስምኦን)' },
];

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const [selectedVoice, setSelectedVoice] = useState('am-hamen');
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ translated?: string; reply?: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setResult(null);
    playButtonPressTone();

    try {
      const translated = await translateText(inputText.trim(), 'en', 'am');
      const reply = await chatWithAmharicAI(inputText.trim());

      setResult({ translated, reply });
      await playNativeAmharicVoice(translated, selectedVoice);
    } catch {
      setResult({
        translated: 'ይቅርታ፣ እባክዎ እንደገና ይሞክሩ።',
        reply: 'Sorry! Please check your network connection and try again.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="ai-modal-dialog slide-down" onClick={(e) => e.stopPropagation()}>
        <div className="ai-modal-top-bar">
          <div className="ai-modal-title-group">
            <span className="ai-modal-mascot">🦁</span>
            <div>
              <h3 className="ai-modal-title">Addis AI Amharic Assistant</h3>
              <span className="ai-modal-subtitle">Text-to-Speech & Real-time Translation</span>
            </div>
          </div>
          <button type="button" onClick={onClose} className="ai-modal-close-btn">
            ✕
          </button>
        </div>

        {/* Voice Selector */}
        <div className="ai-voice-select-box">
          <label className="ai-field-label">Select Addis AI Native Speaker:</label>
          <select
            value={selectedVoice}
            onChange={(e) => {
              playSelectTone();
              setSelectedVoice(e.target.value);
            }}
            className="ai-voice-dropdown"
          >
            {AVAILABLE_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="ai-modal-form">
          <label className="ai-field-label">Type English sentence to translate & speak:</label>
          <input
            type="text"
            required
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g., Welcome brave lion, Good morning friend, How are you?"
            className="duo-input"
          />

          <button
            type="submit"
            disabled={isProcessing}
            className="duo-btn-green ai-modal-submit-btn"
          >
            {isProcessing ? 'GENERATING AMHARIC VOICE...' : 'TRANSLATE & HEAR VOICE 🔊'}
          </button>
        </form>

        {/* Results Card */}
        {result && (
          <div className="ai-modal-result-card slide-down">
            {result.translated && (
              <div className="result-row">
                <span className="result-label">🇪🇹 Amharic Translation:</span>
                <p className="result-amharic-text">{result.translated}</p>
                <button
                  type="button"
                  onClick={() => playNativeAmharicVoice(result.translated!, selectedVoice)}
                  className="duo-btn-outline result-replay-btn"
                >
                  🔊 Replay Audio
                </button>
              </div>
            )}

            {result.reply && (
              <div className="result-row result-reply-row">
                <span className="result-label">🦁 Anbessa AI says:</span>
                <p className="result-reply-text">{result.reply}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
