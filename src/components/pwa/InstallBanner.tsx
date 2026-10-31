import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import Button from '../ui/Button';
import { Smartphone, X, Download } from 'lucide-react';
import haptics from '../../utils/haptics';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallBanner: React.FC = () => {
  const { settings } = useStore();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const isUrdu = settings.lang === 'ur';

  useEffect(() => {
    // Check if dismissed in this session
    if (sessionStorage.getItem('mashq-install-dismissed') === 'true') {
      setIsDismissed(true);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferredPrompt || isDismissed) {
    return null;
  }

  const handleInstall = async () => {
    haptics.tap();
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        haptics.success();
      }
      setDeferredPrompt(null);
    } catch {
      // Ignored
    }
  };

  const handleDismiss = () => {
    haptics.tap();
    sessionStorage.setItem('mashq-install-dismissed', 'true');
    setIsDismissed(true);
  };

  return (
    <div
      role="banner"
      aria-label={isUrdu ? 'مشق ایپ انسٹالیشن' : 'Install Mashq app'}
      className="bg-primary-50 dark:bg-primary-950/40 border-b border-primary-200 dark:border-primary-800 px-4 py-3 text-text transition-all animate-in slide-in-from-top-2 duration-300"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/60 text-primary-700 dark:text-primary-300 flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm sm:text-base text-text">
              {isUrdu ? 'مشق کو اپنی فون اسکرین پر رکھیں' : 'Install Mashq on your phone'}
            </h4>
            <p className="text-xs sm:text-sm text-text-muted">
              {isUrdu
                ? 'بغیر انٹرنیٹ اور ایک ٹیپ پر روزانہ مشق کرنے کے لیے'
                : 'Practise anytime with one tap, even completely offline'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <Button
            variant="primary"
            size="normal"
            onClick={handleInstall}
            className="flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>{isUrdu ? 'انسٹال کریں' : 'Install App'}</span>
          </Button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={isUrdu ? 'بند کریں' : 'Dismiss'}
            className="p-2 text-text-muted hover:text-text rounded-md hover:bg-black/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallBanner;
