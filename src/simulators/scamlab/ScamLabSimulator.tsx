import React from 'react';
import { Step, SimEvent } from '../../types/mission';
import { AlertTriangle } from 'lucide-react';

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

  return (
    <div className="flex-1 flex flex-col bg-[#F1F5F9] text-[#0F172A] select-none h-full relative font-sans">
      {/* Scam Lab System Bar */}
      <div className="bg-[#1E293B] text-white p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-accent-500" />
          <span className="font-bold text-sm tracking-wide">
            SCAM DETECTION LAB
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-pill bg-white/10 text-white/80 font-mono">
          INTERACTIVE
        </span>
      </div>

      {/* Screen 1: Fake Lottery SMS */}
      {currentStep.screen === 'sms-lottery' && (
        <div className="flex-1 p-5 flex flex-col justify-center space-y-4">
          <div className="bg-white border-2 border-border rounded-2xl p-5 shadow-2 space-y-3">
            <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
              <span className="font-mono">Sender: +92 300 0000000</span>
              <span>10:45 AM</span>
            </div>
            <p className="text-sm leading-relaxed">
              Congratulations! You won Rs. 25,00,000 from the Super Lucky Draw!
            </p>
            <div
              data-target="flag-fee-request"
              onClick={() =>
                onEvent({ type: 'flag', targetId: 'flag-fee-request' })
              }
              className="p-3 rounded-lg border-2 border-dashed border-danger/60 bg-rose-50 text-danger text-sm font-bold cursor-pointer hover:bg-rose-100 transition-colors"
            >
              🚩 {isUrdu ? 'پروسیسنگ فیس کے لیے 5000 روپے بھیجیں' : 'Send Rs. 5,000 processing fee to claim.'}
            </div>
          </div>
          <p className="text-xs text-center text-text-muted">
            {isUrdu ? 'مشکوک حصے پر ٹیپ کر کے اسے سرخ نشان لگائیں۔' : 'Tap the suspicious red-flag section above.'}
          </p>
        </div>
      )}

      {/* Screen 2: SIM Block Threat */}
      {currentStep.screen === 'sms-cnic' && (
        <div className="flex-1 p-5 flex flex-col justify-center space-y-4">
          <div className="bg-white border-2 border-border rounded-2xl p-5 shadow-2 space-y-3">
            <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
              <span className="font-mono">Sender: PTA-URGENT</span>
              <span>11:15 AM</span>
            </div>
            <div
              data-target="flag-urgency-threat"
              onClick={() =>
                onEvent({ type: 'flag', targetId: 'flag-urgency-threat' })
              }
              className="p-3 rounded-lg border-2 border-dashed border-danger/60 bg-rose-50 text-danger text-sm font-bold cursor-pointer hover:bg-rose-100 transition-colors"
            >
              🚩 {isUrdu ? 'آپ کی سم 2 گھنٹے میں بلاک ہو جائے گی! فوری تصدیق کریں۔' : 'Your SIM will be DEACTIVATED in 2 hours! Verify now.'}
            </div>
            <p className="text-xs text-text-muted">
              {isUrdu ? 'شناختی کارڈ نمبر بھیجیں: bit.ly/pta-verify' : 'Send CNIC number to: bit.ly/pta-verify'}
            </p>
          </div>
        </div>
      )}

      {/* Screen 3: Fake WhatsApp Family Emergency */}
      {currentStep.screen === 'chat-fake-relative' && (
        <div className="flex-1 p-5 flex flex-col justify-center space-y-4">
          <div className="bg-white border-2 border-border rounded-2xl p-5 shadow-2 space-y-3">
            <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
              <span className="font-mono">Unknown Number</span>
              <span>Online</span>
            </div>
            <p className="text-sm">
              {isUrdu ? 'امی جان! میرا فون گم ہو گیا ہے۔ میں مصیبت میں ہوں۔' : 'Ammi! I lost my phone and I am in trouble.'}
            </p>
            <div
              data-target="flag-urgent-money"
              onClick={() =>
                onEvent({ type: 'flag', targetId: 'flag-urgent-money' })
              }
              className="p-3 rounded-lg border-2 border-dashed border-danger/60 bg-rose-50 text-danger text-sm font-bold cursor-pointer hover:bg-rose-100 transition-colors"
            >
              🚩 {isUrdu ? 'اس اجنبی نمبر پر فوری 20 ہزار بھیجیں' : 'Send 20,000 immediately to this stranger account.'}
            </div>
          </div>
        </div>
      )}

      {/* Screen 4: Genuine Parcel Notice */}
      {currentStep.screen === 'sms-parcel' && (
        <div className="flex-1 p-5 flex flex-col justify-center space-y-4">
          <div className="bg-white border-2 border-border rounded-2xl p-5 shadow-2 space-y-3">
            <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2">
              <span className="font-mono">TCS Express</span>
              <span>1:20 PM</span>
            </div>
            <p className="text-sm">
              Your parcel tracking #998822 will arrive tomorrow between 2 PM and 5 PM.
            </p>
            <p className="text-xs text-success font-semibold">
              ✓ No links. No fees. Informational only.
            </p>
          </div>

          <button
            type="button"
            data-target="flag-genuine-btn"
            onClick={() =>
              onEvent({ type: 'tap', targetId: 'flag-genuine-btn' })
            }
            className="w-full min-h-[56px] py-3.5 rounded-xl bg-success text-white font-bold text-sm hover:opacity-90 active:scale-98 shadow-1 transition-all"
          >
            {isUrdu ? 'یہ اصلی اطلاع ہے — اس میں کوئی خطرہ نہیں' : 'Genuine Notice — No Link or Money Asked'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ScamLabSimulator;
