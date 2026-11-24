import React from 'react';
import { playSelectTone } from '../utils/audio';
import type { UserProfile } from './AuthForm';

export type DuoTab = 'learn' | 'letters' | 'leaderboards' | 'quests' | 'shop' | 'profile' | 'test' | 'institutions' | 'ai';

interface DuoSidebarProps {
  activeTab: DuoTab;
  onTabChange: (tab: DuoTab) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenSuperModal?: () => void;
}

export const DuoSidebar: React.FC<DuoSidebarProps> = ({
  activeTab,
  onTabChange,
  currentUser,
  onOpenAuth,
  onOpenSuperModal,
}) => {
  const navItems: { id: DuoTab; label: string; icon: string }[] = [
    { id: 'learn', label: 'LEARN', icon: '🎓' },
    { id: 'test', label: 'DET TEST', icon: '📝' },
    { id: 'letters', label: 'FIDEL ፊደል', icon: '🔤' },
    { id: 'institutions', label: 'UNIVERSITIES', icon: '🏛️' },
    { id: 'ai', label: 'AI TUTOR', icon: '🤖' },
    { id: 'leaderboards', label: 'LEADERBOARDS', icon: '🏆' },
    { id: 'quests', label: 'QUESTS', icon: '🎯' },
    { id: 'shop', label: 'SHOP', icon: '🛒' },
    { id: 'profile', label: currentUser ? 'PROFILE' : 'LOG IN', icon: currentUser ? '👤' : '🔑' },
  ];

  const handleItemClick = (id: DuoTab) => {
    playSelectTone();
    if (id === 'profile' && !currentUser) {
      onOpenAuth();
    } else {
      onTabChange(id);
    }
  };

  return (
    <nav className="duo-sidebar-nav">
      {/* Brand Header */}
      <div className="sidebar-brand-wrapper">
        <span className="brand-lion-icon">🦁</span>
        <h1 className="brand-title-text">FidelKids</h1>
      </div>

      {/* Nav Items */}
      <div className="sidebar-items-list">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item.id)}
              className={`sidebar-nav-btn ${isActive ? 'active-nav-btn' : ''}`}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-label">{item.label}</span>
            </button>
          );
        })}

        {/* Super FidelKids Subscription Button */}
        <button
          type="button"
          onClick={() => {
            playSelectTone();
            onOpenSuperModal?.();
          }}
          className={`sidebar-nav-btn super-sidebar-btn ${
            currentUser?.isSuper ? 'super-sidebar-active' : ''
          }`}
          title="Super FidelKids: Unlimited Hearts, Zero Ads"
        >
          <span className="nav-item-icon">⚡</span>
          <span className="nav-item-label">
            {currentUser?.isSuper ? 'SUPER' : 'SUPER FIDEL'}
          </span>
        </button>
      </div>

      {/* Bottom User Area */}
      <div className="sidebar-bottom-area">
        {currentUser ? (
          <div className="sidebar-user-pill">
            <span className="user-avatar-small">{currentUser.avatar || '🦁'}</span>
            <div className="user-details-mini">
              <span className="user-name-line">{currentUser.kidName}</span>
              <span className="user-streak-line">🔥 {currentUser.streak || 1} day streak</span>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenAuth}
            className="duo-btn-blue sidebar-signin-cta"
          >
            SIGN IN
          </button>
        )}
      </div>
    </nav>
  );
};
