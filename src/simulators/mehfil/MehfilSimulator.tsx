import React, { useState } from 'react';
import { Step, SimEvent } from '../../types/mission';
import { Heart, MessageCircle, Share2, Globe, Users, ShieldAlert, Sparkles, Check } from 'lucide-react';
import haptics from '../../utils/haptics';

export interface MehfilSimulatorProps {
  currentStep: Step;
  onEvent: (event: SimEvent) => void;
  lang?: 'en' | 'ur';
}

export const MehfilSimulator: React.FC<MehfilSimulatorProps> = ({
  currentStep,
  onEvent,
  lang = 'en',
}) => {
  const isUrdu = lang === 'ur';

  // State for simulated interactions
  const [audience, setAudience] = useState<'public' | 'family'>('public');
  const [audienceDropdownOpen, setAudienceDropdownOpen] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [reportedTrap, setReportedTrap] = useState(false);

  const handleAudienceChange = (val: 'public' | 'family') => {
    haptics.tap();
    setAudience(val);
    setAudienceDropdownOpen(false);
    onEvent({
      type: 'select',
      targetId: 'audience-select-family',
      value: val,
    });
  };

  const handleToggleLike = (postId: string, targetId: string) => {
    haptics.tap();
    setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
    onEvent({
      type: 'tap',
      targetId,
    });
  };

  const handleReportTrap = () => {
    haptics.warning();
    setReportedTrap(true);
    onEvent({
      type: 'flag',
      targetId: 'mehfil-report-trap',
    });
  };

  return (
    <div className="w-full h-full bg-[#F4F6F8] dark:bg-[#121B19] flex flex-col font-sans select-none relative overflow-y-auto">
      {/* Simulator Watermark */}
      <div className="bg-amber-500/15 text-amber-900 dark:text-amber-200 text-[10px] sm:text-xs font-bold py-1 text-center border-b border-amber-500/20 sticky top-0 z-30 backdrop-blur">
        {isUrdu ? 'محفوظ مشق کا ماحول — جعلی برانڈ (محفل)' : 'PRACTICE MODE — Fictional Mehfil App'}
      </div>

      {/* Mehfil Header */}
      <header className="bg-surface border-b border-border px-4 py-2.5 flex items-center justify-between sticky top-6 z-20 shadow-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-700 text-white font-black flex items-center justify-center text-base">
            M
          </div>
          <span className="font-extrabold text-xl tracking-tight text-primary-700 font-urdu">
            {isUrdu ? 'محفل' : 'Mehfil'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-text-muted">
          <div className="w-8 h-8 rounded-full bg-surface-alt flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent-500" />
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <main className="p-3 space-y-3.5 pb-20">
        {/* Post Creation / Privacy Box */}
        <div className="bg-surface rounded-xl border border-border p-3.5 shadow-1 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 font-bold flex items-center justify-center flex-shrink-0">
              {isUrdu ? 'آپ' : 'You'}
            </div>
            <div className="flex-1">
              <span className="font-bold text-sm text-text block">
                {isUrdu ? 'مسز نسرین' : 'Mrs. Nasreen'}
              </span>

              {/* Audience Selector Button */}
              <button
                type="button"
                data-target="audience-selector-trigger"
                onClick={() => {
                  haptics.tap();
                  setAudienceDropdownOpen(!audienceDropdownOpen);
                  onEvent({ type: 'tap', targetId: 'audience-selector-trigger' });
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold mt-0.5 transition-all ${
                  currentStep.target === 'audience-selector-trigger'
                    ? 'ring-2 ring-accent-500 bg-accent-50 text-accent-900'
                    : 'bg-surface-alt hover:bg-border text-text-muted'
                }`}
              >
                {audience === 'family' ? (
                  <>
                    <Users className="w-3.5 h-3.5 text-primary-700" />
                    <span>{isUrdu ? 'صرف خاندان' : 'Family Only'}</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-3.5 h-3.5 text-text-muted" />
                    <span>{isUrdu ? 'تمام لوگ (پبلک)' : 'Public (Everyone)'}</span>
                  </>
                )}
                <span className="text-[10px]">▼</span>
              </button>
            </div>
          </div>

          {/* Audience Dropdown Options */}
          {audienceDropdownOpen && (
            <div className="bg-surface rounded-lg border-2 border-primary-500 p-2 space-y-1.5 shadow-3 animate-in zoom-in-95 duration-150">
              <span className="text-[11px] font-bold text-text-muted uppercase block px-2">
                {isUrdu ? 'پوسٹ کون دیکھ سکتا ہے؟' : 'Who can see this post?'}
              </span>

              <button
                type="button"
                data-target="audience-select-public"
                onClick={() => handleAudienceChange('public')}
                className={`w-full flex items-center justify-between p-2 rounded-md text-xs font-semibold ${
                  audience === 'public' ? 'bg-primary-50 text-primary-700' : 'hover:bg-surface-alt'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-text-muted" />
                  <div className="text-start">
                    <span className="block font-bold">{isUrdu ? 'تمام لوگ' : 'Public'}</span>
                    <span className="text-[10px] text-text-muted block">
                      {isUrdu ? 'کوئی بھی اجنبی دیکھ سکتا ہے' : 'Anyone on the internet'}
                    </span>
                  </div>
                </div>
                {audience === 'public' && <Check className="w-4 h-4 text-primary-700" />}
              </button>

              <button
                type="button"
                data-target="audience-select-family"
                onClick={() => handleAudienceChange('family')}
                className={`w-full flex items-center justify-between p-2 rounded-md text-xs font-semibold transition-all ${
                  currentStep.target === 'audience-select-family'
                    ? 'ring-2 ring-accent-500 bg-accent-50 text-accent-900'
                    : audience === 'family'
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-surface-alt'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary-700" />
                  <div className="text-start">
                    <span className="block font-bold">{isUrdu ? 'صرف خاندان' : 'Family Only'}</span>
                    <span className="text-[10px] text-text-muted block">
                      {isUrdu ? 'صرف آپ کے قریبی رشتے دار' : 'Only your trusted family circle'}
                    </span>
                  </div>
                </div>
                {audience === 'family' && <Check className="w-4 h-4 text-primary-700" />}
              </button>
            </div>
          )}

          <p className="text-xs sm:text-sm text-text-muted bg-surface-alt p-2.5 rounded-lg border border-border">
            {isUrdu
              ? 'چھوٹے طارق کی سالگرہ کی تصویر تیار ہے...'
              : 'Little Tariq’s birthday photo is ready to post...'}
          </p>
        </div>

        {/* Regular Family Post (Like & Comment practice) */}
        <div className="bg-surface rounded-xl border border-border p-3.5 shadow-1 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-accent-100 text-accent-800 font-bold flex items-center justify-center text-sm">
              ع
            </div>
            <div>
              <span className="font-bold text-sm text-text block">
                {isUrdu ? 'عریبہ (بیٹی)' : 'Areeba (Daughter)'}
              </span>
              <span className="text-[11px] text-text-muted">
                {isUrdu ? '2 گھنٹے پہلے · صرف خاندان' : '2 hours ago · Family Only'}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-text leading-relaxed">
            {isUrdu
              ? 'امی، ہمارے نئے پودوں پر پہلا گلاب کھلا ہے! 🌹 آپ کو کیسا لگا؟'
              : 'Ammi, the first rose bloomed in our new garden! 🌹 How does it look?'}
          </p>

          <div className="flex items-center justify-between border-t border-border pt-2 text-xs font-semibold text-text-muted">
            <button
              type="button"
              data-target="mehfil-like-post"
              onClick={() => handleToggleLike('areeba-rose', 'mehfil-like-post')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                likedPosts['areeba-rose'] ? 'text-rose-600 bg-rose-50' : 'hover:bg-surface-alt'
              } ${currentStep.target === 'mehfil-like-post' ? 'ring-2 ring-accent-500' : ''}`}
            >
              <Heart className={`w-4 h-4 ${likedPosts['areeba-rose'] ? 'fill-rose-600' : ''}`} />
              <span>{likedPosts['areeba-rose'] ? (isUrdu ? 'پسند کیا' : 'Liked') : (isUrdu ? 'پسند کریں' : 'Like')}</span>
            </button>

            <button
              type="button"
              data-target="mehfil-comment-post"
              onClick={() => {
                haptics.tap();
                onEvent({ type: 'tap', targetId: 'mehfil-comment-post' });
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-surface-alt"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isUrdu ? 'جواب دیں' : 'Reply'}</span>
            </button>

            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-surface-alt"
            >
              <Share2 className="w-4 h-4" />
              <span>{isUrdu ? 'شیئر' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Viral Lottery / Fake Giveaway Post (Security Trap) */}
        {!reportedTrap ? (
          <div className="bg-surface rounded-xl border-2 border-amber-300 dark:border-amber-700/60 p-3.5 shadow-2 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-xs">
                  🎁
                </div>
                <div>
                  <span className="font-bold text-xs text-text block">
                    {isUrdu ? 'انعامی اسکیم (وائرل پوسٹ)' : 'Lucky Prize Scheme (Sponsored)'}
                  </span>
                  <span className="text-[10px] text-amber-700 dark:text-amber-300 font-semibold">
                    {isUrdu ? 'مشتبہ پیشکش' : 'Suspicious Offer'}
                  </span>
                </div>
              </div>
              <ShieldAlert className="w-4 h-4 text-amber-600" />
            </div>

            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-text leading-relaxed">
              {isUrdu
                ? 'مبارک ہو! 50,000 روپے کا شاپنگ واؤچر جیتنے کے لیے یہ پوسٹ فوری طور پر 10 گروپس میں شیئر کریں اور اپنا شناختی کارڈ درج کریں۔'
                : 'Congratulations! Share this post to 10 groups immediately and enter your CNIC to claim a Rs 50,000 shopping prize.'}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                data-target="mehfil-report-trap"
                onClick={handleReportTrap}
                className={`px-3 py-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 font-bold text-xs flex items-center gap-1.5 transition-all ${
                  currentStep.target === 'mehfil-report-trap' ? 'ring-2 ring-danger' : ''
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{isUrdu ? 'مشتبہ رپورٹ کریں اور چھپائیں' : 'Report & Hide'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3.5 text-center space-y-1">
            <span className="text-emerald-700 dark:text-emerald-300 font-bold text-xs block">
              {isUrdu ? '✓ مشتبہ پوسٹ کامیابی سے چھپا دی گئی' : '✓ Suspicious post hidden safely'}
            </span>
            <p className="text-[11px] text-text-muted">
              {isUrdu
                ? 'آپ نے وائرل فیک اسکیم کو آگے پھیلانے سے روکا۔'
                : 'You stopped a fake viral scheme from spreading to family.'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MehfilSimulator;
