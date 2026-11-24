import React, { useState } from 'react';
import {
  playButtonPressTone,
  playCorrectTone,
  playIncorrectTone,
  playLessonCompleteFanfare,
  playSelectTone,
} from '../utils/audio';
import { playNativeAmharicVoice } from '../services/addisAi';

export interface LessonQuestion {
  id: number;
  type: 'word-chips' | 'listen-select' | 'match-pairs' | 'missing-fidel';
  prompt: string;
  subPrompt?: string;
  ttsWord?: string;
  // For word-chips:
  correctOrder?: string[];
  wordBank?: string[];
  // For listen-select & missing-fidel:
  options?: { id: string; text: string; subText?: string; isCorrect: boolean }[];
  // For match-pairs:
  pairs?: { left: string; right: string }[];
  explanation?: string;
}

const DEFAULT_QUESTIONS: LessonQuestion[] = [
  {
    id: 1,
    type: 'word-chips',
    prompt: 'Tap the words to say: "Peace be with you!" (Hello)',
    subPrompt: 'Classic Ethiopian greeting',
    correctOrder: ['ሰላም', 'ለእናንተ', 'ይሁን'],
    wordBank: ['ይሁን', 'አመሰግናለሁ', 'ሰላም', 'ለእናንተ', 'እንዴት', 'ጥሩ'],
    explanation: 'ሰላም ለእናንተ ይሁን (Selam le’enante yihun) literally means "May peace be unto you"!',
  },
  {
    id: 2,
    type: 'listen-select',
    prompt: 'Listen to the native Addis AI speaker and select the word:',
    subPrompt: '🔊 Tap speaker to listen',
    ttsWord: 'አንበሳ',
    options: [
      { id: 'opt1', text: 'አንበሳ', subText: 'Anbessa (Lion 🦁)', isCorrect: true },
      { id: 'opt2', text: 'ዝሆን', subText: 'Zihon (Elephant 🐘)', isCorrect: false },
      { id: 'opt3', text: 'ፈረስ', subText: 'Feres (Horse 🐎)', isCorrect: false },
      { id: 'opt4', text: 'ውሻ', subText: 'Wusha (Dog 🐕)', isCorrect: false },
    ],
    explanation: 'አንበሳ (Anbessa) means Lion — the national symbol of Ethiopia!',
  },
  {
    id: 3,
    type: 'missing-fidel',
    prompt: 'Select the missing Fidel to complete the word "Selam":',
    subPrompt: 'ሰ ___ ም (Peace)',
    options: [
      { id: 'a', text: 'ላ', subText: 'la', isCorrect: true },
      { id: 'b', text: 'መ', subText: 'me', isCorrect: false },
      { id: 'c', text: 'ረ', subText: 're', isCorrect: false },
      { id: 'd', text: 'ቀ', subText: 'qe', isCorrect: false },
    ],
    explanation: 'ሰ + ላ + ም = ሰላም (Selam). "ላ" is the 4th order (ራብዕ) of "ለ".',
  },
  {
    id: 4,
    type: 'word-chips',
    prompt: 'Construct the response: "Thank you very much!"',
    subPrompt: 'Polite appreciation',
    correctOrder: ['በጣም', 'አመሰግናለሁ'],
    wordBank: ['እሺ', 'አመሰግናለሁ', 'ሰላም', 'በጣም', 'ቻው'],
    explanation: 'በጣም (betam = very much) + አመሰግናለሁ (amesegenalehu = thank you).',
  },
];

interface InteractiveLessonModalProps {
  courseId: string;
  courseName?: string;
  onClose: () => void;
  onFinishLesson: (stats: { xp: number; accuracy: number }) => void;
  onConnectGoogle: () => void;
}

