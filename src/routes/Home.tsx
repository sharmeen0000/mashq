import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import ConfidenceRing from '../components/ui/ConfidenceRing';
import {
  VideoCallHero,
  ShieldSafety,
  PhoneMockup,
  CalendarReminder,
} from '../components/illustrations';
import {
  Video,
  CreditCard,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Clock,
  Share2,
  Sparkles,
  BookOpen,
  Printer,
  LifeBuoy,
} from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { settings, progress } = useStore();

  const isUrdu = settings.lang === 'ur';
  const learnerName = settings.name?.trim() || (isUrdu ? 'امی جان' : 'Mrs. Nasreen');

  // Determine single recommended mission based on goals & progress
  const getRecommendedMission = () => {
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
        illustration: <VideoCallHero size={110} />,
        simulator: 'Chatly',
      };
    }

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
        illustration: <ShieldSafety size={110} />,
        simulator: 'Scam Lab',
      };
    }

    return {
      id: 'bank-send-money',
      title: isUrdu ? 'پیسے محفوظ طریقے سے بھیجیں' : 'Send money safely',
      benefit: isUrdu
        ? 'رقم اور نام کی تسلی کرنا اور او ٹی پی فراڈ کال سے بچنا سیکھیں۔'
        : 'Review payee details carefully and learn why real banks never ask for OTPs.',
      minutes: 5,
      goalText: isUrdu ? 'محفوظ ادائیگیاں' : 'Safe Money',
      icon: <CreditCard className="w-8 h-8 text-primary-700" />,
      illustration: <PhoneMockup size={110} />,
      simulator: 'SafeBank',
    };
  };

  const recommended = getRecommendedMission();

  // Progress metrics calculation
  const totalMissions = 3;
  const completedMissions = Object.values(progress).filter(
    (p) => p.status === 'comfortable' || (p.confidenceAfter ?? 0) >= 4
  ).length;
  const overallConfidencePercent = Math.round((completedMissions / totalMissions) * 100);

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 w-full">
        {/* Warm Personal Greeting + Saathi Welcome */}
        <section aria-labelledby="greeting-heading" className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isUrdu ? 'مشق محفوظ اسٹوڈیو' : 'Mashq Safe Practice Studio'}</span>
              </div>
              <h1
                id="greeting-heading"
                className="text-2xl sm:text-4xl font-black text-text tracking-tight font-nastaliq"
              >
                {isUrdu ? `السلام علیکم، ${learnerName}` : `Assalam-o-Alaikum, ${learnerName}`}
              </h1>
              {/* Saathi Voice line */}
              <p className="text-text-muted text-sm sm:text-base mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>
                  {isUrdu
                    ? 'ساتھی آپ کے ساتھ ہے۔ کوئی جلدی نہیں، آج آپ کس چیز کی مشق کرنا چاہیں گی؟'
                    : "I'm right here with you. There is no hurry. What would you like to practise today?"}
                </span>
              </p>
            </div>

            {/* Streak-free gentle encouragement */}
            <div className="bg-surface border border-border p-3 rounded-2xl shadow-1 flex items-center gap-3 shrink-0 self-start sm:self-auto">
              <CalendarReminder size={44} />
              <div className="text-xs">
                <span className="font-bold text-text block">
                  {isUrdu ? 'اس ہفتے آپ نے مشق کی' : 'Practised this week'}
                </span>
                <span className="text-text-muted">
                  {isUrdu ? 'ہر کوشش آپ کو آزاد بناتی ہے' : 'Every try builds independence'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Main Hero Card: Continue Practising (Spans 2 cols on md/lg) */}
          <section className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white rounded-3xl p-6 sm:p-8 shadow-2 relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 flex flex-col sm:flex-row items-start justify-between gap-6">
              <div className="space-y-3 max-w-lg">
                <div className="flex items-center gap-2">
                  <Badge variant="practice">{recommended.goalText}</Badge>
                  <span className="text-primary-100 text-xs font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{recommended.minutes} {isUrdu ? 'منٹ' : 'mins'}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {recommended.title}
                </h2>

                <p className="text-primary-100 text-sm sm:text-base leading-relaxed">
                  {recommended.benefit}
                </p>
              </div>

              {/* Original Flat SVG Illustration */}
              <div className="shrink-0 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 hidden sm:block">
                {recommended.illustration}
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-primary-200">
                {isUrdu
                  ? 'مشق موڈ: نہ کوئی حقیقی پیسے جائیں گے، نہ کوئی غلطی نقصان دہ ہوگی۔'
                  : 'Practice mode: 100% risk-free. No real money or calls.'}
              </span>

              <Button
                variant="accent"
                size="large"
                onClick={() => navigate(`/mission/${recommended.id}`)}
                className="flex items-center justify-center gap-2 px-8 text-neutral-900"
              >
                <span>{isUrdu ? 'مشق شروع کریں' : 'Start Practice'}</span>
                {isUrdu ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
              </Button>
            </div>
          </section>

          {/* Bento Card 2: Confidence Ring Summary */}
          <Card className="p-6 rounded-3xl border border-border bg-surface shadow-1 flex flex-col items-center justify-center text-center space-y-3">
            <h3 className="font-bold text-text text-base">
              {isUrdu ? 'آپ کا اعتماد' : 'Overall Confidence'}
            </h3>
            <ConfidenceRing
              value={overallConfidencePercent}
              size={110}
              label={isUrdu ? 'مکمل' : 'Ready'}
              sublabel={isUrdu ? 'اطمینان' : 'Calm'}
            />
            <p className="text-xs text-text-muted mt-1">
              {isUrdu
                ? `${completedMissions} میں سے ${totalMissions} مہارتیں مکمل`
                : `${completedMissions} of ${totalMissions} missions comfortable`}
            </p>
            <Link
              to="/progress"
              className="text-xs font-bold text-primary-700 hover:underline flex items-center gap-1 pt-1"
            >
              <span>{isUrdu ? 'تفصیل دیکھیں' : 'View Journey'}</span>
              {isUrdu ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </Link>
          </Card>

          {/* Bento Card 3: All Pathways Library */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface hover:border-primary-600 transition-all shadow-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-text text-lg">
                {isUrdu ? 'تمام مشقوں کا کتب خانہ' : 'Practise Library'}
              </h3>
              <p className="text-xs text-text-muted">
                {isUrdu
                  ? 'ویڈیو کالز، بینکنگ، اور آن لائن فارمز کی مکمل فہرست۔'
                  : 'Browse all rehearsal modules across Connect, Money, and Safety.'}
              </p>
            </div>
            <Link
              to="/paths"
              className="text-sm font-bold text-primary-700 hover:text-primary-800 flex items-center gap-1 pt-2"
            >
              <span>{isUrdu ? 'سب دیکھیں' : 'Explore All'}</span>
              {isUrdu ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </Card>

          {/* Bento Card 4: Family Circle */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface hover:border-primary-600 transition-all shadow-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-text text-lg">
                {isUrdu ? 'اہل خانہ کا دائرہ' : 'Family Circle'}
              </h3>
              <p className="text-xs text-text-muted">
                {isUrdu
                  ? 'بغیر سرور کے محفوظ لنک یا کیو آر کوڈ کے ذریعے پیش رفت شیئر کریں۔'
                  : 'Share practice snapshots with Hamza via private offline QR / link.'}
              </p>
            </div>
            <Link
              to="/circle"
              className="text-sm font-bold text-primary-700 hover:text-primary-800 flex items-center gap-1 pt-2"
            >
              <span>{isUrdu ? 'فیملی کارڈ' : 'Open Family View'}</span>
              {isUrdu ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </Card>

          {/* Bento Card 5: I'm Stuck Assistant */}
          <Card className="p-5 sm:p-6 rounded-3xl border-2 border-rose-300 bg-rose-50/50 dark:bg-rose-950/20 hover:border-rose-400 transition-all shadow-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-text text-lg">
                {isUrdu ? 'میں کہیں اٹک گئی ہوں!' : "I'm Stuck on Real Phone"}
              </h3>
              <p className="text-xs text-text-muted">
                {isUrdu
                  ? 'اصلی ایپ میں مشکل ہو تو 2 کلکس میں مدد کا کارڈ بنائیں۔'
                  : 'Generate a calm empathy card so children guide you without grabbing the phone.'}
              </p>
            </div>
            <Link
              to="/stuck"
              className="text-sm font-bold text-rose-700 hover:text-rose-800 flex items-center gap-1 pt-2"
            >
              <span>{isUrdu ? 'مدد کا کارڈ بنائیں' : 'Get Help Card'}</span>
              {isUrdu ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </Card>

          {/* Bento Card 6: Plain Language Glossary & Bedside Cheat Sheet */}
          <Card className="p-5 sm:p-6 rounded-3xl border border-border bg-surface hover:border-primary-600 transition-all shadow-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Printer className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-text text-lg">
                {isUrdu ? 'پرنٹ کارڈ اور لغت' : 'Cheat Sheet & Glossary'}
              </h3>
              <p className="text-xs text-text-muted">
                {isUrdu
                  ? 'تکیے کے پاس رکھنے کے لیے پرنٹ چِٹ اور تکنیکی الفاظ کے آسان معنی۔'
                  : 'Print a 1-page reminder for your bedside table + jargon analogies.'}
              </p>
            </div>
            <div className="flex items-center gap-4 pt-2 text-sm font-bold">
              <Link to="/cards" className="text-primary-700 hover:underline">
                {isUrdu ? 'پرنٹ کریں' : 'Cheat Sheet'}
              </Link>
              <span className="text-border">•</span>
              <Link to="/glossary" className="text-primary-700 hover:underline">
                {isUrdu ? 'آسان لغت' : 'Glossary'}
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
};

export default Home;
