import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Calendar, Check, Download, Heart } from 'lucide-react';
import { generateIcsFile } from '../../utils/ics';
import { useTranslation } from 'react-i18next';

export interface FirstRealTryProps {
  missionId: string;
  missionTitle: string;
  learnerName?: string;
}

export const FirstRealTry: React.FC<FirstRealTryProps> = ({
  missionTitle,
  learnerName = 'Mum',
}) => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const [downloaded, setDownloaded] = useState(false);

  // Default to upcoming Sunday 4:00 PM
  const getNextSunday = () => {
    const d = new Date();
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
    d.setHours(16, 0, 0, 0);
    return d;
  };

  const [date, setDate] = useState(() => {
    const d = getNextSunday();
    return d.toISOString().split('T')[0];
  });

  const handleDownload = () => {
    const targetDate = new Date(`${date}T16:00:00`);
    const title = isUrdu
      ? `${learnerName} کے ساتھ اصل مشق: ${missionTitle}`
      : `Real-life practice with ${learnerName}: ${missionTitle}`;

    const description = isUrdu
      ? `${learnerName} نے مشق ایپ پر یہ مرحلہ مکمل کر لیا ہے! اب وقت ہے کہ وہ اصل میں 5 منٹ کے لیے یہ کام کریں۔\n\nمددگار کے لیے اہم مشورہ: فون ان کے ہاتھ میں رہنے دیں، خود نہ چھینیں۔ انہیں خود ٹیپ کرنے دیں۔`
      : `${learnerName} just rehearsed this task on Mashq and is ready to try the real thing for 5-10 minutes!\n\nGolden rule for helper: Let them hold the phone. Resist the urge to grab it or tap for them. Let their confidence grow!`;

    generateIcsFile({
      title,
      description,
      startDate: isNaN(targetDate.getTime()) ? getNextSunday() : targetDate,
      durationMinutes: 20,
    });
    setDownloaded(true);
  };

  return (
    <Card className="border-2 border-primary-200 bg-primary-50/40 p-5 rounded-2xl space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-neutral-900 text-lg">
            {isUrdu ? 'کیا اب اصل میں آزمانے کے لیے تیار ہیں؟' : 'Ready for your First Real Try?'}
          </h3>
          <p className="text-sm text-neutral-600 mt-0.5">
            {isUrdu
              ? 'اپنے اہل خانہ کے ساتھ 15 منٹ کا وقت طے کریں تاکہ آپ بغیر کسی خوف کے حقیقی زندگی میں بھی یہ کام کر سکیں۔'
              : 'Schedule 15 calm minutes with a family member so you can try the real app with zero pressure.'}
          </p>
        </div>
      </div>

      <div className="bg-white/80 border border-primary-100 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-neutral-700 font-medium">
            {isUrdu ? 'تاریخ کا انتخاب کریں:' : 'Pick a comfortable date:'}
          </span>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-1.5 border border-neutral-300 rounded-lg text-sm bg-white font-medium text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-600 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
          <Heart className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            {isUrdu
              ? 'یاد دہانی کا کیلنڈر نوٹ خود بخود بن جائے گا جو گوگل یا ایپل کیلنڈر میں کھل جائے گا۔'
              : 'Adds a calm reminder with guidance for your family helper to your phone calendar.'}
          </span>
        </div>
      </div>

      <Button
        variant="primary"
        size="large"
        fullWidth
        onClick={handleDownload}
        className="flex items-center justify-center gap-2"
      >
        {downloaded ? <Check className="w-5 h-5 text-emerald-400" /> : <Download className="w-5 h-5" />}
        <span>
          {downloaded
            ? isUrdu
              ? 'کیلنڈر فائل ڈاؤنلوڈ ہو گئی!'
              : 'Calendar Invite Downloaded!'
            : isUrdu
              ? 'کیلنڈر دعوت نامہ ڈاؤنلوڈ کریں (.ics)'
              : 'Download Calendar Invite (.ics)'}
        </span>
      </Button>
    </Card>
  );
};

export default FirstRealTry;
