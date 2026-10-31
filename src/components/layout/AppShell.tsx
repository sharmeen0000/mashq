import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { useAssistant } from '../../assistant/useAssistant';
import PracticeRibbon from './PracticeRibbon';
import CalmButton from './CalmButton';
import SaathiButton from '../saathi/SaathiButton';
import SaathiSheet from '../saathi/SaathiSheet';
import InstallBanner from '../pwa/InstallBanner';
import {
  Home,
  BookOpen,
  TrendingUp,
  HeartHandshake,
  Settings as SettingsIcon,
  Printer,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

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
  const { settings } = useStore();
  const isMissionPlaying = location.pathname.startsWith('/play/');
  const isUrdu = (lang || settings.lang) === 'ur';
  const isSenior = !!settings.seniorMode;
  const isLeftHanded = !!settings.leftHanded;

  // Saathi Assistant Controller
  const assistant = useAssistant();

  // Global Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when user is typing in form controls
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === ' ' && isMissionPlaying) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('mashq:shortcut-next'));
      } else if (e.key.toLowerCase() === 'h' && isMissionPlaying) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('mashq:shortcut-hint'));
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('mashq:shortcut-repeat'));
      } else if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('mashq:shortcut-saathi'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMissionPlaying]);

  // Standard Navigation Links
  const navItems = [
    {
      to: '/',
      label: isUrdu ? 'ہوم' : 'Home',
      icon: <Home className="w-5 h-5 sm:w-6 sm:h-6" />,
      active: location.pathname === '/' || location.pathname === '/home',
      senior: true,
    },
    {
      to: '/paths',
      label: isUrdu ? 'مشقیں' : 'Practise',
      icon: <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />,
      active: location.pathname === '/paths' || location.pathname.startsWith('/mission/'),
      senior: true,
    },
    {
      to: '/progress',
      label: isUrdu ? 'پیش رفت' : 'Progress',
      icon: <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />,
      active: location.pathname === '/progress',
      senior: false,
    },
    {
      to: '/circle',
      label: isUrdu ? 'اہل خانہ' : 'Family',
      icon: <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6" />,
      active: location.pathname === '/circle',
      senior: false,
    },
    {
      to: '/settings',
      label: isUrdu ? (isSenior ? 'مدد و ترتیبات' : 'ترتیبات') : isSenior ? 'Help & Settings' : 'Settings',
      icon: isSenior ? <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" /> : <SettingsIcon className="w-5 h-5 sm:w-6 sm:h-6" />,
      active: location.pathname === '/settings',
      senior: true,
    },
  ];

  // In Senior Mode, filter down to 3 main options
  const visibleNavItems = isSenior ? navItems.filter((item) => item.senior) : navItems;

  return (
    <div className="min-h-[100dvh] bg-bg text-text flex flex-col font-sans transition-colors duration-200">
      {/* Skip to Main Content Link for A11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent-500 focus:text-text font-bold rounded-lg shadow-2"
      >
        {isUrdu ? 'براہ راست مواد پر جائیں' : 'Skip to main content'}
      </a>

      {/* Persistent Safety Practice Ribbon */}
      {!hideRibbon && <PracticeRibbon lang={isUrdu ? 'ur' : 'en'} />}

      {/* Main Responsive Container */}
      <div className="flex-1 flex w-full">
        {/* Desktop Left Sidebar (>= 1024px) */}
        {!isMissionPlaying && (
          <aside
            aria-label={isUrdu ? 'مرکزی نیویگیشن' : 'Main navigation'}
            className="hidden lg:flex flex-col w-64 xl:w-72 border-e border-border bg-surface shrink-0 p-5 sticky top-0 h-[100dvh] z-30 justify-between select-none"
          >
            <div className="space-y-6">
              {/* Brand Logo & Title */}
              <Link to="/" className="flex items-center gap-3.5 group">
                <div className="w-12 h-12 rounded-xl bg-primary-700 flex items-center justify-center text-white shadow-1 group-hover:bg-primary-600 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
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
                  <span className="text-2xl font-black tracking-tight text-primary-700 block leading-none">
                    Mashq
                  </span>
                  <span className="text-sm font-bold text-text-muted font-urdu block leading-tight mt-0.5">
                    مشق ریہرسل
                  </span>
                </div>
              </Link>

              {/* Navigation Links */}
              <nav className="space-y-1.5 pt-2">
                {visibleNavItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                      item.active
                        ? 'bg-primary-700 text-white shadow-1'
                        : 'text-text-muted hover:bg-surface-alt hover:text-text'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}

                {!isSenior && (
                  <>
                    <Link
                      to="/glossary"
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                        location.pathname === '/glossary'
                          ? 'bg-primary-700 text-white shadow-1'
                          : 'text-text-muted hover:bg-surface-alt hover:text-text'
                      }`}
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>{isUrdu ? 'آسان لغت' : 'Jargon Buster'}</span>
                    </Link>

                    <Link
                      to="/cards"
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                        location.pathname === '/cards'
                          ? 'bg-primary-700 text-white shadow-1'
                          : 'text-text-muted hover:bg-surface-alt hover:text-text'
                      }`}
                    >
                      <Printer className="w-5 h-5" />
                      <span>{isUrdu ? 'پرنٹ چِٹ' : 'Cheat Cards'}</span>
                    </Link>
                  </>
                )}
              </nav>
            </div>

            {/* Bottom Status / Mode Indicators */}
            <div className="pt-4 border-t border-border space-y-2 text-xs text-text-muted">
              {isSenior && (
                <div className="bg-amber-500/10 text-amber-900 dark:text-amber-300 font-bold px-3 py-1.5 rounded-lg text-center">
                  {isUrdu ? 'آسان بزرگ موڈ فعال ہے' : 'Senior Mode Active'}
                </div>
              )}
              <div className="text-center">
                <span>Mashq v2.0 · Build4Better</span>
              </div>
            </div>
          </aside>
        )}

        {/* Tablet Side Rail (640px – 1023px) */}
        {!isMissionPlaying && (
          <aside
            aria-label={isUrdu ? 'سائیڈ نیویگیشن' : 'Side navigation'}
            className="hidden sm:flex lg:hidden flex-col w-20 border-e border-border bg-surface shrink-0 py-4 items-center sticky top-0 h-[100dvh] z-30 justify-between select-none"
          >
            <div className="space-y-4 flex flex-col items-center">
              <Link to="/" className="w-11 h-11 rounded-xl bg-primary-700 flex items-center justify-center text-white shadow-1">
                <span className="font-black text-lg">M</span>
              </Link>

              <nav className="space-y-2">
                {visibleNavItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    title={item.label}
                    className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl font-bold text-[10px] transition-all ${
                      item.active
                        ? 'bg-primary-700 text-white shadow-1'
                        : 'text-text-muted hover:bg-surface-alt hover:text-text'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate max-w-[50px] mt-0.5">{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        )}

        {/* Center / Main Content Body */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Mobile / Tablet Header */}
          <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-border px-4 py-3 sm:px-6 shadow-1 transition-colors">
            <div className="max-w-[var(--content-desktop-max)] mx-auto flex items-center justify-between gap-4">
              {/* Brand (Visible on Mobile/Tablet or during missions) */}
              <Link
                to="/"
                className="flex items-center gap-2.5 select-none active:scale-95 transition-transform"
                aria-label="Mashq Home"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-700 flex items-center justify-center text-white shadow-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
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
                  <span className="text-xl font-bold tracking-tight text-primary-700 block leading-none">
                    Mashq
                  </span>
                  <span className="text-[11px] font-semibold text-text-muted font-urdu block leading-tight">
                    مشق
                  </span>
                </div>
              </Link>

              {/* Header Right Controls */}
              <div className="flex items-center gap-2">
                {/* Calm Panic Button (available during active missions) */}
                {isMissionPlaying && (
                  <CalmButton
                    lang={isUrdu ? 'ur' : 'en'}
                    onRestartStep={onRestartStep}
                    onExitMission={onExitMission}
                  />
                )}

                {/* Quick Link to Settings on mobile/tablet */}
                <Link
                  to="/settings"
                  className="min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-alt font-medium text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                >
                  <SettingsIcon className="w-4 h-4 text-text-muted" />
                  <span className="hidden sm:inline">{isUrdu ? 'ترتیبات' : 'Settings'}</span>
                </Link>
              </div>
            </div>
          </header>

          {/* Optional Install Banner on PWA supported devices */}
          {!isMissionPlaying && <InstallBanner />}

          {/* Main Content Render */}
          <main id="main-content" className="flex-1 flex flex-col focus:outline-none pb-24 sm:pb-8">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar (< 640px) */}
      {!isMissionPlaying && (
        <nav
          aria-label={isUrdu ? 'موبائل نیویگیشن بار' : 'Mobile navigation bar'}
          style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
          className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/98 backdrop-blur border-t border-border shadow-2 px-2 pt-1.5"
        >
          <div
            className={`flex items-center justify-around gap-1 ${
              isLeftHanded ? 'flex-row-reverse' : ''
            }`}
          >
            {visibleNavItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex-1 min-h-[56px] py-1 px-1 rounded-xl flex flex-col items-center justify-center transition-all ${
                  item.active
                    ? 'text-primary-700 font-extrabold bg-primary-100/60 dark:bg-primary-700/20'
                    : 'text-text-muted font-medium hover:text-text'
                }`}
              >
                <div className="p-0.5">{item.icon}</div>
                <span className="text-[11px] leading-tight mt-0.5 truncate max-w-[64px]">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      )}

      {/* Always-Available Saathi Assistant Trigger & Panel */}
      <SaathiButton
        onClick={() => assistant.setIsOpen(!assistant.isOpen)}
        hasNotification={!!assistant.proactiveNotification}
      />

      <SaathiSheet
        isOpen={assistant.isOpen}
        onClose={() => assistant.setIsOpen(false)}
        messages={assistant.messages}
        isTyping={assistant.isTyping}
        onSendMessage={assistant.sendMessage}
        context={assistant.currentContext}
      />
    </div>
  );
};

export default AppShell;
