import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Video, CreditCard, ShieldAlert, ArrowRight, ArrowLeft, Clock, Search, Sparkles, Users, FileText } from 'lucide-react';
import { VideoCallHero, ShieldSafety, PhoneMockup, FamilyCircleHero, LightbulbIdea } from '../components/illustrations';

export const Paths: React.FC = () => {
  const { settings, progress } = useStore();
  const isUrdu = settings.lang === 'ur';

  const [activeFilter, setActiveFilter] = useState<'all' | 'connect' | 'money' | 'safety' | 'social' | 'forms'>('all');
  const [search, setSearch] = useState('');

  const allMissions = [
    {
      id: 'chatly-join-call',
      path: 'connect',
      title: isUrdu ? 'فیملی ویڈیو کال میں شامل ہوں' : 'Join a family video call',
      benefit: isUrdu
        ? 'کیمرہ اور مائیک کی تسلی اور کال میں بات چیت۔'
        : 'Check camera, mic permissions, and unmute with confidence.',
      min: 4,
      simulator: 'Chatly',
      pathTitle: isUrdu ? 'رابطہ (Chatly)' : 'Connect (Chatly)',
      icon: <Video className="w-6 h-6 text-primary-700" />,
      illustration: <VideoCallHero size={60} />,
    },
    {
      id: 'bank-send-money',
      path: 'money',
      title: isUrdu ? 'پیسے محفوظ طریقے سے بھیجیں' : 'Send money safely',
      benefit: isUrdu
        ? 'رقم بھیجنے کی تسلی اور جعلی او ٹی پی کال سے بچاؤ۔'
        : 'Verify payee carefully and recognize fake bank officer OTP calls.',
      min: 5,
      simulator: 'SafeBank',
      pathTitle: isUrdu ? 'پیسے (SafeBank)' : 'Money (SafeBank)',
      icon: <CreditCard className="w-6 h-6 text-primary-700" />,
      illustration: <PhoneMockup size={60} />,
    },
    {
      id: 'scam-spot',
      path: 'safety',
      title: isUrdu ? 'فون اور میسج کے فراڈ کو پہچانیں' : 'Spot the scam & fraud',
      benefit: isUrdu
        ? 'ایس ایم ایس، واٹس ایپ اور کالز میں 4 سرخ نشانات تلاش کریں۔'
        : 'Tap to flag urgent messages, strange links, and lottery traps.',
      min: 5,
      simulator: 'Scam Lab',
      pathTitle: isUrdu ? 'حفاظت (Scam Lab)' : 'Safety (Scam Lab)',
      icon: <ShieldAlert className="w-6 h-6 text-primary-700" />,
      illustration: <ShieldSafety size={60} />,
    },
    {
      id: 'mehfil-privacy-check',
      path: 'social',
      title: isUrdu ? 'پوسٹ دیکھنے والے: صرف خاندان منتخب کریں' : 'Set post audience to family only',
      benefit: isUrdu
        ? 'گھریلو تصاویر کو محفوظ رکھنا اور پرائیویسی سیٹنگ کی مشق۔'
        : 'Practise keeping family photos private so only trusted relatives can view.',
      min: 3,
      simulator: 'Mehfil',
      pathTitle: isUrdu ? 'سوشل (Mehfil)' : 'Social (Mehfil)',
      icon: <Users className="w-6 h-6 text-primary-700" />,
      illustration: <FamilyCircleHero size={60} />,
    },
    {
      id: 'mehfil-fake-giveaway',
      path: 'social',
      title: isUrdu ? 'جعلی وائرل انعامی پوسٹ پہچانیں اور چھپائیں' : 'Spot and report fake viral giveaways',
      benefit: isUrdu
        ? 'سوشل میڈیا پر آنے والے انعامی لالچ اور وائرل فراڈ سے بچاؤ۔'
        : 'Rehearse identifying viral lottery posts and hiding them safely.',
      min: 3,
      simulator: 'Mehfil',
      pathTitle: isUrdu ? 'سوشل (Mehfil)' : 'Social (Mehfil)',
      icon: <Users className="w-6 h-6 text-primary-700" />,
      illustration: <ShieldSafety size={60} />,
    },
    {
      id: 'egov-bill-check',
      path: 'forms',
      title: isUrdu ? 'سرکاری پورٹل پر بجلی کا بل چیک کریں' : 'Check official utility bill status',
      benefit: isUrdu
        ? 'سرکاری پورٹل سے اپنا اصل بل چیک کرنے اور رسید محفوظ کرنے کی مشق۔'
        : 'Rehearse verifying your genuine government utility bill and saving the receipt.',
      min: 4,
      simulator: 'eGov Portal',
      pathTitle: isUrdu ? 'پورٹل (eGov)' : 'Portal (eGov)',
      icon: <FileText className="w-6 h-6 text-primary-700" />,
      illustration: <LightbulbIdea size={60} />,
    },
  ];

  const filteredMissions = allMissions.filter((m) => {
    const matchesFilter = activeFilter === 'all' || m.path === activeFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      m.title.toLowerCase().includes(q) ||
      m.benefit.toLowerCase().includes(q) ||
      m.simulator.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const filterChips = [
    { id: 'all', label: isUrdu ? 'تمام مشقیں' : 'All Practices' },
    { id: 'connect', label: isUrdu ? 'رابطہ (Chatly)' : 'Connect (Chatly)' },
    { id: 'money', label: isUrdu ? 'پیسے (SafeBank)' : 'Money (SafeBank)' },
    { id: 'safety', label: isUrdu ? 'حفاظت (Scam Lab)' : 'Safety (Scam Lab)' },
    { id: 'social', label: isUrdu ? 'سوشل (Mehfil)' : 'Social (Mehfil)' },
    { id: 'forms', label: isUrdu ? 'پورٹل (eGov)' : 'Portal (eGov)' },
  ];

  return (
    <AppShell lang={settings.lang}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 w-full">
        {/* Header */}
        <header className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'کھلا کتب خانہ' : 'Open Rehearsal Library'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-text tracking-tight font-nastaliq">
            {isUrdu ? 'مشقوں کی فہرست' : 'Practice Missions'}
          </h1>
          <p className="text-text-muted text-sm sm:text-base max-w-xl">
            {isUrdu
              ? 'کوئی بھی مشق لاک نہیں ہے۔ اپنی مرضی اور ضرورت کے مطابق جو چاہیں منتخب کریں۔'
              : 'All practices are open and never locked. Choose whatever everyday skill you want to rehearse.'}
          </p>
        </header>

        {/* Search & Filter Bar */}
        <div className="space-y-3 pt-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isUrdu
                  ? 'مشق تلاش کریں (جیسے ویڈیو کال، پیسے، او ٹی پی)...'
                  : 'Search missions (e.g. video call, send money, scam)...'
              }
              className="w-full pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 rounded-2xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary-600"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 select-none">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id as typeof activeFilter)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all border ${
                  activeFilter === chip.id
                    ? 'bg-primary-700 text-white border-primary-700 shadow-1'
                    : 'bg-surface text-text-muted border-border hover:bg-surface-alt'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Missions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
          {filteredMissions.length === 0 ? (
            <div className="col-span-full py-12 text-center text-text-muted text-sm">
              {isUrdu ? 'کوئی مشق نہیں ملی۔' : 'No missions found matching your search.'}
            </div>
          ) : (
            filteredMissions.map((m) => {
              const p = progress[m.id];
              const status = p?.status || 'new';
              const isComfortable = status === 'comfortable' || (p?.confidenceAfter ?? 0) >= 4;

              return (
                <Link
                  key={m.id}
                  to={`/mission/${m.id}`}
                  className="block group active:scale-[0.99] transition-transform"
                >
                  <Card
                    className="p-5 sm:p-6 border border-border group-hover:border-primary-600 transition-all rounded-3xl bg-surface shadow-1 flex flex-col justify-between h-full space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-primary-100/70 text-primary-700 shrink-0">
                            {m.icon}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block">
                              {m.pathTitle}
                            </span>
                            <h2 className="text-lg font-bold text-text group-hover:text-primary-700 transition-colors">
                              {m.title}
                            </h2>
                          </div>
                        </div>

                        <Badge
                          variant={
                            isComfortable ? 'success' : status === 'practising' ? 'practice' : 'neutral'
                          }
                        >
                          {isComfortable
                            ? isUrdu
                              ? 'مکمل اعتماد'
                              : 'Comfortable'
                            : status === 'practising'
                              ? isUrdu
                                ? 'مشق جاری'
                                : 'Practising'
                              : isUrdu
                                ? 'نئی مشق'
                                : 'New'}
                        </Badge>
                      </div>

                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {m.benefit}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between text-xs font-semibold">
                      <span className="flex items-center gap-1.5 text-text-muted">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{m.min} {isUrdu ? 'منٹ' : 'mins'}</span>
                      </span>

                      <span className="text-primary-700 font-bold flex items-center gap-1 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                        <span>{isUrdu ? 'مشق شروع کریں' : 'Start'}</span>
                        {isUrdu ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default Paths;
