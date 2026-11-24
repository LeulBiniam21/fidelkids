import React, { useState } from 'react';
import { playButtonPressTone, playSelectTone, playSuccessChime } from '../utils/audio';

export interface Course {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  learners: string;
  description: string;
  popular?: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'am',
    name: 'Amharic',
    nativeName: 'አማርኛ',
    flag: '🇪🇹',
    learners: '1.2M learners',
    description: 'The national language of Ethiopia with unique fidel script.',
    popular: true,
  },
  {
    id: 'gez',
    name: 'Ge\'ez',
    nativeName: 'ግዕዝ',
    flag: '📜',
    learners: '450K learners',
    description: 'The ancient liturgical and classical language of Ethiopia.',
  },
  {
    id: 'om',
    name: 'Afaan Oromoo',
    nativeName: 'Oromiffa',
    flag: '🦁',
    learners: '850K learners',
    description: 'Widely spoken Cushitic language across the Horn of Africa.',
  },
  {
    id: 'ti',
    name: 'Tigrinya',
    nativeName: 'ትግርኛ',
    flag: '🏔️',
    learners: '620K learners',
    description: 'Rich Semitic language of Northern Ethiopia and Eritrea.',
  },
  {
    id: 'so',
    name: 'Somali',
    nativeName: 'Af-Soomaali',
    flag: '🌍',
    learners: '380K learners',
    description: 'Vibrant language of Eastern Ethiopia and Somalia.',
  },
  {
    id: 'en',
    name: 'English for Amharic Speakers',
    nativeName: 'እንግሊዝኛ',
    flag: '🇬🇧',
    learners: '2.1M learners',
    description: 'Learn global English from Amharic (ለአማርኛ ተናጋሪዎች).',
  },
];

const REASONS = [
  { id: 'family', icon: '👨‍👩‍👧', title: 'Connect with family and heritage', desc: 'Talk to grandparents, relatives, and community' },
  { id: 'brain', icon: '🧠', title: 'Brain workout & mental agility', desc: 'Keep your mind sharp with a unique writing system' },
  { id: 'travel', icon: '✈️', title: 'Travel to Ethiopia', desc: 'Explore Addis Ababa, Lalibela, Gondar and beyond' },
  { id: 'culture', icon: '☕', title: 'Culture, music and food', desc: 'Understand Bunna ceremony, Azmari songs, and history' },
  { id: 'career', icon: '💼', title: 'School, career or research', desc: 'Enhance your resume and academic capabilities' },
];

const DAILY_GOALS = [
  { id: 'casual', label: 'Casual', minutes: '5 min / day', xp: '10 XP / day' },
  { id: 'regular', label: 'Regular', minutes: '10 min / day', xp: '20 XP / day', recommended: true },
  { id: 'serious', label: 'Serious', minutes: '15 min / day', xp: '30 XP / day' },
  { id: 'intense', label: 'Intense', minutes: '20 min / day', xp: '50 XP / day' },
];

interface CoursePickerProps {
  onSelectCourse: (courseId: string) => void;
  onStartFirstLesson: (courseId: string) => void;
  onClose?: () => void;
  onOpenLogin: () => void;
}

