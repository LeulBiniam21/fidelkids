import React, { useState } from 'react';
import { playMascotGreeting, playSelectTone } from '../utils/audio';
import { playNativeAmharicVoice, translateText, chatWithAmharicAI } from '../services/addisAi';

const MASCOT_QUOTES = [
  {
    amharic: 'እንኳን ደህና መጣችሁ!',
    english: 'Welcome! Ready to count ፩ ፪ ፫ and earn Adey Abeba flowers today?',
    ttsText: 'እንኳን ደህና መጣችሁ! ዛሬ ፊደል እና የግዕዝ ቁጥሮችን አብረን እንማር።',
  },
  {
    amharic: 'ሰላም ልጆች!',
    english: 'Hello explorers! Hop on the Segno Maksegno path and start your streak!',
    ttsText: 'ሰላም ልጆች! እንኳን ወደ ፊደል ኪድስ በሰላም መጣችሁ!',
  },
  {
    amharic: 'ጎበዝ!',
    english: 'You are a superstar! Log in to practice Amharic and Ge\'ez numbers!',
    ttsText: 'ጎበዝ! ዛሬ አዳዲስ የአማርኛ ቃላትን እና ቁጥሮችን እንማራለን።',
  },
  {
    amharic: 'አንበሳ ይወዳችኋል!',
    english: 'Anbessa believes in you! Learn letters, animals, and colors with fun!',
    ttsText: 'አንበሳ ይወዳችኋል! በርትታችሁ ተማሩ!',
  },
];

const AVAILABLE_VOICES = [
  { id: 'am-hamen', name: 'Hamen (ጋሽ ሀመን)' },
  { id: 'am-sara', name: 'Sara (እህት ሳራ)' },
  { id: 'am-simon', name: 'Simon (ስምኦን)' },
];

export const MascotHero: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [selectedVoice, setSelectedVoice] = useState('am-hamen');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [inputText, setInputText] = useState('');
  const [aiResult, setAiResult] = useState<{ translated?: string; reply?: string } | null>(null);

  const handleMascotTap = async () => {
    playMascotGreeting();
    setIsPlayingAudio(true);

    const nextIndex = (quoteIndex + 1) % MASCOT_QUOTES.length;
    setQuoteIndex(nextIndex);
    const targetQuote = MASCOT_QUOTES[nextIndex];

    try {
      const audioUrl = await playNativeAmharicVoice(targetQuote.ttsText, selectedVoice);
      if (!audioUrl) {
        // Fallback tone
        playMascotGreeting();
      }
    } catch {
      playMascotGreeting();
    } finally {
      setIsPlayingAudio(false);
    }
  };

  const handleTranslateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsTranslating(true);
    setAiResult(null);

    try {
      const translated = await translateText(inputText.trim(), 'en', 'am');
      const aiReply = await chatWithAmharicAI(inputText.trim());

      setAiResult({ translated, reply: aiReply });

      // Automatically speak the translated Amharic text using the Addis AI voice!
      await playNativeAmharicVoice(translated, selectedVoice);
    } catch (err: any) {
      setAiResult({
        translated: 'ይቅርታ፣ እባክዎ እንደገና ይሞክሩ።',
        reply: 'Sorry, please check your network connection and try again!',
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const currentQuote = MASCOT_QUOTES[quoteIndex];

  return (
    <div className="mascot-hero-container">
      {/* Animated Lion Mascot with Netela Scarf */}
      <div
        className={`mascot-avatar-wrapper ${isPlayingAudio ? 'mascot-pop' : ''}`}
        onClick={handleMascotTap}
        role="button"
        tabIndex={0}
        title="Tap Anbessa to hear native Amharic AI voice!"
      >
        <div className="mascot-circle">
          <span className="mascot-emoji">🦁</span>
          {/* Traditional Netela Scarf Badge */}
          <span className="mascot-name-tag">አንበሳ</span>
        </div>
        <span className="mascot-listen-pill">
          {isPlayingAudio ? '🔊 SPEAKING...' : '🔊 NATIVE AI VOICE'}
        </span>
      </div>

      {/* Mascot Speech Bubble */}
      <div className="speech-bubble" onClick={handleMascotTap}>
        <div className="speech-bubble-sender">
          <span>🦁 Anbessa (Addis AI Voice)</span>
        </div>
        <p className="speech-bubble-text">
          <strong className="text-amharic">{currentQuote.amharic}</strong>{' '}
          {currentQuote.english}
        </p>
      </div>

      {/* Voice Model Selector Pill */}
      <div className="ai-voice-selector-row">
        <span className="ai-badge-label">🎙️ AI Voice:</span>
        <select
          value={selectedVoice}
          onChange={(e) => {
            playSelectTone();
            setSelectedVoice(e.target.value);
          }}
          className="ai-voice-select"
        >
          {AVAILABLE_VOICES.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      {/* Interactive AI Translation & Learning Button */}
      <button
        type="button"
        onClick={() => {
          playSelectTone();
          setShowAiModal(!showAiModal);
        }}
        className="duo-btn-outline ai-translate-trigger-btn"
      >
        <span>✨ AMHARIC AI TRANSLATOR &amp; VOICE</span>
      </button>

      {/* Collapsible AI Translation / Assistant Widget */}
      {showAiModal && (
        <div className="ai-modal-box slide-down">
          <div className="ai-modal-header">
            <span className="ai-modal-title">🇪🇹 Live Amharic AI Assistant</span>
            <button
              type="button"
              onClick={() => setShowAiModal(false)}
              className="ai-modal-close"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleTranslateSubmit} className="ai-input-form">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type English (e.g. Welcome lion, Apple, Hello friend)..."
              className="duo-input ai-text-input"
            />
            <button
              type="submit"
              disabled={isTranslating}
              className="duo-btn-green ai-submit-btn"
            >
              {isTranslating ? 'TRANSLATING...' : 'TRANSLATE & SPEAK'}
            </button>
          </form>

          {aiResult && (
            <div className="ai-result-card slide-down">
              {aiResult.translated && (
                <div className="ai-result-section">
                  <div className="flex-between">
                    <span className="ai-res-lbl">🇪🇹 Amharic Translation:</span>
                    <button
                      type="button"
                      onClick={() =>
                        playNativeAmharicVoice(aiResult.translated!, selectedVoice)
                      }
                      className="ai-replay-voice-btn"
                    >
                      🔊 Hear Voice
                    </button>
                  </div>
                  <p className="ai-translated-amharic">{aiResult.translated}</p>
                </div>
              )}

              {aiResult.reply && (
                <div className="ai-result-section ai-mascot-reply-box">
                  <span className="ai-res-lbl">🦁 Anbessa AI says:</span>
                  <p className="ai-reply-text">{aiResult.reply}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Quick Cultural & Gamified Feature Badges */}
      <div className="mascot-badges-row">
        <span className="badge-item">⚡ 5/5 Energy</span>
        <span className="badge-dot">•</span>
        <span className="badge-item">🌼 Adey Abeba Stars</span>
        <span className="badge-dot">•</span>
        <span className="badge-item">🤖 Addis-Aleph AI</span>
      </div>
    </div>
  );
};
