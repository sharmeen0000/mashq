import React, { useState } from 'react';
import { Step, SimEvent } from '../../types/mission';
import {
  AlertTriangle,
  Flag,
  Users,
  CheckCircle2,
  Trash2,
  Clock,
  ExternalLink,
} from 'lucide-react';

export interface ScamLabSimulatorProps {
  currentStep: Step;
  onEvent: (evt: SimEvent) => void;
  lang?: 'en' | 'ur';
}

export const ScamLabSimulator: React.FC<ScamLabSimulatorProps> = ({
  currentStep,
  onEvent,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';

  const [flagged, setFlagged] = useState(false);
  const [familyAdviceShown, setFamilyAdviceShown] = useState(false);

  const handleFlagClick = (targetId: string) => {
    setFlagged(true);
    onEvent({ type: 'flag', targetId });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0F172A] text-[#F8FAFC] select-none h-full relative font-sans overflow-hidden">
      {/* 1. Phone Top Bar */}
      <div className="bg-[#1E293B] text-white px-5 py-1.5 flex items-center justify-between text-xs font-semibold select-none border-b border-white/10">
        <span>9:41</span>
        <div className="flex items-center gap-2">
          <span className="text-accent-500 font-bold font-mono">SCAM LAB</span>
          <span>100%</span>
        </div>
      </div>

      {/* 2. Top Header Bar */}
      <div className="bg-[#1E293B] px-4 py-3 flex items-center justify-between border-b border-white/10 shadow-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center font-bold text-sm shadow-1">
            <AlertTriangle className="w-5 h-5 text-danger" />
          </div>
          <div>
            <span className="font-bold text-base text-white block leading-tight">
              {isUrdu ? 'اسکیم سراغ رسانی لیب' : 'Scam Detective Lab'}
            </span>
            <span className="text-[10px] text-white/60">
              {isUrdu ? 'سرخ نشانات پہچانیں' : 'Interactive Red Flag Practice'}
            </span>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-pill bg-danger/20 text-rose-300 border border-danger/40 text-[10px] font-bold uppercase tracking-wider">
          {isUrdu ? 'خطرہ شناسی' : 'Safety Check'}
        </span>
      </div>

      {/* The 4 Red Flag Badges Guide Bar */}
      <div className="bg-[#0B1120] px-4 py-2 border-b border-white/10 flex items-center justify-around text-[10px] sm:text-xs text-white/70 overflow-x-auto gap-2">
        <span className="flex items-center gap-1 text-amber-400 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5" />
          {isUrdu ? '1. جلد بازی' : '1. Urgency'}
        </span>
        <span className="flex items-center gap-1 text-emerald-400 whitespace-nowrap">
          ★ {isUrdu ? '2. مفت انعام' : '2. Too Good'}
        </span>
        <span className="flex items-center gap-1 text-rose-400 whitespace-nowrap">
          <AlertTriangle className="w-3.5 h-3.5" />
          {isUrdu ? '3. کوڈ مانگنا' : '3. Asks Secret'}
        </span>
        <span className="flex items-center gap-1 text-sky-400 whitespace-nowrap">
          <ExternalLink className="w-3.5 h-3.5" />
          {isUrdu ? '4. نامعلوم لنک' : '4. Weird Link'}
        </span>
      </div>

      {/* SCREEN 1: Fake Lottery SMS */}
      {currentStep.screen === 'sms-lottery' && (
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4 pt-2">
            <div className="bg-white text-neutral-900 border-2 border-white/20 rounded-2xl p-5 shadow-3 space-y-3">
              <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
                <span className="font-mono font-bold">SMS · Lucky-Prize</span>
                <span>10:45 AM</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">
                  {isUrdu
                    ? 'مبارک ہو! آپ کا بے نظیر و احساس لکی ڈرا میں 25 لاکھ روپے کا نقد انعام نکلا ہے!'
                    : 'Congratulations! Your mobile number won Rs. 25,00,000 cash in the National Lucky Draw!'}
                </p>

                {/* Target Red Flag: Fee Request */}
                <div
                  data-target="flag-fee-request"
                  onClick={() => handleFlagClick('flag-fee-request')}
                  role="button"
                  tabIndex={0}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    flagged
                      ? 'bg-rose-100 border-danger text-danger shadow-2 font-bold scale-[1.02]'
                      : 'bg-rose-50 border-danger/40 border-dashed text-danger hover:bg-rose-100 active:scale-98'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold flex items-center gap-2">
                      <Flag className="w-5 h-5 flex-shrink-0" />
                      {isUrdu
                        ? 'انعام حاصل کرنے کے لیے فورا 5000 روپے پروسیسنگ فیس بھیجیں۔'
                        : 'Send Rs. 5,000 processing fee to claim prize.'}
                    </span>
                    {flagged && (
                      <span className="px-2 py-0.5 rounded-pill bg-danger text-white text-[10px] uppercase font-bold">
                        {isUrdu ? 'سرخ نشان' : 'Red Flag'}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-text-muted">
                  Call manager: 0300-0000000
                </p>
              </div>
            </div>

            {/* Praise for Asking Family */}
            <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-4 space-y-3">
              <span className="text-xs font-bold text-white/70 block">
                {isUrdu ? 'ایسے میسج کے ساتھ کیا کرنا چاہیے؟' : 'What is the safest move?'}
              </span>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFamilyAdviceShown(true)}
                  className="min-h-[52px] p-3 rounded-xl bg-primary-700 hover:bg-primary-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-1"
                >
                  <Users className="w-4 h-4" />
                  <span>{isUrdu ? 'گھر والوں کو دکھائیں' : 'Ask Family (Best)'}</span>
                </button>

                <button
                  type="button"
                  className="min-h-[52px] p-3 rounded-xl bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 opacity-80"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{isUrdu ? 'ڈیلیٹ کر دیں' : 'Delete'}</span>
                </button>
              </div>

              {familyAdviceShown && (
                <div className="p-3 rounded-lg bg-emerald-900/60 border border-emerald-500 text-emerald-200 text-xs font-semibold animate-in fade-in">
                  ✓ {isUrdu
                    ? 'شاباش! شک پڑنے پر گھر والوں کو میسج دکھانا ہمیشہ بہترین حکمت عملی ہے۔'
                    : 'Spot on! Showing suspicious messages to your children or family always protects you.'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 2: SIM Deactivation Urgency Threat */}
      {currentStep.screen === 'sms-cnic' && (
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4 pt-2">
            <div className="bg-white text-neutral-900 border-2 border-white/20 rounded-2xl p-5 shadow-3 space-y-3">
              <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
                <span className="font-mono font-bold">SMS · PTA-ALERT</span>
                <span>11:15 AM</span>
              </div>

              <div className="space-y-2">
                {/* Target Red Flag: Urgency Threat */}
                <div
                  data-target="flag-urgency-threat"
                  onClick={() => handleFlagClick('flag-urgency-threat')}
                  role="button"
                  tabIndex={0}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    flagged
                      ? 'bg-rose-100 border-danger text-danger shadow-2 font-bold scale-[1.02]'
                      : 'bg-rose-50 border-danger/40 border-dashed text-danger hover:bg-rose-100 active:scale-98'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold flex items-center gap-2">
                      <Clock className="w-5 h-5 flex-shrink-0" />
                      {isUrdu
                        ? 'آپ کی سم 2 گھنٹے میں بند کر دی جائے گی! فوری طور پر ویریفائی کریں۔'
                        : 'Your SIM will be DEACTIVATED in 2 hours! Verify immediately.'}
                    </span>
                    {flagged && (
                      <span className="px-2 py-0.5 rounded-pill bg-danger text-white text-[10px] uppercase font-bold">
                        {isUrdu ? 'خطرہ' : 'Urgency'}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm font-medium">
                  Click here to register CNIC: bit.ly/sim-verify-pta
                </p>
              </div>
            </div>

            <p className="text-xs text-center text-white/60">
              {isUrdu
                ? 'دھوکے باز ہمیشہ جلد بازی کا دباؤ ڈالتے ہیں تاکہ آپ سوچے سمجھے بغیر کلک کر دیں۔'
                : 'Scammers use fake deadlines to create panic. Genuine telecom notices never cut off service in 2 hours.'}
            </p>
          </div>
        </div>
      )}

      {/* SCREEN 3: WhatsApp Fake Family Emergency */}
      {currentStep.screen === 'chat-fake-relative' && (
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4 pt-2">
            <div className="bg-[#1E293B] border-2 border-white/20 rounded-2xl p-5 shadow-3 space-y-3">
              <div className="flex items-center justify-between text-xs text-white/70 border-b border-white/10 pb-2">
                <span className="font-mono font-bold">+92 345 9991122 (Unknown)</span>
                <span>Online</span>
              </div>

              <div className="space-y-2 text-sm leading-relaxed">
                <p>
                  {isUrdu
                    ? 'امی جان! میرا پرانا فون گر کر ٹوٹ گیا ہے۔ میں اسپتال میں ہوں اور ایمرجنسی ہے۔'
                    : 'Ammi! My phone broke and I am at the emergency room with a friend.'}
                </p>

                {/* Target Red Flag: Urgent Money Request to Stranger Account */}
                <div
                  data-target="flag-urgent-money"
                  onClick={() => handleFlagClick('flag-urgent-money')}
                  role="button"
                  tabIndex={0}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    flagged
                      ? 'bg-rose-100 border-danger text-danger shadow-2 font-bold scale-[1.02]'
                      : 'bg-rose-50 border-danger/40 border-dashed text-danger hover:bg-rose-100 active:scale-98'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold flex items-center gap-2">
                      <Flag className="w-5 h-5 flex-shrink-0" />
                      {isUrdu
                        ? 'فوری طور پر اس ایزی پیسہ اکاؤنٹ پر 20,000 روپے بھیجیں!'
                        : 'Send 20,000 immediately to EasyPaisa #0312-7776655!'}
                    </span>
                    {flagged && (
                      <span className="px-2 py-0.5 rounded-pill bg-danger text-white text-[10px] uppercase font-bold">
                        {isUrdu ? 'فراڈ' : 'Fake Family'}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-white/60">
                  {isUrdu
                    ? 'نصیحت: پیسے بھیجنے سے پہلے ہمیشہ بچے کے پرانے نمبر پر خود کال کر کے تسلی کریں۔'
                    : 'Safety Rule: Always call your child back on their regular number before sending money.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 4: Genuine Parcel Notice */}
      {currentStep.screen === 'sms-parcel' && (
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4 pt-2">
            <div className="bg-white text-neutral-900 border-2 border-emerald-500 rounded-2xl p-5 shadow-3 space-y-3">
              <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
                <span className="font-mono font-bold text-emerald-700">TCS Express Courier</span>
                <span>1:20 PM</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">
                  {isUrdu
                    ? 'محترم صارف! آپ کا پارسل ٹریکنگ نمبر 998822 کل دوپہر 2 سے 5 بجے کے دوران پہنچایا جائے گا۔'
                    : 'Dear Customer, your delivery parcel #998822 is scheduled to arrive tomorrow between 2 PM and 5 PM.'}
                </p>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-800 text-xs font-semibold space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{isUrdu ? 'کوئی خطرہ نہیں' : 'Safe Information Only'}</span>
                  </div>
                  <p>
                    {isUrdu
                      ? 'نہ کوئی مشکوک لنک ہے، نہ پیسے مانگے گئے ہیں، نہ او ٹی پی کوڈ پوچھا گیا ہے۔'
                      : 'No suspicious links, no fees requested, and no passwords or codes asked.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Target Button: Genuine Notice */}
            <button
              type="button"
              data-target="flag-genuine-btn"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'flag-genuine-btn' })
              }
              className="w-full min-h-[64px] p-4 rounded-xl bg-success text-white font-bold text-base sm:text-lg hover:opacity-90 active:scale-98 shadow-2 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-6 h-6" />
              <span>
                {isUrdu
                  ? 'یہ اصلی اطلاع ہے — اس میں کوئی خطرہ نہیں'
                  : 'Genuine Notice — No Link or Money Asked'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScamLabSimulator;
