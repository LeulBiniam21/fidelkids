import React, { useState } from 'react';
import { playNativeAmharicVoice } from '../services/addisAi';
import { playSelectTone } from '../utils/audio';

const FIDEL_ROWS = [
  { base: 'ሀ', roman: 'ha', orders: ['ሀ', 'ሁ', 'ሂ', 'ሃ', 'ሄ', 'ህ', 'ሆ'] },
  { base: 'ለ', roman: 'la', orders: ['ለ', 'ሉ', 'ሊ', 'ላ', 'ሌ', 'ል', 'ሎ'] },
  { base: 'ሐ', roman: 'hha', orders: ['ሐ', 'ሑ', 'ሒ', 'ሓ', 'ሔ', 'ሕ', 'ሖ'] },
  { base: 'መ', roman: 'ma', orders: ['መ', 'ሙ', 'ሚ', 'ማ', 'ሜ', 'ም', 'ሞ'] },
  { base: 'ረ', roman: 'ra', orders: ['ረ', 'ሩ', 'ሪ', 'ራ', 'ሬ', 'ር', 'ሮ'] },
  { base: 'ሰ', roman: 'sa', orders: ['ሰ', 'ሱ', 'ሲ', 'ሳ', 'ሴ', 'ስ', 'ሶ'] },
  { base: 'ሸ', roman: 'sha', orders: ['ሸ', 'ሹ', 'ሺ', 'ሻ', 'ሼ', 'ሽ', 'ሾ'] },
  { base: 'ቀ', roman: 'qa', orders: ['ቀ', 'ቁ', 'ቂ', 'ቃ', 'ቄ', 'ቅ', 'ቆ'] },
  { base: 'በ', roman: 'ba', orders: ['በ', 'ቡ', 'ቢ', 'ባ', 'ቤ', 'ብ', 'ቦ'] },
  { base: 'ተ', roman: 'ta', orders: ['ተ', 'ቱ', 'ቲ', 'ታ', 'ቴ', 'ት', 'ቶ'] },
  { base: 'ቸ', roman: 'cha', orders: ['ቸ', 'ቹ', 'ቺ', 'ቻ', 'ቼ', 'ች', 'ቾ'] },
  { base: 'ነ', roman: 'na', orders: ['ነ', 'ኑ', 'ኒ', 'ና', 'ኔ', 'ን', 'ኖ'] },
  { base: 'አ', roman: 'a', orders: ['አ', 'ኡ', 'ኢ', 'ኣ', 'ኤ', 'እ', 'ኦ'] },
  { base: 'ከ', roman: 'ka', orders: ['ከ', 'ኩ', 'ኪ', 'ካ', 'ኬ', 'ክ', 'ኮ'] },
  { base: 'ወ', roman: 'wa', orders: ['ወ', 'ዉ', 'ዊ', 'ዋ', 'ዌ', 'ው', 'ዎ'] },
  { base: 'ዘ', roman: 'za', orders: ['ዘ', 'ዙ', 'ዚ', 'ዛ', 'ዜ', 'ዝ', 'ዞ'] },
  { base: 'የ', roman: 'ya', orders: ['የ', 'ዩ', 'ዪ', 'ያ', 'ዬ', 'ይ', 'ዮ'] },
  { base: 'ደ', roman: 'da', orders: ['ደ', 'ዱ', 'ዲ', 'ዳ', 'ዴ', 'ድ', 'ዶ'] },
  { base: 'ጀ', roman: 'ja', orders: ['ጀ', 'ጁ', 'ጂ', 'ጃ', 'ጄ', 'ጅ', 'ጆ'] },
  { base: 'ገ', roman: 'ga', orders: ['ገ', 'ጉ', 'ጊ', 'ጋ', 'ጌ', 'ግ', 'ጎ'] },
  { base: 'ጠ', roman: "t'a", orders: ['ጠ', 'ጡ', 'ጢ', 'ጣ', 'ጤ', 'ጥ', 'ጦ'] },
  { base: 'ጨ', roman: "ch'a", orders: ['ጨ', 'ጩ', 'ጪ', 'ጫ', 'ጬ', 'ጭ', 'ጮ'] },
  { base: 'ፈ', roman: 'fa', orders: ['ፈ', 'ፉ', 'ፊ', 'ፋ', 'ፌ', 'ፍ', 'ፎ'] },
  { base: 'ፐ', roman: 'pa', orders: ['ፐ', 'ፑ', 'ፒ', 'ፓ', 'ፔ', 'ፕ', 'ፖ'] },
];

const ORDER_HEADERS = [
  { name: 'ግዕዝ', sound: 'ä / e' },
  { name: 'ካዕብ', sound: 'u' },
  { name: 'ሣልስ', sound: 'i' },
  { name: 'ራብዕ', sound: 'a' },
  { name: 'ኃምስ', sound: 'é' },
  { name: 'ሳድስ', sound: 'ə' },
  { name: 'ሳብዕ', sound: 'o' },
];

interface FidelChartModalProps {
  onClose: () => void;
}

export const FidelChartModal: React.FC<FidelChartModalProps> = ({ onClose }) => {
  const [playingLetter, setPlayingLetter] = useState<string | null>(null);

  const handleTapLetter = async (letter: string) => {
    playSelectTone();
    setPlayingLetter(letter);
    try {
      await playNativeAmharicVoice(letter, 'am-hamen');
    } catch {
      //
    } finally {
      setTimeout(() => setPlayingLetter(null), 800);
    }
  };

  return (
    <div className="fidel-chart-overlay">
      <div className="fidel-chart-dialog slide-up">
        <header className="fidel-chart-header">
          <div className="fidel-title-group">
            <span className="fidel-icon-badge">🔤</span>
            <div>
              <h2>Interactive Fidel Guidebook (የፊደል ገበታ)</h2>
              <p>Tap any letter to hear the native pronunciation powered by Addis AI!</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="fidel-close-btn">
            ✕
          </button>
        </header>

        <div className="fidel-table-wrapper">
          <table className="fidel-table">
            <thead>
              <tr>
                <th className="th-family">Family</th>
                {ORDER_HEADERS.map((h, i) => (
                  <th key={i} className="th-order">
                    <span className="order-name">{h.name}</span>
                    <span className="order-sound">({h.sound})</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIDEL_ROWS.map((row) => (
                <tr key={row.base}>
                  <td className="td-base">
                    <strong>{row.base}</strong>
                    <span className="base-roman">({row.roman})</span>
                  </td>
                  {row.orders.map((fidel, idx) => {
                    const isPlaying = playingLetter === fidel;
                    return (
                      <td key={idx} className="td-fidel">
                        <button
                          type="button"
                          onClick={() => handleTapLetter(fidel)}
                          className={`fidel-button ${isPlaying ? 'fidel-playing' : ''}`}
                          title={`Listen to ${fidel}`}
                        >
                          <span className="fidel-glyph">{fidel}</span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
