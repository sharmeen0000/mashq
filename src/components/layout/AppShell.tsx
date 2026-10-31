import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PracticeRibbon from './PracticeRibbon';
import CalmButton from './CalmButton';

export interface AppShellProps {
  children: React.ReactNode;
  lang?: 'en' | 'ur';
  hideRibbon?: boolean;
  onRestartStep?: () => void;
  onExitMission?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  lang = 'en',
  hideRibbon = false,
  onRestartStep,
  onExitMission,
}) => {
  const location = useLocation();
  const isMissionPlaying = location.pathname.startsWith('/play/');

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col font-sans">
      {/* Skip to Main Content Link for A11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent-500 focus:text-text font-bold rounded-md shadow-2"
      >
        {lang === 'ur' ? 'براہ راست مواد پر جائیں' : 'Skip to main content'}
      </a>

      {/* Persistent Safety Practice Ribbon */}
      {!hideRibbon && <PracticeRibbon lang={lang} />}

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-border px-4 py-3 sm:px-6 shadow-1 transition-colors">
        <div className="max-w-[var(--content-max)] mx-auto flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 select-none active:scale-95 transition-transform"
            aria-label="Mashq Home"
          >
            <div className="w-11 h-11 rounded-md bg-primary-700 flex items-center justify-center text-white shadow-1">
              {/* Looping check logo */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 12a5 5 0 1 1 5 5H9" stroke="var(--color-accent-500)" />
                <path d="M11 15l-2 2 2 2" stroke="var(--color-accent-500)" />
                <path d="M10 11l2 2 4-4" stroke="#FFFFFF" />
              </svg>
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-primary-700 block leading-none">
                Mashq
              </span>
              <span className="text-xs font-semibold text-text-muted font-urdu block leading-tight">
                مشق
              </span>
            </div>
          </Link>

          {/* Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Calm Button (always available during practice missions) */}
            {isMissionPlaying && (
              <CalmButton
                lang={lang}
                onRestartStep={onRestartStep}
                onExitMission={onExitMission}
              />
            )}

            <Link
              to="/glossary"
              className="min-h-[48px] px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-alt font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
            >
              <span>{lang === 'ur' ? 'آسان لغت' : 'Glossary'}</span>
            </Link>

            <Link
              to="/settings"
              className="min-h-[48px] px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-alt font-medium text-sm flex items-center gap-1.5 transition-colors"
            >
              <span>{lang === 'ur' ? 'ترتیبات' : 'Settings'}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 flex flex-col focus:outline-none">
        {children}
      </main>
    </div>
  );
};

export default AppShell;

