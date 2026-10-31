import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressDots from '../components/ui/ProgressDots';
import { TextSize, GoalType, WorryType } from '../types/store';
import {
  Volume2,
  VolumeX,
  Video,
  CreditCard,
  ShieldAlert,
  Users,
  FileText,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Check,
} from 'lucide-react';

export const Welcome: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { settings, updateSettings, setLang, setOnboarded } = useStore();

  const [step, setStep] = useState(1);
  const totalSteps = 6;

  // Local state during wizard
  const [voiceOn, setVoiceOn] = useState(settings.voiceOn);
  const [voiceSpeed, setVoiceSpeed] = useState(settings.voiceSpeed);
  const [textSize, setTextSize] = useState<TextSize>(settings.textSize);
  const [contrast, setContrast] = useState(settings.contrast);
  const [name, setName] = useState(settings.name || '');
  const [selectedGoals, setSelectedGoals] = useState<GoalType[]>(settings.goals || ['connect']);
  const [selectedWorry, setSelectedWorry] = useState<WorryType>(settings.worry || 'breaking');

  const isUrdu = settings.lang === 'ur';

  const handleFinish = () => {
    updateSettings({
      voiceOn,
      voiceSpeed,
      textSize,
      contrast,
      name: name.trim(),
      goals: selectedGoals.length > 0 ? selectedGoals : ['connect'],
      worry: selectedWorry,
      onboarded: true,
    });
    setOnboarded(true);
    navigate('/');
  };

  const handleSkip = () => {
    updateSettings({ onboarded: true });
    setOnboarded(true);
    navigate('/');
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const toggleGoal = (goal: GoalType) => {
    if (selectedGoals.includes(goal)) {
      if (selectedGoals.length > 1) {
        setSelectedGoals(selectedGoals.filter((g) => g !== goal));
      }
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col justify-between p-4 sm:p-6 max-w-xl mx-auto">
      {/* Top Bar with Progress and Skip */}
      <header className="flex items-center justify-between py-2 border-b border-border">
        <div className="flex items-center gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label={t('common.back')}
              className="w-12 h-12 rounded-full inline-flex items-center justify-center text-text hover:bg-surface-alt transition-colors"
            >
              {isUrdu ? <ArrowRight className="w-6 h-6" /> : <ArrowLeft className="w-6 h-6" />}
            </button>
          ) : (
            <div className="w-12 h-12" />
          )}
          <ProgressDots total={totalSteps} current={step - 1} />
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="text-text-muted hover:text-text font-semibold text-sm px-3 py-2 rounded-md transition-colors"
        >
          {t('common.skip')}
        </button>
      </header>

      {/* Main Step Container */}
      <main className="py-6 flex-1 flex flex-col justify-center">
        {/* Step 1: Language Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold text-primary-700">{t('onboarding.step1Title')}</h1>
              <p className="text-text-muted">{t('onboarding.step1Subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-4">
              <button
                type="button"
                onClick={() => setLang('ur')}
                className={`min-h-[72px] p-5 rounded-lg border-2 text-center font-bold text-2xl transition-all shadow-1 active:scale-[0.99] font-urdu ${
                  isUrdu
                    ? 'bg-primary-100 border-primary-600 text-primary-700'
                    : 'bg-surface border-border text-text hover:border-primary-600'
                }`}
              >
                اردو (Urdu)
              </button>

              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[72px] p-5 rounded-lg border-2 text-center font-bold text-2xl transition-all shadow-1 active:scale-[0.99] ${
                  !isUrdu
                    ? 'bg-primary-100 border-primary-600 text-primary-700'
                    : 'bg-surface border-border text-text hover:border-primary-600'
                }`}
              >
                English
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Voice Guide (TTS) */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-700">
                {t('onboarding.step2Title')}
              </h1>
              <p className="text-text-muted">{t('onboarding.step2Subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                type="button"
                onClick={() => setVoiceOn(true)}
                className={`min-h-[80px] p-5 rounded-lg border-2 flex items-center justify-center gap-3 font-bold text-xl transition-all shadow-1 ${
                  voiceOn
                    ? 'bg-primary-100 border-primary-600 text-primary-700'
                    : 'bg-surface border-border text-text'
                }`}
              >
                <Volume2 className="w-7 h-7" />
                <span>{t('common.yes')}</span>
              </button>

              <button
                type="button"
                onClick={() => setVoiceOn(false)}
                className={`min-h-[80px] p-5 rounded-lg border-2 flex items-center justify-center gap-3 font-bold text-xl transition-all shadow-1 ${
                  !voiceOn
                    ? 'bg-primary-100 border-primary-600 text-primary-700'
                    : 'bg-surface border-border text-text'
                }`}
              >
                <VolumeX className="w-7 h-7" />
                <span>{t('common.no')}</span>
              </button>
            </div>

            {voiceOn && (
              <div className="pt-4 space-y-3">
                <label className="block text-sm font-bold text-text-muted">
                  {t('onboarding.voiceSpeed')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVoiceSpeed(0.75)}
                    className={`min-h-[56px] p-3 rounded-md border-2 font-semibold text-sm transition-all ${
                      voiceSpeed === 0.75
                        ? 'bg-surface text-primary-700 border-primary-600 font-bold shadow-1'
                        : 'bg-surface border-border text-text-muted'
                    }`}
                  >
                    {t('onboarding.speedSlow')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVoiceSpeed(0.9)}
                    className={`min-h-[56px] p-3 rounded-md border-2 font-semibold text-sm transition-all ${
                      voiceSpeed === 0.9
                        ? 'bg-surface text-primary-700 border-primary-600 font-bold shadow-1'
                        : 'bg-surface border-border text-text-muted'
                    }`}
                  >
                    {t('onboarding.speedNormal')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Comfort Settings (Text Size & Contrast) */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-700">
                {t('onboarding.step3Title')}
              </h1>
              <p className="text-text-muted">{t('onboarding.step3Subtitle')}</p>
            </div>

            <div className="space-y-4 pt-2">
              {(['normal', 'large', 'xl'] as TextSize[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setTextSize(size);
                    document.documentElement.setAttribute('data-text-size', size);
                  }}
                  className={`w-full min-h-[64px] p-4 rounded-lg border-2 flex items-center justify-between font-bold transition-all shadow-1 ${
                    textSize === size
                      ? 'bg-primary-100 border-primary-600 text-primary-700'
                      : 'bg-surface border-border text-text hover:border-primary-600'
                  }`}
                >
                  <span
                    className={
                      size === 'xl' ? 'text-2xl' : size === 'large' ? 'text-xl' : 'text-base'
                    }
                  >
                    {size === 'normal'
                      ? t('onboarding.textSizeNormal')
                      : size === 'large'
                        ? t('onboarding.textSizeLarge')
                        : t('onboarding.textSizeXl')}
                  </span>
                  {textSize === size && <Check className="w-6 h-6 text-primary-700" />}
                </button>
              ))}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = contrast === 'high' ? 'normal' : 'high';
                    setContrast(next);
                    document.documentElement.setAttribute('data-contrast', next);
                  }}
                  className={`w-full min-h-[60px] p-4 rounded-lg border-2 flex items-center justify-between font-semibold transition-all ${
                    contrast === 'high'
                      ? 'bg-surface text-black border-black font-bold'
                      : 'bg-surface border-border text-text'
                  }`}
                >
                  <span>{t('onboarding.highContrast')}</span>
                  <span className="text-sm font-bold">
                    {contrast === 'high' ? t('common.yes') : t('common.no')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Name (Optional) */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-700">
                {t('onboarding.step4Title')}
              </h1>
              <p className="text-text-muted">{t('onboarding.step4Subtitle')}</p>
            </div>

            <div className="pt-4 space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('onboarding.namePlaceholder')}
                className="w-full min-h-[64px] px-5 text-xl font-medium rounded-lg border-2 border-border bg-surface text-text focus:border-primary-600 focus:outline-none shadow-1 text-center"
              />
              <p className="text-center text-xs text-text-muted">
                {isUrdu
                  ? '🔒 یہ نام انٹرنیٹ پر کہیں نہیں بھیجا جاتا۔'
                  : '🔒 Never transmitted online. Saved on this phone only.'}
              </p>
            </div>
          </div>
        )}

        {/* Step 5: Goals */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-700">
                {t('onboarding.step5Title')}
              </h1>
              <p className="text-text-muted">{t('onboarding.step5Subtitle')}</p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  id: 'connect' as GoalType,
                  title: t('onboarding.goalConnect'),
                  icon: <Video className="w-6 h-6 text-primary-700 flex-shrink-0" />,
                },
                {
                  id: 'money' as GoalType,
                  title: t('onboarding.goalMoney'),
                  icon: <CreditCard className="w-6 h-6 text-primary-700 flex-shrink-0" />,
                },
                {
                  id: 'safety' as GoalType,
                  title: t('onboarding.goalSafety'),
                  icon: <ShieldAlert className="w-6 h-6 text-primary-700 flex-shrink-0" />,
                },
                {
                  id: 'social' as GoalType,
                  title: t('onboarding.goalSocial'),
                  icon: <Users className="w-6 h-6 text-primary-700 flex-shrink-0" />,
                },
                {
                  id: 'forms' as GoalType,
                  title: t('onboarding.goalForms'),
                  icon: <FileText className="w-6 h-6 text-primary-700 flex-shrink-0" />,
                },
              ].map((item) => {
                const isSelected = selectedGoals.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleGoal(item.id)}
                    className={`w-full min-h-[64px] p-4 rounded-lg border-2 flex items-center justify-between text-start gap-3 transition-all ${
                      isSelected
                        ? 'bg-primary-100 border-primary-600 text-primary-700 font-bold shadow-1'
                        : 'bg-surface border-border text-text hover:border-primary-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-base sm:text-lg">{item.title}</span>
                    </div>
                    {isSelected && <Check className="w-6 h-6 text-primary-700 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 6: Worry */}
        {step === 6 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-700">
                {t('onboarding.step6Title')}
              </h1>
              <p className="text-text-muted">{t('onboarding.step6Subtitle')}</p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                { id: 'breaking' as WorryType, text: t('onboarding.worryBreaking') },
                { id: 'money' as WorryType, text: t('onboarding.worryMoney') },
                { id: 'tricked' as WorryType, text: t('onboarding.worryTricked') },
                { id: 'foolish' as WorryType, text: t('onboarding.worryFoolish') },
              ].map((item) => {
                const isSelected = selectedWorry === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedWorry(item.id)}
                    className={`w-full min-h-[64px] p-4 rounded-lg border-2 flex items-center justify-between text-start gap-3 transition-all ${
                      isSelected
                        ? 'bg-practice-bg border-accent-500 text-practice-fg font-bold shadow-1'
                        : 'bg-surface border-border text-text hover:border-accent-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-6 h-6 text-accent-500 flex-shrink-0" />
                      <span className="text-base sm:text-lg">{item.text}</span>
                    </div>
                    {isSelected && <Check className="w-6 h-6 text-accent-500 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            <Card variant="practice" className="mt-4">
              <p className="text-sm font-semibold text-practice-fg text-center">
                {isUrdu
                  ? 'مشق میں کچھ بھی خراب نہیں ہو سکتا۔ یہاں آپ جتنی بار چاہیں کوشش کر سکتے ہیں۔'
                  : 'In Mashq, you cannot break anything. You can try as many times as you wish.'}
              </p>
            </Card>
          </div>
        )}
      </main>

      {/* Primary Action Button (Single per screen) */}
      <footer className="pt-4 border-t border-border">
        <Button variant="primary" fullWidth size="large" onClick={handleNext}>
          <span>{step === totalSteps ? t('common.start') : t('common.next')}</span>
          {isUrdu ? <ArrowLeft className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />}
        </Button>
      </footer>
    </div>
  );
};

export default Welcome;

