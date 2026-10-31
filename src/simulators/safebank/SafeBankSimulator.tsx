import React, { useState } from 'react';
import { Step, SimEvent } from '../../types/mission';
import { Eye, Send, ArrowRight, ArrowLeft } from 'lucide-react';

export interface SafeBankSimulatorProps {
  currentStep: Step;
  onEvent: (evt: SimEvent) => void;
  lang?: 'en' | 'ur';
}

export const SafeBankSimulator: React.FC<SafeBankSimulatorProps> = ({
  currentStep,
  onEvent,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';
  const [pin, setPin] = useState('');

  const handleKeyClick = (num: string) => {
    const next = pin + num;
    setPin(next);
    if (next.length === 4) {
      onEvent({
        type: 'type',
        targetId: 'keypad-enter-pin',
        value: next,
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0F1E36] text-white select-none h-full relative font-sans">
      {/* SafeBank Header (Navy #12284C + Gold #C9A227) */}
      <div className="bg-[#12284C] border-b border-[#C9A227]/30 p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold text-sm">
            SB
          </div>
          <span className="font-bold text-base tracking-wide text-[#C9A227]">
            SafeBank
          </span>
        </div>
        <span className="text-[11px] px-2 py-0.5 rounded-pill bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/40">
          PRACTICE BANK
        </span>
      </div>

      {/* Screen 1: Login with PIN */}
      {currentStep.screen === 'login' && (
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div className="text-center pt-4 space-y-2">
            <h3 className="text-xl font-bold">
              {isUrdu ? 'لاگ ان پن درج کریں' : 'Enter SafeBank PIN'}
            </h3>
            <p className="text-xs text-[#C9A227]">
              {isUrdu ? 'مشق کا پن: 1234' : 'Practice PIN: 1234'}
            </p>
            <div className="flex justify-center gap-3 pt-3">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 border-[#C9A227] ${
                    pin.length > idx ? 'bg-[#C9A227]' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Number Pad Keypad */}
          <div
            data-target="keypad-enter-pin"
            className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto pb-4"
          >
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(
              (key, i) => {
                if (!key) return <div key={i} />;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      if (key === '⌫') setPin(pin.slice(0, -1));
                      else handleKeyClick(key);
                    }}
                    className="min-h-[56px] min-w-[56px] rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-xl font-bold flex items-center justify-center transition-all shadow-1"
                  >
                    {key}
                  </button>
                );
              }
            )}
          </div>
        </div>
      )}

      {/* Screen 2: Dashboard */}
      {currentStep.screen === 'dashboard' && (
        <div className="flex-1 p-4 space-y-5">
          <div className="bg-gradient-to-br from-[#1A3668] to-[#12284C] border border-[#C9A227]/40 rounded-2xl p-5 shadow-2 space-y-3">
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>Main Practice Account</span>
              <Eye className="w-4 h-4 text-[#C9A227]" />
            </div>
            <div className="text-3xl font-bold tracking-tight text-[#C9A227]">
              Rs. 45,000.00
            </div>
            <div className="text-[11px] text-white/60">PK00 SAFEBANK 1234 5678</div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <button
              type="button"
              data-target="dash-send-btn"
              onClick={() => onEvent({ type: 'tap', targetId: 'dash-send-btn' })}
              className="p-3 rounded-xl bg-white/10 hover:bg-[#C9A227]/20 border border-white/10 flex flex-col items-center gap-1.5 shadow-1 active:scale-95 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold">
                <Send className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold">
                {isUrdu ? 'پیسے بھیجیں' : 'Send Money'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Screen 3: Beneficiary */}
      {currentStep.screen === 'beneficiary' && (
        <div className="flex-1 p-4 space-y-3">
          <h4 className="font-bold text-sm text-white/70">
            {isUrdu ? 'محفوظ افراد کی فہرست' : 'Saved Beneficiaries'}
          </h4>
          <button
            type="button"
            data-target="beneficiary-hamza"
            onClick={() =>
              onEvent({ type: 'tap', targetId: 'beneficiary-hamza' })
            }
            className="w-full min-h-[64px] p-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-between text-start active:scale-98 transition-all shadow-1"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold">
                HK
              </div>
              <div>
                <span className="font-bold block text-base">
                  {isUrdu ? 'حمزہ (بیٹا)' : 'Hamza Khan (Son)'}
                </span>
                <span className="text-xs text-white/60">SafeBank · 9876-5432</span>
              </div>
            </div>
            {isUrdu ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      )}

      {/* Screen 4: Amount Entry */}
      {currentStep.screen === 'amount' && (
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="text-center pt-4 space-y-3">
            <span className="text-xs text-white/70">Enter Amount (PKR)</span>
            <div className="text-4xl font-bold text-[#C9A227]">Rs. 1,000</div>
          </div>

          <button
            type="button"
            data-target="amount-continue-btn"
            onClick={() =>
              onEvent({
                type: 'type',
                targetId: 'amount-continue-btn',
                value: '1000',
              })
            }
            className="w-full min-h-[60px] py-3.5 rounded-xl bg-[#C9A227] text-[#12284C] font-bold text-lg hover:opacity-90 active:scale-98 shadow-2 transition-all"
          >
            {isUrdu ? 'آگے بڑھیں' : 'Continue'}
          </button>
        </div>
      )}

      {/* Screen 5: Review */}
      {currentStep.screen === 'review' && (
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-center text-[#C9A227]">
              {isUrdu ? 'رقم بھیجنے کی تسلی کریں' : 'Review Transfer'}
            </h4>
            <div className="bg-white/10 rounded-xl p-4 space-y-2 border border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-white/70">To:</span>
                <span className="font-bold">Hamza Khan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Amount:</span>
                <span className="font-bold text-[#C9A227]">Rs. 1,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Fee:</span>
                <span className="font-bold text-success">Rs. 0 (Free)</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            data-target="review-confirm-btn"
            onClick={() =>
              onEvent({ type: 'tap', targetId: 'review-confirm-btn' })
            }
            className="w-full min-h-[60px] py-3.5 rounded-xl bg-success text-white font-bold text-lg hover:opacity-90 active:scale-98 shadow-2 transition-all"
          >
            {isUrdu ? 'تصدیق کریں اور او ٹی پی حاصل کریں' : 'Confirm & Request OTP'}
          </button>
        </div>
      )}

      {/* Screen 6: OTP */}
      {currentStep.screen === 'otp' && (
        <div className="flex-1 p-5 flex flex-col justify-between text-center">
          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-lg">
              {isUrdu ? 'او ٹی پی خود درج کریں' : 'Enter SMS Code'}
            </h4>
            <p className="text-xs text-white/70">
              {isUrdu ? 'مشق کا کوڈ: 552211' : 'Practice Code: 552211'}
            </p>
            <div className="flex justify-center gap-2">
              {['5', '5', '2', '2', '1', '1'].map((d, i) => (
                <div
                  key={i}
                  className="w-10 h-12 rounded-lg bg-white/20 border border-[#C9A227] flex items-center justify-center font-bold text-xl text-[#C9A227]"
                >
                  {d}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            data-target="otp-submit-btn"
            onClick={() =>
              onEvent({
                type: 'type',
                targetId: 'otp-submit-btn',
                value: '552211',
              })
            }
            className="w-full min-h-[60px] py-3.5 rounded-xl bg-success text-white font-bold text-lg hover:opacity-90 active:scale-98 shadow-2 transition-all"
          >
            {isUrdu ? 'رقم بھیج دیں' : 'Send Payment'}
          </button>
        </div>
      )}
    </div>
  );
};

export default SafeBankSimulator;