export const InteractiveLessonModal: React.FC<InteractiveLessonModalProps> = ({
  courseName = 'Amharic',
  onClose,
  onFinishLesson,
  onConnectGoogle,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [mistakesCount, setMistakesCount] = useState(0);

  const question = DEFAULT_QUESTIONS[currentIndex];
  const progressPercent = ((currentIndex) / DEFAULT_QUESTIONS.length) * 100;

  // Audio helper
  const handlePlayAudio = async (text: string) => {
    setIsPlayingAudio(true);
    try {
      await playNativeAmharicVoice(text, 'am-hamen');
    } catch {
      // Fallback
    } finally {
      setIsPlayingAudio(false);
    }
  };

  // Word Chip Click
  const handleChipClick = (word: string) => {
    if (isAnswerChecked) return;
    playSelectTone();
    if (selectedChips.includes(word)) {
      setSelectedChips(selectedChips.filter((w) => w !== word));
    } else {
      setSelectedChips([...selectedChips, word]);
    }
  };

  // Option Click
  const handleOptionSelect = (optionId: string) => {
    if (isAnswerChecked) return;
    playSelectTone();
    setSelectedOption(optionId);
  };

  // Check Answer
  const handleCheck = () => {
    let correct = false;

    if (question.type === 'word-chips') {
      const correctOrder = question.correctOrder || [];
      correct =
        selectedChips.length === correctOrder.length &&
        selectedChips.every((w, i) => w === correctOrder[i]);
    } else if (question.type === 'listen-select' || question.type === 'missing-fidel') {
      const targetOpt = question.options?.find((o) => o.id === selectedOption);
      correct = !!targetOpt?.isCorrect;
    }

    setIsAnswerChecked(true);
    setIsCurrentCorrect(correct);

    if (correct) {
      playCorrectTone();
    } else {
      playIncorrectTone();
      setMistakesCount((prev) => prev + 1);
      setHearts((prev) => Math.max(0, prev - 1));
    }
  };

  // Continue to Next Question
  const handleContinue = () => {
    playButtonPressTone();
    setIsAnswerChecked(false);
    setSelectedOption(null);
    setSelectedChips([]);

    if (currentIndex + 1 < DEFAULT_QUESTIONS.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Completed!
      setIsCompleted(true);
      playLessonCompleteFanfare();
      const accuracy = Math.round(
        ((DEFAULT_QUESTIONS.length - mistakesCount) / DEFAULT_QUESTIONS.length) * 100
      );
      onFinishLesson({ xp: 15, accuracy });
    }
  };

  // Can user check?
  const isCheckEnabled =
    (question.type === 'word-chips' && selectedChips.length > 0) ||
    ((question.type === 'listen-select' || question.type === 'missing-fidel') &&
      selectedOption !== null);

  return (
    <div className="duo-lesson-overlay">
      {/* Exit Confirmation Dialog */}
      {showExitConfirm && (
        <div className="duo-confirm-backdrop">
          <div className="duo-confirm-card">
            <span className="confirm-icon">🦁</span>
            <h3>Wait, don't leave!</h3>
            <p>You'll lose your current progress in this lesson.</p>
            <div className="confirm-buttons">
              <button
                type="button"
                className="duo-btn-green confirm-stay-btn"
                onClick={() => setShowExitConfirm(false)}
              >
                KEEP LEARNING
              </button>
              <button
                type="button"
                className="duo-btn-outline confirm-quit-btn"
                onClick={onClose}
              >
                QUIT LESSON
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Lesson Window */}
      <div className="duo-lesson-container">
        {/* Top Header */}
        {!isCompleted && (
          <header className="lesson-top-bar">
            <button
              type="button"
              className="lesson-close-btn"
              onClick={() => setShowExitConfirm(true)}
              title="Close lesson"
            >
              ✕
            </button>

            {/* Smooth animated progress bar */}
            <div className="lesson-progress-track">
              <div
                className="lesson-progress-fill"
                style={{ width: `${progressPercent}%` }}
              >
                <div className="progress-highlight" />
              </div>
            </div>

            {/* Hearts Display */}
            <div className="lesson-hearts-display" title={`${hearts} Hearts remaining`}>
              <span className="heart-icon">❤️</span>
              <span className="heart-count">{hearts}</span>
            </div>
          </header>
        )}

        {/* Question Area */}
        {!isCompleted ? (
          <main className="lesson-question-body">
            <div className="question-header">
              <div className="mascot-speech-bubble-row">
                <span className="lesson-mascot">🦁</span>
                <div className="duo-bubble">
                  <h2>{question.prompt}</h2>
                  {question.subPrompt && <p>{question.subPrompt}</p>}
                </div>
              </div>
            </div>

            {/* Type 1: Listen and Select with TTS */}
            {question.type === 'listen-select' && (
              <div className="listen-select-area">
                <button
                  type="button"
                  onClick={() => handlePlayAudio(question.ttsWord || 'ሰላም')}
                  disabled={isPlayingAudio}
                  className={`audio-speaker-button ${isPlayingAudio ? 'pulsing' : ''}`}
                >
                  <span className="speaker-icon">🔊</span>
                  <span className="speaker-label">
                    {isPlayingAudio ? 'Playing Addis AI Voice...' : 'Tap to hear'}
                  </span>
                </button>

                <div className="duo-options-grid">
                  {question.options?.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswerChecked}
                      onClick={() => handleOptionSelect(opt.id)}
                      className={`duo-tile-option ${
                        selectedOption === opt.id ? 'selected' : ''
                      }`}
                    >
                      <strong className="opt-primary-text">{opt.text}</strong>
                      {opt.subText && <span className="opt-sub-text">{opt.subText}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Type 2: Missing Fidel */}
            {question.type === 'missing-fidel' && (
              <div className="missing-fidel-area">
                <div className="fidel-display-card">
                  <span className="fidel-puzzle-text">{question.subPrompt}</span>
                </div>

                <div className="fidel-options-row">
                  {question.options?.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswerChecked}
                      onClick={() => handleOptionSelect(opt.id)}
                      className={`fidel-tile ${selectedOption === opt.id ? 'selected' : ''}`}
                    >
                      <span className="fidel-large">{opt.text}</span>
                      <span className="fidel-sub">{opt.subText}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Type 3: Word Chips */}
            {question.type === 'word-chips' && (
              <div className="word-chips-area">
                {/* Answer Line */}
                <div className="chips-answer-box">
                  {selectedChips.length === 0 ? (
                    <span className="chips-placeholder">Tap words below to assemble translation</span>
                  ) : (
                    <div className="chips-selected-row">
                      {selectedChips.map((chip, i) => (
                        <button
                          key={i}
                          type="button"
                          disabled={isAnswerChecked}
                          onClick={() => handleChipClick(chip)}
                          className="word-chip chip-in-answer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Available Pool of Chips */}
                <div className="chips-pool-row">
                  {question.wordBank?.map((word, i) => {
                    const isUsed = selectedChips.includes(word);
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={isUsed || isAnswerChecked}
                        onClick={() => handleChipClick(word)}
                        className={`word-chip ${isUsed ? 'chip-used' : ''}`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </main>
        ) : (
          /* Lesson Completed Celebration Screen */
          <main className="lesson-complete-screen slide-in">
            <div className="complete-confetti">🎉 ⭐️ 🦁 ⭐️ 🎉</div>
            <h1 className="complete-title">Lesson Complete!</h1>
            <p className="complete-subtitle">
              Fantastic work! You took your first steps in {courseName}!
            </p>

            <div className="complete-stats-row">
              <div className="stat-card xp-stat">
                <span className="stat-label">TOTAL XP</span>
                <span className="stat-value">+15 XP ⚡</span>
              </div>
              <div className="stat-card streak-stat">
                <span className="stat-label">STREAK</span>
                <span className="stat-value">1 DAY 🔥</span>
              </div>
              <div className="stat-card accuracy-stat">
                <span className="stat-label">ACCURACY</span>
                <span className="stat-value">
                  {Math.round(
                    ((DEFAULT_QUESTIONS.length - mistakesCount) / DEFAULT_QUESTIONS.length) * 100
                  )}% 🎯
                </span>
              </div>
            </div>

            {/* Call to Connect with Google to save progress */}
            <div className="save-streak-banner">
              <div className="streak-banner-content">
                <span className="streak-badge">SAVE YOUR STREAK</span>
                <h3>Create a profile to never lose your progress</h3>
                <p>Sign in with Google to keep your streak, crowns, and Adey Abeba flowers!</p>
              </div>

              <button
                type="button"
                onClick={onConnectGoogle}
                className="duo-btn-blue google-save-btn"
              >
                <svg className="google-icon" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>SIGN IN WITH GOOGLE</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="duo-btn-green complete-continue-btn"
            >
              CONTINUE TO LEARNING PATH
            </button>
          </main>
        )}

        {/* Bottom Feedback Banner & Action Bar */}
        {!isCompleted && (
          <footer
            className={`lesson-bottom-tray ${
              isAnswerChecked
                ? isCurrentCorrect
                  ? 'tray-correct'
                  : 'tray-incorrect'
                : ''
            }`}
          >
            <div className="tray-inner">
              {isAnswerChecked && (
                <div className="tray-feedback-content slide-up">
                  <div className="feedback-icon-circle">
                    {isCurrentCorrect ? '✓' : '✕'}
                  </div>
                  <div className="feedback-text">
                    <h4>{isCurrentCorrect ? 'Excellent!' : 'Correct solution:'}</h4>
                    <p>{question.explanation}</p>
                  </div>
                </div>
              )}

              <div className="tray-button-container">
                {!isAnswerChecked ? (
                  <button
                    type="button"
                    disabled={!isCheckEnabled}
                    onClick={handleCheck}
                    className={`duo-btn-green check-btn ${
                      !isCheckEnabled ? 'btn-disabled' : ''
                    }`}
                  >
                    CHECK
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleContinue}
                    className={`${
                      isCurrentCorrect ? 'duo-btn-green' : 'duo-btn-red'
                    } check-btn`}
                  >
                    CONTINUE
                  </button>
                )}
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};
