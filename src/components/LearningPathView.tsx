import React, { useState, useEffect, useRef } from 'react';
import { playButtonPressTone, playSelectTone } from '../utils/audio';
import { COURSES } from './CoursePicker';
import type { UserProfile } from './AuthForm';

interface LessonNode {
  id: number;
  title: string;
  subTitle: string;
  status: 'completed' | 'active' | 'locked';
  stars: number;
  icon: string;
  xOffset: number; // horizontal offset in px from center
}

const UNIT_1_NODES: LessonNode[] = [
  { id: 1, title: 'Greetings', subTitle: 'Selam & Hello', status: 'completed', stars: 3, icon: '⭐', xOffset: 0 },
  { id: 2, title: 'First Words', subTitle: 'Yes, No & Thank you', status: 'active', stars: 0, icon: '🎯', xOffset: -65 },
  { id: 3, title: 'Fidel Sounds', subTitle: 'ሀ ሁ ሂ ሃ ሄ ህ ሆ', status: 'locked', stars: 0, icon: '🔤', xOffset: -95 },
  { id: 4, title: 'Adey Abeba Chest', subTitle: 'Milestone Reward', status: 'locked', stars: 0, icon: '🎁', xOffset: -35 },
  { id: 5, title: 'Animals of Ethiopia', subTitle: 'Anbessa, Zihon, Feres', status: 'locked', stars: 0, icon: '🦁', xOffset: 50 },
  { id: 6, title: 'Unit 1 Trophy', subTitle: 'Mastery Review', status: 'locked', stars: 0, icon: '🏆', xOffset: 0 },
];

const UNIT_2_NODES: LessonNode[] = [
  { id: 7, title: 'Numbers ፩ - ፲', subTitle: 'Count in Ge\'ez', status: 'locked', stars: 0, icon: '🔢', xOffset: -50 },
  { id: 8, title: 'Buna Ceremony', subTitle: 'Coffee & Hospitality', status: 'locked', stars: 0, icon: '☕', xOffset: 45 },
  { id: 9, title: 'Family Members', subTitle: 'Enat, Abat, Wendim', status: 'locked', stars: 0, icon: '👨‍👩‍👧', xOffset: 0 },
];

