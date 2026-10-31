import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import {
  Video,
  CreditCard,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Clock,
  Share2,
  Sparkles,
  Award,
} from 'lucide-react';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { settings, progress } = useStore();

  const isUrdu = settings.lang === 'ur';

  // Greeting
  const greeting = settings.name
    ? t('home.greeting', { name: settings.name })
    : t('home.greetingGuest');

  // Determine single recommended mission based on goals & progress
  const getRecommendedMission = () => {
    // 1. If 'connect' goal chosen and chatly-join-call not comfortable
    if (settings.goals.includes('connect') && progress['chatly-join-call']?.status !== 'comfortable') {
      return {
        id: 'chatly-join-call',
        title: isUrdu ? 'فیملی ویڈیو کال میں شامل ہوں' : 'Join a family video call',
        benefit: isUrdu
          ? 'بچوں کے ساتھ ویڈیو پر چہرہ دیکھ کر بات کرنے کا طریقہ سیکھیں۔'
          : 'Rehearse joining a call, unmuting, and turning your camera on without stress.',
        minutes: 4,
        goalText: isUrdu ? 'بچوں سے بات چیت' : 'See Grandchildren',
        icon: <Video className="w-8 h-8 text-primary-700" />,
        simulator: 'Chatly',
      };
    }

    // 2. If 'safety' goal chosen and scam-spot not comfortable
    if (settings.goals.includes('safety') && progress['scam-spot']?.status !== 'comfortable') {
      return {
        id: 'scam-spot',
        title: isUrdu ? 'فون اور میسج کے فراڈ کو پہچانیں' : 'Spot the scam & fraud',
        benefit: isUrdu
          ? 'مشکوک پیغامات اور جعلی بینک کالز کے 4 بڑے اشارے تلاش کریں۔'
          : 'Find the red flags in urgent SMS, fake lottery prizes, and OTP requests.',
        minutes: 5,
        goalText: isUrdu ? 'فراڈ سے بچاؤ' : 'Avoid Scams',
        icon: <ShieldAlert className="w-8 h-8 text-primary-700" />,
        simulator: 'Scam Lab',
      };
    }

    // 3. If 'money' goal chosen or default
    return {
      id: 'bank-send-money',
      title: isUrdu ? 'پیسے محفوظ طریقے سے بھیجیں' : 'Send money safely',
      benefit: isUrdu
        ? 'رقم اور نام کی تسلی کرنا اور او ٹی پی فراڈ کال سے بچنا سیکھیں۔'
        : 'Review payee details carefully and learn why real banks never ask for OTPs.',
      minutes: 5,
      goalText: isUrdu ? 'محفوظ ادائیگیاں' : 'Safe Money',
      icon: <CreditCard className="w-8 h-8 text-primary-700" />,
      simulator: 'SafeBank',
    };
  };

  const recommended = getRecommendedMission();

  // Confidence / progress overview count
  const completedMissions = Object.values(progress).filter(
    (p) => p.status === 'comfortable'
  ).length;

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-8">
        {/* Warm Personal Greeting */}
        <section aria-labelledby="greeting-heading" className="space-y-2 pt-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 id="greeting-heading" className="text-3xl sm:text-4xl font-bold text-primary-700 font-urdu">
                {greeting}
              </h1>
              <p className="text-text-muted text-base sm:text-lg">
                {isUrdu
                  ? 'آج آپ کس چیز کی مشق کرنا پسند کریں گے؟'
                  : 'What would you like to practise today? Everything here is risk-free.'}
              </p>
            </div>
            <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-2xl shadow-1">
              {settings.name ? settings.name.charAt(0).toUpperCase() : 'M'}
            </div>
          </div>
        </section>

        {/* ONE Recommended Mission Card (F2 Core) */}
        <section aria-labelledby="today-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-accent-500" />
              {t('home.todayPractice')}
            </span>
            <Badge variant="primary">{recommended.simulator}</Badge>
          </div>

          <Card
            variant="default"
            className="border-2 border-primary-600 bg-surface shadow-2 p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-lg bg-primary-100 flex-shrink-0">
                {recommended.icon}
              </div>
              <div className="space-y-1.5 flex-1">
                <h2 id="today-heading" className="text-2xl font-bold text-text">
                  {recommended.title}
                </h2>
                <p className="text-text-muted text-base sm:text-lg leading-relaxed">
                  {recommended.benefit}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
              <div className="flex items-center gap-2 text-sm font-semibold text-text-muted">
                <Clock className="w-4 h-4" />
                <span>{t('home.estMinutes', { min: recommended.minutes })}</span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-pill bg-surface-alt text-text-muted">
                {t('home.whyThis', { goal: recommended.goalText })}
              </span>
            </div>

            <Button
              variant="primary"
              fullWidth
              size="large"
              onClick={() => navigate(`/mission/${recommended.id}`)}
              className="text-lg"
            >
              <span>{t('home.startBtn')}</span>
              {isUrdu ? <ArrowLeft className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />}
            </Button>
          </Card>
        </section>

        {/* Confidence & Skills Progress Card */}
        <section aria-labelledby="progress-heading" className="space-y-3">
          <h2 id="progress-heading" className="text-xl font-bold text-text">
            {t('home.confidenceHeading')}
          </h2>

          <Card variant="subtle" className="p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center text-accent-500 flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg text-text">
                  {completedMissions > 0
                    ? isUrdu
                      ? `${completedMissions} مہارتیں مکمل ہو چکی ہیں`
                      : `${completedMissions} practice areas mastered`
                    : isUrdu
                      ? 'پہلی مشق شروع کریں'
                      : 'Ready for your first practice'}
                </p>
                <p className="text-text-muted text-sm">
                  {isUrdu
                    ? 'کوئی جلدی نہیں، جتنی بار چاہیں دہرائیں۔'
                    : 'Track your before & after comfort without pressure.'}
                </p>
              </div>
            </div>

            <Link
              to="/progress"
              className="min-h-[48px] px-4 py-2 rounded-md font-bold text-sm bg-surface text-primary-700 border border-border hover:bg-surface-alt flex items-center gap-1.5 transition-colors"
            >
              <span>{t('common.progress')}</span>
              {isUrdu ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </Card>
        </section>

        {/* Quick Links / Pathways */}
        <section aria-labelledby="paths-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="paths-heading" className="text-xl font-bold text-text">
              {t('home.explorePaths')}
            </h2>
            <Link to="/paths" className="text-sm font-bold text-primary-700 hover:underline">
              {t('common.paths')}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              to="/paths"
              className="p-4 rounded-lg border-2 border-border bg-surface hover:border-primary-600 transition-all flex items-center gap-3 shadow-1"
            >
              <div className="p-2.5 rounded-md bg-primary-100 text-primary-700">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold block text-text">
                  {isUrdu ? 'رابطہ (Chatly)' : 'Connect (Chatly)'}
                </span>
                <span className="text-xs text-text-muted">
                  {isUrdu ? 'ویڈیو کال اور پیغامات' : 'Video calls & audio'}
                </span>
              </div>
            </Link>

            <Link
              to="/paths"
              className="p-4 rounded-lg border-2 border-border bg-surface hover:border-primary-600 transition-all flex items-center gap-3 shadow-1"
            >
              <div className="p-2.5 rounded-md bg-amber-100 text-warning">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold block text-text">
                  {isUrdu ? 'بینکنگ (SafeBank)' : 'Money (SafeBank)'}
                </span>
                <span className="text-xs text-text-muted">
                  {isUrdu ? 'رقم بھیجنا اور بلز' : 'Transfers & utility bills'}
                </span>
              </div>
            </Link>

            <Link
              to="/paths"
              className="p-4 rounded-lg border-2 border-border bg-surface hover:border-primary-600 transition-all flex items-center gap-3 shadow-1"
            >
              <div className="p-2.5 rounded-md bg-rose-100 text-danger">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold block text-text">
                  {isUrdu ? 'حفاظت (Scam Lab)' : 'Safety (Scam Lab)'}
                </span>
                <span className="text-xs text-text-muted">
                  {isUrdu ? 'جعلی پیغامات اور کالز' : 'SMS & call red flags'}
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Family Circle & I'm Stuck Assistance */}
        <section aria-labelledby="family-heading" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card variant="practice" className="p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3 text-start">
              <div className="p-3 rounded-full bg-accent-500/20 text-accent-500 flex-shrink-0">
                <Share2 className="w-6 h-6" />
              </div>
              <div>
                <h3 id="family-heading" className="font-bold text-base text-practice-fg">
                  {t('common.circle')}
                </h3>
                <p className="text-xs sm:text-sm text-practice-fg/90">
                  {t('home.familyNotice')}
                </p>
              </div>
            </div>

            <Link
              to="/progress"
              className="min-h-[48px] px-5 py-2.5 rounded-md bg-surface text-practice-fg font-bold text-sm border border-accent-500 hover:bg-surface-alt transition-colors shadow-1 text-center"
            >
              {isUrdu ? 'شیئر کارڈ اور پیش رفت' : 'View Progress & Share Card'}
            </Link>
          </Card>

          <Card className="p-5 border-2 border-rose-200 bg-rose-50/50 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3 text-start">
              <div className="p-3 rounded-full bg-rose-100 text-rose-700 flex-shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-neutral-900">
                  {isUrdu ? 'میں کہیں اٹک گئی ہوں!' : "I'm Stuck on Real Phone"}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600">
                  {isUrdu
                    ? 'اصلی ایپ میں پریشانی؟ ایک کلک میں اپنے بچوں کے لیے رہنمائی کارڈ بنائیں۔'
                    : 'Stuck in WhatsApp or banking? Generate an empathy card for family.'}
                </p>
              </div>
            </div>

            <Link
              to="/stuck"
              className="min-h-[48px] px-5 py-2.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors shadow-1 text-center flex items-center justify-center gap-1.5"
            >
              <span>{isUrdu ? 'مدد کا کارڈ بنائیں' : "Get Help (I'm Stuck)"}</span>
              {isUrdu ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </Card>
        </section>
      </div>
    </AppShell>
  );
};

export default Home;
