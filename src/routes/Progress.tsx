import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { missions } from '../data/missions';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ShareCardGenerator from '../components/family/ShareCardGenerator';
import FirstRealTry from '../components/family/FirstRealTry';
import ComfortBadges from '../components/progress/ComfortBadges';
import {
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Share2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Progress: React.FC = () => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const { progress, settings } = useStore();
  const [activeTab, setActiveTab] = useState<'journey' | 'share' | 'realTry'>('journey');

  const missionList = Object.values(missions);
  const practicedMissions = missionList.filter((m) => progress[m.id]);
  const completedMissions = missionList.filter(
    (m) => progress[m.id]?.status === 'comfortable' || (progress[m.id]?.confidenceAfter ?? 0) >= 4
  );

  // Confidence gain calculation
  const totalConfidenceGain = Object.values(progress).reduce((acc, p) => {
    if (p.confidenceBefore && p.confidenceAfter) {
      return acc + Math.max(0, p.confidenceAfter - p.confidenceBefore);
    }
    return acc;
  }, 0);

  const learnerName = settings.name?.trim() || (isUrdu ? 'امی / ابو' : 'Mrs. Nasreen');

  return (
    <AppShell lang={isUrdu ? 'ur' : 'en'}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12 w-full">
      {/* Top Banner / Celebration */}
      <div className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold tracking-wide uppercase">
            <Award className="w-4 h-4" />
            <span>{isUrdu ? 'آپ کا سفرِ خود اعتمادی' : 'Your Confidence Studio'}</span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isUrdu ? `${learnerName}، آپ کی پیش رفت` : `${learnerName}'s Progress`}
            </h1>
            <p className="text-primary-100 text-sm sm:text-base mt-1 max-w-lg">
              {isUrdu
                ? 'کوئی جلدی نہیں، کوئی نمبر کٹنے کا ڈر نہیں۔ ہر مشق آپ کو حقیقی ٹیکنالوجی کے قریب لاتی ہے۔'
                : 'Zero pressure, no timers, no scores. Every practice session builds muscle memory and real independence.'}
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
              <div className="text-2xl font-black text-amber-300">
                {practicedMissions.length}
              </div>
              <div className="text-xs text-primary-200 mt-0.5">
                {isUrdu ? 'مشقیں شروع کیں' : 'Practised'}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
              <div className="text-2xl font-black text-emerald-300">
                {completedMissions.length}
              </div>
              <div className="text-xs text-primary-200 mt-0.5">
                {isUrdu ? 'مکمل اعتماد' : 'Comfortable'}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
              <div className="text-2xl font-black text-sky-300">
                +{totalConfidenceGain}
              </div>
              <div className="text-xs text-primary-200 mt-0.5">
                {isUrdu ? 'اعتماد کا اضافہ' : 'Confidence pts'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-neutral-100 p-1.5 rounded-2xl gap-1">
        <button
          onClick={() => setActiveTab('journey')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
            activeTab === 'journey'
              ? 'bg-white text-primary-900 shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>{isUrdu ? 'سفر کی تفصیل' : 'My Journey'}</span>
        </button>

        <button
          onClick={() => setActiveTab('share')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
            activeTab === 'share'
              ? 'bg-white text-primary-900 shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>{isUrdu ? 'اہل خانہ کو بھیجیں' : 'Family Card'}</span>
        </button>

        <button
          onClick={() => setActiveTab('realTry')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
            activeTab === 'realTry'
              ? 'bg-white text-primary-900 shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>{isUrdu ? 'اصل کوشش' : 'First Real Try'}</span>
        </button>
      </div>

      {/* Tab 1: Journey */}
      {activeTab === 'journey' && (
        <div className="space-y-6">
          {/* Comfort Badges & Milestones */}
          <ComfortBadges />

          <div className="flex items-center justify-between pt-2">
            <h2 className="font-bold text-neutral-900 dark:text-neutral-100 text-lg">
              {isUrdu ? 'تمام مشقوں کا ریکارڈ' : 'Practiced Tasks & Confidence'}
            </h2>
            <Link
              to="/paths"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              {isUrdu ? 'مزید مشقیں دیکھیں' : 'Explore more'}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="space-y-3">
            {missionList.map((mission) => {
              const p = progress[mission.id];
              const isComfortable = p?.status === 'comfortable' || (p?.confidenceAfter ?? 0) >= 4;

              return (
                <Card
                  key={mission.id}
                  className="p-4 sm:p-5 border border-neutral-200 hover:border-primary-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-neutral-900 text-base">
                          {isUrdu ? mission.title.ur : mission.title.en}
                        </h3>
                      </div>
                      <p className="text-xs text-neutral-600 line-clamp-1">
                        {isUrdu ? mission.benefit.ur : mission.benefit.en}
                      </p>
                    </div>

                    <Badge
                      variant={
                        isComfortable ? 'success' : p ? 'warning' : 'neutral'
                      }
                    >
                      {isComfortable
                        ? isUrdu
                          ? 'مکمل اعتماد'
                          : 'Comfortable'
                        : p
                          ? isUrdu
                            ? 'مشق جاری ہے'
                            : 'Practising'
                          : isUrdu
                            ? 'ابھی نہیں کی'
                            : 'Not started'}
                    </Badge>
                  </div>

                  {p && (
                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-4 text-neutral-600">
                        <div>
                          <span className="text-neutral-500">
                            {isUrdu ? 'پہلے کا اعتماد:' : 'Before:'}
                          </span>{' '}
                          <span className="font-bold text-neutral-800">
                            {p.confidenceBefore ? `${p.confidenceBefore}/5` : '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-neutral-500">
                            {isUrdu ? 'بعد کا اعتماد:' : 'After:'}
                          </span>{' '}
                          <span className="font-bold text-emerald-700">
                            {p.confidenceAfter ? `${p.confidenceAfter}/5` : '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-neutral-500">
                            {isUrdu ? 'دفعات:' : 'Times:'}
                          </span>{' '}
                          <span className="font-bold text-neutral-800">
                            {p.attempts || 1}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/mission/${mission.id}`}
                        className="font-bold text-primary-600 hover:text-primary-800 flex items-center gap-1"
                      >
                        {isUrdu ? 'دوبارہ مشق' : 'Replay'}
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </Link>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Certificate / Pride banner */}
          {completedMissions.length > 0 && (
            <Card className="bg-amber-50/60 border border-amber-200 p-5 rounded-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 text-base">
                    {isUrdu ? 'اعتماد کا سرٹیفکیٹ تیار ہے' : 'Confidence Certificate Unlocked!'}
                  </h4>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    {isUrdu
                      ? 'آپ نے ڈیجیٹل خوف پر قابو پا لیا ہے۔ اسے اپنے بچوں اور پوتوں کو فخر سے دکھائیں!'
                      : 'You conquered digital hesitation. Share your milestone with your family!'}
                  </p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="normal"
                onClick={() => setActiveTab('share')}
              >
                {isUrdu ? 'دیکھیں' : 'View'}
              </Button>
            </Card>
          )}
        </div>
      )}

      {/* Tab 2: Share with Family */}
      {activeTab === 'share' && (
        <div className="space-y-4">
          <ShareCardGenerator />
        </div>
      )}

      {/* Tab 3: First Real Try */}
      {activeTab === 'realTry' && (
        <div className="space-y-4">
          <FirstRealTry
            missionId="chatly-join-call"
            missionTitle={
              isUrdu ? 'ویڈیو کال جوائن کرنا اور بات کرنا' : 'Join a video call on Chatly'
            }
            learnerName={learnerName}
          />

          <Card className="bg-neutral-50 border border-neutral-200 p-5 rounded-2xl space-y-3">
            <h4 className="font-bold text-neutral-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary-600" />
              {isUrdu ? 'حقیقی کوشش کے 3 سنہری اصول' : '3 Rules for your First Real Try'}
            </h4>
            <ul className="text-xs text-neutral-700 space-y-2 list-disc list-inside">
              <li>
                <strong>{isUrdu ? 'فون آپ کے ہاتھ میں رہے:' : 'Keep the phone in your hands:'}</strong>{' '}
                {isUrdu
                  ? 'اپنے بچے یا پوتے کو فون ہاتھ نہ لگانے دیں، وہ صرف رہنمائی کریں۔'
                  : 'Family helpers should advise with their voice, never snatch the screen.'}
              </li>
              <li>
                <strong>{isUrdu ? 'کوئی جلدی نہیں ہے:' : 'Take your time:'}</strong>{' '}
                {isUrdu
                  ? 'آرام سے نشانات کو پہچانیں جیسے آپ نے مشق میں کیا۔'
                  : 'Look for the familiar icons you learned in Mashq rehearsal.'}
              </li>
              <li>
                <strong>{isUrdu ? 'اگر اٹک جائیں تو:' : 'If you get stuck:'}</strong>{' '}
                {isUrdu
                  ? 'مشق ایپ کے "میں اٹک گئی" کارڈ کے ذریعے بتا دیں۔'
                  : 'Use the "I\'m Stuck" card to show them exactly what you see.'}
              </li>
            </ul>
          </Card>
        </div>
      )}
    </div>
  </AppShell>
  );
};

export default Progress;