export const CoursePicker: React.FC<CoursePickerProps> = ({
  onSelectCourse,
  onStartFirstLesson,
  onClose,
  onOpenLogin,
}) => {
  const [step, setStep] = useState<'courses' | 'why' | 'goal' | 'level'>('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [selectedReason, setSelectedReason] = useState<string>('family');
  const [selectedGoal, setSelectedGoal] = useState<string>('regular');

  const handlePickCourse = (course: Course) => {
    playSelectTone();
    setSelectedCourse(course);
    onSelectCourse(course.id);
    setStep('why');
  };

  const handleContinueFromWhy = () => {
    playButtonPressTone();
    setStep('goal');
  };

  const handleContinueFromGoal = () => {
    playButtonPressTone();
    setStep('level');
  };

  const handleStartScratch = () => {
    playSuccessChime();
    onStartFirstLesson(selectedCourse.id);
  };

  const handleStartPlacement = () => {
    playSuccessChime();
    onStartFirstLesson(selectedCourse.id);
  };

  return (
    <div className="course-picker-page">
      {/* Top Navbar */}
      <header className="course-picker-nav">
        <div className="picker-nav-container">
          {step !== 'courses' ? (
            <button
              type="button"
              className="picker-back-btn"
              onClick={() => {
                playButtonPressTone();
                if (step === 'level') setStep('goal');
                else if (step === 'goal') setStep('why');
                else if (step === 'why') setStep('courses');
              }}
            >
              ← Back
            </button>
          ) : (
            <div className="picker-brand">
              <span className="brand-lion">🦁</span>
              <span className="brand-name">FidelKids</span>
            </div>
          )}

          <div className="picker-nav-right">
            <span className="site-lang-label">SITE LANGUAGE: <strong>ENGLISH</strong></span>
            {onClose && (
              <button
                type="button"
                className="picker-close-btn"
                onClick={onClose}
                title="Return to home"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="picker-main-content">
        {step === 'courses' && (
          <div className="picker-step-view slide-in">
            <div className="picker-heading-group">
              <h1 className="picker-title">I want to learn...</h1>
              <p className="picker-subtitle">
                Choose a language to start your journey with Anbessa the Lion mascot!
              </p>
            </div>

            <div className="courses-grid">
              {COURSES.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => handlePickCourse(course)}
                  className={`course-card ${course.popular ? 'popular' : ''}`}
                >
                  {course.popular && <span className="popular-badge">MOST POPULAR</span>}
                  <div className="course-card-flag">{course.flag}</div>
                  <div className="course-card-info">
                    <h3 className="course-card-name">
                      {course.name} <span className="native-tag">({course.nativeName})</span>
                    </h3>
                    <p className="course-card-desc">{course.description}</p>
                    <span className="course-card-learners">👥 {course.learners}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="picker-bottom-prompt">
              <span>Already have an account?</span>{' '}
              <button
                type="button"
                onClick={onOpenLogin}
                className="picker-login-link"
              >
                LOG IN / CONNECT WITH GOOGLE
              </button>
            </div>
          </div>
        )}

        {step === 'why' && (
          <div className="picker-step-view slide-in">
            <div className="picker-heading-group">
              <div className="mascot-speech-row">
                <span className="picker-mascot-avatar">🦁</span>
                <div className="picker-speech-bubble">
                  Why are you learning {selectedCourse.name}?
                </div>
              </div>
            </div>

            <div className="options-stack">
              {REASONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    setSelectedReason(r.id);
                  }}
                  className={`reason-card ${selectedReason === r.id ? 'selected' : ''}`}
                >
                  <span className="reason-icon">{r.icon}</span>
                  <div className="reason-text">
                    <strong>{r.title}</strong>
                    <p>{r.desc}</p>
                  </div>
                  <div className="radio-circle">
                    {selectedReason === r.id && <span className="radio-dot" />}
                  </div>
                </button>
              ))}
            </div>

            <div className="picker-bottom-action">
              <button
                type="button"
                onClick={handleContinueFromWhy}
                className="duo-btn-green picker-continue-btn"
              >
                CONTINUE
              </button>
            </div>
          </div>
        )}

        {step === 'goal' && (
          <div className="picker-step-view slide-in">
            <div className="picker-heading-group">
              <div className="mascot-speech-row">
                <span className="picker-mascot-avatar">🦁</span>
                <div className="picker-speech-bubble">
                  What's your daily learning goal?
                </div>
              </div>
              <p className="picker-subtitle">You can change your goal anytime.</p>
            </div>

            <div className="options-stack">
              {DAILY_GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    playSelectTone();
                    setSelectedGoal(g.id);
                  }}
                  className={`goal-card ${selectedGoal === g.id ? 'selected' : ''}`}
                >
                  <div className="goal-info">
                    <span className="goal-name">{g.label}</span>
                    {g.recommended && <span className="recommended-tag">RECOMMENDED</span>}
                  </div>
                  <div className="goal-stats">
                    <span className="goal-minutes">{g.minutes}</span>
                    <span className="goal-xp">{g.xp}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="picker-bottom-action">
              <button
                type="button"
                onClick={handleContinueFromGoal}
                className="duo-btn-green picker-continue-btn"
              >
                CONTINUE
              </button>
            </div>
          </div>
        )}

        {step === 'level' && (
          <div className="picker-step-view slide-in">
            <div className="picker-heading-group">
              <div className="mascot-speech-row">
                <span className="picker-mascot-avatar">🦁</span>
                <div className="picker-speech-bubble">
                  Where should we start with {selectedCourse.name}?
                </div>
              </div>
            </div>

            <div className="level-options-pair">
              <button
                type="button"
                onClick={handleStartScratch}
                className="level-card"
              >
                <div className="level-card-icon">🌱</div>
                <div className="level-card-content">
                  <h3>Learning {selectedCourse.name} for the first time?</h3>
                  <p>Start from scratch! Learn basic greetings, sounds, and first Fidel letters.</p>
                </div>
                <span className="level-arrow">→</span>
              </button>

              <button
                type="button"
                onClick={handleStartPlacement}
                className="level-card"
              >
                <div className="level-card-icon">🎓</div>
                <div className="level-card-content">
                  <h3>Already know some {selectedCourse.name}?</h3>
                  <p>Check your level and jump straight to conversations and advanced vocabulary.</p>
                </div>
                <span className="level-arrow">→</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
