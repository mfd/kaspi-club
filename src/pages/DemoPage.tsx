import React from 'react';
import { KaspiPhoneFrame } from '../prototype/KaspiPhoneFrame';

interface DemoPageProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

export const DemoPage: React.FC<DemoPageProps> = ({ theme, onThemeChange }) => {
  return (
    <div className={`device-page ${theme === 'dark' ? 'page-dark' : ''}`}>
      <header className="device-header">
        <h1>Kaspi Club</h1>
        <div className="device-header__bar">
          <div className={`theme-pill ${theme === 'dark' ? 'is-dark-surface' : ''}`} role="tablist" aria-label="Тема">
            <button
              type="button"
              role="tab"
              aria-selected={theme === 'light'}
              className={`theme-pill__btn ${theme === 'light' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('light')}
            >
              Светлый
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={theme === 'dark'}
              className={`theme-pill__btn ${theme === 'dark' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('dark')}
            >
              Тёмный
            </button>
          </div>
        </div>
      </header>

      <div className="device-stage is-demo">
        <KaspiPhoneFrame initialScreen="home" theme={theme} bezel={true} />
      </div>
    </div>
  );
};
