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
  type: 'word-chips' | 'listen-select' | 'missing-fidel' | 'translate';
  prompt: string;
  subPrompt?: string;
  ttsWord?: string;
  correctOrder?: string[];
  wordBank?: string[];
  options?: { id: string; text: string; subText?: string; isCorrect: boolean }[];
  explanation: string;
}

const LESSON_QUESTIONS: LessonQuestion[] = [
  {
    id: 1,
    type: 'word-chips',
    prompt: 'Tap the words to say: "May peace be with you!" (Hello)',
    subPrompt: 'The classic Ethiopian greeting',
    correctOrder: ['ሰላም', 'ለእናንተ', 'ይሁን'],
    wordBank: ['ይሁን', 'አመሰግናለሁ', 'ሰላም', 'ለእናንተ', 'እንዴት', 'ጥሩ'],
    explanation: 'ሰላም ለእናንተ ይሁን (Selam le’enante yihun) is the timeless Ethiopian greeting wishing peace!',
  },
  {
    id: 2,
    type: 'listen-select',
    prompt: 'Listen to the native Addis AI speaker and select the word:',
    subPrompt: '🔊 Tap speaker to listen carefully',
    ttsWord: 'አንበሳ',
    options: [
      { id: 'opt1', text: 'አንበሳ', subText: 'Anbessa (Lion 🦁)', isCorrect: true },
      { id: 'opt2', text: 'ዝሆን', subText: 'Zihon (Elephant 🐘)', isCorrect: false },
      { id: 'opt3', text: 'ፈረስ', subText: 'Feres (Horse 🐎)', isCorrect: false },
      { id: 'opt4', text: 'ውሻ', subText: 'Wusha (Dog 🐕)', isCorrect: false },
    ],
    explanation: 'አንበሳ (Anbessa) means Lion — the national symbol of Ethiopian strength!',
  },
  {
    id: 3,
    type: 'missing-fidel',
    prompt: 'Select the missing Fidel to complete the word "Selam":',
    subPrompt: 'ሰ ___ ም (Peace)',
    options: [
      { id: 'a', text: 'ላ', subText: 'la (4th order)', isCorrect: true },
      { id: 'b', text: 'መ', subText: 'me', isCorrect: false },
      { id: 'c', text: 'ረ', subText: 're', isCorrect: false },
      { id: 'd', text: 'ቀ', subText: 'qe', isCorrect: false },
    ],
    explanation: 'ሰ + ላ + ም = ሰላም (Selam). "ላ" is the 4th order (ራብዕ) of "ለ".',
  },
  {
    id: 4,
    type: 'word-chips',
    prompt: 'Assemble the phrase: "Thank you very much!"',
    subPrompt: 'Expressing gratitude in Amharic',
    correctOrder: ['በጣም', 'አመሰግናለሁ'],
    wordBank: ['እሺ', 'አመሰግናለሁ', 'ሰላም', 'በጣም', 'ቻው', 'ደህና'],
    explanation: 'በጣም (betam = very much) + አመሰግናለሁ (amesegenalehu = thank you).',
  },
  {
    id: 5,
    type: 'listen-select',
    prompt: 'Listen to the speaker and choose what you hear:',
    subPrompt: '🔊 Tap speaker to listen',
    ttsWord: 'ቡና',
    options: [
      { id: 'buna', text: 'ቡና', subText: 'Buna (Coffee ☕)', isCorrect: true },
      { id: 'taye', text: 'ሻይ', subText: 'Shay (Tea 🍵)', isCorrect: false },
      { id: 'weha', text: 'ውሃ', subText: 'Weha (Water 💧)', isCorrect: false },
      { id: 'injera', text: 'እንጀራ', subText: 'Injera (Flatbread 🫓)', isCorrect: false },
    ],
    explanation: 'ቡና (Buna) is Ethiopian coffee, the birthplace of coffee and center of traditional hospitality!',
  },
];

interface ExerciseLessonPageProps {
  courseId: string;
  courseName?: string;
  isSuper?: boolean;
  onExit: () => void;
  onComplete: (stats: { xp: number; accuracy: number }) => void;
  onOpenSuperModal?: () => void;
}

