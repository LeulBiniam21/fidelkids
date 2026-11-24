import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DuolingoLanding } from './components/DuolingoLanding';
import { CoursePicker } from './components/CoursePicker';
import { DuoSidebar, type DuoTab } from './components/DuoSidebar';
import { LearningPathView } from './components/LearningPathView';
import { InteractiveLessonModal } from './components/InteractiveLessonModal';
import { ExerciseLessonPage } from './components/ExerciseLessonPage';
import { SuperFidelKidsModal } from './components/SuperFidelKidsModal';
import { FidelChartModal } from './components/FidelChartModal';
import { GoogleAccountChooserModal } from './components/GoogleAccountChooserModal';
import { getGoogleClientId, triggerOfficialGoogleSignIn } from './services/googleAuth';
import { MascotHero } from './components/MascotHero';
import { AuthForm, type UserProfile } from './components/AuthForm';
import { Footer } from './components/Footer';
import { PracticeTestSection } from './components/PracticeTestSection';
import { InstitutionsSection } from './components/InstitutionsSection';
import { ScoresSection } from './components/ScoresSection';
import { VerifyCertificateModal } from './components/VerifyCertificateModal';
import { ShareScoreModal } from './components/ShareScoreModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { TRANSLATIONS, type Language } from './translations/translations';
import { playSuccessChime } from './utils/audio';
import './App.css';

