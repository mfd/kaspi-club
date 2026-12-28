import React from 'react';
import { Link } from 'react-router-dom';
import { SCREEN_SECTIONS } from '../data/screensCatalog';

interface CatalogPageProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ theme, onThemeChange }) => {
  return (
    <div className={`catalog-page ${theme === 'dark' ? 'page-dark' : ''}`}>
      <div className="catalog-wrap">
        <header className="catalog-header">
          <h1>Kaspi Club — экраны</h1>
          <p className="catalog-subtitle">
            За $10 в месяц подписчик получает 6 бесплатных доставок в пяти сервисах Kaspi. Выберите экран, чтобы попробовать прототип.
          </p>
          <div className="catalog-actions">
            <Link to="/device" className="catalog-link-primary">
              Открыть на устройстве →
            </Link>
            <Link to="/demo" className="catalog-link-muted">
              Версия для теста →
            </Link>
            <div className={`theme-pill ${theme === 'dark' ? 'is-dark-surface' : ''}`} role="tablist" aria-label="Тема">
              <button
                type="button"
                role="tab"
                aria-selected={theme === 'light'}
                className={`theme-pill__btn ${theme === 'light' ? 'is-active' : ''}`}
                onClick={() => onThemeChange('light')}
              >
                Светлая
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={theme === 'dark'}
                className={`theme-pill__btn ${theme === 'dark' ? 'is-active' : ''}`}
                onClick={() => onThemeChange('dark')}
              >
                Тёмная
              </button>
            </div>
          </div>
        </header>

        <main>
          {SCREEN_SECTIONS.map((section) => (
            <section key={section.id} className="catalog-section">
              <h2 className="catalog-section__heading">
                {section.number} · {section.label}
              </h2>
              <div className="catalog-grid">
                {section.screens.map((scr) => (
                  <Link key={scr.slug} to={`/screens/${scr.slug}`} className="catalog-card">
                    <span className="catalog-card__head">
                      <span className="catalog-card__title">{scr.title}</span>
                      {scr.stepRole === 'entry' && <span className="catalog-role catalog-role--entry">Вход</span>}
                      {scr.stepRole === 'success' && <span className="catalog-role catalog-role--success">Готово</span>}
                    </span>
                    <span className="catalog-card__desc">{scr.description}</span>
                    <span className="catalog-card__meta">
                      /screens/{scr.slug} · {scr.figmaNode}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </main>

        <footer className="catalog-footer">
          <span>
            Дизайн-система: <Link to="/kit">витрина</Link>
          </span>
          <span>
            Каталог:{' '}
            <a
              href={import.meta.env.PROD ? `${import.meta.env.BASE_URL}storybook/` : 'http://localhost:6006/'}
              target="_blank"
              rel="noreferrer"
            >
              Storybook
            </a>{' '}
            <code>(npm run storybook)</code>
          </span>
        </footer>
      </div>
    </div>
  );
};
