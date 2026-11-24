import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime, playTone } from '../utils/audio';
import { playNativeAmharicVoice } from '../services/addisAi';
import type { Language, Translations } from '../translations/translations';

interface Question {
  id: number;
  type: string;
  typeAmharic: string;
  typeGez: string;
  prompt: string;
  promptAm: string;
  promptGez: string;
  subPrompt: string;
  subPromptAm: string;
  subPromptGez: string;
  ttsAudioText?: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
  explanationAm: string;
  explanationGez: string;
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'Read and Complete',
    typeAmharic: 'ክፍተቱን ሙላ',
    typeGez: 'ምላዕ ክፍተተ',
    prompt: 'Select the missing Fidel letter to complete the greeting:',
    promptAm: 'ሰላምታውን ለማጠናቀቅ የጎደለውን ፊደል ይምረጡ፦',
    promptGez: 'ኅረይ ፊደለ ዘጎደለ ለፈጽሞ ሰላምታ፦',
    subPrompt: 'ሰ___ም (Peace / Greetings)',
    subPromptAm: 'ሰ___ም (ሰላም)',
    subPromptGez: 'ሰ___ም (ሰላም)',
    options: [
      { id: 'a', text: 'ላ (la)', isCorrect: true },
      { id: 'b', text: 'መ (me)', isCorrect: false },
      { id: 'c', text: 'ረ (re)', isCorrect: false },
      { id: 'd', text: 'ቀ (qe)', isCorrect: false },
    ],
    explanation: 'ሰላም (Selam) is the classic Ethiopian greeting meaning peace and hello! ሰ + ላ + ም = ሰላም.',
    explanationAm: 'ሰላም ማለት ሰላምና ፍቅርን የሚገልጽ ጥንታዊ የኢትዮጵያ ሰላምታ ነው! ሰ + ላ + ም = ሰላም.',
    explanationGez: 'ሰላም ውእቱ ሰላምታ ዘኢትዮጵያ! ሰ + ላ + ም = ሰላም.',
  },
  {
    id: 2,
    type: 'Listen and Select',
    typeAmharic: 'አድምጥና ምረጥ',
    typeGez: 'ስማዕ ወኅረይ',
    prompt: 'Tap speaker to hear Addis AI, then select the word you hear:',
    promptAm: 'ድምጹን ያዳምጡና የሰሙትን ቃል ይምረጡ፦',
    promptGez: 'ስማዕ ቃለ ወኅረይ ዘሰማዕከ፦',
    subPrompt: '🔊 Listen carefully to the native speaker',
    subPromptAm: '🔊 የተናጋሪውን ድምጽ በጥሞና ያዳምጡ',
    subPromptGez: '🔊 ስማዕ ቃለ በጽሞና',
    ttsAudioText: 'አንበሳ',
    options: [
      { id: 'a', text: 'አንበሳ (Lion 🦁)', isCorrect: true },
      { id: 'b', text: 'ዝሆን (Elephant 🐘)', isCorrect: false },
      { id: 'c', text: 'ፈረስ (Horse 🐎)', isCorrect: false },
      { id: 'd', text: 'ወፍ (Bird 🐦)', isCorrect: false },
    ],
    explanation: 'The speaker said "አንበሳ" (Anbessa), which means Lion in Amharic!',
    explanationAm: 'ተናጋሪው ያለው "አንበሳ" (Anbessa) ሲሆን ትርጉሙም አንበሳ ማለት ነው!',
    explanationGez: 'ተናጋሪ ይቤ "አንበሳ" ዘውእቱ አርዌ አንበሳ!',
  },
  {
    id: 3,
    type: "Ge'ez Numbers",
    typeAmharic: 'የግዕዝ ቁጥሮች',
    typeGez: 'ኈለቆታተ ግዕዝ',
    prompt: "Match the ancient Ge'ez numeral to its modern number:",
    promptAm: 'የጥንታዊውን የግዕዝ ቁጥር ከተገቢው አቻው ጋር ያዛምዱ፦',
    promptGez: 'አዛምድ ኈለቆ ግዕዝ ምስለ ኈለቆ ዘዘመኑ፦',
    subPrompt: 'What number does "፫" represent?',
    subPromptAm: '"፫" የሚወክለው ቁጥር የቱ ነው?',
    subPromptGez: '"፫" ምንት ውእቱ ኈለቆሁ?',
    options: [
      { id: 'a', text: 'Number 1 (፩)', isCorrect: false },
      { id: 'b', text: 'Number 3 (፫)', isCorrect: true },
      { id: 'c', text: 'Number 5 (፭)', isCorrect: false },
      { id: 'd', text: 'Number 10 (፲)', isCorrect: false },
    ],
    explanation: "In Ge'ez numerals: ፩ = 1, ፪ = 2, ፫ = 3, ፬ = 4, ፭ = 5.",
    explanationAm: 'በግዕዝ ቁጥሮች፦ ፩ = 1፣ ፪ = 2፣ ፫ = 3፣ ፬ = 4፣ ፭ = 5 ማለት ነው!',
    explanationGez: 'በሥርዓተ ግዕዝ፦ ፩ = ፩፣ ፪ = ፪፣ ፫ = ፫፣ ፬ = ፬፣ ፭ = ፭.',
  },
  {
    id: 4,
    type: 'Read and Select',
    typeAmharic: 'አንብብና ምረጥ',
    typeGez: 'አንብብ ወኅረይ',
    prompt: 'Identify the authentic Ethiopic vocabulary word:',
    promptAm: 'ትክክለኛውን የኢትዮጵያ ቃል ይምረጡ፦',
    promptGez: 'ኅረይ ቃለ ጽድቅ እምነ አማራጮች፦',
    subPrompt: 'Which of the following is a real word in Amharic & Ge\'ez?',
    subPromptAm: 'ከሚከተሉት ውስጥ ትክክለኛ ትርጉም ያለው ቃል የቱ ነው?',
    subPromptGez: 'አይ ውእቱ ቃል ዘቦቱ ትርጓሜ?',
    options: [
      { id: 'a', text: 'መጽሐፍ (Book 📖)', isCorrect: true },
      { id: 'b', text: 'በዠፈ (Pseudoword)', isCorrect: false },
      { id: 'c', text: 'ጠሸቀ (Pseudoword)', isCorrect: false },
      { id: 'd', text: 'ዠጨፈ (Pseudoword)', isCorrect: false },
    ],
    explanation: 'መጽሐፍ (Metsihaf) is an authentic word meaning Book or Scripture across Ethiopian literature!',
    explanationAm: 'መጽሐፍ (Metsihaf) በአማርኛ እና በግዕዝ መጽሐፍን የሚገልጽ ትክክለኛ ቃል ነው!',
    explanationGez: 'መጽሐፍ ውእቱ ቃል ጽድቅ ዘያስተጋብእ ቃላተ ጥበብ!',
  },
  {
    id: 5,
    type: 'Heritage Discourse',
    typeAmharic: 'የውይይት ቋንቋ',
    typeGez: 'ነቢበ ሰላምታ',
    prompt: 'Select the polite response to "አመሰግናለሁ" (Thank you):',
    promptAm: 'ለ "አመሰግናለሁ" ተገቢው ጨዋነት የተሞላበት መልስ የቱ ነው?፦',
    promptGez: 'ለአእኩቶት ምንት ውእቱ አጸፋሁ?፦',
    subPrompt: 'How do you say "You are welcome" in standard Amharic?',
    subPromptAm: '"ምንም አይደለም" (You are welcome)',
    subPromptGez: '"አልቦ ምንዳቤ" (You are welcome)',
    options: [
      { id: 'a', text: 'ምንም አይደለም (You are welcome)', isCorrect: true },
      { id: 'b', text: 'ቻው (Bye)', isCorrect: false },
      { id: 'c', text: 'ደህና እደሩ (Good night)', isCorrect: false },
      { id: 'd', text: 'አልፈልግም (I don\'t want)', isCorrect: false },
    ],
    explanation: '"ምንም አይደለም" (Minim Aydelem) is the courteous Ethiopian phrase equivalent to "You are welcome".',
    explanationAm: '"ምንም አይደለም" ለምስጋና የሚሰጥ ተገቢ እና የተለመደ የጨዋነት ምላሽ ነው!',
    explanationGez: '"አልቦ ምንዳቤ / ምንም አይደለም" ውእቱ አጸፋ ተፈቅዶ!',
  },
];

