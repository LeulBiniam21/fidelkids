import React from 'react';
import type { Translations } from '../translations/translations';

interface SocialLinkItem {
  id: string;
  name: string;
  handle: string;
  url: string;
  color: string;
  hoverBg: string;
  icon: React.ReactNode;
  followers?: string;
}

export const SOCIAL_PLATFORMS: SocialLinkItem[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@fidelkids',
    url: 'https://t.me/fidelkids',
    color: '#2AABEE',
    hoverBg: 'rgba(42, 171, 238, 0.15)',
    followers: '28K+ Kids & Parents',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .36z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'FidelKids Official',
    url: 'https://youtube.com/@fidelkids',
    color: '#FF0000',
    hoverBg: 'rgba(255, 0, 0, 0.15)',
    followers: '45K+ Subscribers',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@fidelkids',
    url: 'https://tiktok.com/@fidelkids',
    color: '#00f2fe',
    hoverBg: 'rgba(0, 242, 254, 0.15)',
    followers: '60K+ Learners',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@fidelkids.et',
    url: 'https://instagram.com/fidelkids',
    color: '#E4405F',
    hoverBg: 'rgba(228, 64, 95, 0.15)',
    followers: '32K+ Community',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'FidelKids Education',
    url: 'https://facebook.com/fidelkids',
    color: '#1877F2',
    hoverBg: 'rgba(24, 119, 242, 0.15)',
    followers: '50K+ Parents',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@fidelkids',
    url: 'https://x.com/fidelkids',
    color: '#1cb0f6',
    hoverBg: 'rgba(28, 176, 246, 0.15)',
    followers: '15K+ Followers',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

interface SocialMediaBarProps {
  t?: Translations;
}

export const SocialMediaBar: React.FC<SocialMediaBarProps> = ({ t }) => {
  return (
    <section className="social-section">
      <div className="social-inner-container">
        <div className="social-header-content">
          <span className="social-pill-badge">{t?.socialBadge || '🌍 JOIN OUR GLOBAL DIASPORA COMMUNITY'}</span>
          <h2 className="social-heading">{t?.socialHeading || 'Connect with FidelKids Worldwide'}</h2>
          <p className="social-subheading">
            {t?.socialSubheading ||
              'Join thousands of Ethiopian families, young learners, teachers, and cultural ambassadors sharing Amharic challenges, videos, and certified milestone celebrations!'}
          </p>
        </div>

        <div className="social-cards-grid">
          {SOCIAL_PLATFORMS.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card-item"
              style={{
                ['--platform-color' as any]: platform.color,
                ['--platform-hover-bg' as any]: platform.hoverBg,
              }}
            >
              <div className="social-icon-box" style={{ color: platform.color }}>
                {platform.icon}
              </div>
              <div className="social-meta">
                <span className="social-platform-name">{platform.name}</span>
                <span className="social-handle">{platform.handle}</span>
                {platform.followers && (
                  <span className="social-followers">{platform.followers}</span>
                )}
              </div>
              <span className="social-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
