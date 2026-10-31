import React from 'react';
import Card from '../ui/Card';
import { Sparkles, MessageCircle, Clock } from 'lucide-react';

export interface TogetherSuggestionProps {
  missionId: string;
  learnerName?: string;
  lang?: 'en' | 'ur';
}

export const TogetherSuggestion: React.FC<TogetherSuggestionProps> = ({
  missionId,
  learnerName = 'Mum',
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';

  const suggestions: Record<
    string,
    { title: string; advice: string; prompt: string }
  > = {
    'chatly-join-call': {
      title: isUrdu
        ? `${learnerName} کے ساتھ ویڈیو کال کریں`
        : `Have a short video call with ${learnerName}`,
      advice: isUrdu
        ? 'انہیں کال کا لنک بھیجیں اور خود نہ سکھائیں۔ ان کے ان میوٹ کرنے کا صبر سے انتظار کریں۔'
        : `Send her a real call link. Resist taking the phone — let her find the mic and camera icon herself.`,
      prompt: isUrdu
        ? 'پوچھیں: "دادی، آپ کو کیمرہ آن کرنے کا نشان کہاں ملا تھا؟"'
        : `Say: "${learnerName}, can you show me where the camera flip button is?"`,
    },
    'bank-send-money': {
      title: isUrdu
        ? `${learnerName} کے ساتھ رقم منتقلی دیکھیں`
        : `Review a real payment together with ${learnerName}`,
      advice: isUrdu
        ? 'ان سے کہیں کہ وہ آپ کو سمجھائیں کہ او ٹی پی کیا ہوتا ہے اور اصلی بینک اسے فون پر کیوں نہیں مانگتا۔'
        : `Ask her to explain what an OTP code is and why no real bank officer ever asks for it over the phone.`,
      prompt: isUrdu
        ? 'پوچھیں: "امی، اگر کوئی کال کر کے کوڈ مانگے تو آپ کیا جواب دیں گی؟"'
        : `Say: "${learnerName}, who is the only person who should ever see your SMS code?"`,
    },
    'scam-spot': {
      title: isUrdu
        ? `مشکوک پیغامات پر بات چیت کریں`
        : `Discuss recent phone messages with ${learnerName}`,
      advice: isUrdu
        ? 'انہیں اپنے فون پر آئے ہوئے اصلی انعامی یا جلدی والے میسجز دکھائیں اور ان سے 4 نشانات تلاش کروائیں۔'
        : `Show her 2 or 3 promotional SMS messages on your phone and ask her to point out if any sound too urgent.`,
      prompt: isUrdu
        ? 'پوچھیں: "اگر کوئی کہے کہ سم 2 گھنٹے میں بند ہو جائے گی، تو سب سے محفوظ عمل کیا ہے؟"'
        : `Say: "${learnerName}, what do you do when a message says 'act in 10 minutes'?"`,
    },
  };

  const current = suggestions[missionId] || suggestions['chatly-join-call'];

  return (
    <Card variant="practice" className="p-5 space-y-3.5 border-2 border-accent-500">
      <div className="flex items-center gap-2.5 text-accent-500 font-bold text-sm">
        <Sparkles className="w-5 h-5 flex-shrink-0" />
        <span className="uppercase tracking-wider">
          {isUrdu ? 'ساتھ مل کر مشق کرنے کا مشورہ' : 'Practise Together Suggestion'}
        </span>
      </div>

      <h4 className="text-xl font-bold text-practice-fg">{current.title}</h4>

      <p className="text-sm sm:text-base text-practice-fg/90 leading-relaxed font-medium">
        {current.advice}
      </p>

      <div className="p-3.5 rounded-xl bg-surface/80 border border-accent-500/40 text-text space-y-1">
        <span className="text-xs font-bold text-primary-700 flex items-center gap-1.5">
          <MessageCircle className="w-4 h-4" />
          {isUrdu ? 'بات شروع کرنے کے لیے جملہ:' : 'Conversation starter:'}
        </span>
        <p className="text-sm font-semibold italic">{current.prompt}</p>
      </div>

      <div className="flex items-center gap-2 text-xs text-practice-fg/80 pt-1">
        <Clock className="w-4 h-4" />
        <span>{isUrdu ? 'صرف 10 منٹ کافی ہیں' : 'Takes just 10 minutes · Builds permanent confidence'}</span>
      </div>
    </Card>
  );
};

export default TogetherSuggestion;