interface PracticeTestSectionProps {
  t: Translations;
  lang: Language;
  onStartFullTest: () => void;
  candidateName?: string;
  onOpenVerifyModal?: (code: string) => void;
  onOpenShareModal?: (code: string) => void;
}

export const PracticeTestSection: React.FC<PracticeTestSectionProps> = ({
  t,
  lang,
  onStartFullTest,
  candidateName = 'Young Explorer',
  onOpenVerifyModal,
  onOpenShareModal,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [candidateNameInput, setCandidateNameInput] = useState(candidateName);
  const [isIssuing, setIsIssuing] = useState(false);
  const [issuedCert, setIssuedCert] = useState<any | null>(null);
  const [issueError, setIssueError] = useState<string | null>(null);

  const currentQ = SAMPLE_QUESTIONS[currentIdx];

  const handleAudioPlay = async () => {
    if (!currentQ.ttsAudioText) return;
    setIsAudioPlaying(true);
    playButtonPressTone();
    try {
      await playNativeAmharicVoice(currentQ.ttsAudioText, 'am-hamen');
    } catch {
      // Audio fallback
    } finally {
      setIsAudioPlaying(false);
    }
  };

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    playSelectTone();
    setSelectedOpt(optId);
  };

  const handleCheckAnswer = () => {
    if (!selectedOpt || isAnswered) return;
    const selected = currentQ.options.find((o) => o.id === selectedOpt);
    const isCorrect = !!selected?.isCorrect;

    setIsAnswered(true);

    if (isCorrect) {
      playSuccessChime();
      setScore((prev) => prev + 1);
    } else {
      playTone(280, 'sawtooth', 0.2);
    }
  };

  const handleNextQuestion = () => {
    playButtonPressTone();
    setSelectedOpt(null);
    setIsAnswered(false);
    if (currentIdx < SAMPLE_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      playSuccessChime();
    }
  };

  const handleRestart = () => {
    playButtonPressTone();
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
    setIssuedCert(null);
    setIssueError(null);
  };

  // Calibrated DET Score on 10..160 scale
  const calibratedOverall = Math.max(
    30,
    Math.min(160, 30 + Math.round((score / SAMPLE_QUESTIONS.length) * 125))
  );

  const subscores = {
    lit: Math.min(160, calibratedOverall + 5),
    comp: calibratedOverall,
    conv: Math.max(10, calibratedOverall - 5),
    prod: calibratedOverall,
  };

  const getCefr = (s: number) => {
    if (s >= 120) return lang === 'gez' ? 'ልዑል ብቃት (C1 Advanced)' : lang === 'am' ? 'ከፍተኛ ችሎታ (C1 Advanced)' : 'C1 Advanced Fluency';
    if (s >= 90) return lang === 'gez' ? 'ማእከላዊ ላዕላይ (B2)' : lang === 'am' ? 'መካከለኛ የበላይ (B2)' : 'B2 Upper-Intermediate';
    if (s >= 60) return lang === 'gez' ? 'ማእከላዊ (B1)' : lang === 'am' ? 'መካከለኛ ደረጃ (B1)' : 'B1 Intermediate';
    return lang === 'gez' ? 'መሠረታዊ (A1/A2)' : lang === 'am' ? 'መሠረታዊ ደረጃ (A1/A2)' : 'A1/A2 Elementary';
  };

  const handleIssueCertificate = async () => {
    setIsIssuing(true);
    setIssueError(null);
    playButtonPressTone();
    try {
      const res = await fetch('/api/certificates/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateName: candidateNameInput.trim() || 'Young Explorer',
          overallScore: calibratedOverall,
          subscores: {
            lit: subscores.lit,
            comp: subscores.comp,
            conv: subscores.conv,
            prod: subscores.prod,
          },
          language: "Amharic & Ge'ez",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to issue certificate.');
      }
      playSuccessChime();
      setIssuedCert(data.certificate);
    } catch (err: any) {
      setIssueError(err.message || 'Error issuing certificate');
    } finally {
      setIsIssuing(false);
    }
  };

  const isCurrentCorrect = selectedOpt
    ? currentQ.options.find((o) => o.id === selectedOpt)?.isCorrect
    : false;

  const qType =
    lang === 'gez'
      ? currentQ.typeGez
      : lang === 'am'
      ? currentQ.typeAmharic
      : currentQ.type;

  const qPrompt =
    lang === 'gez'
      ? currentQ.promptGez
      : lang === 'am'
      ? currentQ.promptAm
      : currentQ.prompt;

  const qSubPrompt =
    lang === 'gez'
      ? currentQ.subPromptGez
      : lang === 'am'
      ? currentQ.subPromptAm
      : currentQ.subPrompt;

  const qExplanation =
    lang === 'gez'
      ? currentQ.explanationGez
      : lang === 'am'
      ? currentQ.explanationAm
      : currentQ.explanation;

  return (
    <section className="practice-section" id="practice">
      <div className="practice-container">
        <div className="practice-header">
          <span className="section-eyebrow">{t.practiceEyebrow}</span>
          <h2 className="section-title">{t.practiceTitle}</h2>
          <p className="section-subtitle">{t.practiceSubtitle}</p>
        </div>

        {isCompleted ? (
          <div className="practice-simulator-card practice-completed-card fade-in">
            <div className="sim-top-bar">
              <span className="sim-step-badge">
                🎓 {lang === 'gez' ? 'ፍጻሜ ፈተና' : lang === 'am' ? 'የፈተና ውጤት' : 'Test Completed'}
              </span>
              <span className="sim-type-badge">
                {lang === 'gez' ? 'ምዘና ብቃት' : lang === 'am' ? 'የብቃት ምዘና' : 'Proficiency Assessment'}
              </span>
            </div>

            <div className="practice-results-body">
              <div className="results-celebration">
                <span className="celebration-emoji">🦁 🎉 🌟</span>
                <h3 className="results-title">
                  {lang === 'gez'
                    ? 'እንኳዕ ተፈጸመ ፈተናከ!'
                    : lang === 'am'
                    ? 'እንኳን ደስ አለዎት! ፈተናውን አጠናቀዋል'
                    : 'Congratulations! Practice Test Completed'}
                </h3>
                <p className="results-sub">
                  {lang === 'gez'
                    ? `አመጣኸ ${score} እምነ ${SAMPLE_QUESTIONS.length} ሕቶታት`
                    : lang === 'am'
                    ? `ከ${SAMPLE_QUESTIONS.length} ጥያቄዎች ${score} ጥያቄዎችን በትክክል መልሰዋል`
                    : `You answered ${score} of ${SAMPLE_QUESTIONS.length} items correctly.`}
                </p>
              </div>

              {/* Calibrated DET Score Display */}
              <div className="results-score-panel">
                <div className="overall-score-box">
                  <span className="score-label">
                    {lang === 'gez' ? 'ጠቅላላ ኈለቆ' : lang === 'am' ? 'ጠቅላላ ውጤት' : 'Overall Calibrated Score'}
                  </span>
                  <div className="score-number-row">
                    <span className="score-big">{calibratedOverall}</span>
                    <span className="score-denom">/ 160</span>
                  </div>
                  <span className="cefr-badge-pill">{getCefr(calibratedOverall)}</span>
                </div>

                <div className="subscores-mini-grid">
                  <div className="subscore-item">
                    <span className="sub-tag">📖 Literacy</span>
                    <span className="sub-val">{subscores.lit}</span>
                  </div>
                  <div className="subscore-item">
                    <span className="sub-tag">🎧 Comprehension</span>
                    <span className="sub-val">{subscores.comp}</span>
                  </div>
                  <div className="subscore-item">
                    <span className="sub-tag">🗣️ Conversation</span>
                    <span className="sub-val">{subscores.conv}</span>
                  </div>
                  <div className="subscore-item">
                    <span className="sub-tag">✍️ Production</span>
                    <span className="sub-val">{subscores.prod}</span>
                  </div>
                </div>
              </div>

              {/* Certificate Issuance Section */}
              {!issuedCert ? (
                <div className="cert-issuance-box">
                  <h4 className="cert-issuance-title">
                    📜 {lang === 'gez' ? 'አውጽእ ሰርተፊኬት' : lang === 'am' ? 'ይፋዊ የብቃት ሰርተፊኬትዎን ያውጡ' : 'Claim Your Official Certificate'}
                  </h4>
                  <p className="cert-issuance-desc">
                    {lang === 'gez'
                      ? 'ይመዝገብ ውስተ Turso Database ምስለ ይፋዊ ቁጽረ ማረጋገጫ'
                      : lang === 'am'
                      ? 'ውጤትዎ በይፋዊው የፊደል ኪድስ ዳታቤዝ ይመዘገብና የሚረጋገጥበት ኮድ ይሰጥዎታል'
                      : 'Register your verified proficiency report in the FidelKids registry with instant cryptographic verification.'}
                  </p>
                  <div className="candidate-input-row">
                    <label className="candidate-label">
                      {lang === 'gez' ? 'ስመ ተፈታኒ፦' : lang === 'am' ? 'የተማሪው ስም፦' : 'Candidate Name:'}
                    </label>
                    <input
                      type="text"
                      value={candidateNameInput}
                      onChange={(e) => setCandidateNameInput(e.target.value)}
                      placeholder="e.g. Nahom Tadesse"
                      className="candidate-text-input"
                    />
                  </div>
                  {issueError && <div className="cert-issue-err">{issueError}</div>}
                  <button
                    type="button"
                    onClick={handleIssueCertificate}
                    disabled={isIssuing}
                    className="duo-btn-green issue-cert-btn"
                  >
                    {isIssuing
                      ? (lang === 'gez' ? 'እየወጣ ነው...' : lang === 'am' ? 'በማውጣት ላይ...' : 'Issuing Official Certificate...')
                      : (lang === 'gez' ? 'አውጽእ ሰርተፊኬት 🎓' : lang === 'am' ? 'ሰርተፊኬቴን አውጣልኝ 🎓' : 'Generate Verified Certificate 🎓')}
                  </button>
                </div>
              ) : (
                <div className="cert-issued-success-card slide-down">
                  <div className="issued-header">
                    <span className="issued-icon">✅</span>
                    <div>
                      <h4 className="issued-title">
                        {lang === 'gez' ? 'ተረጋግጾ ወጥቷል!' : lang === 'am' ? 'ሰርተፊኬትዎ በተሳካ ሁኔታ ወጥቷል!' : 'Certificate Issued & Verified!'}
                      </h4>
                      <span className="issued-code-chip">
                        Code: <strong>{issuedCert.verificationCode}</strong>
                      </span>
                    </div>
                  </div>
                  <p className="issued-desc">
                    {lang === 'gez'
                      ? 'ተመዝግቧል ውስተ መዝገብ። ማንም ዩኒቨርሲቲ ሊያረጋግጠው ይችላል።'
                      : lang === 'am'
                      ? 'ሰርተፊኬትዎ በይፋዊው የትምህርት መዝገብ ተመዝግቧል። ዩኒቨርሲቲዎችና ት/ቤቶች በቀላሉ ሊያረጋግጡት ይችላሉ።'
                      : 'Your certificate is permanently recorded in the FidelKids registry and ready for worldwide university verification.'}
                  </p>
                  <div className="issued-actions-grid">
                    <button
                      type="button"
                      onClick={() => onOpenVerifyModal?.(issuedCert.verificationCode)}
                      className="duo-btn-blue verify-issued-btn"
                    >
                      🔍 {lang === 'gez' ? 'አረጋግጥ በመዝገብ' : lang === 'am' ? 'በመዝገብ አረጋግጥ' : 'Verify in Registry'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenShareModal?.(issuedCert.verificationCode)}
                      className="duo-btn-outline share-issued-btn"
                    >
                      📤 {lang === 'gez' ? 'አካፍል ለዩኒቨርሲቲ' : lang === 'am' ? 'ለዩኒቨርሲቲዎች ላክ' : 'Share with Universities'}
                    </button>
                  </div>
                </div>
              )}

              <div className="results-bottom-actions">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="duo-btn-outline restart-btn"
                >
                  🔄 {lang === 'gez' ? 'ደግመህ ፈትን' : lang === 'am' ? 'እንደገና ጀምር' : 'Retake Practice'}
                </button>
                <button
                  type="button"
                  onClick={onStartFullTest}
                  className="duo-btn-green fulltest-btn"
                >
                  ⚡ {t.practiceTakeFull}
                </button>
              </div>
            </div>
          </div>
        ) : (
        <div className="practice-simulator-card">
          {/* Top Bar of Test Simulator */}
          <div className="sim-top-bar">
            <div className="sim-progress-indicator">
              <span className="sim-step-badge">
                {t.practiceQuestion} {lang === 'gez' ? (currentIdx === 0 ? '፩' : currentIdx === 1 ? '፪' : currentIdx === 2 ? '፫' : currentIdx === 3 ? '፬' : '፭') : currentIdx + 1} {t.practiceOf} {lang === 'gez' ? '፭' : SAMPLE_QUESTIONS.length}
              </span>
              <span className="sim-type-badge">{qType}</span>
            </div>
            <div className="sim-timer-box">
              <span>{t.practiceAdaptiveMode}</span>
            </div>
          </div>

          {/* Question Body */}
          <div className="sim-question-body">
            <h3 className="sim-prompt-title">{qPrompt}</h3>
            <div className="sim-prompt-highlight">
              <span className="sim-prompt-text">{qSubPrompt}</span>
              {currentQ.ttsAudioText && (
                <button
                  type="button"
                  onClick={handleAudioPlay}
                  disabled={isAudioPlaying}
                  className="duo-btn-blue sim-audio-play-btn"
                  title="Play native Amharic audio"
                >
                  {isAudioPlaying ? '🔊 ...' : '🔊 ' + t.simHearAudio}
                </button>
              )}
            </div>

            {/* Answer Options Grid */}
            <div className="sim-options-grid">
              {currentQ.options.map((option) => {
                const isSelected = selectedOpt === option.id;
                let btnStateClass = '';
                if (isAnswered) {
                  if (option.isCorrect) btnStateClass = 'sim-opt-correct';
                  else if (isSelected && !option.isCorrect) btnStateClass = 'sim-opt-wrong';
                } else if (isSelected) {
                  btnStateClass = 'sim-opt-selected';
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    disabled={isAnswered}
                    className={`sim-option-btn ${btnStateClass}`}
                  >
                    <span className="sim-opt-letter">{option.id.toUpperCase()}</span>
                    <span className="sim-opt-content">{option.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Answer Feedback / Explanation */}
            {isAnswered && (
              <div
                className={`sim-feedback-box slide-down ${
                  isCurrentCorrect ? 'sim-feedback-correct' : 'sim-feedback-wrong'
                }`}
              >
                <div className="sim-feedback-header">
                  <span className="sim-feedback-icon">
                    {isCurrentCorrect ? t.practiceCorrectBadge : t.practiceKeepTryingBadge}
                  </span>
                  <span className="sim-feedback-score">
                    {lang === 'gez' ? `ኈለቆ፦ ${score}/፭` : `Score: ${score}/${SAMPLE_QUESTIONS.length}`}
                  </span>
                </div>
                <p className="sim-feedback-explanation">{qExplanation}</p>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="sim-footer">
            {!isAnswered ? (
              <button
                type="button"
                onClick={handleCheckAnswer}
                disabled={!selectedOpt}
                className="duo-btn-green sim-action-btn"
              >
                {t.practiceCheckAnswer}
              </button>
            ) : (
              <div className="sim-footer-answered-group">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="duo-btn-blue sim-action-btn"
                >
                  {currentIdx < SAMPLE_QUESTIONS.length - 1
                    ? t.practiceNextQuestion
                    : (lang === 'gez' ? 'ርአይ ፍጻሜ ፈተና 🎓' : lang === 'am' ? 'የፈተና ውጤትና ሰርተፊኬት 🎓' : 'View Results & Certificate 🎓')}
                </button>
                <button
                  type="button"
                  onClick={onStartFullTest}
                  className="duo-btn-green sim-action-btn"
                >
                  {t.practiceTakeFull}
                </button>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
