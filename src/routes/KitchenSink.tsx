import React, { useState, useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import PhoneFrame from '../components/layout/PhoneFrame';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Segmented from '../components/ui/Segmented';
import Accordion from '../components/ui/Accordion';
import ProgressDots from '../components/ui/ProgressDots';
import Toast from '../components/ui/Toast';
import { Volume2, Heart, CheckCircle2, Phone, HelpCircle } from 'lucide-react';

export const KitchenSink: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xl'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [progressStep, setProgressStep] = useState(1);

  // Sync document attributes with controls
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
  }, [textSize]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-contrast',
      highContrast ? 'high' : 'normal'
    );
  }, [highContrast]);

  return (
    <AppShell lang={lang}>
      <div className="max-w-[var(--content-max)] mx-auto p-4 sm:p-6 space-y-8">
        {/* Controls Section */}
        <section aria-labelledby="controls-heading" className="space-y-4">
          <h1 id="controls-heading" className="text-3xl font-bold text-primary-700">
            {lang === 'ur' ? 'ڈیزائن سسٹم اور اجزاء' : 'Design System & UI Kit'}
          </h1>
          <p className="text-text-muted">
            {lang === 'ur'
              ? 'مشق کے تمام بنیادی عناصر اور رسائی کی جانچ کا صفحہ۔'
              : 'Interactive testing preview for tokens, RTL, high contrast, and accessibility.'}
          </p>

          <div className="flex flex-wrap gap-4 items-center pt-2">
            {/* Language Segmented */}
            <Segmented
              ariaLabel="Language switcher"
              value={lang}
              onChange={(v) => setLang(v as 'en' | 'ur')}
              options={[
                { value: 'en', label: 'English' },
                { value: 'ur', label: 'اردو' },
              ]}
            />

            {/* Text Size Segmented */}
            <Segmented
              ariaLabel="Text size selector"
              value={textSize}
              onChange={(v) => setTextSize(v as 'normal' | 'large' | 'xl')}
              options={[
                { value: 'normal', label: 'A' },
                { value: 'large', label: 'A+' },
                { value: 'xl', label: 'A++' },
              ]}
            />

            {/* High Contrast Toggle */}
            <Button
              variant={highContrast ? 'primary' : 'secondary'}
              onClick={() => setHighContrast(!highContrast)}
            >
              {highContrast ? 'High Contrast: ON' : 'High Contrast: OFF'}
            </Button>
          </div>
        </section>

        {/* Buttons and Badges */}
        <section aria-labelledby="buttons-heading" className="space-y-4">
          <h2 id="buttons-heading" className="text-2xl font-bold text-text">
            {lang === 'ur' ? 'بٹن اور بیجز' : 'Buttons & Badges'}
          </h2>

          <div className="flex flex-wrap gap-3 items-center">
            <Button variant="primary">
              <CheckCircle2 className="w-5 h-5" />
              <span>{lang === 'ur' ? 'بنیادی عمل' : 'Primary Action'}</span>
            </Button>
            <Button variant="secondary">
              <span>{lang === 'ur' ? 'ثانوی عمل' : 'Secondary Action'}</span>
            </Button>
            <Button variant="accent">
              <span>{lang === 'ur' ? 'اہم اشارہ' : 'Accent Action'}</span>
            </Button>
            <Button variant="danger">
              <span>{lang === 'ur' ? 'خطرہ (صرف دھوکہ)' : 'Danger'}</span>
            </Button>
            <Button variant="ghost">
              <span>{lang === 'ur' ? 'خفیف بٹن' : 'Ghost Button'}</span>
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 items-center pt-2">
            <IconButton aria-label="Speak aloud" variant="primary">
              <Volume2 className="w-6 h-6" />
            </IconButton>
            <IconButton aria-label="Calm heart" variant="secondary">
              <Heart className="w-6 h-6 text-warning" />
            </IconButton>
            <IconButton aria-label="Phone action" variant="practice">
              <Phone className="w-6 h-6" />
            </IconButton>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Badge variant="primary">{lang === 'ur' ? 'نیا' : 'New'}</Badge>
            <Badge variant="practice">{lang === 'ur' ? 'مشق' : 'Practising'}</Badge>
            <Badge variant="success">{lang === 'ur' ? 'مکمل' : 'Comfortable'}</Badge>
            <Badge variant="warning">{lang === 'ur' ? 'توجہ' : 'Attention'}</Badge>
            <Badge variant="neutral">{lang === 'ur' ? 'معلومات' : 'Neutral'}</Badge>
          </div>
        </section>

        {/* Cards & Accordion */}
        <section aria-labelledby="cards-heading" className="space-y-4">
          <h2 id="cards-heading" className="text-2xl font-bold text-text">
            {lang === 'ur' ? 'کارڈز اور وضاحتیں' : 'Cards & Accordions'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card variant="default" interactive>
              <h3 className="font-bold text-lg mb-2">
                {lang === 'ur' ? 'معیاری مشق کارڈ' : 'Default Rehearsal Card'}
              </h3>
              <p className="text-text-muted">
                {lang === 'ur'
                  ? 'یہ کارڈ مشق کا ایک محفوظ مرحلہ دکھاتا ہے۔'
                  : 'Displays safe mission instructions with accessible borders and shadows.'}
              </p>
            </Card>

            <Card variant="practice">
              <h3 className="font-bold text-lg mb-2">
                {lang === 'ur' ? 'حفاظتی کارڈ' : 'Safety Practice Card'}
              </h3>
              <p className="text-practice-fg">
                {lang === 'ur'
                  ? 'یہاں کی جانے والی کوئی بھی حرکت اصلی بینک یا فون پر اثر انداز نہیں ہوتی۔'
                  : 'Warm accent styling to reassure the learner that actions here are risk-free.'}
              </p>
            </Card>
          </div>

          <Accordion
            title={lang === 'ur' ? 'ہم یہ کیوں مشق کرتے ہیں؟' : 'Why do we practise this?'}
            defaultOpen
            icon={<HelpCircle className="w-5 h-5 text-primary-700" />}
          >
            <p>
              {lang === 'ur'
                ? 'اکثر لوگ اس لیے ہچکچاتے ہیں کیونکہ انہیں غلط بٹن دبانے یا نقصان کا خوف ہوتا ہے۔ مشق کرنے سے یہ خوف ختم ہو جاتا ہے۔'
                : 'Older adults often fear making irreversible mistakes or losing money. Repeating the pattern in a sandbox turns anxiety into muscle memory.'}
            </p>
          </Accordion>
        </section>

        {/* Progress & Toast */}
        <section aria-labelledby="progress-heading" className="space-y-4">
          <h2 id="progress-heading" className="text-2xl font-bold text-text">
            {lang === 'ur' ? 'پیشرفت اور اطلاعات' : 'Progress & Toasts'}
          </h2>

          <div className="flex items-center gap-4">
            <ProgressDots total={5} current={progressStep} />
            <Button
              size="normal"
              variant="secondary"
              onClick={() => setProgressStep((prev) => (prev + 1) % 5)}
            >
              {lang === 'ur' ? 'اگلا نقطہ' : 'Advance Dot'}
            </Button>
          </div>

          <div className="pt-2">
            <Button variant="secondary" onClick={() => setShowToast(true)}>
              {lang === 'ur' ? 'اطلاع دکھائیں' : 'Trigger Notification'}
            </Button>
          </div>

          {showToast && (
            <Toast
              message={
                lang === 'ur'
                  ? 'شاباش! آپ نے یہ قدم خود مکمل کیا۔'
                  : 'Well done! You found the right step yourself.'
              }
              type="success"
              onClose={() => setShowToast(false)}
            />
          )}
        </section>

        {/* Simulated Phone Frame Preview */}
        <section aria-labelledby="phone-heading" className="space-y-4 pt-4 border-t border-border">
          <h2 id="phone-heading" className="text-2xl font-bold text-text">
            {lang === 'ur' ? 'فون فریم کا نمونہ (ڈیسک ٹاپ)' : 'Simulated Phone Frame (Desktop)'}
          </h2>
          <div className="py-4 flex justify-center">
            <PhoneFrame>
              <div className="p-6 flex flex-col items-center justify-center text-center h-full bg-surface space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-2xl shadow-1">
                  M
                </div>
                <h3 className="text-xl font-bold text-text">
                  {lang === 'ur' ? 'محفوظ مشق کا اسکرین' : 'Safe Rehearsal Viewport'}
                </h3>
                <p className="text-text-muted text-sm max-w-xs">
                  {lang === 'ur'
                    ? '390x780 منطقی سائز، 56px ٹچ ٹارگٹ، اور اصلی جیسے لیکن غیر برانڈڈ انٹرفیس۔'
                    : '390×780 viewport, ≥56px tap targets, authentic patterns with non-infringing branding.'}
                </p>
                <Button variant="primary" fullWidth>
                  {lang === 'ur' ? 'یہاں ٹیپ کریں' : 'Tap here to try'}
                </Button>
              </div>
            </PhoneFrame>
          </div>
        </section>
      </div>
    </AppShell>
  );
};

export default KitchenSink;

