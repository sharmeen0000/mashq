import React from 'react';
import Card from '../ui/Card';
import { ShieldCheck, Heart } from 'lucide-react';
import { WorryType } from '../../types/store';

export interface WorryCardProps {
  worry: WorryType;
  customText?: string;
  lang?: 'en' | 'ur';
}

export const WorryCard: React.FC<WorryCardProps> = ({
  worry,
  customText,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';

  const defaultMessages: Record<WorryType, { en: string; ur: string }> = {
    breaking: {
      en: 'The worst that can happen? Nothing — this is safe practice. You can start over at any moment.',
      ur: 'سب سے برا کیا ہو سکتا ہے؟ کچھ بھی نہیں — یہ مشق کا محفوظ کمرہ ہے۔ آپ کسی بھی وقت دوبارہ شروع کر سکتے ہیں۔',
    },
    money: {
      en: 'Your money is 100% safe. This simulator uses fake numbers and never touches real bank accounts.',
      ur: 'آپ کے پیسے بالکل محفوظ ہیں۔ اس مشق میں فرضی رقم استعمال ہوتی ہے، اصلی بینک سے کوئی تعلق نہیں۔',
    },
    tricked: {
      en: 'You are in control. In this sandbox, you will learn to spot suspicious tricks without any risk.',
      ur: 'اختیار آپ کے ہاتھ میں ہے۔ یہاں آپ بغیر کسی خطرے کے چالاک میسجز کو پہچاننا سیکھیں گے۔',
    },
    foolish: {
      en: 'There are no silly questions or wrong taps here. Everything is designed for you to learn at your pace.',
      ur: 'یہاں کوئی شرمندگی یا جلدی نہیں۔ آپ جتنی بار چاہیں اطمینان سے مشق کر سکتے ہیں۔',
    },
  };

  const message = customText || (isUrdu ? defaultMessages[worry]?.ur : defaultMessages[worry]?.en);

  return (
    <Card variant="practice" className="p-5 flex items-start gap-4 border-2 border-accent-500">
      <div className="p-3 rounded-full bg-accent-500/20 text-accent-500 flex-shrink-0 mt-0.5">
        <ShieldCheck className="w-6 h-6" />
      </div>
      <div className="space-y-1 text-start">
        <span className="text-xs uppercase tracking-wider font-bold text-accent-500 flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 fill-current" />
          {isUrdu ? 'پرسکون رہیں — مشق کا حفاظتی وعدہ' : 'Peace of mind · Practice guarantee'}
        </span>
        <p className="text-base text-practice-fg font-medium leading-relaxed">
          {message}
        </p>
      </div>
    </Card>
  );
};

export default WorryCard;