export function App() {
  const [currentView, setCurrentView] = useState<'home' | 'coursePicker' | 'learn' | 'auth' | 'lesson' | 'practice' | 'institutions'>('home');
  const [activeCourseId, setActiveCourseId] = useState<string>('am');
  const [activeSidebarTab, setActiveSidebarTab] = useState<DuoTab>('learn');
  const [isLessonOpen, setIsLessonOpen] = useState(false);
  const [isSuperModalOpen, setIsSuperModalOpen] = useState(false);
  const [isFidelChartOpen, setIsFidelChartOpen] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [selectedVerifyCode, setSelectedVerifyCode] = useState('FK-2026-ET-9842');
  const [selectedShareCode, setSelectedShareCode] = useState('FK-2026-ET-9842');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);

  // User Profile
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('fidelkids_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Dark Mode
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('fidelkids_theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Language
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('fidelkids_lang') as Language;
      return saved && (saved === 'en' || saved === 'am' || saved === 'gez') ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  // URL Query handling: if URL has ?welcomeStep=coursePicker, immediately open CoursePicker
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('welcomeStep') === 'coursePicker') {
      setCurrentView('coursePicker');
    } else if (currentUser) {
      setCurrentView('learn');
    }
  }, []);

  // Sync theme
  useEffect(() => {
    try {
      localStorage.setItem('fidelkids_theme', darkMode ? 'dark' : 'light');
    } catch {
      //
    }
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Sync language
  useEffect(() => {
    try {
      localStorage.setItem('fidelkids_lang', language);
    } catch {
      //
    }
  }, [language]);

  // Sync user
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('fidelkids_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('fidelkids_user');
      }
    } catch {
      //
    }
  }, [currentUser]);

  // Smart Header Auto-Hide
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 60) {
        setIsHeaderHidden(false);
      } else if (currentScrollY > lastScrollY + 6) {
        setIsHeaderHidden(true);
      } else if (currentScrollY < lastScrollY - 6) {
        setIsHeaderHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleOpenAuth = (signUp = false) => {
    setIsSignUp(signUp);
    setCurrentView('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTriggerGoogleSignIn = async () => {
    const clientId = getGoogleClientId();
    if (clientId) {
      const launched = await triggerOfficialGoogleSignIn({
        onSuccess: async (profile) => {
          try {
            const res = await fetch('/api/auth/sso', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                provider: 'Google',
                email: profile.email,
                name: profile.name,
              }),
            });
            const data = await res.json();
            handleAuthSuccess({
              ...data.user,
              email: profile.email,
              kidName: profile.name,
              avatar: '🦁',
              provider: 'Google',
              isLocalFallback: data.isLocalFallback,
            });
          } catch {
            //
          }
        },
        onError: () => {
          setIsGoogleModalOpen(true);
        },
      });
      if (launched) return;
    }
    setIsGoogleModalOpen(true);
  };

  const handleAuthSuccess = (profile: UserProfile) => {
    setCurrentUser(profile);
    setCurrentView('learn');
    setActiveSidebarTab('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const handleActivateSuper = () => {
    if (currentUser) {
      const updated: UserProfile = { ...currentUser, isSuper: true };
      setCurrentUser(updated);
    } else {
      const guestSuper: UserProfile = {
        kidName: 'Fidel Learner',
        kidAge: '8',
        isSignUp: false,
        email: 'learner@fidelkids.org',
        avatar: '🦁',
        streak: 1,
        flowers: 150,
        energy: 50,
        isSuper: true,
      };
      setCurrentUser(guestSuper);
    }
  };

  const handleFinishLesson = (stats: { xp: number; accuracy: number }) => {
    playSuccessChime();
    if (currentUser) {
      const updated: UserProfile = {
        ...currentUser,
        energy: (currentUser.energy || 0) + stats.xp,
        streak: (currentUser.streak || 0) + 1,
        flowers: (currentUser.flowers || 100) + 20,
      };
      setCurrentUser(updated);
    }
  };

  return (
    <div
      className={`det-app-layout duo-platform-layout ${darkMode ? 'theme-dark' : 'theme-light'}`}
      data-theme={darkMode ? 'dark' : 'light'}
      data-lang={language}
    >
      {/* Top Header */}
      <Header
        currentView={currentView}
        currentUser={currentUser}
        activeCourseId={activeCourseId}
        isSignUp={isSignUp}
        darkMode={darkMode}
        language={language}
        t={t}
        isHeaderHidden={isHeaderHidden}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onChangeLanguage={(l) => setLanguage(l)}
        onOpenCoursePicker={() => setCurrentView('coursePicker')}
        onOpenLogin={() => handleOpenAuth(false)}
        onOpenSignUp={() => handleOpenAuth(true)}
        onToggleAuthMode={() => setIsSignUp(!isSignUp)}
        onBackToHome={() => setCurrentView('home')}
        onOpenFidelChart={() => setIsFidelChartOpen(true)}
        onOpenPractice={() => {
          setCurrentView('practice');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenInstitutions={() => {
          setCurrentView('institutions');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenVerifyModal={() => setIsVerifyModalOpen(true)}
        onOpenAiModal={() => setIsAiModalOpen(true)}
        onLogout={handleLogout}
        onOpenSuperModal={() => setIsSuperModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="det-main-content duo-main-content">
        {/* VIEW 1: LANDING PAGE */}
        {currentView === 'home' && (
          <div className="landing-view-wrapper fade-in">
            <DuolingoLanding
              onGetStarted={() => setCurrentView('coursePicker')}
              onLogin={() => handleOpenAuth(false)}
              onOpenFidelChart={() => setIsFidelChartOpen(true)}
              onOpenPractice={() => {
                setCurrentView('practice');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenInstitutions={() => {
                setCurrentView('institutions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenVerifyModal={() => setIsVerifyModalOpen(true)}
              onOpenAiModal={() => setIsAiModalOpen(true)}
            />
            <Footer
              t={t}
              onOpenCoursePicker={() => setCurrentView('coursePicker')}
              onOpenFidelChart={() => setIsFidelChartOpen(true)}
            />
          </div>
        )}

        {/* VIEW 2: COURSE PICKER & ONBOARDING */}
        {currentView === 'coursePicker' && (
          <CoursePicker
            onSelectCourse={(courseId) => setActiveCourseId(courseId)}
            onStartFirstLesson={() => {
              setCurrentView('lesson');
            }}
            onClose={() => setCurrentView('home')}
            onOpenLogin={() => handleOpenAuth(false)}
          />
        )}

        {/* VIEW 3: IN-APP LEARNING (SNAKE PATH & SIDEBAR) */}
        {currentView === 'learn' && (
          <div className="duo-in-app-container fade-in">
            <DuoSidebar
              activeTab={activeSidebarTab}
              onTabChange={(tab) => {
                if (tab === 'letters') {
                  setIsFidelChartOpen(true);
                } else if (tab === 'test') {
                  setCurrentView('practice');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (tab === 'institutions') {
                  setCurrentView('institutions');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (tab === 'ai') {
                  setIsAiModalOpen(true);
                } else {
                  setActiveSidebarTab(tab);
                }
              }}
              currentUser={currentUser}
              onOpenAuth={() => handleOpenAuth(false)}
              onOpenSuperModal={() => setIsSuperModalOpen(true)}
            />

            <div className="duo-tab-content-area">
              {activeSidebarTab === 'learn' && (
                <LearningPathView
                  currentUser={currentUser}
                  activeCourseId={activeCourseId}
                  onOpenCoursePicker={() => setCurrentView('coursePicker')}
                  onStartLesson={() => setCurrentView('lesson')}
                  onOpenAuth={() => handleOpenAuth(false)}
                  onOpenGoogleSignIn={handleTriggerGoogleSignIn}
                  onOpenFidelChart={() => setIsFidelChartOpen(true)}
                  onOpenSuperModal={() => setIsSuperModalOpen(true)}
                />
              )}

              {activeSidebarTab === 'leaderboards' && (
                <div className="league-page-view slide-in">
                  <div className="league-hero-card">
                    <span className="league-large-trophy">🏆</span>
                    <h2>Gold League</h2>
                    <p>Top 10 learners advance to the Obsidian League this Sunday!</p>
                  </div>
                  <div className="leaderboard-full-list">
                    {[
                      { rank: 1, name: 'Yared K.', xp: 480, avatar: '👑', isYou: false },
                      { rank: 2, name: currentUser?.kidName || 'You', xp: 215, avatar: '🦁', isYou: true },
                      { rank: 3, name: 'Almaz T.', xp: 190, avatar: '☕', isYou: false },
                      { rank: 4, name: 'Dawit B.', xp: 165, avatar: '🥁', isYou: false },
                      { rank: 5, name: 'Hanna G.', xp: 140, avatar: '🦅', isYou: false },
                    ].map((row) => (
                      <div
                        key={row.rank}
                        className={`league-row ${row.isYou ? 'league-row-you' : ''}`}
                      >
                        <span className="league-rank-badge">#{row.rank}</span>
                        <span className="league-avatar-badge">{row.avatar}</span>
                        <span className="league-name-text">
                          {row.name} {row.isYou && <strong>(YOU)</strong>}
                        </span>
                        <span className="league-xp-badge">{row.xp} XP</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSidebarTab === 'quests' && (
                <div className="quests-page-view slide-in">
                  <div className="quests-hero-card">
                    <span className="quests-hero-icon">🎯</span>
                    <h2>Daily Quests & Challenges</h2>
                    <p>Complete daily Ethiopian language learning missions to earn flowers!</p>
                  </div>
                  <div className="quests-list-cards">
                    <div className="quest-card-full">
                      <span className="quest-badge-icon">⚡</span>
                      <div className="quest-text-box">
                        <h3>Earn 30 XP Today</h3>
                        <p>Complete 2 bite-sized lessons</p>
                        <div className="quest-bar-bg"><div className="quest-bar-fill" style={{ width: '60%' }} /></div>
                      </div>
                      <span className="quest-reward-tag">🌸 +15</span>
                    </div>
                    <div className="quest-card-full">
                      <span className="quest-badge-icon">🔊</span>
                      <div className="quest-text-box">
                        <h3>Listen to Addis AI Voices</h3>
                        <p>Hear 3 native audio pronunciations</p>
                        <div className="quest-bar-bg"><div className="quest-bar-fill" style={{ width: '100%' }} /></div>
                      </div>
                      <span className="quest-reward-tag">✓ Done</span>
                    </div>
                  </div>
                </div>
              )}

              {activeSidebarTab === 'shop' && (
                <div className="shop-page-view slide-in">
                  <div className="shop-hero-card">
                    <span className="shop-hero-icon">🛒</span>
                    <h2>Adey Abeba Flower Shop</h2>
                    <p>Spend your earned flowers on streak freezes, heart refills, and outfits!</p>
                  </div>
                  <div className="shop-items-grid">
                    <div className="shop-item-card">
                      <span className="shop-item-emoji">❄️</span>
                      <h3>Streak Freeze</h3>
                      <p>Protect your streak if you miss a day of practice.</p>
                      <button type="button" className="duo-btn-blue shop-buy-btn">50 🌸 BUY</button>
                    </div>
                    <div className="shop-item-card">
                      <span className="shop-item-emoji">❤️</span>
                      <h3>Heart Refill</h3>
                      <p>Instantly restore full 5 hearts to keep learning without waiting.</p>
                      <button type="button" className="duo-btn-green shop-buy-btn">30 🌸 BUY</button>
                    </div>
                    <div className="shop-item-card">
                      <span className="shop-item-emoji">👑</span>
                      <h3>Golden Anbessa Crown</h3>
                      <p>Equip the royal Emperor crown for your profile avatar.</p>
                      <button type="button" className="duo-btn-yellow shop-buy-btn">100 🌸 BUY</button>
                    </div>
                  </div>
                </div>
              )}

              {activeSidebarTab === 'profile' && currentUser && (
                <div className="profile-page-view slide-in">
                  <div className="profile-hero-card">
                    <div className="profile-big-avatar">{currentUser.avatar || '🦁'}</div>
                    <h2>{currentUser.kidName}</h2>
                    <span className="profile-email-badge">{currentUser.email}</span>
                    {currentUser.provider && (
                      <span className="profile-provider-badge">Signed in via {currentUser.provider}</span>
                    )}
                  </div>
                  <div className="profile-stats-grid">
                    <div className="stat-box">
                      <span className="stat-big-val">🔥 {currentUser.streak || 1}</span>
                      <span className="stat-sub-lbl">Day Streak</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-big-val">🌸 {currentUser.flowers || 120}</span>
                      <span className="stat-sub-lbl">Adey Flowers</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-big-val">⚡ {currentUser.energy || 45}</span>
                      <span className="stat-sub-lbl">Total XP</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="duo-btn-outline profile-logout-btn"
                  >
                    LOG OUT
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 4: AUTH PAGE */}
        {currentView === 'auth' && (
          <div className="auth-page-wrapper fade-in">
            <div className="auth-grid-layout">
              <MascotHero />
              <AuthForm
                isSignUp={isSignUp}
                onToggleMode={() => setIsSignUp(!isSignUp)}
                onAuthSuccess={handleAuthSuccess}
                t={t}
              />
            </div>
          </div>
        )}

        {/* VIEW 5: DEDICATED FULL-SCREEN EXERCISE LESSON PAGE */}
        {currentView === 'lesson' && (
          <ExerciseLessonPage
            courseId={activeCourseId}
            courseName={activeCourseId === 'gez' ? "Ge'ez" : 'Amharic'}
            isSuper={currentUser?.isSuper}
            onExit={() => setCurrentView('learn')}
            onComplete={(stats) => {
              handleFinishLesson(stats);
              setCurrentView('learn');
            }}
            onOpenSuperModal={() => setIsSuperModalOpen(true)}
          />
        )}

        {/* VIEW 6: DET PRACTICE TEST & CERTIFICATION SIMULATOR */}
        {currentView === 'practice' && (
          <div className="practice-view-container fade-in" style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setCurrentView('home')}
                className="duo-btn-outline"
                style={{ fontSize: '0.9rem' }}
              >
                ← Back to Home
              </button>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setIsVerifyModalOpen(true)}
                  className="duo-btn-outline"
                  style={{ fontSize: '0.9rem' }}
                >
                  🔍 Verify Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setIsAiModalOpen(true)}
                  className="duo-btn-yellow"
                  style={{ fontSize: '0.9rem' }}
                >
                  🤖 Addis AI Tutor
                </button>
              </div>
            </div>

            <PracticeTestSection
              t={t}
              lang={language}
              candidateName={currentUser?.kidName || 'Young Explorer'}
              onStartFullTest={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenVerifyModal={(code) => {
                setSelectedVerifyCode(code);
                setIsVerifyModalOpen(true);
              }}
              onOpenShareModal={(code) => {
                setSelectedShareCode(code);
                setIsShareModalOpen(true);
              }}
            />

            <ScoresSection
              t={t}
              lang={language}
              onOpenVerifyModal={() => setIsVerifyModalOpen(true)}
              onOpenShareModal={() => setIsShareModalOpen(true)}
            />
          </div>
        )}

        {/* VIEW 7: ACCEPTED UNIVERSITIES & INSTITUTIONS */}
        {currentView === 'institutions' && (
          <div className="institutions-view-container fade-in" style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setCurrentView('home')}
                className="duo-btn-outline"
                style={{ fontSize: '0.9rem' }}
              >
                ← Back to Home
              </button>
            </div>
            <InstitutionsSection t={t} lang={language} />
          </div>
        )}
      </main>

      {/* OVERLAY: Certificate Verification Modal */}
      <VerifyCertificateModal
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
        t={t}
        lang={language}
        initialCode={selectedVerifyCode}
      />

      {/* OVERLAY: Score Share Grant Modal */}
      <ShareScoreModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        t={t}
        lang={language}
        verificationCode={selectedShareCode}
      />

      {/* OVERLAY: Addis AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      {/* OVERLAY: Interactive Lesson Modal (legacy/quick drill) */}
      {isLessonOpen && (
        <InteractiveLessonModal
          courseId={activeCourseId}
          courseName={activeCourseId === 'gez' ? 'Ge\'ez' : 'Amharic'}
          onClose={() => setIsLessonOpen(false)}
          onFinishLesson={handleFinishLesson}
          onConnectGoogle={() => {
            setIsLessonOpen(false);
            handleTriggerGoogleSignIn();
          }}
        />
      )}

      {/* OVERLAY: Fidel Alphabet Chart Modal */}
      {isFidelChartOpen && (
        <FidelChartModal onClose={() => setIsFidelChartOpen(false)} />
      )}

      {/* OVERLAY: Google Account Chooser Modal */}
      <GoogleAccountChooserModal
        isOpen={isGoogleModalOpen}
        onClose={() => setIsGoogleModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* OVERLAY: Super FidelKids Subscription Modal */}
      <SuperFidelKidsModal
        isOpen={isSuperModalOpen}
        onClose={() => setIsSuperModalOpen(false)}
        onActivateSuper={handleActivateSuper}
        isAlreadySuper={currentUser?.isSuper}
      />
    </div>
  );
}

export default App;
