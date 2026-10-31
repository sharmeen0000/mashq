import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Segmented from '../components/ui/Segmented';
import Sheet from '../components/ui/Sheet';
import { TextSize, ContrastMode } from '../types/store';
import {
  Volume2,
  Mic,
  Type,
  SunMoon,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Settings: React.FC = () => {
  const { t } = useTranslation();
  const { settings, updateSettings, setLang, resetAll } = useStore();

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const isUrdu = settings.lang === 'ur';

  const handleReset = () => {
    resetAll();
    setConfirmResetOpen(false);
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-primary-700">{t('settings.title')}</h1>
          <p className="text-text-muted">
            {isUrdu
              ? 'مشق کو اپنی پسند اور سہولت کے مطابق ایڈجسٹ کریں۔'
              : 'Adjust reading, voice guidance, and display comfort.'}
          </p>
        </header>

        {resetDone && (
          <div className="p-4 rounded-lg bg-emerald-100 text-success border border-success flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
            <span className="font-semibold">
              {isUrdu ? 'ڈیٹا صاف ہو چکا ہے۔' : 'All local data has been reset.'}
            </span>
          </div>
        )}

        {/* 1. Language */}
        <Card variant="default" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-md bg-primary-100 text-primary-700">
                <span className="font-bold text-lg">A/آ</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-text">{t('settings.language')}</h2>
                <p className="text-xs text-text-muted">English or اردو</p>
              </div>
            </div>
            <Segmented
              ariaLabel="Language Selection"
              value={settings.lang}
              onChange={(l) => setLang(l as 'en' | 'ur')}
              options={[
                { value: 'en', label: 'English' },
                { value: 'ur', label: 'اردو' },
              ]}
            />
          </div>
        </Card>

        {/* 2. Voice Guide (TTS) */}
        <Card variant="default" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-md bg-primary-100 text-primary-700">
                <Volume2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-text">{t('settings.voice')}</h2>
                <p className="text-xs text-text-muted">{t('settings.voiceDesc')}</p>
              </div>
            </div>
            <Button
              variant={settings.voiceOn ? 'primary' : 'secondary'}
              size="normal"
              onClick={() => updateSettings({ voiceOn: !settings.voiceOn })}
            >
              {settings.voiceOn ? t('common.yes') : t('common.no')}
            </Button>
          </div>

          {settings.voiceOn && (
            <div className="pt-2 border-t border-border flex items-center justify-between">
              <span className="text-sm font-semibold text-text-muted">
                {isUrdu ? 'آواز کی رفتار' : 'Speaking speed'}
              </span>
              <Segmented
                ariaLabel="Speech speed"
                value={String(settings.voiceSpeed)}
                onChange={(s) => updateSettings({ voiceSpeed: parseFloat(s) })}
                options={[
                  { value: '0.75', label: isUrdu ? 'آہستہ' : 'Slow' },
                  { value: '0.9', label: isUrdu ? 'معمول' : 'Normal' },
                  { value: '1', label: isUrdu ? 'تیز' : 'Fast' },
                ]}
              />
            </div>
          )}
        </Card>

        {/* 3. Voice Commands (Microphone, Opt-in with Honest Disclosure) */}
        <Card variant="default" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-md bg-accent-100 text-warning">
                <Mic className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-text">{t('settings.commands')}</h2>
                <p className="text-xs text-text-muted">{t('settings.commandsDesc')}</p>
              </div>
            </div>
            <Button
              variant={settings.commandsOn ? 'primary' : 'secondary'}
              size="normal"
              onClick={() => updateSettings({ commandsOn: !settings.commandsOn })}
            >
              {settings.commandsOn ? t('common.yes') : t('common.no')}
            </Button>
          </div>

          <p className="text-xs text-text-muted border-t border-border pt-2 leading-relaxed">
            {isUrdu
              ? '⚠️ رازداری کی وضاحت: آپ کی آواز سننے کے لیے براؤزر آپ کی آواز کو سرور پر بھیج سکتا ہے۔ مشق اسے کہیں محفوظ نہیں کرتی۔'
              : '⚠️ Privacy disclosure: To process spoken commands, your browser may send your voice to its speech provider. Mashq never stores it.'}
          </p>
        </Card>

        {/* 4. Reading Comfort (Text Size & High Contrast) */}
        <Card variant="default" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-md bg-primary-100 text-primary-700">
                <Type className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-text">{t('settings.textSize')}</h2>
                <p className="text-xs text-text-muted">
                  {isUrdu ? 'پڑھنے کے لیے مناسب سائز' : 'Scalable font size'}
                </p>
              </div>
            </div>
            <Segmented
              ariaLabel="Text size"
              value={settings.textSize}
              onChange={(s) => updateSettings({ textSize: s as TextSize })}
              options={[
                { value: 'normal', label: 'A' },
                { value: 'large', label: 'A+' },
                { value: 'xl', label: 'A++' },
              ]}
            />
          </div>

          <div className="pt-2 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-md bg-surface-alt text-text">
                <SunMoon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text">{t('settings.contrast')}</h2>
                <p className="text-xs text-text-muted">
                  {isUrdu ? 'سیاہ و سفید کنٹراسٹ' : 'High contrast'}
                </p>
              </div>
            </div>
            <Button
              variant={settings.contrast === 'high' ? 'primary' : 'secondary'}
              size="normal"
              onClick={() =>
                updateSettings({
                  contrast: (settings.contrast === 'high' ? 'normal' : 'high') as ContrastMode,
                })
              }
            >
              {settings.contrast === 'high' ? t('common.yes') : t('common.no')}
            </Button>
          </div>
        </Card>

        {/* 5. Privacy & About Link */}
        <Card variant="subtle" className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-success flex-shrink-0" />
            <div>
              <h3 className="font-bold text-base text-text">
                {isUrdu ? 'رازداری اور اصلی بمقابلہ مشق' : 'Privacy & Working vs Simulated'}
              </h3>
              <p className="text-xs text-text-muted">
                {isUrdu ? 'کوئی ٹریکنگ یا اکاؤنٹس نہیں ہیں' : 'Zero tracking, 100% on-device data'}
              </p>
            </div>
          </div>
          <Link
            to="/about"
            className="min-h-[44px] px-3.5 py-2 rounded-md border border-border bg-surface font-bold text-sm hover:bg-surface-alt transition-colors"
          >
            {isUrdu ? 'تفصیل دیکھیں' : 'About'}
          </Link>
        </Card>

        {/* 6. Reset All Practice Data */}
        <Card variant="default" className="border-danger/30 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-danger">{t('settings.resetTitle')}</h2>
              <p className="text-xs text-text-muted">{t('settings.resetDesc')}</p>
            </div>
            <Button
              variant="danger"
              size="normal"
              onClick={() => setConfirmResetOpen(true)}
            >
              <RotateCcw className="w-5 h-5" />
              <span>{t('settings.resetBtn')}</span>
            </Button>
          </div>
        </Card>

        {/* Reset Confirmation Sheet */}
        <Sheet
          isOpen={confirmResetOpen}
          onClose={() => setConfirmResetOpen(false)}
          title={t('settings.resetTitle')}
        >
          <div className="space-y-6 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-danger mx-auto flex items-center justify-center">
              <RotateCcw className="w-8 h-8" />
            </div>
            <p className="text-base text-text leading-relaxed">
              {t('settings.resetConfirm')}
            </p>
            <div className="flex flex-col gap-3">
              <Button variant="danger" fullWidth size="large" onClick={handleReset}>
                <span>{isUrdu ? 'ہاں، سب کچھ صاف کریں' : 'Yes, reset everything'}</span>
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setConfirmResetOpen(false)}
              >
                <span>{t('common.cancel')}</span>
              </Button>
            </div>
          </div>
        </Sheet>
      </div>
    </AppShell>
  );
};

export default Settings;
