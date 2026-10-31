import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Segmented from '../components/ui/Segmented';
import Sheet from '../components/ui/Sheet';
import { TextSize, ContrastMode, ThemeMode } from '../types/store';
import {
  Volume2,
  Type,
  SunMoon,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Moon,
  Sun,
  Heart,
  Smartphone,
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
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 w-full">
        <header className="space-y-1">
          <h1 className="text-2xl sm:text-4xl font-black text-text tracking-tight font-nastaliq">
            {t('settings.title')}
          </h1>
          <p className="text-text-muted text-sm sm:text-base">
            {isUrdu
              ? 'مشق کو اپنی پسند، بینائی اور سہولت کے مطابق ایڈجسٹ کریں۔'
              : 'Adjust reading, theme comfort, voice guidance, and layout for ease.'}
          </p>
        </header>

        {resetDone && (
          <div className="p-4 rounded-2xl bg-emerald-100 text-success border border-success flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
            <span className="font-semibold text-sm">
              {isUrdu ? 'ڈیٹا صاف ہو چکا ہے۔' : 'All local data has been reset.'}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* 1. Language */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                  <span>A/آ</span>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">{t('settings.language')}</h2>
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

          {/* 2. Theme Mode (Day vs Warm Night) */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center">
                  {settings.theme === 'night' ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5" />}
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">
                    {isUrdu ? 'نائٹ موڈ (رات کا موڈ)' : 'Night Mode (Warm Dark)'}
                  </h2>
                  <p className="text-xs text-text-muted">
                    {isUrdu ? 'آنکھوں پر سکون دینے والا گہرا رنگ' : 'Gentle warm dark palette for tired eyes'}
                  </p>
                </div>
              </div>
              <Segmented
                ariaLabel="Theme Mode"
                value={settings.theme || 'day'}
                onChange={(th) => updateSettings({ theme: th as ThemeMode })}
                options={[
                  { value: 'day', label: isUrdu ? 'دن' : 'Day' },
                  { value: 'night', label: isUrdu ? 'رات' : 'Night' },
                ]}
              />
            </div>
          </Card>

          {/* 3. Senior Mode (Simplified UI Toggle) */}
          <Card className="p-5 sm:p-6 rounded-3xl border-2 border-amber-300 bg-amber-50/40 dark:bg-amber-950/20 shadow-1 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">
                    {isUrdu ? 'آسان بزرگ موڈ (Senior Mode)' : 'Senior Mode (Ultra Simple)'}
                  </h2>
                  <p className="text-xs text-text-muted">
                    {isUrdu ? 'بڑے بٹن، صرف 3 آپشنز، آسان رہنمائی' : 'Large buttons, simplified navigation, 1 action per screen'}
                  </p>
                </div>
              </div>
              <Button
                variant={settings.seniorMode ? 'primary' : 'secondary'}
                size="normal"
                onClick={() => updateSettings({ seniorMode: !settings.seniorMode })}
              >
                {settings.seniorMode ? t('common.yes') : t('common.no')}
              </Button>
            </div>
          </Card>

          {/* 4. Left-Handed Mode */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">
                    {isUrdu ? 'بائیں ہاتھ کا موڈ' : 'Left-Handed Mode'}
                  </h2>
                  <p className="text-xs text-text-muted">
                    {isUrdu ? 'موبائل پر بٹن بائیں جانب لائیں' : 'Mirrors navigation for left-hand thumb reach'}
                  </p>
                </div>
              </div>
              <Button
                variant={settings.leftHanded ? 'primary' : 'secondary'}
                size="normal"
                onClick={() => updateSettings({ leftHanded: !settings.leftHanded })}
              >
                {settings.leftHanded ? t('common.yes') : t('common.no')}
              </Button>
            </div>
          </Card>

          {/* 5. Reading Comfort (Text Size & High Contrast) */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center">
                  <Type className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">{t('settings.textSize')}</h2>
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

            <div className="pt-3 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-alt text-text flex items-center justify-center">
                  <SunMoon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text">{t('settings.contrast')}</h3>
                  <p className="text-[11px] text-text-muted">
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

          {/* 6. Voice Guide (TTS) */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text">{t('settings.voice')}</h2>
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
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <span className="text-xs font-semibold text-text-muted">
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
        </div>

        {/* Privacy & Reset Section */}
        <div className="pt-4 space-y-4">
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface shadow-1 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-success shrink-0" />
              <div>
                <h3 className="font-bold text-base text-text">
                  {isUrdu ? 'رازداری اور اصلی بمقابلہ مشق' : 'Privacy & Working vs Simulated'}
                </h3>
                <p className="text-xs text-text-muted">
                  {isUrdu ? 'کوئی ٹریکنگ یا کلاؤڈ اکاؤنٹس نہیں ہیں' : 'Zero tracking, 100% on-device data'}
                </p>
              </div>
            </div>
            <Link
              to="/about"
              className="min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface font-bold text-sm hover:bg-surface-alt transition-colors"
            >
              {isUrdu ? 'تفصیل دیکھیں' : 'About'}
            </Link>
          </Card>

          <Card className="p-5 sm:p-6 rounded-3xl border-danger/30 bg-rose-50/20 dark:bg-rose-950/20 shadow-1 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-danger">{t('settings.resetTitle')}</h2>
              <p className="text-xs text-text-muted">{t('settings.resetDesc')}</p>
            </div>
            <Button
              variant="danger"
              size="normal"
              onClick={() => setConfirmResetOpen(true)}
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('settings.resetBtn')}</span>
            </Button>
          </Card>
        </div>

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
