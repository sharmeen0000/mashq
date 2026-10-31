import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Video, CreditCard, ShieldAlert, ArrowRight, ArrowLeft, Clock } from 'lucide-react';

export const Paths: React.FC = () => {
  const { t } = useTranslation();
  const { settings, progress } = useStore();
  const isUrdu = settings.lang === 'ur';

  const paths = [
    {
      id: 'connect',
      title: isUrdu ? 'رابطہ — چیٹ اور ویڈیو کالز (Chatly)' : 'Connect — Chat & Calls (Chatly)',
      missions: [
        {
          id: 'chatly-join-call',
          title: isUrdu ? 'فیملی ویڈیو کال میں شامل ہوں' : 'Join a family video call',
          benefit: isUrdu ? 'کیمرہ اور مائیک کی تسلی اور کال میں بات چیت۔' : 'Check camera, mic permissions, and unmute with confidence.',
          min: 4,
          icon: <Video className="w-6 h-6 text-primary-700" />,
        },
      ],
    },
    {
      id: 'money',
      title: isUrdu ? 'پیسے — موبائل بینکنگ (SafeBank)' : 'Money — Mobile Banking (SafeBank)',
      missions: [
        {
          id: 'bank-send-money',
          title: isUrdu ? 'پیسے محفوظ طریقے سے بھیجیں' : 'Send money safely',
          benefit: isUrdu ? 'رقم بھیجنے کی تسلی اور جعلی او ٹی پی کال سے بچاؤ۔' : 'Verify payee carefully and recognize fake bank officer OTP calls.',
          min: 5,
          icon: <CreditCard className="w-6 h-6 text-primary-700" />,
        },
      ],
    },
    {
      id: 'safety',
      title: isUrdu ? 'حفاظت — دھوکے سے بچاؤ (Scam Lab)' : 'Safety — Fraud Detection (Scam Lab)',
      missions: [
        {
          id: 'scam-spot',
          title: isUrdu ? 'فون اور میسج کے فراڈ کو پہچانیں' : 'Spot the scam & fraud',
          benefit: isUrdu ? 'ایس ایم ایس، واٹس ایپ اور کالز میں 4 سرخ نشانات تلاش کریں۔' : 'Tap to flag urgent messages, strange links, and lottery traps.',
          min: 5,
          icon: <ShieldAlert className="w-6 h-6 text-primary-700" />,
        },
      ],
    },
  ];

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-primary-700">{t('common.paths')}</h1>
          <p className="text-text-muted">
            {isUrdu
              ? 'تمام مشقیں کسی بھی وقت دستیاب ہیں — کوئی بھی مشق لاک نہیں ہے۔'
              : 'All practices are gently ordered and never locked. Choose what you want to master.'}
          </p>
        </header>

        <div className="space-y-6">
          {paths.map((p) => (
            <div key={p.id} className="space-y-3">
              <h2 className="text-xl font-bold text-text">{p.title}</h2>
              <div className="space-y-3">
                {p.missions.map((m) => {
                  const status = progress[m.id]?.status || 'new';
                  return (
                    <Link
                      key={m.id}
                      to={`/mission/${m.id}`}
                      className="block active:scale-[0.99] transition-transform"
                    >
                      <Card
                        variant="default"
                        interactive
                        className="p-5 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-md bg-primary-100 flex-shrink-0">
                            {m.icon}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-lg text-text">{m.title}</h3>
                              {status === 'comfortable' && (
                                <Badge variant="success">
                                  {isUrdu ? 'مکمل' : 'Mastered'}
                                </Badge>
                              )}
                              {status === 'practising' && (
                                <Badge variant="practice">
                                  {isUrdu ? 'مشق جاری ہے' : 'In Progress'}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-text-muted">{m.benefit}</p>
                            <div className="flex items-center gap-2 text-xs font-semibold text-text-muted pt-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{t('home.estMinutes', { min: m.min })}</span>
                            </div>
                          </div>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-surface-alt flex items-center justify-center text-text flex-shrink-0">
                          {isUrdu ? (
                            <ArrowLeft className="w-5 h-5" />
                          ) : (
                            <ArrowRight className="w-5 h-5" />
                          )}
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export default Paths;
