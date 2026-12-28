import React, { useEffect, useRef } from 'react';
import { createKaspiEngine, KaspiCircumstances, KaspiEngineInstance } from './engine';
import './kaspi-screens.css';

export interface KaspiPhoneFrameProps {
  initialScreen?: string;
  initialSheet?: string | null;
  theme?: 'light' | 'dark';
  bezel?: boolean;
  circumstances?: KaspiCircumstances;
  resetKey?: number;
  onNavigate?: (screenId: string) => void;
}

export const KaspiPhoneFrame: React.FC<KaspiPhoneFrameProps> = ({
  initialScreen = 'home',
  initialSheet = null,
  theme = 'light',
  bezel = true,
  circumstances,
  resetKey = 0,
  onNavigate,
}) => {
  const phoneScreenRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const sheetBackdropRef = useRef<HTMLDivElement>(null);
  const bottomSheetRef = useRef<HTMLDivElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const statusTimeRef = useRef<HTMLSpanElement>(null);
  const engineRef = useRef<KaspiEngineInstance | null>(null);
  const onNavigateRef = useRef(onNavigate);
  onNavigateRef.current = onNavigate;

  useEffect(() => {
    if (
      !phoneScreenRef.current ||
      !viewportRef.current ||
      !sheetBackdropRef.current ||
      !bottomSheetRef.current ||
      !toastRef.current ||
      !statusTimeRef.current
    ) {
      return;
    }

    const engine = createKaspiEngine(
      {
        phoneScreen: phoneScreenRef.current,
        viewport: viewportRef.current,
        sheetBackdrop: sheetBackdropRef.current,
        bottomSheet: bottomSheetRef.current,
        toast: toastRef.current,
        statusTime: statusTimeRef.current,
      },
      {
        onNavigate: (nextScreen) => {
          onNavigateRef.current?.(nextScreen);
        },
      }
    );

    engineRef.current = engine;
    engine.applyTheme(theme);
    engine.setScreen(initialScreen, initialSheet ? { sheet: initialSheet } : {});

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // Mount once per component instance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!engineRef.current) return;
    engineRef.current.setScreen(initialScreen, initialSheet ? { sheet: initialSheet } : { sheet: null });
  }, [initialScreen, initialSheet]);

  useEffect(() => {
    if (!engineRef.current || !circumstances) return;
    engineRef.current.applyCircumstances(circumstances);
  }, [circumstances]);

  useEffect(() => {
    if (resetKey > 0 && engineRef.current) {
      engineRef.current.reset(initialScreen, initialSheet);
    }
  }, [resetKey, initialScreen, initialSheet]);

  const innerScreen = (
    <div
      className={`phone-screen ${theme === 'dark' ? 'theme-dark' : ''} ${!bezel ? 'standalone-screen' : ''}`}
      ref={phoneScreenRef}
    >
      <div className="ios-statusbar">
        <span className="status-time" ref={statusTimeRef}>9:41</span>
        {bezel && <div className="dynamic-island" aria-hidden="true" />}
        <div className="status-icons" aria-hidden="true">
          <svg width="17" height="11" viewBox="0 0 17 11" fill="none">
            <rect x="0.5" y="7" width="2.5" height="4" rx="0.8" fill="currentColor" />
            <rect x="4.5" y="5" width="2.5" height="6" rx="0.8" fill="currentColor" />
            <rect x="8.5" y="2.8" width="2.5" height="8.2" rx="0.8" fill="currentColor" />
            <rect x="12.5" y="0.5" width="2.5" height="10.5" rx="0.8" fill="currentColor" />
          </svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
            <path d="M7.5 2.4C10.1 2.4 12.4 3.4 14.1 5.1L15 4.2C13.1 2.2 10.4 1 7.5 1C4.6 1 1.9 2.2 0 4.2L0.9 5.1C2.6 3.4 4.9 2.4 7.5 2.4Z" fill="currentColor" />
            <path d="M7.5 5.4C9.2 5.4 10.8 6.1 11.9 7.2L12.8 6.3C11.4 4.9 9.6 4 7.5 4C5.4 4 3.6 4.9 2.2 6.3L3.1 7.2C4.2 6.1 5.8 5.4 7.5 5.4Z" fill="currentColor" />
            <circle cx="7.5" cy="9.4" r="1.4" fill="currentColor" />
          </svg>
          <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
            <rect x="0.5" y="0.5" width="20" height="10" rx="2.6" stroke="currentColor" strokeOpacity="0.4" />
            <rect x="2" y="2" width="16.5" height="7" rx="1.4" fill="currentColor" />
            <path d="M22 3.8V7.2C22.8 6.9 23.3 6.2 23.3 5.5C23.3 4.8 22.8 4.1 22 3.8Z" fill="currentColor" fillOpacity="0.45" />
          </svg>
        </div>
      </div>

      <div className="app-viewport" ref={viewportRef} />

      <div className="sheet-backdrop" ref={sheetBackdropRef} hidden>
        <div className="bottom-sheet" ref={bottomSheetRef} role="dialog" aria-modal="true" />
      </div>

      <div className="app-toast" ref={toastRef} hidden />

      <div className="home-indicator" aria-hidden="true">
        <span />
      </div>
    </div>
  );

  if (!bezel) {
    return <div className="kaspi-engine-root standalone-frame">{innerScreen}</div>;
  }

  return (
    <div className="kaspi-engine-root">
      <div className="phone-shell">
        <span className="hw-btn hw-action" aria-hidden="true" />
        <span className="hw-btn hw-vol-up" aria-hidden="true" />
        <span className="hw-btn hw-vol-down" aria-hidden="true" />
        <span className="hw-btn hw-power" aria-hidden="true" />
        {innerScreen}
      </div>
    </div>
  );
};
