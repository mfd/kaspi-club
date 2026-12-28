import React from 'react';
import './kit-components.css';

export interface KaspiNavHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const KaspiNavHeader: React.FC<KaspiNavHeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  rightAction,
}) => (
  <header className="kui-nav-header">
    <div className="kui-nav-header__side">
      {showBack && (
        <button type="button" className="kui-icon-btn" onClick={onBack} aria-label="Назад">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
    </div>
    <div className="kui-nav-header__center">
      <div className="kui-nav-header__title">{title}</div>
      {subtitle && <div className="kui-nav-header__sub">{subtitle}</div>}
    </div>
    <div className="kui-nav-header__side kui-nav-header__side--right">
      {rightAction}
    </div>
  </header>
);
