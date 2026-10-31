import React, { useState } from 'react';
import { Step, SimEvent } from '../../types/mission';
import { FileText, CheckCircle2, Search, Download, ShieldCheck } from 'lucide-react';
import haptics from '../../utils/haptics';

export interface EGovSimulatorProps {
  currentStep: Step;
  onEvent: (event: SimEvent) => void;
  lang?: 'en' | 'ur';
}

export const EGovSimulator: React.FC<EGovSimulatorProps> = ({
  currentStep,
  onEvent,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';

  const [activeTab, setActiveTab] = useState<'services' | 'form' | 'receipt'>('services');
  const [consumerNum, setConsumerNum] = useState('');
  const [receiptDownloaded, setReceiptDownloaded] = useState(false);

  const handleSelectService = () => {
    haptics.tap();
    setActiveTab('form');
    onEvent({
      type: 'tap',
      targetId: 'egov-select-bills',
    });
  };

  const handleSubmitQuery = () => {
    haptics.tap();
    setActiveTab('receipt');
    onEvent({
      type: 'tap',
      targetId: 'egov-submit-query',
      value: consumerNum,
    });
  };

  const handleSaveReceipt = () => {
    haptics.success();
    setReceiptDownloaded(true);
    onEvent({
      type: 'tap',
      targetId: 'egov-save-receipt',
    });
  };

  return (
    <div className="w-full h-full bg-[#F5F8F7] dark:bg-[#101A18] flex flex-col font-sans select-none relative overflow-y-auto">
      {/* Simulator Watermark */}
      <div className="bg-emerald-600/15 text-emerald-950 dark:text-emerald-200 text-[10px] sm:text-xs font-bold py-1 text-center border-b border-emerald-600/20 sticky top-0 z-30 backdrop-blur">
        {isUrdu ? 'محفوظ مشق کا ماحول — حکومتی سہولت پورٹل' : 'PRACTICE MODE — Fictional Citizen Portal'}
      </div>

      {/* Official Green Header */}
      <header className="bg-emerald-800 text-white px-4 py-3 flex items-center justify-between sticky top-6 z-20 shadow-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5 text-emerald-200" />
          </div>
          <div>
            <span className="font-bold text-sm sm:text-base block leading-none font-urdu">
              {isUrdu ? 'حکومتی سہولت پورٹل' : 'eGov Citizen Portal'}
            </span>
            <span className="text-[10px] text-emerald-200 uppercase tracking-wider block mt-0.5">
              {isUrdu ? 'عوامی خدمات کی ریہرسل' : 'Official Services Sandbox'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="p-4 space-y-4 pb-20">
        {activeTab === 'services' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <h3 className="font-bold text-sm text-text">
              {isUrdu ? 'دستیاب سرکاری خدمات' : 'Available Citizen Services'}
            </h3>

            {/* Utility Bill Check Service Card */}
            <button
              type="button"
              data-target="egov-select-bills"
              onClick={handleSelectService}
              className={`w-full p-4 rounded-xl bg-surface border-2 text-start transition-all flex items-center justify-between shadow-1 ${
                currentStep.target === 'egov-select-bills'
                  ? 'border-accent-500 ring-2 ring-accent-400 bg-accent-50/50'
                  : 'border-border hover:border-emerald-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-sm text-text block">
                    {isUrdu ? 'بجلی اور گیس کے بل کی تصدیق' : 'Utility Bill Status & Verification'}
                  </span>
                  <span className="text-xs text-text-muted block mt-0.5">
                    {isUrdu ? 'حالیہ رقم اور آخری تاریخ دیکھیں' : 'Check genuine payable amount & due date'}
                  </span>
                </div>
              </div>
              <span className="text-emerald-700 font-bold text-lg">➔</span>
            </button>
          </div>
        )}

        {activeTab === 'form' && (
          <div className="space-y-4 bg-surface rounded-xl border border-border p-4 shadow-1 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span className="font-bold text-sm text-text">
                {isUrdu ? 'بل کی معلومات درج کریں' : 'Enter Consumer Details'}
              </span>
              <span className="text-xs text-emerald-700 font-semibold">
                {isUrdu ? 'محفوظ پورٹل' : 'Encrypted Form'}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">
                  {isUrdu ? 'کنزیومر یا اکاؤنٹ نمبر' : 'Consumer / Account Number'}
                </label>
                <input
                  type="text"
                  data-target="egov-consumer-input"
                  value={consumerNum}
                  onChange={(e) => {
                    setConsumerNum(e.target.value);
                    onEvent({ type: 'type', targetId: 'egov-consumer-input', value: e.target.value });
                  }}
                  placeholder="04-12345678-9"
                  className={`w-full min-h-[48px] px-3.5 rounded-lg border-2 bg-surface text-text font-mono text-sm focus:outline-none ${
                    currentStep.target === 'egov-consumer-input'
                      ? 'border-accent-500 ring-2 ring-accent-400'
                      : 'border-border'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">
                  {isUrdu ? 'قومی شناختی کارڈ نمبر (بغیر ڈیش)' : 'CNIC Number (Masked in practice)'}
                </label>
                <input
                  type="text"
                  disabled
                  value="42101-*******-1"
                  className="w-full min-h-[48px] px-3.5 rounded-lg border border-border bg-surface-alt text-text-muted font-mono text-sm"
                />
              </div>

              <button
                type="button"
                data-target="egov-submit-query"
                onClick={handleSubmitQuery}
                className={`w-full min-h-[50px] rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  currentStep.target === 'egov-submit-query'
                    ? 'bg-accent-500 text-accent-950 ring-2 ring-accent-400 shadow-2'
                    : 'bg-emerald-700 text-white hover:bg-emerald-800'
                }`}
              >
                <Search className="w-4 h-4" />
                <span>{isUrdu ? 'بل تلاش کریں اور تصدیق کریں' : 'Verify Official Bill'}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'receipt' && (
          <div className="space-y-4 bg-surface rounded-xl border border-border p-4 shadow-2 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>{isUrdu ? 'سرکاری ریکارڈ میں بل موجود ہے' : 'Official Bill Record Found'}</span>
            </div>

            {/* Bill Statement Box */}
            <div className="p-3.5 rounded-lg bg-surface-alt border border-border space-y-2 text-xs">
              <div className="flex justify-between text-text-muted">
                <span>{isUrdu ? 'صارف کا نام' : 'Consumer Name'}</span>
                <span className="font-bold text-text">{isUrdu ? 'نسرین بیگم' : 'Nasreen Begum'}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>{isUrdu ? 'آخری تاریخ' : 'Due Date'}</span>
                <span className="font-bold text-text">15 Nov 2026</span>
              </div>
              <div className="flex justify-between text-text-muted border-t border-border pt-1.5 text-sm font-bold">
                <span>{isUrdu ? 'کل واجب الادا رقم' : 'Total Amount Due'}</span>
                <span className="text-emerald-700">Rs. 3,450</span>
              </div>
            </div>

            <button
              type="button"
              data-target="egov-save-receipt"
              onClick={handleSaveReceipt}
              className={`w-full min-h-[50px] rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                receiptDownloaded
                  ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-500'
                  : currentStep.target === 'egov-save-receipt'
                  ? 'bg-accent-500 text-accent-950 ring-2 ring-accent-400 shadow-2'
                  : 'bg-emerald-700 text-white hover:bg-emerald-800'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>
                {receiptDownloaded
                  ? isUrdu
                    ? '✓ رسید محفوظ ہو چکی ہے'
                    : '✓ Official Receipt Saved'
                  : isUrdu
                  ? 'سرکاری رسید محفوظ کریں'
                  : 'Download Official Receipt'}
              </span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default EGovSimulator;