interface LearningPathViewProps {
  currentUser: UserProfile | null;
  activeCourseId: string;
  onOpenCoursePicker: () => void;
  onStartLesson: () => void;
  onOpenAuth: () => void;
  onOpenGoogleSignIn?: () => void;
  onOpenFidelChart: () => void;
  onOpenSuperModal?: () => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  currentUser,
  activeCourseId,
  onOpenCoursePicker,
  onStartLesson,
  onOpenAuth,
  onOpenGoogleSignIn,
  onOpenFidelChart,
  onOpenSuperModal,
}) => {
  const [activeTooltipNodeId, setActiveTooltipNodeId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const course = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];

  // Close tooltip when clicking anywhere outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.path-node-wrapper')) {
        setActiveTooltipNodeId(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleNodeClick = (node: LessonNode, e: React.MouseEvent) => {
    e.stopPropagation();
    playSelectTone();
    if (activeTooltipNodeId === node.id) {
      if (node.status === 'active' || node.status === 'completed') {
        onStartLesson();
      } else {
        setActiveTooltipNodeId(null);
      }
    } else {
      setActiveTooltipNodeId(node.id);
    }
  };

  // Helper to determine smart tooltip side so it NEVER overlaps adjacent stones
  const getTooltipSideClass = (xOffset: number) => {
    if (xOffset < -20) return 'tooltip-side-right'; // Node is on left -> Tooltip opens to right
    if (xOffset > 20) return 'tooltip-side-left';   // Node is on right -> Tooltip opens to left
    return 'tooltip-side-bottom';                   // Node is centered -> Tooltip opens safely below
  };

  return (
    <div className="learning-path-layout" ref={containerRef}>
      {/* Central Path Column */}
      <div className="path-center-column">
        {/* Unit 1 Header */}
        <section className="unit-header-card unit-1-bg">
          <div className="unit-header-info">
            <div className="unit-badge-row">
              <span className="unit-number-tag">UNIT 1</span>
              <button
                type="button"
                onClick={onOpenCoursePicker}
                className="unit-course-pill-btn"
                title="Switch course"
              >
                {course.flag} {course.name} ▾
              </button>
            </div>
            <h2 className="unit-title">Basics & Daily Greetings</h2>
            <p className="unit-desc">
              Master classic greetings, everyday etiquette, and your first {course.name} Fidel sounds.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenFidelChart}
            className="duo-btn-outline unit-guidebook-btn"
          >
            📖 GUIDEBOOK / ፊደል
          </button>
        </section>

        {/* Snake Stepping Stones Path for Unit 1 */}
        <div className="snake-path-container">
          {UNIT_1_NODES.map((node) => {
            const isTooltipOpen = activeTooltipNodeId === node.id;
            const sideClass = getTooltipSideClass(node.xOffset);
            return (
              <div
                key={node.id}
                className="path-node-row"
                style={{ transform: `translateX(${node.xOffset}px)` }}
              >
                <div className="path-node-wrapper">
                  {/* Floating START badge above active node (never over icon) */}
                  {node.status === 'active' && (
                    <div className="stone-floating-start-tag">
                      <span>START</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => handleNodeClick(node, e)}
                    className={`stepping-stone-btn stone-${node.status} ${
                      node.status === 'active' ? 'pulse-active' : ''
                    }`}
                    aria-label={`${node.title} - ${node.status}`}
                  >
                    <span className="stone-icon">{node.icon}</span>
                    {node.status === 'completed' && (
                      <span className="stone-crown" title="Completed!">👑</span>
                    )}
                  </button>

                  {/* Smart Floating Tooltip Popover (Floats safely into open empty path area, never covering other stones) */}
                  {isTooltipOpen && (
                    <div
                      className={`stone-tooltip-card slide-in ${sideClass}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="tooltip-close-x"
                        onClick={() => setActiveTooltipNodeId(null)}
                        title="Close"
                      >
                        ✕
                      </button>

                      <div className="tooltip-header-row">
                        <span className="tooltip-icon">{node.icon}</span>
                        <h4>{node.title}</h4>
                      </div>
                      <p className="tooltip-subtitle">{node.subTitle}</p>

                      {node.status === 'locked' ? (
                        <div className="locked-tooltip-msg">
                          <span>🔒</span> Complete earlier lessons to unlock!
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            playButtonPressTone();
                            onStartLesson();
                          }}
                          className="duo-btn-green tooltip-start-btn"
                        >
                          {node.status === 'completed' ? 'PRACTICE +10 XP' : 'START +15 XP'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unit 2 Header */}
        <section className="unit-header-card unit-2-bg">
          <div className="unit-header-info">
            <div className="unit-badge-row">
              <span className="unit-number-tag">UNIT 2</span>
              <span className="unit-course-static">{course.flag} {course.name}</span>
            </div>
            <h2 className="unit-title">Ge'ez Numbers & Family</h2>
            <p className="unit-desc">
              Count from ፩ to ፲, explore the Ethiopian Bunna coffee ceremony, and talk about family.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenFidelChart}
            className="duo-btn-outline unit-guidebook-btn"
          >
            📖 GUIDEBOOK
          </button>
        </section>

        {/* Unit 2 Nodes */}
        <div className="snake-path-container">
          {UNIT_2_NODES.map((node) => {
            const isTooltipOpen = activeTooltipNodeId === node.id;
            const sideClass = getTooltipSideClass(node.xOffset);
            return (
              <div
                key={node.id}
                className="path-node-row"
                style={{ transform: `translateX(${node.xOffset}px)` }}
              >
                <div className="path-node-wrapper">
                  <button
                    type="button"
                    onClick={(e) => handleNodeClick(node, e)}
                    className={`stepping-stone-btn stone-${node.status}`}
                  >
                    <span className="stone-icon">{node.icon}</span>
                  </button>

                  {isTooltipOpen && (
                    <div
                      className={`stone-tooltip-card slide-in ${sideClass}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="tooltip-close-x"
                        onClick={() => setActiveTooltipNodeId(null)}
                      >
                        ✕
                      </button>
                      <div className="tooltip-header-row">
                        <span className="tooltip-icon">{node.icon}</span>
                        <h4>{node.title}</h4>
                      </div>
                      <p className="tooltip-subtitle">{node.subTitle}</p>
                      <div className="locked-tooltip-msg">
                        <span>🔒</span> Complete Unit 1 to unlock!
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* End of Path Milestone Banner */}
        <div className="path-end-milestone-card">
          <span className="milestone-lion-icon">🦁</span>
          <div className="milestone-content">
            <h3>You're doing great!</h3>
            <p>More units (Ethiopian Food, Culture & Everyday Conversations) are unlocking soon. Practice daily to keep your flame alive!</p>
          </div>
          <button
            type="button"
            onClick={onStartLesson}
            className="duo-btn-green milestone-action-btn"
          >
            PRACTICE TODAY'S LESSON
          </button>
        </div>
      </div>

      {/* Right Column: Widgets */}
      <aside className="path-right-sidebar">
        {/* Super FidelKids Subscription Card (Matches Duolingo Web Super Widget) */}
        <div
          className={`sidebar-widget super-promo-widget ${currentUser?.isSuper ? 'super-promo-active' : ''}`}
          onClick={() => {
            playSelectTone();
            onOpenSuperModal?.();
          }}
          style={{ cursor: 'pointer' }}
        >
          <div className="super-promo-banner-content">
            <div className="super-promo-badge-row">
              <span className="super-bolt-icon">⚡</span>
              <span className="super-badge-text">SUPER FIDELKIDS</span>
            </div>
            {currentUser?.isSuper ? (
              <>
                <h4 className="super-promo-title">Super Member Active ⭐</h4>
                <p className="super-promo-desc">
                  You have Unlimited Hearts (❤️ ∞), zero ads, and Addis AI speech coaching enabled!
                </p>
                <button
                  type="button"
                  className="super-promo-manage-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSuperModal?.();
                  }}
                >
                  VIEW SUPER PERKS
                </button>
              </>
            ) : (
              <>
                <h4 className="super-promo-title">Level up with Unlimited Hearts!</h4>
                <p className="super-promo-desc">
                  No ads, unlimited mistakes practice, and native Ethiopian Addis AI speaking feedback.
                </p>
                <button
                  type="button"
                  className="super-promo-cta-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSuperModal?.();
                  }}
                >
                  TRY 7 DAYS FREE
                </button>
              </>
            )}
          </div>
        </div>

        {/* User Card or Google Login Prompt */}
        {!currentUser ? (
          <div className="sidebar-widget auth-prompt-widget">
            <div className="widget-header">
              <span className="widget-icon">🦁</span>
              <h3>Create a Profile</h3>
            </div>
            <p>Save your streak, earn crowns, and compete in the weekly Adey Abeba leagues!</p>
            <button
              type="button"
              onClick={onOpenGoogleSignIn || onOpenAuth}
              className="duo-btn-blue sidebar-google-btn"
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
              <span>CONNECT WITH GOOGLE</span>
            </button>
          </div>
        ) : (
          <div className="sidebar-widget profile-stats-widget">
            <div className="user-profile-header">
              <span className="user-avatar-badge">{currentUser.avatar || '🦁'}</span>
              <div>
                <h4>{currentUser.kidName}</h4>
                <span className="user-email-text">{currentUser.email}</span>
              </div>
            </div>
            <div className="profile-mini-stats">
              <div className="mini-stat">
                <span className="mini-stat-val">🔥 {currentUser.streak || 1}</span>
                <span className="mini-stat-lbl">Day Streak</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-val">🌸 {currentUser.flowers || 120}</span>
                <span className="mini-stat-lbl">Adey Flowers</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-val">⚡ {currentUser.energy || 45}</span>
                <span className="mini-stat-lbl">XP Today</span>
              </div>
            </div>
          </div>
        )}

        {/* Daily Quests Widget */}
        <div className="sidebar-widget quests-widget">
          <div className="widget-header">
            <h3>Daily Quests</h3>
            <span className="view-all-link">VIEW ALL</span>
          </div>
          <div className="quest-item">
            <div className="quest-icon">⚡</div>
            <div className="quest-info">
              <span>Earn 30 XP</span>
              <div className="quest-progress-bar">
                <div className="quest-fill" style={{ width: '50%' }} />
              </div>
            </div>
            <span className="quest-reward">🌸 +10</span>
          </div>
          <div className="quest-item">
            <div className="quest-icon">🔊</div>
            <div className="quest-info">
              <span>Listen to Addis AI</span>
              <div className="quest-progress-bar">
                <div className="quest-fill" style={{ width: '100%' }} />
              </div>
            </div>
            <span className="quest-reward">✓</span>
          </div>
        </div>

        {/* Weekly Leaderboard Widget */}
        <div className="sidebar-widget leaderboard-widget">
          <div className="widget-header">
            <h3>Bronze League</h3>
            <span className="league-trophy">🏆</span>
          </div>
          <p className="league-sub">Top 10 advance to Silver League this Sunday!</p>
          <div className="leaderboard-preview-list">
            <div className="leader-row rank-1">
              <span className="rank-num">1</span>
              <span className="leader-avatar">👑</span>
              <span className="leader-name">Yared K.</span>
              <span className="leader-xp">320 XP</span>
            </div>
            <div className="leader-row rank-2">
              <span className="rank-num">2</span>
              <span className="leader-avatar">🦁</span>
              <span className="leader-name">{currentUser?.kidName || 'You'}</span>
              <span className="leader-xp">145 XP</span>
            </div>
            <div className="leader-row rank-3">
              <span className="rank-num">3</span>
              <span className="leader-avatar">☕</span>
              <span className="leader-name">Almaz T.</span>
              <span className="leader-xp">110 XP</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
