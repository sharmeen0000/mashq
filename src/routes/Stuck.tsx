import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { QRCodeSVG } from 'qrcode.react';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { encodeShareCard, StuckCardPayload } from '../utils/shareCard';
import {
  LifeBuoy,
  MessageSquare,
  ShieldAlert,
  Smartphone,
  Globe,
  HelpCircle,
  Copy,
  Check,
  Share2,
  ArrowRight,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Stuck: React.FC = () => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const { settings } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedApp, setSelectedApp] = useState<string>('');
  const [selectedIssue, setSelectedIssue] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const learnerName = settings.name?.trim() || (isUrdu ? 'امی / ابو' : 'Mrs. Nasreen');

  const appOptions = [
    {
      id: 'whatsapp',
      name: isUrdu ? 'واٹس ایپ یا میسنجر' : 'WhatsApp or Messenger',
      desc: isUrdu ? 'کال، آڈیو، یا میسج میں مسئلہ' : 'Call, voice note, or chat problem',
      icon: <Smartphone className="w-5 h-5 text-emerald-600" />,
    },
    {
      id: 'bank',
      name: isUrdu ? 'بینک ایپ یا پیسے بھیجنا' : 'Banking App or Payments',
      desc: isUrdu ? 'کوڈ مانگ رہا ہے یا پاس ورڈ کا مسئلہ' : 'Asking for a code or login issue',
      icon: <ShieldAlert className="w-5 h-5 text-indigo-600" />,
    },
    {
      id: 'sms',
      name: isUrdu ? 'ایس ایم ایس یا انجانا فون نمبر' : 'SMS or Unknown Call',
      desc: isUrdu ? 'انعامی پیغام یا دھمکی آمیز کال' : 'Suspicious prize or urgent warning',
      icon: <MessageSquare className="w-5 h-5 text-amber-600" />,
    },
    {
      id: 'website',
      name: isUrdu ? 'سرکاری ویب سائٹ یا فارم' : 'Online Form or Portal',
      desc: isUrdu ? 'شناختی کارڈ یا دستاویز اپلوڈ' : 'ID card, bill or document upload',
      icon: <Globe className="w-5 h-5 text-sky-600" />,
    },
  ];

  const issueOptions = [
    {
      id: 'code-asked',
      label: isUrdu ? 'مجھ سے کوئی خفیہ کوڈ یا او ٹی پی مانگا جا رہا ہے' : 'Screen or person is asking for a secret OTP code',
    },
    {
      id: 'screen-blank',
      label: isUrdu ? 'اسکرین سفید ہو گئی یا بٹن نظر نہیں آ رہا' : 'Screen went blank or button disappeared',
    },
    {
      id: 'error-popup',
      label: isUrdu ? 'سرخ رنگ کی وارننگ یا خرابی کا پیغام آ رہا ہے' : 'A red error or warning message popped up',
    },
    {
      id: 'not-sure',
      label: isUrdu ? 'سمجھ نہیں آ رہی کہ آگے کیا بٹن دباؤں' : 'Not sure what button to press next',
    },
  ];

  const payload: StuckCardPayload = {
    v: 1,
    t: 'stuck',
    name: learnerName,
    app: selectedApp || 'App',
    step: selectedIssue || 'Unknown issue',
    note: customNote,
    date: new Date().toLocaleDateString(),
  };

  const encodedCard = encodeShareCard(payload);
  const shareUrl = `${window.location.origin}/circle?c=${encodedCard}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = isUrdu
      ? `السلام علیکم! میں فون پر ${selectedApp} استعمال کرتے ہوئے اٹک گئی ہوں۔ براہ کرم یہ کارڈ دیکھ کر مجھے بتائیں: ${shareUrl}`
      : `Hi! I got stuck using ${selectedApp}. Can you look at this Mashq card and guide me? ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AppShell lang={isUrdu ? 'ur' : 'en'}>
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-12 w-full">
      {/* Top Banner */}
      <div className="bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-rose-200 text-xs font-semibold uppercase tracking-wide">
            <LifeBuoy className="w-4 h-4" />
            <span>{isUrdu ? 'گھبرائیں نہیں · مشق مددگار' : 'Calm Helper · Mashq'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isUrdu ? 'میں کہیں اٹک گئی ہوں!' : "I'm Stuck!"}
          </h1>

          <p className="text-rose-100 text-sm max-w-md leading-relaxed">
            {isUrdu
              ? 'اگر آپ اصلی فون میں کسی جگہ پریشان ہیں تو 2 آسان سوالات کے جواب دیں۔ ہم آپ کے بچوں کے لیے ایک واضح مدد کا کارڈ بنا دیں گے تاکہ انہیں فون چھیننے کی ضرورت نہ پڑے۔'
              : 'Stuck on your real phone? Answer 2 simple questions. We will create an empathy helper card for your family so they can guide you calmly without snatching the screen.'}
          </p>
        </div>
      </div>

      {/* Step 1: Select App */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-bold text-neutral-900 text-lg">
            {isUrdu ? '1. آپ کس ایپ پر کام کر رہی تھیں؟' : '1. Which app are you using?'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {appOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedApp(opt.name)}
                className={`p-4 rounded-2xl border text-left rtl:text-right transition-all flex items-start gap-3.5 ${
                  selectedApp === opt.name
                    ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20'
                    : 'border-neutral-200 hover:border-neutral-300 bg-white'
                }`}
              >
                <div className="p-2 rounded-xl bg-neutral-100 shrink-0">{opt.icon}</div>
                <div>
                  <h3 className="font-bold text-neutral-900 text-sm">{opt.name}</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">{opt.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="large"
            fullWidth
            disabled={!selectedApp}
            onClick={() => setStep(2)}
            className="flex items-center justify-center gap-2"
          >
            <span>{isUrdu ? 'اگلا مرحلہ' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Button>
        </div>
      )}

      {/* Step 2: What happened */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-bold text-neutral-900 text-lg">
            {isUrdu ? '2. وہاں کیا مسئلہ پیش آیا؟' : '2. What happened on the screen?'}
          </h2>

          <div className="space-y-2.5">
            {issueOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedIssue(opt.label)}
                className={`w-full p-4 rounded-2xl border text-left rtl:text-right transition-all flex items-center justify-between gap-3 ${
                  selectedIssue === opt.label
                    ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20 font-bold text-neutral-900'
                    : 'border-neutral-200 hover:border-neutral-300 bg-white text-neutral-700'
                }`}
              >
                <span className="text-sm">{opt.label}</span>
                <HelpCircle className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>
            ))}
          </div>

          <div className="pt-2">
            <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
              {isUrdu
                ? 'اپنے الفاظ میں کوئی خاص بات لکھنا چاہیں تو لکھیں (اختیاری):'
                : 'Anything else you noticed? (optional):'}
            </label>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder={
                isUrdu
                  ? 'جیسے: فون پر گھنٹی بجی تھی...'
                  : 'e.g. Someone told me to read the SMS...'
              }
              className="w-full px-4 py-2.5 border border-neutral-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="secondary" size="normal" onClick={() => setStep(1)}>
              {isUrdu ? 'پیچھے' : 'Back'}
            </Button>
            <Button
              variant="primary"
              size="large"
              fullWidth
              disabled={!selectedIssue}
              onClick={() => setStep(3)}
            >
              {isUrdu ? 'مدد کا کارڈ بنائیں' : 'Create My Stuck Card'}
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Card Created & Share Options */}
      {step === 3 && (
        <div className="space-y-4">
          <Card className="border-2 border-rose-300 bg-rose-50/40 p-5 rounded-2xl space-y-4 text-center">
            <div className="inline-flex p-3 rounded-2xl bg-rose-100 text-rose-700 mx-auto">
              <LifeBuoy className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-bold text-neutral-900 text-xl">
                {isUrdu ? 'مدد کا کارڈ تیار ہے!' : 'Your Helper Card is Ready'}
              </h3>
              <p className="text-xs text-neutral-600 mt-1 max-w-sm mx-auto">
                {isUrdu
                  ? 'یہ کارڈ آپ کے اہل خانہ کو بالکل وہی سمجھائے گا جو آپ نے دیکھا ہے، بغیر پریشانی کے۔'
                  : 'This gives your helper exact context so they can guide you with patience.'}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-rose-100 text-left rtl:text-right text-xs space-y-2">
              <div className="flex justify-between border-b pb-1.5">
                <span className="text-neutral-500">{isUrdu ? 'ایپ:' : 'App:'}</span>
                <span className="font-bold text-neutral-900">{selectedApp}</span>
              </div>
              <div className="flex justify-between border-b pb-1.5">
                <span className="text-neutral-500">{isUrdu ? 'مسئلہ:' : 'Issue:'}</span>
                <span className="font-bold text-neutral-900">{selectedIssue}</span>
              </div>
              {customNote && (
                <div className="flex justify-between pt-0.5">
                  <span className="text-neutral-500">{isUrdu ? 'وضاحت:' : 'Note:'}</span>
                  <span className="italic text-neutral-800">"{customNote}"</span>
                </div>
              )}
            </div>

            {/* QR code */}
            <div className="inline-block p-4 bg-white rounded-2xl border border-neutral-200 shadow-sm">
              <QRCodeSVG value={shareUrl} size={150} level="M" />
              <p className="text-[10px] text-neutral-400 mt-2 font-mono">
                {isUrdu ? 'دوسرے فون کے کیمرے سے اسکین کریں' : 'Scan with helper phone'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                variant="primary"
                size="normal"
                fullWidth
                onClick={handleShareWhatsApp}
                className="flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>{isUrdu ? 'واٹس ایپ پر بھیجیں' : 'Share on WhatsApp'}</span>
              </Button>
              <Button
                variant="secondary"
                size="normal"
                fullWidth
                onClick={handleCopyLink}
                className="flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copied
                    ? isUrdu
                      ? 'لنک کاپی ہو گیا!'
                      : 'Link Copied!'
                    : isUrdu
                      ? 'لنک کاپی کریں'
                      : 'Copy Link'}
                </span>
              </Button>
            </div>
          </Card>

          <div className="text-center">
            <button
              onClick={() => {
                setStep(1);
                setSelectedApp('');
                setSelectedIssue('');
                setCustomNote('');
              }}
              className="text-xs text-neutral-500 hover:text-neutral-800 underline"
            >
              {isUrdu ? 'نیا مدد کارڈ بنائیں' : 'Create another card'}
            </button>
          </div>
        </div>
      )}
    </div>
  </AppShell>
  );
};

export default Stuck;
