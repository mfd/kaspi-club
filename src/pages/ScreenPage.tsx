import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findScreenBySlug, findSlugByScreenId } from '../data/screensCatalog';
import { KaspiPhoneFrame } from '../prototype/KaspiPhoneFrame';

interface ScreenPageProps {
  theme: 'light' | 'dark';
}

export const ScreenPage: React.FC<ScreenPageProps> = ({ theme }) => {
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
