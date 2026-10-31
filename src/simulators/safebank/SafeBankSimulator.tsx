import React, { useState } from 'react';
import { Step, SimEvent } from '../../types/mission';
import {
  Eye,
  EyeOff,
  Send,
  CreditCard,
  Receipt,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Lock,
} from 'lucide-react';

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

  // PIN login state
  const [pin, setPin] = useState('');
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [amountStr, setAmountStr] = useState('1000');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);

  const handlePinKeypad = (val: string) => {
    if (val === '⌫') {
      setPin(pin.slice(0, -1));
      return;
    }
    if (pin.length < 4) {
      const next = pin + val;
      setPin(next);
      if (next.length === 4) {
        onEvent({
          type: 'type',
          targetId: 'keypad-enter-pin',
          value: next,
        });
      }
    }
  };

  const handleAmountKeypad = (val: string) => {
    if (val === '⌫') {
      setAmountStr(amountStr.slice(0, -1) || '0');
    } else {
      const next = amountStr === '0' ? val : amountStr + val;
      setAmountStr(next);
    }
  };

  const handleOtpInput = (digit: string, index: number) => {
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);

    const fullCode = next.join('');
    if (fullCode.length === 6) {
      onEvent({
        type: 'type',
        targetId: 'otp-submit-btn',
        value: fullCode,
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0B1728] text-white select-none h-full relative font-sans overflow-hidden">
      {/* 1. Phone Status Bar */}
      <div className="bg-[#12284C] text-white px-5 py-1.5 flex items-center justify-between text-xs font-semibold select-none border-b border-[#C9A227]/20">
        <span>9:41</span>
        <div className="flex items-center gap-2">
          <span>SafeBank Secure</span>
          <span>100%</span>
        </div>
      </div>

      {/* 2. Top SafeBank App Header */}
      <div className="bg-[#12284C] px-4 py-3 flex items-center justify-between border-b border-[#C9A227]/30 shadow-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold text-sm shadow-1">
            SB
          </div>
          <div>
            <span className="font-bold text-base tracking-wider text-[#C9A227] block leading-none">
              SafeBank
            </span>
            <span className="text-[10px] text-white/70 font-mono">
              {isUrdu ? 'محفوظ ڈیجیٹل بینک' : 'Digital Practice Bank'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-pill bg-[#C9A227]/10 text-[#C9A227] text-[10px] font-bold border border-[#C9A227]/40 uppercase tracking-wider">
            {isUrdu ? 'مشق موڈ' : 'Practice Mode'}
          </span>
        </div>
      </div>

      {/* SCREEN 1: PIN Login Screen */}
      {currentStep.screen === 'login' && (
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="text-center pt-4 space-y-2">
            <div className="w-16 h-16 rounded-full bg-white/10 text-[#C9A227] mx-auto flex items-center justify-center shadow-2 border border-[#C9A227]/30">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">
              {isUrdu ? 'لاگ ان پن درج کریں' : 'Enter Practice PIN'}
            </h3>
            <p className="text-xs text-[#C9A227] font-semibold">
              {isUrdu ? 'مشق کا پن: 1234' : 'Practice PIN for this session: 1234'}
            </p>

            {/* 4 PIN Dots */}
            <div className="flex justify-center gap-4 pt-4">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 border-[#C9A227] transition-all ${
                    pin.length > idx ? 'bg-[#C9A227] scale-110 shadow-1' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Accessible Numeric Keypad */}
          <div
            data-target="keypad-enter-pin"
            className="grid grid-cols-3 gap-3 max-w-[300px] w-full mx-auto pb-4"
          >
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(
              (key, i) => {
                if (!key) return <div key={i} />;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handlePinKeypad(key)}
                    className="min-h-[60px] min-w-[60px] rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-2xl font-bold flex items-center justify-center transition-all shadow-1 border border-white/10"
                  >
                    {key}
                  </button>
                );
              }
            )}
          </div>
        </div>
      )}

      {/* SCREEN 2: Dashboard */}
      {currentStep.screen === 'dashboard' && (
        <div className="flex-1 p-4 space-y-5 overflow-y-auto">
          {/* Greeting */}
          <div className="flex items-center justify-between text-xs text-white/80 pt-1">
            <span>{isUrdu ? 'خوش آمدید، نسرین خانم' : 'Welcome back, Mrs. Nasreen'}</span>
            <span className="font-mono text-emerald-400">● Active</span>
          </div>

          {/* Account Balance Card with Eye Toggle */}
          <div className="bg-gradient-to-br from-[#1C3B70] to-[#12284C] border-2 border-[#C9A227]/50 rounded-2xl p-5 shadow-2 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/70 tracking-wider uppercase font-semibold">
                {isUrdu ? 'بچت کھاتہ (مشق)' : 'Savings Account (Practice)'}
              </span>

              {/* Eye Toggle */}
              <button
                type="button"
                onClick={() => setBalanceHidden(!balanceHidden)}
                aria-label={balanceHidden ? 'Show balance' : 'Hide balance'}
                className="p-2 rounded-full hover:bg-white/10 text-[#C9A227] transition-colors"
              >
                {balanceHidden ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#C9A227]">
              {balanceHidden ? '••••••••' : 'Rs. 75,000.00'}
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/60 pt-1 border-t border-white/10">
              <span className="font-mono">PK76 SAFE 0099 8811 2233</span>
              <span>Available</span>
            </div>
          </div>

          {/* Quick Action Rows */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white/70 block">
              {isUrdu ? 'فوری اقدامات' : 'Quick Actions'}
            </span>

            <div className="grid grid-cols-4 gap-2 text-center">
              {/* Send Money Target */}
              <button
                type="button"
                data-target="dash-send-btn"
                onClick={() => onEvent({ type: 'tap', targetId: 'dash-send-btn' })}
                className="p-3 rounded-2xl bg-[#C9A227]/20 border-2 border-[#C9A227] flex flex-col items-center gap-1.5 shadow-1 active:scale-95 transition-all"
              >
                <div className="w-11 h-11 rounded-full bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold">
                  <Send className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-white truncate max-w-full">
                  {isUrdu ? 'رقم بھیجیں' : 'Send'}
                </span>
              </button>

              <button
                type="button"
                className="p-3 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center font-bold">
                  <Receipt className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-white/80 truncate max-w-full">
                  {isUrdu ? 'بلز' : 'Bills'}
                </span>
              </button>

              <button
                type="button"
                className="p-3 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center font-bold">
                  <CreditCard className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-white/80 truncate max-w-full">
                  {isUrdu ? 'کارڈز' : 'Cards'}
                </span>
              </button>

              <button
                type="button"
                className="p-3 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center gap-1.5 opacity-80"
              >
                <div className="w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-white/80 truncate max-w-full">
                  {isUrdu ? 'ہسٹری' : 'History'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 3: Beneficiary Selection */}
      {currentStep.screen === 'beneficiary' && (
        <div className="flex-1 p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-bold text-xl text-white">
              {isUrdu ? 'کس کو رقم بھیجنی ہے؟' : 'Who would you like to pay?'}
            </h3>
            <p className="text-xs text-white/70">
              {isUrdu
                ? 'محفوظ نام منتخب کرنے سے غلطی کا امکان نہیں رہتا۔'
                : 'Selecting from saved beneficiaries avoids typing errors.'}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {/* Beneficiary Target: Hamza */}
            <button
              type="button"
              data-target="beneficiary-hamza"
              onClick={() =>
                onEvent({ type: 'tap', targetId: 'beneficiary-hamza' })
              }
              className="w-full min-h-[72px] p-4 rounded-2xl bg-white/10 hover:bg-[#C9A227]/20 border-2 border-[#C9A227]/60 flex items-center justify-between text-start active:scale-98 transition-all shadow-1"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#C9A227] text-[#12284C] flex items-center justify-center font-bold text-lg shadow-1">
                  HK
                </div>
                <div>
                  <span className="font-bold block text-base sm:text-lg text-white">
                    {isUrdu ? 'حمزہ خان (بیٹا)' : 'Hamza Khan (Son)'}
                  </span>
                  <span className="text-xs text-white/70 block">
                    SafeBank Account · 9876-5432-1100
                  </span>
                </div>
              </div>

              {isUrdu ? (
                <ArrowLeft className="w-6 h-6 text-[#C9A227]" />
              ) : (
                <ArrowRight className="w-6 h-6 text-[#C9A227]" />
              )}
            </button>

            {/* Other contact for realism */}
            <div className="w-full min-h-[64px] p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">
                  KA
                </div>
                <div>
                  <span className="font-semibold block text-base text-white">
                    Khadija Ali (Sister)
                  </span>
                  <span className="text-xs text-white/60">Bank Alfalah · 1122-3344</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 4: Enter Amount */}
      {currentStep.screen === 'amount' && (
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="space-y-4 pt-2 text-center">
            <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
              {isUrdu ? 'بھیجنے کی رقم (روپے)' : 'Transfer Amount (PKR)'}
            </span>

            <div className="text-4xl sm:text-5xl font-bold text-[#C9A227] tracking-tight py-2 border-b border-white/20">
              Rs. {amountStr || '0'}
            </div>

            <p className="text-xs text-emerald-400 font-semibold">
              ✓ Daily Limit: Rs. 50,000 · No fee
            </p>
          </div>

          {/* Amount Keypad */}
          <div className="grid grid-cols-3 gap-2.5 max-w-[280px] w-full mx-auto my-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(
              (key, i) => {
                if (!key) return <div key={i} />;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleAmountKeypad(key)}
                    className="min-h-[56px] min-w-[56px] rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-xl font-bold flex items-center justify-center transition-all border border-white/10"
                  >
                    {key}
                  </button>
                );
              }
            )}
          </div>

          {/* Continue Button Target */}
          <button
            type="button"
            data-target="amount-continue-btn"
            onClick={() =>
              onEvent({
                type: 'type',
                targetId: 'amount-continue-btn',
                value: amountStr,
              })
            }
            className="w-full min-h-[64px] py-4 rounded-xl bg-[#C9A227] text-[#12284C] font-bold text-xl hover:opacity-95 shadow-2 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>{isUrdu ? 'آگے بڑھیں' : 'Continue'}</span>
            {isUrdu ? <ArrowLeft className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />}
          </button>
        </div>
      )}

      {/* SCREEN 5: Review & Confirm Screen */}
      {currentStep.screen === 'review' && (
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="space-y-4 pt-2">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
                {isUrdu ? 'تسلی کا مرحلہ' : 'Review Before Sending'}
              </span>
              <h3 className="text-2xl font-bold">
                {isUrdu ? 'رقم اور نام کی تسلی کریں' : 'Verify Details'}
              </h3>
            </div>

            <div className="bg-white/10 border-2 border-white/20 rounded-2xl p-5 space-y-3.5 shadow-2 text-sm sm:text-base">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-white/70">{isUrdu ? 'وصول کنندہ:' : 'To:'}</span>
                <span className="font-bold flex items-center gap-1.5 text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Hamza Khan (Son)
                </span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-white/70">{isUrdu ? 'رقم:' : 'Amount:'}</span>
                <span className="font-bold text-xl text-[#C9A227]">Rs. 1,000</span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-white/70">{isUrdu ? 'بینک:' : 'Bank:'}</span>
                <span className="font-semibold text-white/90">SafeBank Limited</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/70">{isUrdu ? 'ٹرانسفر فیس:' : 'Transfer Fee:'}</span>
                <span className="font-bold text-emerald-400">Rs. 0.00 (Free)</span>
              </div>
            </div>
          </div>

          {/* Confirm Button Target */}
          <button
            type="button"
            data-target="review-confirm-btn"
            onClick={() =>
              onEvent({ type: 'tap', targetId: 'review-confirm-btn' })
            }
            className="w-full min-h-[64px] py-4 rounded-xl bg-success text-white font-bold text-xl hover:opacity-90 shadow-2 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>{isUrdu ? 'تصدیق کریں اور کوڈ مانگیں' : 'Confirm & Request OTP'}</span>
            <CheckCircle2 className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* SCREEN 6: OTP SMS Verification Screen */}
      {currentStep.screen === 'otp' && (
        <div className="flex-1 p-5 flex flex-col justify-between text-center">
          {/* Simulated Fake SMS Banner from Phone */}
          <div className="bg-white/95 text-neutral-900 rounded-2xl p-4 shadow-3 border-2 border-[#C9A227] text-start space-y-1 animate-in slide-in-from-top-3">
            <div className="flex items-center justify-between text-xs text-text-muted">
              <span className="font-bold font-mono">SMS · SafeBank-OTP</span>
              <span>Just now</span>
            </div>
            <p className="text-sm font-semibold">
              {isUrdu
                ? 'آپ کا مشق کا او ٹی پی 552211 ہے۔ یہ کوڈ کسی کو بول کر مت بتائیں۔'
                : 'Your SafeBank verification code is 552211. Never share this code with anyone.'}
            </p>
          </div>

          <div className="space-y-4 my-auto">
            <h3 className="text-2xl font-bold">
              {isUrdu ? 'ایس ایم ایس کوڈ خود درج کریں' : 'Enter 6-Digit Code'}
            </h3>
            <p className="text-xs text-white/70">
              {isUrdu
                ? 'او ٹی پی صرف ایپ کی اسکرین میں لکھا جاتا ہے، کسی کو بول کر نہیں بتایا جاتا۔'
                : 'Type the code from the SMS into these boxes yourself.'}
            </p>

            {/* 6 Digit Input Boxes */}
            <div className="flex justify-center gap-2 sm:gap-3 py-2">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={otpDigits[idx]}
                  onChange={(e) => handleOtpInput(e.target.value, idx)}
                  className="w-11 sm:w-12 h-14 rounded-xl bg-white/10 border-2 border-[#C9A227] text-center font-bold text-2xl text-[#C9A227] focus:outline-none focus:bg-white/20 shadow-1"
                />
              ))}
            </div>
          </div>

          {/* Submit OTP Target */}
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
            className="w-full min-h-[64px] py-4 rounded-xl bg-success text-white font-bold text-xl hover:opacity-90 shadow-2 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>{isUrdu ? 'رقم بھیجیں' : 'Complete Transfer'}</span>
            <CheckCircle2 className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SafeBankSimulator;