export const ExerciseLessonPage: React.FC<ExerciseLessonPageProps> = ({
  courseName = 'Amharic',
  isSuper = false,
  onExit,
  onComplete,
  onOpenSuperModal,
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

  const question = LESSON_QUESTIONS[currentIndex];
  const progressPercent = (currentIndex / LESSON_QUESTIONS.length) * 100;

  // Audio playback with Addis AI
  const handlePlayAudio = async (text: string) => {
    setIsPlayingAudio(true);
    try {
      await playNativeAmharicVoice(text, 'am-hamen');
    } catch {
      //
    } finally {
      setIsPlayingAudio(false);
    }
  };

  // Word chip click
  const handleChipClick = (word: string) => {
    if (isAnswerChecked) return;
    playSelectTone();
    if (selectedChips.includes(word)) {
      setSelectedChips(selectedChips.filter((w) => w !== word));
    } else {
      setSelectedChips([...selectedChips, word]);
    }
  };

  // Option tile click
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
      if (!isSuper) {
        setHearts((prev) => Math.max(0, prev - 1));
      }
    }
  };

  // Continue button click
  const handleContinue = () => {
    playButtonPressTone();
    setIsAnswerChecked(false);
    setSelectedOption(null);
    setSelectedChips([]);

    if (currentIndex + 1 < LESSON_QUESTIONS.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsCompleted(true);
      playLessonCompleteFanfare();
      const accuracy = Math.round(
        ((LESSON_QUESTIONS.length - mistakesCount) / LESSON_QUESTIONS.length) * 100
      );
      onComplete({ xp: 20, accuracy });
    }
  };

  const isCheckEnabled =
    (question.type === 'word-chips' && selectedChips.length > 0) ||
    ((question.type === 'listen-select' || question.type === 'missing-fidel') &&
      selectedOption !== null);

  return (
    <div className="exercise-page-layout fade-in">
      {/* Quit Confirmation Dialog */}
      {showExitConfirm && (
        <div className="exercise-confirm-backdrop">
          <div className="exercise-confirm-card slide-up">
            <span className="confirm-lion">🦁</span>
            <h3>Wait, don't leave!</h3>
            <p>You'll lose your progress in this bite-sized lesson.</p>
            <div className="confirm-actions">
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
                onClick={onExit}
              >
                QUIT LESSON
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header Bar */}
      {!isCompleted && (
        <header className="exercise-top-nav">
          <div className="exercise-top-container">
            <button
              type="button"
              className="exercise-exit-btn"
              onClick={() => setShowExitConfirm(true)}
              title="Quit Lesson"
            >
              ✕
            </button>

            {/* Smooth Green Progress Track */}
            <div className="exercise-progress-track">
              <div
                className="exercise-progress-bar"
                style={{ width: `${progressPercent}%` }}
              >
                <div className="exercise-progress-shine" />
              </div>
            </div>

            {/* Hearts / Super Status */}
            <div className="exercise-hearts-status">
              {isSuper ? (
                <div
                  className="super-hearts-pill"
                  title="Super FidelKids: Unlimited Hearts!"
                  onClick={onOpenSuperModal}
                >
                  <span className="super-heart-icon">❤️</span>
                  <span className="super-infinity">∞</span>
                  <span className="super-sparkle">✨</span>
                </div>
              ) : (
                <div
                  className="standard-hearts-pill"
                  title={`${hearts} Hearts Remaining`}
                  onClick={onOpenSuperModal}
                >
                  <span className="heart-icon">❤️</span>
                  <span className="heart-count">{hearts}</span>
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Exercise Canvas */}
      {!isCompleted ? (
        <main className="exercise-main-content">
          <div className="exercise-card-container">
            {/* Mascot Prompt Row */}
            <div className="exercise-mascot-row">
              <span className="exercise-lion-avatar">🦁</span>
              <div className="exercise-speech-bubble">
                <h2 className="exercise-prompt-title">{question.prompt}</h2>
                {question.subPrompt && (
                  <p className="exercise-prompt-sub">{question.subPrompt}</p>
                )}
              </div>
            </div>

            {/* Question Type 1: Listen and Select with TTS */}
            {question.type === 'listen-select' && (
              <div className="exercise-listen-area">
                <button
                  type="button"
                  onClick={() => handlePlayAudio(question.ttsWord || 'ሰላም')}
                  disabled={isPlayingAudio}
                  className={`exercise-audio-btn ${isPlayingAudio ? 'pulse-audio' : ''}`}
                >
                  <span className="audio-btn-icon">🔊</span>
                  <span className="audio-btn-label">
                    {isPlayingAudio ? 'Speaking with Addis AI...' : 'Tap to hear pronunciation'}
                  </span>
                </button>

                <div className="exercise-options-grid">
                  {question.options?.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswerChecked}
                      onClick={() => handleOptionSelect(opt.id)}
                      className={`exercise-option-tile ${
                        selectedOption === opt.id ? 'tile-selected' : ''
                      }`}
                    >
                      <strong className="tile-primary-fidel">{opt.text}</strong>
                      {opt.subText && <span className="tile-subtext">{opt.subText}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Question Type 2: Missing Fidel Syllable */}
            {question.type === 'missing-fidel' && (
              <div className="exercise-missing-fidel-area">
                <div className="fidel-puzzle-display">
                  <span className="fidel-puzzle-word">{question.subPrompt}</span>
                </div>

                <div className="fidel-tiles-row">
                  {question.options?.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswerChecked}
                      onClick={() => handleOptionSelect(opt.id)}
                      className={`fidel-choice-tile ${
                        selectedOption === opt.id ? 'choice-selected' : ''
                      }`}
                    >
                      <span className="choice-fidel-char">{opt.text}</span>
                      <span className="choice-fidel-roman">{opt.subText}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Question Type 3: Word Chips Sentence Construction */}
            {question.type === 'word-chips' && (
              <div className="exercise-word-chips-area">
                {/* Sentence Answer Line */}
                <div className="exercise-answer-slot">
                  {selectedChips.length === 0 ? (
                    <span className="slot-empty-msg">
                      Tap the words below in order to build the sentence
                    </span>
                  ) : (
                    <div className="selected-chips-flow">
                      {selectedChips.map((chip, i) => (
                        <button
                          key={i}
                          type="button"
                          disabled={isAnswerChecked}
                          onClick={() => handleChipClick(chip)}
                          className="duo-word-chip chip-placed"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Available Pool of Word Chips */}
                <div className="word-chips-bank">
                  {question.wordBank?.map((word, i) => {
                    const isUsed = selectedChips.includes(word);
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={isUsed || isAnswerChecked}
                        onClick={() => handleChipClick(word)}
                        className={`duo-word-chip ${isUsed ? 'chip-disabled' : ''}`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </main>
      ) : (
        /* Lesson Complete Celebration View */
        <main className="exercise-complete-view fade-in">
          <div className="complete-container">
            <div className="complete-celebration-lion">🦁🎉</div>
            <h1 className="complete-heading">Lesson Complete!</h1>
            <p className="complete-subheading">
              Outstanding work! You finished today's {courseName} session with flying colors!
            </p>

            <div className="complete-stats-cards">
              <div className="complete-stat-card stat-xp">
                <span className="stat-card-title">TOTAL XP</span>
                <span className="stat-card-val">+20 XP ⚡</span>
              </div>
              <div className="complete-stat-card stat-streak">
                <span className="stat-card-title">STREAK</span>
                <span className="stat-card-val">🔥 2 DAYS</span>
              </div>
              <div className="complete-stat-card stat-acc">
                <span className="stat-card-title">ACCURACY</span>
                <span className="stat-card-val">
                  {Math.round(
                    ((LESSON_QUESTIONS.length - mistakesCount) / LESSON_QUESTIONS.length) * 100
                  )}% 🎯
                </span>
              </div>
            </div>

            {/* Super Promotion Card if user is not yet Super */}
            {!isSuper && onOpenSuperModal && (
              <div className="complete-super-banner" onClick={onOpenSuperModal}>
                <div className="super-banner-left">
                  <span className="banner-lightning">⚡</span>
                  <div>
                    <h4>Never run out of hearts with Super FidelKids!</h4>
                    <p>Unlimited hearts, 100% ad-free, and native Addis AI speaking partner.</p>
                  </div>
                </div>
                <button type="button" className="super-trial-btn">
                  TRY FREE
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onExit}
              className="duo-btn-green complete-return-btn"
            >
              CONTINUE TO LEARNING ROADMAP
            </button>
          </div>
        </main>
      )}

      {/* Sticky Bottom Feedback Banner & Action Tray */}
      {!isCompleted && (
        <footer
          className={`exercise-bottom-tray ${
            isAnswerChecked
              ? isCurrentCorrect
                ? 'tray-state-correct'
                : 'tray-state-incorrect'
              : ''
          }`}
        >
          <div className="tray-content-wrapper">
            {isAnswerChecked && (
              <div className="tray-result-info slide-up">
                <div className="result-circle-badge">
                  {isCurrentCorrect ? '✓' : '✕'}
                </div>
                <div className="result-text-block">
                  <h3>{isCurrentCorrect ? 'Excellent! / ጎበዝ!' : 'Correct solution:'}</h3>
                  <p>{question.explanation}</p>
                </div>
              </div>
            )}

            <div className="tray-action-btn-box">
              {!isAnswerChecked ? (
                <button
                  type="button"
                  disabled={!isCheckEnabled}
                  onClick={handleCheck}
                  className={`duo-btn-green exercise-check-btn ${
                    !isCheckEnabled ? 'check-btn-disabled' : ''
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
                  } exercise-check-btn`}
                >
                  CONTINUE
                </button>
              )}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
