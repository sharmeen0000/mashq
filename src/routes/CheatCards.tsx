import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import { missions } from '../data/missions';
import { Printer } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const CheatCards: React.FC = () => {
  const { i18n } = useTranslation();
  const isUrdu = i18n.language === 'ur';
  const missionList = Object.values(missions);
  const [selectedMissionId, setSelectedMissionId] = useState<string>(missionList[0].id);

  const activeMission = missions[selectedMissionId] || missionList[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <AppShell lang={isUrdu ? 'ur' : 'en'}>
      <div className="max-w-[var(--content-desktop-max)] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12 w-full">
        {/* Screen-Only Header */}
        <div className="print:hidden space-y-4">
          <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-semibold uppercase tracking-wide">
                <Printer className="w-4 h-4" />
                <span>{isUrdu ? 'پرنٹ کے قابل کارڈ · مشق' : 'Bedside Cheat Card · Mashq'}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {isUrdu ? 'میز پر رکھنے کے لیے پرنٹ کارڈ' : 'Printable Bedside Cheat Sheet'}
              </h1>

              <p className="text-emerald-100 text-sm max-w-md leading-relaxed">
                {isUrdu
                  ? 'بچوں کے لیے تحفہ: اسے کاغذ پر پرنٹ کر کے اپنے والدین کے فون کے قریب یا سائیڈ ٹیبل پر رکھ دیں تاکہ ضرورت پڑنے پر وہ اطمینان سے دیکھ سکیں۔'
                : 'Print this one-page high-contrast summary and place it by their bedside table or phone stand for real-life peace of mind.'}
              </p>
            </div>
          </div>

          {/* Mission Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {missionList.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMissionId(m.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border ${
                  selectedMissionId === m.id
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50'
                }`}
              >
                {isUrdu ? m.title.ur : m.title.en}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <Button
              variant="primary"
              size="normal"
              onClick={handlePrint}
              className="flex items-center gap-2"
            >
              <Printer className="w-5 h-5" />
              <span>{isUrdu ? 'پرنٹ کریں (Print)' : 'Print This Card'}</span>
            </Button>
          </div>
        </div>

        {/* Printable Card Container */}
        <div className="bg-white border-4 border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-xl print:shadow-none print:border-2 print:p-6 print:m-0 print:rounded-none">
          {/* Header */}
          <div className="border-b-2 border-neutral-900 pb-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 font-bold">
                  MASHQ · مشق
                </span>
              </div>
              <h2 className="text-2xl font-black text-neutral-900 mt-1">
                {isUrdu ? activeMission.title.ur : activeMission.title.en}
              </h2>
            </div>
            <div className="w-12 h-12 rounded-2xl border-2 border-neutral-900 flex items-center justify-center font-bold text-lg">
              ✓
            </div>
          </div>

          {/* Golden Rules */}
          <div className="py-6 space-y-4">
            <h3 className="font-bold text-neutral-900 text-base uppercase tracking-wider">
              {isUrdu ? 'تین اہم ترین اصول:' : '3 Rules to Remember:'}
            </h3>

            <div className="space-y-3">
              {activeMission.recap.map((recapItem, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-neutral-50 border-2 border-neutral-200 flex items-start gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-neutral-900 text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-base font-bold text-neutral-900 leading-relaxed">
                    {isUrdu ? recapItem.ur : recapItem.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer note for helper */}
          <div className="border-t-2 border-dashed border-neutral-300 pt-4 mt-2 text-xs text-neutral-600 flex items-center justify-between">
            <span>
              {isUrdu
                ? 'مشورہ: فون ہمیشہ اپنے ہاتھ میں رکھیں اور تسلی سے نشانات تلاش کریں۔'
                : 'Tip: Always keep the phone in your hands. Never rush.'}
            </span>
            <span className="font-mono font-bold text-neutral-400">mashq.app</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default CheatCards;
