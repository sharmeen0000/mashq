import React from 'react';
import { useStore } from '../../store/useStore';
import { Award, Video, ShieldCheck, ShieldAlert, Users, Sparkles, CheckCircle2 } from 'lucide-react';

export const ComfortBadges: React.FC = () => {
  const { settings, badges = [] } = useStore();
  const isUrdu = settings.lang === 'ur';

  const BADGE_DEFINITIONS = [
    {
      id: 'first_practice',
      title: { en: 'First Step', ur: 'پہلا قدم' },
      desc: { en: 'Completed your first safe practice session', ur: 'پہلی محفوظ مشق کامیابی سے مکمل کی' },
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800',
    },
    {
      id: 'video_champion',
      title: { en: 'Family Connector', ur: 'خاندانی رابطہ' },
      desc: { en: 'Joined family video call and unmuted mic', ur: 'ویڈیو کال میں شامل ہوئے اور مائیک کھولا' },
      icon: <Video className="w-6 h-6 text-primary-600" />,
      bg: 'bg-primary-50 dark:bg-primary-950/40 border-primary-300 dark:border-primary-800',
    },
    {
      id: 'safe_banker',
      title: { en: 'Safe Banker', ur: 'محفوظ بینکر' },
      desc: { en: 'Rehearsed money transfer and ignored fake OTP calls', ur: 'رقم بھیجی اور جعلی او ٹی پی کال سے بچے' },
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800',
    },
    {
      id: 'scam_shield',
      title: { en: 'Fraud Shield', ur: 'فراڈ شیلڈ' },
      desc: { en: 'Spotted red flags in urgent SMS & lottery traps', ur: 'ایس ایم ایس اور انعامی دھوکے کو پہچانا' },
      icon: <ShieldAlert className="w-6 h-6 text-rose-600" />,
      bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800',
    },
    {
      id: 'privacy_pro',
      title: { en: 'Privacy Pro', ur: 'محفوظ محفل' },
      desc: { en: 'Set social post audience strictly to family', ur: 'پوسٹ دیکھنے والے صرف خاندان منتخب کیے' },
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800',
    },
    {
      id: 'streak_master',
      title: { en: 'Consistent Learner', ur: 'مسلسل مشق' },
      desc: { en: 'Completed 3 or more practice missions', ur: '3 یا اس سے زیادہ مشقیں مکمل کیں' },
      icon: <Award className="w-6 h-6 text-amber-600" />,
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-text text-lg">
          {isUrdu ? 'حاصل شدہ اعزازات (Comfort Badges)' : 'Comfort Milestones & Badges'}
        </h2>
        <span className="text-xs font-semibold text-text-muted">
          {badges.length} / {BADGE_DEFINITIONS.length} {isUrdu ? 'حاصل ہوئے' : 'Unlocked'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {BADGE_DEFINITIONS.map((b) => {
          const isUnlocked = badges.includes(b.id);

          return (
            <div
              key={b.id}
              className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-2.5 ${
                isUnlocked
                  ? `${b.bg} shadow-1`
                  : 'bg-surface border-border opacity-60 grayscale'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-xl bg-surface shadow-sm">
                  {b.icon}
                </div>
                {isUnlocked && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                )}
              </div>

              <div>
                <h4 className="font-bold text-sm text-text">
                  {isUrdu ? b.title.ur : b.title.en}
                </h4>
                <p className="text-[11px] text-text-muted leading-tight mt-0.5">
                  {isUrdu ? b.desc.ur : b.desc.en}
                </p>
              </div>

              <div className="pt-1 text-[10px] font-bold uppercase tracking-wider">
                {isUnlocked ? (
                  <span className="text-emerald-700 dark:text-emerald-300">
                    {isUrdu ? '✓ حاصل ہوا' : '✓ Unlocked'}
                  </span>
                ) : (
                  <span className="text-text-muted">
                    {isUrdu ? 'مشق سے حاصل کریں' : 'Practise to Unlock'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComfortBadges;
