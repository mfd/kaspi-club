import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findScreenBySlug, findSlugByScreenId } from '../data/screensCatalog';
import { KaspiPhoneFrame } from '../prototype/KaspiPhoneFrame';

interface ScreenPageProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

export const ScreenPage: React.FC<ScreenPageProps> = ({ theme, onThemeChange }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const entry = findScreenBySlug(slug);

  useEffect(() => {
    if (!entry) {
      navigate('/', { replace: true });
    }
  }, [entry, navigate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  if (!entry) return null;

  return (
    <div className={`screen-page ${theme === 'dark' ? 'page-dark' : ''}`}>
      <Link to="/" className="screen-back-pill">
        ← К списку экранов
      </Link>
      <div className="screen-theme-float">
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
      <KaspiPhoneFrame
        initialScreen={entry.screenId}
        initialSheet={entry.initialSheet ?? null}
        theme={theme}
        bezel={false}
        onNavigate={(nextScreenId) => {
          const nextSlug = findSlugByScreenId(nextScreenId);
          if (nextSlug !== slug) {
            navigate(`/screens/${nextSlug}`);
          }
        }}
      />
    </div>
  );
};
